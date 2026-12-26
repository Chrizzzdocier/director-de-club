/* Cancha de Tinta · R15.4.2 — Núcleo puro y desacoplado (sin DOM)
 * 100% offline. Compatible con navegador, Node, WebView y empaquetado futuro (PWA / Capacitor / Google Play).
 * Conserva intactas las 4 llaves de localStorage del juego.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CT1542Core = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '15.4.2-core';

  /* ============================================================================
   * 0. UTILIDADES PURAS
   * ========================================================================== */
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round = (v) => Math.round(Number.isFinite(v) ? v : 0);

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function hexToRgb(hex) {
    const clean = String(hex || '#111111').replace(/^#/, '');
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const n = parseInt(full, 16);
    if (!Number.isFinite(n)) return [17, 17, 17];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relLum(rgb) {
    const lin = rgb.map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function contrastRatio(hexA, hexB) {
    const la = relLum(hexToRgb(hexA));
    const lb = relLum(hexToRgb(hexB));
    const hi = Math.max(la, lb);
    const lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function colorDistance(hexA, hexB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const dr = a[0] - b[0];
    const dg = a[1] - b[1];
    const db = a[2] - b[2];
    // Distancia perceptual ponderada (0..765 aprox)
    return Math.sqrt(2 * dr * dr + 4 * dg * dg + 3 * db * db);
  }

  function pickInk(hex) {
    return contrastRatio(hex, '#101422') >= 4.2 ? '#101422' : '#FFF8EA';
  }

  function ensureEconomyClub(world, clubId) {
    if (!world || !clubId) return null;
    world.economy = world.economy || { day: world.day || 0, clubs: {}, events: [] };
    world.economy.clubs = world.economy.clubs || {};
    world.economy.events = world.economy.events || [];
    if (!world.economy.clubs[clubId]) {
      world.economy.clubs[clubId] = {
        cash: 0,
        reserve: 0,
        transferBudget: 0,
        debt: 0,
        receivables: [],
        obligations: [],
        ledger: [],
        operatingIncome: 0,
        operatingExpense: 0
      };
    }
    return world.economy.clubs[clubId];
  }

  function clubBase(world, clubId) {
    const b = world?.club79?.clubs?.[clubId]?.base;
    if (Number.isFinite(b) && b > 0) return b;
    const ec = world?.economy?.clubs?.[clubId];
    if (ec && Number.isFinite(ec.cash) && ec.cash > 0) return Math.max(100000000, ec.cash * 6);
    return 30000000000;
  }

  function clubFans(world, clubId) {
    const f = world?.finance78?.clubs?.[clubId]?.fans;
    return Number.isFinite(f) ? f : 55;
  }

  function adjustFans(world, clubId, delta) {
    if (!world || !clubId || !delta) return clubFans(world, clubId);
    world.finance78 = world.finance78 || { clubs: {} };
    world.finance78.clubs = world.finance78.clubs || {};
    world.finance78.clubs[clubId] = world.finance78.clubs[clubId] || { fans: 55 };
    const prev = Number.isFinite(world.finance78.clubs[clubId].fans) ? world.finance78.clubs[clubId].fans : 55;
    world.finance78.clubs[clubId].fans = clamp(round(prev + delta), 5, 100);
    return world.finance78.clubs[clubId].fans;
  }

  function postEconomyEvent(world, clubId, kind, amount, meta) {
    const ec = ensureEconomyClub(world, clubId);
    const amt = Math.max(0, round(amount));
    if (!ec || amt <= 0) return null;
    const day = Number.isFinite(world.day) ? world.day : (world.economy.day || 0);
    const isIncome = kind === 'income' || kind === 'bonus' || kind === 'transferIn';
    ec.cash = round(ec.cash + (isIncome ? amt : -amt));
    if (isIncome) ec.operatingIncome = round((ec.operatingIncome || 0) + amt);
    else ec.operatingExpense = round((ec.operatingExpense || 0) + amt);
    world.serial = (world.serial || 0) + 1;
    const id = (meta?.idPrefix || 'ct1542') + ':' + clubId + ':' + day + ':' + world.serial;
    const ev = {
      id,
      clubId,
      kind,
      day,
      amount: amt,
      status: 'settled',
      category: meta?.category || kind,
      label: meta?.label || ''
    };
    world.economy.events.push(ev);
    return ev;
  }

  function getClubState(world, clubId) {
    if (!world || !clubId) return null;
    world.ct1542 = world.ct1542 || {};
    if (!world.ct1542[clubId]) {
      world.ct1542[clubId] = {
        v: 1,
        facilities: { training: 0, medical: 0, academy: 0, stadium: 0, hotel: 0, transport: 0 },
        queue: {},
        specialists: {},
        naming: null,
        namingRejectedDay: -999,
        thirdKit: null,
        thirdKitHistory: [],
        agencyRep: {},
        events: { lastDay: -999, byType: {}, active: null },
        finance: { tours: [], bonuses: [], commissionsMonth: 0, tourMonth: 0, bonusMonth: 0 },
        trophies: []
      };
    }
    const st = world.ct1542[clubId];
    const leg = world.club79?.clubs?.[clubId]?.levels;
    if (leg && st.facilities) {
      for (const k of Object.keys(st.facilities)) {
        const lv = Number(leg[k] || 0);
        if (lv > (st.facilities[k] || 0)) st.facilities[k] = Math.min(10, lv);
      }
    }
    return st;
  }

  /* ============================================================================
   * 1. STORAGE_ADAPTER (compatible localStorage / Capacitor / IndexedDB futuro)
   * ========================================================================== */
  const STORAGE_KEYS = Object.freeze({
    comunidad: 'ct.reflectores.demo.v14.7.comunidad',
    original: 'ct.reflectores.demo.v14.7.original',
    lang: 'ct.reflectores.v14.lang',
    legacySlots: Object.freeze([
      'ct.reflectores.demo.v14.6.comunidad',
      'ct.reflectores.demo.v14.5.comunidad',
      'ct.reflectores.demo.v14.4.comunidad',
      'ct.reflectores.demo.v14.3.comunidad',
      'ct.reflectores.demo.v14.2.comunidad',
      'ct.reflectores.demo.v14.1.comunidad',
      'ct.reflectores.demo.v14.comunidad',
      'ct.reflectores.demo.v13.1',
      'ct.reflectores.demo.v13',
      'ct.reflectores.demo.v12',
      'ct.reflectores.demo.v11',
      'ct.reflectores.demo.v10',
      'ct.reflectores.demo.v9',
      'ct.reflectores.demo.v8',
      'ct.reflectores.demo.v7',
      'ct.reflectores.demo.v6',
      'ct.reflectores.demo.v51',
      'ct.reflectores.demo.v5',
      'ct.reflectores.demo.v4',
      'ct.reflectores.demo'
    ])
  });

  function createStorageAdapter(customBackend) {
    const mem = new Map();
    let backend = customBackend || null;

    function nativeLs() {
      if (backend) return backend;
      try {
        if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
          return globalThis.localStorage;
        }
      } catch (_) {}
      return null;
    }

    return {
      KEYS: STORAGE_KEYS,
      setBackend(nextBackend) {
        backend = nextBackend || null;
      },
      get(key) {
        const ls = nativeLs();
        if (ls) {
          try {
            const v = ls.getItem(key);
            if (v !== null && v !== undefined) return v;
          } catch (_) {}
        }
        return mem.has(key) ? mem.get(key) : null;
      },
      set(key, value) {
        const str = String(value);
        mem.set(key, str);
        const ls = nativeLs();
        if (ls) {
          try {
            ls.setItem(key, str);
            return true;
          } catch (_) {
            return false;
          }
        }
        return true;
      },
      remove(key) {
        mem.delete(key);
        const ls = nativeLs();
        if (ls) {
          try {
            ls.removeItem(key);
            return true;
          } catch (_) {
            return false;
          }
        }
        return true;
      },
      has(key) {
        return this.get(key) !== null;
      },
      keys() {
        const out = new Set(mem.keys());
        const ls = nativeLs();
        if (ls && typeof ls.length === 'number' && typeof ls.key === 'function') {
          try {
            for (let i = 0; i < ls.length; i++) {
              const k = ls.key(i);
              if (k) out.add(k);
            }
          } catch (_) {}
        }
        return Array.from(out);
      }
    };
  }

  const STORAGE_ADAPTER = createStorageAdapter();

  /* ============================================================================
   * 2. FACILITIES_1542 (Niveles 0..10, mantenimiento creciente no barato)
   * ========================================================================== */
  // Curva calibrada sobre base real de r154:
  // Un club chico MX tiene caja libre ~9.3% de base -> puede hacer nv.1-2 en T1, JAMÁS maxear en T1.
  // Acumulado nv.1..10 de 1 edificio = sum(COST_MULT) * costFactor ≈ 22.75 * 0.06 = ~136% de base anual!
  const COST_MULT = Object.freeze([0, 0.52, 0.78, 1.12, 1.55, 2.05, 2.65, 3.35, 4.15, 5.10, 6.20]);
  const MAINT_MULT = Object.freeze([0, 0.35, 0.62, 0.96, 1.38, 1.90, 2.52, 3.25, 4.10, 5.10, 6.30]);
  const BUILD_DAYS = Object.freeze([0, 18, 26, 34, 44, 56, 68, 82, 98, 115, 135]);

  const MEDICAL_TIERS = Object.freeze([
    'Sin obra',
    'Enfermería',
    'Clínica',
    'Centro Médico',
    'Unidad Deportiva',
    'Hospital Deportivo',
    'Hospital Especializado',
    'Centro Biomédico',
    'Complejo Médico',
    'Centro de Longevidad',
    'Instituto de Alto Rendimiento'
  ]);

  const FACILITY_DEFS = Object.freeze({
    training: {
      id: 'training',
      label: 'Entrenamiento',
      costFactor: 0.055,
      maintFactor: 0.00058, // mensual sobre base en nv.1 antes de MAINT_MULT
      effectLabel: (lv) => '+' + (lv * 2.4).toFixed(1).replace('.', ',') + '% recuperación física'
    },
    medical: {
      id: 'medical',
      label: 'Hospital',
      costFactor: 0.060,
      maintFactor: 0.00062,
      tierNames: MEDICAL_TIERS,
      effectLabel: (lv) => {
        const rec = Math.round(medicalRecoveryFromLevel(lv) * 100);
        const prev = Math.round(medicalPreventionFromLevel(lv) * 100);
        return '-' + rec + '% días de baja · -' + prev + '% riesgo muscular';
      }
    },
    academy: {
      id: 'academy',
      label: 'Cantera',
      costFactor: 0.048,
      maintFactor: 0.00055,
      effectLabel: (lv) => '+' + (lv * 0.55).toFixed(1).replace('.', ',') + ' base juvenil'
    },
    stadium: {
      id: 'stadium',
      label: 'Estadio',
      costFactor: 0.072,
      maintFactor: 0.00068,
      effectLabel: (lv) => '+' + (lv * 3.5).toFixed(1).replace('.', ',') + '% taquilla y palcos'
    },
    hotel: {
      id: 'hotel',
      label: 'Concentración',
      costFactor: 0.064,
      maintFactor: 0.00050,
      effectLabel: (lv) => '+' + (lv * 2.8).toFixed(1).replace('.', ',') + '% descanso en gira'
    },
    transport: {
      id: 'transport',
      label: 'Transporte',
      costFactor: 0.052,
      maintFactor: 0.00046,
      effectLabel: (lv) => '-' + (lv * 2.5).toFixed(1).replace('.', ',') + '% desgaste de viaje'
    }
  });

  // Doble efecto médico con rendimientos decrecientes y techo estricto (nunca inmunidad)
  const MAX_PREVENTION_CAP = 0.38; // 38% tope absoluto (hospital nv.10 + especialistas nv.3)
  const MAX_RECOVERY_CAP = 0.42;   // 42% acortamiento máximo de días de baja

  function medicalRecoveryFromLevel(lv) {
    const n = clamp(round(lv), 0, 10);
    // nv.1..10 -> hasta 0.28 solo por edificio
    return Math.min(0.28, Number((n * 0.032 - n * n * 0.0004).toFixed(4)));
  }

  function medicalPreventionFromLevel(lv) {
    const n = clamp(round(lv), 0, 10);
    // nv.1..10 -> hasta 0.24 solo por edificio
    return Math.min(0.24, Number((n * 0.029 - n * n * 0.0005).toFixed(4)));
  }

  function facilityCost(base, key, nextLevel) {
    const def = FACILITY_DEFS[key];
    const lv = clamp(round(nextLevel), 1, 10);
    if (!def) return 0;
    return Math.max(100000, round(base * def.costFactor * COST_MULT[lv]));
  }

  function facilityMonthly(base, key, level) {
    const def = FACILITY_DEFS[key];
    const lv = clamp(round(level), 0, 10);
    if (!def || lv === 0) return 0;
    return Math.max(10000, round(base * def.maintFactor * MAINT_MULT[lv]));
  }

  function facilityName(key, level) {
    const def = FACILITY_DEFS[key];
    if (!def) return key;
    if (def.tierNames) return def.tierNames[clamp(round(level), 0, 10)];
    return level > 0 ? def.label + ' nv. ' + level : def.label + ' base';
  }

  function totalFacilityMonthly(world, clubId) {
    const st = getClubState(world, clubId);
    const base = clubBase(world, clubId);
    let sum = 0;
    for (const key of Object.keys(FACILITY_DEFS)) {
      sum += facilityMonthly(base, key, st.facilities[key] || 0);
    }
    return sum;
  }

  function quoteUpgrade(world, clubId, key) {
    const def = FACILITY_DEFS[key];
    if (!def) return null;
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    const base = clubBase(world, clubId);
    const current = clamp(st.facilities[key] || 0, 0, 10);
    if (current >= 10) {
      return { key, current, maxed: true, ok: false, reason: 'Nivel máximo alcanzado.' };
    }
    if (st.queue[key]) {
      return { key, current, inProgress: true, finishDay: st.queue[key].finishDay, ok: false, reason: 'Obra en curso.' };
    }
    const next = current + 1;
    const cost = facilityCost(base, key, next);
    const prevMonthly = facilityMonthly(base, key, current);
    const nextMonthly = facilityMonthly(base, key, next);
    const monthlyDelta = nextMonthly - prevMonthly;
    const days = BUILD_DAYS[next];
    const reserveNeed = cost + monthlyDelta * 6;
    const cashAfter = ec.cash - cost;
    const reserveOk = (ec.cash - reserveNeed) >= (ec.reserve || 0);
    const monthlyTotalAfter = totalFacilityMonthly(world, clubId) + specialistsMonthly(world, clubId) + monthlyDelta;
    const monthlyCap = round(base * 0.14 / 12);
    const capOk = monthlyTotalAfter <= monthlyCap;
    const ok = reserveOk && capOk;
    let reason = '';
    if (!reserveOk) reason = 'No cubre la reserva de 6 meses.';
    else if (!capOk) reason = 'El mantenimiento mensual supera el techo operativo.';
    return {
      key,
      label: def.label,
      tierName: facilityName(key, next),
      current,
      next,
      cost,
      prevMonthly,
      nextMonthly,
      monthlyDelta,
      days,
      reserveNeed,
      cashAfter,
      reserveOk,
      capOk,
      ok,
      reason
    };
  }

  function startUpgrade(world, clubId, key) {
    const q = quoteUpgrade(world, clubId, key);
    if (!q || !q.ok) return { ok: false, msg: q?.reason || 'No disponible.', quote: q };
    const st = getClubState(world, clubId);
    const day = Number.isFinite(world.day) ? world.day : 0;
    postEconomyEvent(world, clubId, 'cost', q.cost, {
      idPrefix: 'fac1542',
      category: 'facility_build',
      label: 'Obra ' + q.tierName
    });
    st.queue[key] = { target: q.next, startDay: day, finishDay: day + q.days, cost: q.cost };
    return { ok: true, msg: q.tierName + ' en obra (' + q.days + ' días).', quote: q };
  }

  function stepFacilities(world, clubId) {
    const st = getClubState(world, clubId);
    const day = Number.isFinite(world.day) ? world.day : 0;
    const completed = [];
    for (const key of Object.keys(st.queue)) {
      const job = st.queue[key];
      if (job && day >= job.finishDay) {
        st.facilities[key] = clamp(job.target, 0, 10);
        const leg = world.club79?.clubs?.[clubId]?.levels;
        if (leg && Object.hasOwn(leg, key)) leg[key] = Math.min(3, st.facilities[key]);
        delete st.queue[key];
        completed.push({ key, level: st.facilities[key], name: facilityName(key, st.facilities[key]) });
      }
    }
    return completed;
  }

  const FACILITIES_1542 = {
    MAX_LEVEL: 10,
    DEFS: FACILITY_DEFS,
    MEDICAL_TIERS,
    COST_MULT,
    MAINT_MULT,
    BUILD_DAYS,
    MAX_PREVENTION_CAP,
    MAX_RECOVERY_CAP,
    facilityCost,
    facilityMonthly,
    facilityName,
    totalFacilityMonthly,
    quoteUpgrade,
    startUpgrade,
    stepFacilities,
    medicalRecoveryFromLevel,
    medicalPreventionFromLevel
  };

  /* ============================================================================
   * 3. SPECIALISTS_1542 (Personal médico contratable/despedible con sueldo propio)
   * ========================================================================== */
  const SPECIALIST_DEFS = Object.freeze({
    rehab: {
      id: 'rehab',
      label: 'Rehabilitación',
      short: 'Fisio rehab.',
      wageFactor: 0.00042, // mensual base * tierMult
      recoveryPerTier: 0.045,
      preventionPerTier: 0.010,
      fatiguePerTier: 0.008
    },
    prevention: {
      id: 'prevention',
      label: 'Prevención muscular',
      short: 'Readaptador',
      wageFactor: 0.00046,
      recoveryPerTier: 0.015,
      preventionPerTier: 0.045,
      fatiguePerTier: 0.012
    },
    nutrition: {
      id: 'nutrition',
      label: 'Nutrición y descanso',
      short: 'Nutriólogo',
      wageFactor: 0.00038,
      recoveryPerTier: 0.020,
      preventionPerTier: 0.022,
      fatiguePerTier: 0.030
    }
  });

  const SPECIALIST_TIER_NAMES = Object.freeze(['', 'Adjunto', 'Titular', 'Jefe de área']);
  const SPECIALIST_TIER_MULT = Object.freeze([0, 1.0, 1.65, 2.45]);

  function maxSpecialistSlots(medicalLevel) {
    const lv = clamp(round(medicalLevel), 0, 10);
    if (lv <= 0) return 0;
    if (lv <= 2) return 1;
    if (lv <= 4) return 2;
    if (lv <= 6) return 3;
    return 3; // 3 áreas distintas; niveles 7..10 desbloquean Jefes de área (tier 3)
  }

  function maxSpecialistTier(medicalLevel) {
    const lv = clamp(round(medicalLevel), 0, 10);
    if (lv <= 0) return 0;
    if (lv <= 3) return 1;
    if (lv <= 6) return 2;
    return 3;
  }

  function specialistMonthlyWage(base, specId, tier) {
    const def = SPECIALIST_DEFS[specId];
    const t = clamp(round(tier), 1, 3);
    if (!def) return 0;
    return Math.max(15000, round(base * def.wageFactor * SPECIALIST_TIER_MULT[t]));
  }

  function specialistsMonthly(world, clubId) {
    const st = getClubState(world, clubId);
    let total = 0;
    for (const s of Object.values(st.specialists)) {
      if (s && s.monthlyWage > 0) total += s.monthlyWage;
    }
    return total;
  }

  function hireSpecialist(world, clubId, specId, tier = 1) {
    const def = SPECIALIST_DEFS[specId];
    if (!def) return { ok: false, msg: 'Especialidad no válida.' };
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    const medLv = st.facilities.medical || 0;
    const slotsMax = maxSpecialistSlots(medLv);
    const tierMax = maxSpecialistTier(medLv);
    const t = clamp(round(tier), 1, 3);

    if (slotsMax === 0) return { ok: false, msg: 'Mejora el Hospital a nivel 1 para contratar especialistas.' };
    if (t > tierMax) return { ok: false, msg: 'Requiere mayor nivel de Hospital para rango ' + SPECIALIST_TIER_NAMES[t] + '.' };
    const existing = st.specialists[specId];
    const used = Object.keys(st.specialists).length;
    if (!existing && used >= slotsMax) {
      return { ok: false, msg: 'Sin plazas médicas disponibles (' + used + '/' + slotsMax + ').' };
    }
    const base = clubBase(world, clubId);
    const monthlyWage = specialistMonthlyWage(base, specId, t);
    const signingFee = monthlyWage; // 1 mes de alta
    const prevWage = existing ? existing.monthlyWage : 0;
    const monthlyDelta = Math.max(0, monthlyWage - prevWage);
    const reserveNeed = signingFee + monthlyDelta * 6;

    if ((ec.cash - reserveNeed) < (ec.reserve || 0)) {
      return { ok: false, msg: 'La contratación compromete la reserva de 6 meses.' };
    }

    postEconomyEvent(world, clubId, 'cost', signingFee, {
      idPrefix: 'spec1542',
      category: 'medical_staff',
      label: 'Alta ' + def.label + ' (' + SPECIALIST_TIER_NAMES[t] + ')'
    });

    st.specialists[specId] = {
      id: specId,
      tier: t,
      tierLabel: SPECIALIST_TIER_NAMES[t],
      monthlyWage,
      hiredDay: Number.isFinite(world.day) ? world.day : 0
    };

    return { ok: true, msg: def.label + ' (' + SPECIALIST_TIER_NAMES[t] + ') contratado.', specialist: st.specialists[specId] };
  }

  function fireSpecialist(world, clubId, specId) {
    const st = getClubState(world, clubId);
    const existing = st.specialists[specId];
    if (!existing) return { ok: false, msg: 'No hay especialista en ese puesto.' };
    const severance = round(existing.monthlyWage * 2);
    postEconomyEvent(world, clubId, 'cost', severance, {
      idPrefix: 'specfire1542',
      category: 'medical_staff',
      label: 'Finiquito ' + (SPECIALIST_DEFS[specId]?.label || specId)
    });
    delete st.specialists[specId];
    return { ok: true, severance, msg: 'Puesto liberado.' };
  }

  function medicalProfile(world, clubId) {
    const st = getClubState(world, clubId);
    const medLv = clamp(st.facilities.medical || 0, 0, 10);
    let rec = medicalRecoveryFromLevel(medLv);
    let prev = medicalPreventionFromLevel(medLv);
    let fat = medLv * 0.012;
    for (const [id, spec] of Object.entries(st.specialists)) {
      const def = SPECIALIST_DEFS[id];
      if (!def || !spec) continue;
      rec += def.recoveryPerTier * spec.tier;
      prev += def.preventionPerTier * spec.tier;
      fat += def.fatiguePerTier * spec.tier;
    }
    return {
      medicalLevel: medLv,
      tierName: facilityName('medical', medLv),
      recoveryBonus: Math.min(MAX_RECOVERY_CAP, Number(rec.toFixed(4))),
      preventionPct: Math.min(MAX_PREVENTION_CAP, Number(prev.toFixed(4))),
      fatigueRecoveryBonus: Math.min(0.25, Number(fat.toFixed(4))),
      slotsUsed: Object.keys(st.specialists).length,
      slotsMax: maxSpecialistSlots(medLv),
      tierMax: maxSpecialistTier(medLv),
      monthlyCost: facilityMonthly(clubBase(world, clubId), 'medical', medLv) + specialistsMonthly(world, clubId)
    };
  }

  const SPECIALISTS_1542 = {
    DEFS: SPECIALIST_DEFS,
    TIER_NAMES: SPECIALIST_TIER_NAMES,
    maxSpecialistSlots,
    maxSpecialistTier,
    specialistMonthlyWage,
    specialistsMonthly,
    hireSpecialist,
    fireSpecialist,
    medicalProfile
  };

  /* ============================================================================
   * 4. LECTURA PREVENTIVA DE LESIONES ("En riesgo" — semáforo verde/ámbar/rojo)
   * ========================================================================== */
  function injuryRiskBoard(state, opts = {}) {
    const world = state?.world40 || opts.world;
    const clubId = state?.clubId || opts.clubId;
    if (!world || !clubId) return [];
    const med = medicalProfile(world, clubId);
    const congested = opts.congested ?? detectCongestedSchedule(
      opts.fixtures || world.fixtures || [],
      clubId,
      world.day || 0
    ).congested;
    const medLog = world.r152?.medicalLog || [];
    const care = state?.care || {};
    const condMap = state?.condition || {};
    const people = Object.values(world.people || {}).filter((p) => {
      if (!p) return false;
      if (p.clubId === clubId) return true;
      if (Array.isArray(p.affiliations)) {
        return p.affiliations.some((a) => a && a.clubId === clubId && !a.endDay);
      }
      return false;
    });

    const rows = [];
    for (const p of people) {
      const row = care[p.id] || {};
      const cond = Number.isFinite(condMap[p.id]) ? condMap[p.id] : (Number.isFinite(row.condition) ? row.condition : 88);
      const fatigue = Number.isFinite(row.fatigue) ? row.fatigue : Math.max(0, 100 - cond);
      const age = p.age ?? row.age ?? 25;
      const load = Number.isFinite(row.recentLoad36) ? row.recentLoad36 : 0;
      const histCount = medLog.filter((x) => x && x.playerId === p.id && x.days > 0).length;
      const injured = !!(row.injury && row.injury.days > 0);
      const infiltrated = (row.infiltratedDays || 0) > 0;
      const forced = (row.forcedReturnDays || 0) > 0;

      const tags = [];
      let raw = (100 - cond) * 0.62 + fatigue * 0.34;
      if (load >= 45) {
        raw += Math.min(18, round(load * 0.24));
        tags.push('Carga alta');
      }
      if (congested) {
        raw += 11;
        tags.push('Calendario');
      }
      if (age >= 30) {
        raw += (age - 29) * 3.4;
        tags.push('Veterano');
      }
      if (histCount > 0) {
        raw += Math.min(20, histCount * 7);
        tags.push('Recaída');
      }
      if (infiltrated) {
        raw += 28;
        tags.push('Tope 45′');
      } else if (forced) {
        raw += 24;
        tags.push('Alta forzada');
      }
      if (med.preventionPct < 0.06 && raw >= 36) {
        tags.push('Sin prevención');
      }
      if (p.role === 'GK') raw -= 10;

      // Aplicar prevención real (tope 38%, nunca 0 si hay carga/fatiga)
      const mitigated = injured
        ? 100
        : clamp(round(raw * (1 - med.preventionPct)), 4, 99);

      if (injured) tags.unshift('Baja');

      const level = mitigated >= 62 ? 'rojo' : mitigated >= 38 ? 'ambar' : 'verde';
      const label = injured ? 'Lesionado' : level === 'rojo' ? 'En riesgo' : level === 'ambar' ? 'Carga media' : 'Fresco';

      rows.push({
        playerId: p.id,
        name: p.name,
        role: p.role || 'CM',
        age,
        condition: round(cond),
        score: mitigated,
        rawScore: clamp(round(raw), 0, 100),
        preventionAppliedPct: round(med.preventionPct * 100),
        level,
        label,
        injured,
        tags: tags.slice(0, 3)
      });
    }

    return rows.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  }

  /* ============================================================================
   * 5. DERECHOS DE NOMBRE DEL ESTADIO (caja vs identidad)
   * ========================================================================== */
  const NAMING_BRANDS = Object.freeze({
    local: ['Caja del Norte', 'Cementos del Valle', 'Banco Sierra', 'Aceros del Sur'],
    comercial: ['TelcoNova', 'Aérea Sur', 'Energía Solis', 'Grupo Meridiano'],
    global: ['Vortex Global', 'Apex Cloud', 'Krono Pay', 'Orbita Motors']
  });

  function listNamingOffers(world, clubId, clubName, stadiumBase) {
    const base = clubBase(world, clubId);
    const seed = hashStr(clubId + ':' + Math.floor((world?.day || 0) / 90));
    const stad = stadiumBase || ('Estadio ' + (clubName || clubId));
    const pick = (arr, off) => arr[(seed + off) % arr.length];

    return [
      {
        id: 'naming:local:' + (seed % 997),
        tier: 'local',
        tierLabel: 'Socio regional',
        brand: pick(NAMING_BRANDS.local, 0),
        proposedName: stad + ' ' + pick(NAMING_BRANDS.local, 0),
        monthlyIncome: round(base * 0.0024),
        months: 12,
        fansDelta: -2,
        reputationDelta: 0,
        exitPenalty: round(base * 0.0072),
        note: 'Bajo impacto en la grada.'
      },
      {
        id: 'naming:comercial:' + (seed % 997),
        tier: 'comercial',
        tierLabel: 'Marca nacional',
        brand: pick(NAMING_BRANDS.comercial, 1),
        proposedName: 'Estadio ' + pick(NAMING_BRANDS.comercial, 1),
        monthlyIncome: round(base * 0.0046),
        months: 24,
        fansDelta: -6,
        reputationDelta: 1,
        exitPenalty: round(base * 0.018),
        note: 'Ingreso sólido; genera ruido en la tribuna.'
      },
      {
        id: 'naming:global:' + (seed % 997),
        tier: 'global',
        tierLabel: 'Patrocinio global',
        brand: pick(NAMING_BRANDS.global, 2),
        proposedName: pick(NAMING_BRANDS.global, 2) + ' Arena',
        monthlyIncome: round(base * 0.0075),
        months: 36,
        fansDelta: -11,
        reputationDelta: 2,
        exitPenalty: round(base * 0.036),
        note: 'Máxima caja, pero la afición resiente perder el nombre histórico.'
      }
    ];
  }

  function acceptNamingOffer(world, clubId, offerId, clubName, stadiumBase) {
    const st = getClubState(world, clubId);
    if (st.naming) return { ok: false, msg: 'Ya existe un acuerdo de nombre vigente.' };
    const offers = listNamingOffers(world, clubId, clubName, stadiumBase);
    const chosen = offers.find((o) => o.id === offerId || o.tier === offerId);
    if (!chosen) return { ok: false, msg: 'Oferta no disponible.' };
    const day = Number.isFinite(world.day) ? world.day : 0;
    st.naming = {
      id: chosen.id,
      tier: chosen.tier,
      brand: chosen.brand,
      name: chosen.proposedName,
      originalName: stadiumBase || ('Estadio ' + (clubName || clubId)),
      monthlyIncome: chosen.monthlyIncome,
      exitPenalty: chosen.exitPenalty,
      startDay: day,
      endDay: day + chosen.months * 30,
      lastPaidDay: day
    };
    const fans = adjustFans(world, clubId, chosen.fansDelta);
    // Primer mes adelantado a caja
    postEconomyEvent(world, clubId, 'income', chosen.monthlyIncome, {
      idPrefix: 'naming1542',
      category: 'stadium_naming',
      label: 'Derechos de nombre · ' + chosen.brand
    });
    return {
      ok: true,
      deal: st.naming,
      fans,
      fansDelta: chosen.fansDelta,
      msg: chosen.proposedName + ' firmado. Afición ' + (chosen.fansDelta >= 0 ? '+' : '') + chosen.fansDelta + '.'
    };
  }

  function rejectNamingOffers(world, clubId) {
    const st = getClubState(world, clubId);
    const day = Number.isFinite(world.day) ? world.day : 0;
    if (st.naming) return { ok: false, msg: 'Ya hay un contrato activo.' };
    if (day - st.namingRejectedDay < 90) {
      return { ok: false, msg: 'La postura de identidad ya fue comunicada este trimestre.' };
    }
    st.namingRejectedDay = day;
    const fans = adjustFans(world, clubId, 4);
    return { ok: true, fans, fansDelta: 4, msg: 'Nombre histórico conservado. Afición +4.' };
  }

  function terminateNamingDeal(world, clubId) {
    const st = getClubState(world, clubId);
    if (!st.naming) return { ok: false, msg: 'Sin contrato activo.' };
    const ec = ensureEconomyClub(world, clubId);
    const penalty = st.naming.exitPenalty || 0;
    if ((ec.cash - penalty) < (ec.reserve || 0)) {
      return { ok: false, msg: 'La rescisión compromete la reserva de caja.' };
    }
    postEconomyEvent(world, clubId, 'cost', penalty, {
      idPrefix: 'namingexit1542',
      category: 'stadium_naming_exit',
      label: 'Rescisión derechos de nombre'
    });
    const restored = st.naming.originalName;
    st.naming = null;
    const fans = adjustFans(world, clubId, 3);
    return { ok: true, restored, fans, penalty, msg: restored + ' recuperado. Afición +3.' };
  }

  function stepNaming(world, clubId) {
    const st = getClubState(world, clubId);
    if (!st.naming) return { paid: 0, expired: false };
    const day = Number.isFinite(world.day) ? world.day : 0;
    let paid = 0;
    while (day - st.naming.lastPaidDay >= 30 && st.naming.lastPaidDay + 30 <= st.naming.endDay) {
      st.naming.lastPaidDay += 30;
      postEconomyEvent(world, clubId, 'income', st.naming.monthlyIncome, {
        idPrefix: 'namingm1542',
        category: 'stadium_naming',
        label: 'Derechos de nombre · ' + st.naming.brand
      });
      paid += st.naming.monthlyIncome;
    }
    let expired = false;
    if (day >= st.naming.endDay) {
      st.naming = null;
      expired = true;
    }
    return { paid, expired };
  }

  const STADIUM_NAMING_1542 = {
    listOffers: listNamingOffers,
    acceptOffer: acceptNamingOffer,
    rejectOffers: rejectNamingOffers,
    terminateDeal: terminateNamingDeal,
    stepNaming
  };

  /* ============================================================================
   * 6. TERCERA EQUIPACIÓN (diseñador vivo, recepción de grada, stock y liquidación)
   * ========================================================================== */
  const KIT_PATTERNS = Object.freeze({
    solid: 'Liso',
    sash: 'Banda diagonal',
    split: 'Mitades',
    hoops: 'Franjas horizontales',
    pinstripe: 'Rayas finas'
  });

  const KIT_TIERS = Object.freeze({
    limitada: { id: 'limitada', label: 'Edición limitada', unitsMult: 0.55, priceMult: 1.95, prestigeBonus: 3 },
    estandar: { id: 'estandar', label: 'Tiraje estándar', unitsMult: 1.00, priceMult: 1.65, prestigeBonus: 1 },
    masiva:   { id: 'masiva',   label: 'Tiraje masivo',   unitsMult: 2.10, priceMult: 1.48, prestigeBonus: 0 }
  });

  function evaluateThirdKit(world, clubId, design, context = {}) {
    const st = getClubState(world, clubId);
    const baseHex = design?.base || '#182442';
    const accentHex = design?.accent || '#f5c84c';
    const collarHex = design?.collar || accentHex;
    const pattern = KIT_PATTERNS[design?.pattern] ? design.pattern : 'solid';

    let score = 66;
    const notes = [];

    // 1. Contraste visual
    const ratio = contrastRatio(baseHex, accentHex);
    if (ratio < 1.8) {
      score -= 22;
      notes.push('Poco contraste entre base y acento.');
    } else if (ratio >= 4.2) {
      score += 10;
      notes.push('Contraste limpio en cancha.');
    } else if (ratio >= 2.6) {
      score += 4;
    }

    // 2. Choque con colores del rival clásico
    const rivalColors = context.rivalColors || [];
    let rivalHit = false;
    for (const rc of rivalColors) {
      if (!rc) continue;
      if (colorDistance(baseHex, rc) < 115) {
        rivalHit = true;
        break;
      }
    }
    if (rivalHit) {
      score -= 34;
      notes.push('Usa colores del rival clásico: rechazo en la grada.');
    }

    // 3. Afinidad con colores del club
    const clubColors = context.clubColors || [];
    if (clubColors.length > 0 && !rivalHit) {
      const touchesIdentity = clubColors.some((c) => colorDistance(accentHex, c) < 120 || colorDistance(collarHex, c) < 120);
      if (touchesIdentity) {
        score += 8;
        notes.push('Guiño a los colores del club.');
      }
    }

    // 4. Repetición de diseño reciente
    const repeated = (st.thirdKitHistory || []).some(
      (h) => h.pattern === pattern && colorDistance(h.base, baseHex) < 95
    );
    if (repeated) {
      score -= 14;
      notes.push('Diseño muy parecido a un tiraje reciente.');
    }

    // 5. Patrón atractivo
    if (pattern === 'sash' || pattern === 'pinstripe') score += 4;
    if (pattern === 'hoops' && ratio >= 3.2) score += 3;

    // 6. Pulso de afición / racha
    const fans = clubFans(world, clubId);
    if (fans >= 70) score += 5;
    else if (fans <= 40) score -= 5;
    if (Number.isFinite(context.streak) && context.streak >= 3) score += 5;

    score = clamp(round(score), 5, 98);
    let tone = 'aprobada';
    let headline = 'Buena recepción en la tienda.';
    if (score >= 80) {
      tone = 'furor';
      headline = 'Furor en la grada: la afición agotará el tiraje.';
    } else if (score >= 60) {
      tone = 'aprobada';
      headline = 'Diseño bien recibido por la tribuna.';
    } else if (score >= 42) {
      tone = 'dividida';
      headline = 'Opiniones divididas; dependerá de los resultados.';
    } else {
      tone = 'rechazo';
      headline = rivalHit ? 'Polémica en la grada por los colores del rival.' : 'Rechazo en la afición: riesgo alto de stock estancado.';
    }

    return {
      score,
      tone,
      headline,
      rivalHit,
      repeated,
      contrast: Number(ratio.toFixed(2)),
      notes
    };
  }

  function quoteThirdKit(world, clubId, tierId = 'estandar') {
    const tier = KIT_TIERS[tierId] || KIT_TIERS.estandar;
    const base = clubBase(world, clubId);
    const typical = clamp(round(base / 6000000), 400, 14000);
    const units = Math.max(150, round((typical * 0.16 * tier.unitsMult) / 25) * 25);
    const unitCost = Math.max(5000, round(base * 0.00000075));
    const setup = Math.max(50000, round(base * 0.00014));
    const salePrice = round(unitCost * tier.priceMult);
    const totalCost = setup + unitCost * units;
    const maxRevenue = salePrice * units;
    return {
      tier: tier.id,
      tierLabel: tier.label,
      units,
      unitCost,
      setup,
      salePrice,
      totalCost,
      maxRevenue,
      breakEven: Math.ceil(totalCost / salePrice)
    };
  }

  function launchThirdKit(world, clubId, design, tierId = 'estandar', context = {}) {
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    if (st.thirdKit && st.thirdKit.stock > 0) {
      return { ok: false, msg: 'Aún queda inventario del tiraje actual. Liquídalo o termina de venderlo.' };
    }
    const q = quoteThirdKit(world, clubId, tierId);
    if ((ec.cash - q.totalCost) < (ec.reserve || 0)) {
      return { ok: false, msg: 'La inversión no respeta la reserva de caja.' };
    }
    const evalRes = evaluateThirdKit(world, clubId, design, context);
    const day = Number.isFinite(world.day) ? world.day : 0;

    postEconomyEvent(world, clubId, 'cost', q.totalCost, {
      idPrefix: 'kit3cost1542',
      category: 'third_kit_cost',
      label: 'Producción tercera equipación (' + q.tierLabel + ')'
    });

    const kit = {
      name: String(design?.name || 'Tercera oficial').trim().slice(0, 28),
      base: design?.base || '#182442',
      accent: design?.accent || '#f5c84c',
      collar: design?.collar || design?.accent || '#f5c84c',
      pattern: KIT_PATTERNS[design?.pattern] ? design.pattern : 'solid',
      tier: q.tier,
      units: q.units,
      stock: q.units,
      sold: 0,
      salePrice: q.salePrice,
      revenue: 0,
      cost: q.totalCost,
      reception: evalRes.score,
      tone: evalRes.tone,
      headline: evalRes.headline,
      rivalHit: evalRes.rivalHit,
      launchedDay: day,
      campaignBoost: 0
    };
    st.thirdKit = kit;
    st.thirdKitHistory = [{ base: kit.base, pattern: kit.pattern, day }, ...(st.thirdKitHistory || [])].slice(0, 4);

    // Impacto inmediato en Afición conectada
    let fansDelta = 0;
    if (evalRes.tone === 'furor') fansDelta = 3 + (KIT_TIERS[q.tier]?.prestigeBonus || 0);
    else if (evalRes.tone === 'aprobada') fansDelta = 1;
    else if (evalRes.tone === 'rechazo') fansDelta = evalRes.rivalHit ? -5 : -3;
    if (fansDelta !== 0) adjustFans(world, clubId, fansDelta);

    return { ok: true, kit, evaluation: evalRes, fansDelta, msg: evalRes.headline };
  }

  function stepThirdKitSales(world, clubId, opts = {}) {
    const st = getClubState(world, clubId);
    const kit = st.thirdKit;
    if (!kit || kit.stock <= 0) return { sold: 0, revenue: 0, stock: 0 };
    const winBoost = opts.won ? 1.25 : opts.lost ? 0.78 : 1.0;
    const receptionFactor = clamp(kit.reception / 70, 0.18, 1.55);
    const campFactor = 1 + (kit.campaignBoost || 0);
    const baseRate = kit.tier === 'limitada' ? 0.24 : kit.tier === 'masiva' ? 0.10 : 0.16;
    const qty = Math.min(kit.stock, Math.max(1, round(kit.units * baseRate * receptionFactor * winBoost * campFactor)));
    const revenue = qty * kit.salePrice;
    kit.stock -= qty;
    kit.sold += qty;
    kit.revenue += revenue;
    kit.campaignBoost = Math.max(0, (kit.campaignBoost || 0) - 0.15);

    postEconomyEvent(world, clubId, 'income', revenue, {
      idPrefix: 'kit3sale1542',
      category: 'third_kit_sales',
      label: 'Ventas tercera equipación (' + qty + ' u.)'
    });
    return { sold: qty, revenue, stock: kit.stock };
  }

  function liquidateThirdKit(world, clubId) {
    const st = getClubState(world, clubId);
    const kit = st.thirdKit;
    if (!kit || kit.stock <= 0) return { ok: false, msg: 'No hay inventario pendiente.' };
    const clearancePrice = round(kit.salePrice * 0.55);
    const revenue = kit.stock * clearancePrice;
    const cleared = kit.stock;
    kit.sold += cleared;
    kit.stock = 0;
    kit.revenue += revenue;
    postEconomyEvent(world, clubId, 'income', revenue, {
      idPrefix: 'kit3liq1542',
      category: 'third_kit_clearance',
      label: 'Liquidación tercera equipación (' + cleared + ' u.)'
    });
    // Liquidar stock estancado frena el desgaste pero da un pequeño ajuste si fue masivo con rechazo
    const fansDelta = kit.tone === 'rechazo' ? 1 : -1;
    adjustFans(world, clubId, fansDelta);
    return { ok: true, cleared, revenue, fansDelta, msg: 'Stock liquidado (' + cleared + ' u.).' };
  }

  function campaignThirdKit(world, clubId) {
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    const kit = st.thirdKit;
    if (!kit || kit.stock <= 0) return { ok: false, msg: 'Sin tiraje activo para promocionar.' };
    const cost = Math.max(50000, round(clubBase(world, clubId) * 0.0012));
    if ((ec.cash - cost) < (ec.reserve || 0)) {
      return { ok: false, msg: 'Sin margen sobre la reserva para campaña.' };
    }
    postEconomyEvent(world, clubId, 'cost', cost, {
      idPrefix: 'kit3camp1542',
      category: 'third_kit_campaign',
      label: 'Campaña tercera equipación'
    });
    kit.campaignBoost = Math.min(0.60, (kit.campaignBoost || 0) + 0.35);
    const fans = adjustFans(world, clubId, 2);
    return { ok: true, cost, fans, msg: 'Campaña activa. Afición +2.' };
  }

  const THIRD_KIT_1542 = {
    PATTERNS: KIT_PATTERNS,
    TIERS: KIT_TIERS,
    evaluateDesign: evaluateThirdKit,
    quote: quoteThirdKit,
    launch: launchThirdKit,
    stepSales: stepThirdKitSales,
    liquidate: liquidateThirdKit,
    campaign: campaignThirdKit
  };

  /* ============================================================================
   * 7. AGENTS_1542 (16 agencias deterministas, cobro REAL, reputación y efecto dominó)
   * ========================================================================== */
  const AGENT_ARCHETYPES = Object.freeze({
    leal:        { id: 'leal',        label: 'Agente leal',        wageMult: 0.96, patience: 4, commPct: 3.0 },
    equilibrado: { id: 'equilibrado', label: 'Agente equilibrado', wageMult: 1.00, patience: 3, commPct: 4.5 },
    ambicioso:   { id: 'ambicioso',   label: 'Agente ambicioso',   wageMult: 1.07, patience: 3, commPct: 6.0 },
    duro:        { id: 'duro',        label: 'Agente duro',        wageMult: 1.12, patience: 2, commPct: 7.0 }
  });

  // 16 agencias ficticias deterministas (4 cantera, 4 local, 4 internacional, 4 élite)
  const AGENCIES_16 = Object.freeze([
    // Cantera (4)
    { id: 'ag-cantera-1', name: 'Forja Juvenil',        tier: 'cantera',       archetype: 'leal',        region: 'MX' },
    { id: 'ag-cantera-2', name: 'Semillero del Sur',    tier: 'cantera',       archetype: 'leal',        region: 'LATAM' },
    { id: 'ag-cantera-3', name: 'Taller 19',            tier: 'cantera',       archetype: 'equilibrado', region: 'EU' },
    { id: 'ag-cantera-4', name: 'Impulso Base',         tier: 'cantera',       archetype: 'equilibrado', region: 'MX' },
    // Local (4)
    { id: 'ag-local-1',   name: 'Puente Deportivo',     tier: 'local',         archetype: 'leal',        region: 'MX' },
    { id: 'ag-local-2',   name: 'Criterio Fútbol',      tier: 'local',         archetype: 'equilibrado', region: 'MX' },
    { id: 'ag-local-3',   name: 'Norte Representación', tier: 'local',         archetype: 'equilibrado', region: 'MX' },
    { id: 'ag-local-4',   name: 'Banda Derecha Sports', tier: 'local',         archetype: 'ambicioso',   region: 'LATAM' },
    // Internacional (4)
    { id: 'ag-intl-1',    name: 'Meridiano Pro',        tier: 'internacional', archetype: 'equilibrado', region: 'EU' },
    { id: 'ag-intl-2',    name: 'Atlántico Gestión',    tier: 'internacional', archetype: 'ambicioso',   region: 'EU' },
    { id: 'ag-intl-3',    name: 'Horizonte XI',         tier: 'internacional', archetype: 'ambicioso',   region: 'GLOBAL' },
    { id: 'ag-intl-4',    name: 'Vértice Football',     tier: 'internacional', archetype: 'duro',        region: 'EU' },
    // Élite (4)
    { id: 'ag-elite-1',   name: 'Cúspide Mundial',       tier: 'elite',         archetype: 'ambicioso',   region: 'GLOBAL' },
    { id: 'ag-elite-2',   name: 'Bastión Élite',        tier: 'elite',         archetype: 'duro',        region: 'GLOBAL' },
    { id: 'ag-elite-3',   name: 'Sovereign Eleven',     tier: 'elite',         archetype: 'duro',        region: 'EU' },
    { id: 'ag-elite-4',   name: 'Cumbre Global Sports', tier: 'elite',         archetype: 'duro',        region: 'GLOBAL' }
  ]);

  function agencyById(agencyId) {
    return AGENCIES_16.find((a) => a.id === agencyId) || AGENCIES_16[5];
  }

  function agencyForPlayer(player) {
    if (!player) return AGENCIES_16[5];
    const ovr = player.ovr ?? 68;
    const age = player.age ?? 25;
    const amb = player.ambition ?? 55;
    let pool;
    if (ovr >= 80 || (ovr >= 77 && amb >= 70)) {
      pool = AGENCIES_16.filter((a) => a.tier === 'elite');
    } else if (age <= 20 && ovr < 73) {
      pool = AGENCIES_16.filter((a) => a.tier === 'cantera');
    } else if (ovr >= 73 || amb >= 68) {
      pool = AGENCIES_16.filter((a) => a.tier === 'internacional');
    } else {
      pool = AGENCIES_16.filter((a) => a.tier === 'local');
    }
    const idx = hashStr(player.id || player.name) % pool.length;
    const ag = pool[idx];
    const arch = AGENT_ARCHETYPES[ag.archetype];
    return { ...ag, ...arch, agencyId: ag.id, agencyName: ag.name };
  }

  function rosterForAgency(world, agencyId) {
    const out = [];
    for (const p of Object.values(world?.people || {})) {
      if (!p) continue;
      if (agencyForPlayer(p).agencyId === agencyId) out.push(p);
    }
    return out;
  }

  function getAgencyReputation(world, clubId, agencyId) {
    const st = getClubState(world, clubId);
    const rep = st?.agencyRep?.[agencyId];
    return Number.isFinite(rep) ? rep : 55;
  }

  function adjustAgencyReputation(world, clubId, agencyId, delta) {
    const st = getClubState(world, clubId);
    if (!st) return 55;
    const next = clamp(round(getAgencyReputation(world, clubId, agencyId) + delta), 5, 100);
    if (next === 55) delete st.agencyRep[agencyId];
    else st.agencyRep[agencyId] = next;
    return next;
  }

  function agencyModifiers(world, clubId, agencyId) {
    const ag = agencyById(agencyId);
    const arch = AGENT_ARCHETYPES[ag.archetype];
    const rep = getAgencyReputation(world, clubId, agencyId);
    let wageAdj = 0;
    let patienceAdj = 0;
    let commAdj = 0;
    let relation = 'neutral';
    if (rep >= 75) {
      relation = 'aliada';
      wageAdj = -0.04;
      patienceAdj = 1;
      commAdj = -0.8;
    } else if (rep <= 35) {
      relation = 'tensa';
      wageAdj = 0.07;
      patienceAdj = -1;
      commAdj = 1.5;
    }
    return {
      agencyId: ag.id,
      agencyName: ag.name,
      archetype: arch.id,
      reputation: rep,
      relation,
      wageMult: Number((arch.wageMult + wageAdj).toFixed(3)),
      patience: Math.max(1, arch.patience + patienceAdj),
      commPct: Math.max(1.5, Number((arch.commPct + commAdj).toFixed(2)))
    };
  }

  function initialPatience(world, clubId, player) {
    const ag = agencyForPlayer(player);
    return agencyModifiers(world, clubId, ag.agencyId).patience;
  }

  function computeCommission(amountBase, commPct) {
    if (!Number.isFinite(amountBase) || amountBase <= 0) return 0;
    return Math.max(10000, round(amountBase * (commPct / 100)));
  }

  function negotiationTerms(world, clubId, player, baseWage, offer = {}) {
    const ag = agencyForPlayer(player);
    const mods = agencyModifiers(world, clubId, ag.agencyId);
    let mult = mods.wageMult;
    let commPct = mods.commPct;

    // Trueques de negociación: rol superior, cláusula menor, % de futura venta
    if (offer.roleUpgrade) {
      mult -= 0.05;
      commPct = Math.max(1.5, commPct - 0.6);
    }
    if (offer.lowerClause && (ag.archetype === 'ambicioso' || ag.archetype === 'duro')) {
      mult -= 0.04;
    }
    if (Number.isFinite(offer.sellOnPct) && offer.sellOnPct >= 10) {
      mult -= Math.min(0.05, offer.sellOnPct * 0.0025);
    }

    const requiredWage = Math.max(1000, round(baseWage * mult));
    const commBase = offer.upfrontFee > 0 ? offer.upfrontFee : requiredWage * 12;
    const commission = computeCommission(commBase, commPct);

    return {
      agencyId: ag.agencyId,
      agencyName: ag.agencyName,
      archetype: ag.archetype,
      reputation: mods.reputation,
      relation: mods.relation,
      wageMult: Number(mult.toFixed(3)),
      patience: mods.patience,
      commPct: Number(commPct.toFixed(2)),
      requiredWage,
      commission
    };
  }

  function chargeAgentCommission(world, clubId, amount, meta = {}) {
    const ec = ensureEconomyClub(world, clubId);
    const amt = Math.max(0, round(amount));
    if (!ec || amt <= 0) return { ok: true, charged: 0, cash: ec?.cash || 0 };
    if (!meta.ignoreReserve && (ec.cash - amt) < (ec.reserve || 0)) {
      return {
        ok: false,
        charged: 0,
        cash: ec.cash,
        msg: 'La comisión de agente supera la caja libre sobre la reserva.'
      };
    }
    const ev = postEconomyEvent(world, clubId, 'cost', amt, {
      idPrefix: 'agcomm1542',
      category: 'agent_commission',
      label: 'Comisión de agente' + (meta.agencyName ? ' · ' + meta.agencyName : '')
    });
    const st = getClubState(world, clubId);
    st.finance.commissionsMonth = round((st.finance.commissionsMonth || 0) + amt);
    return { ok: true, charged: amt, cash: ec.cash, event: ev };
  }

  function onPromiseOutcome(world, clubId, player, fulfilled) {
    const ag = agencyForPlayer(player);
    const delta = fulfilled ? 8 : -14;
    const rep = adjustAgencyReputation(world, clubId, ag.agencyId, delta);
    return { agencyId: ag.agencyId, agencyName: ag.agencyName, delta, reputation: rep };
  }

  function onBrokenTable(world, clubId, player) {
    const ag = agencyForPlayer(player);
    const rep = adjustAgencyReputation(world, clubId, ag.agencyId, -10);
    return { agencyId: ag.agencyId, agencyName: ag.agencyName, delta: -10, reputation: rep };
  }

  const AGENTS_1542 = {
    ARCHETYPES: AGENT_ARCHETYPES,
    AGENCIES: AGENCIES_16,
    agencyById,
    agencyForPlayer,
    rosterForAgency,
    getAgencyReputation,
    adjustAgencyReputation,
    agencyModifiers,
    initialPatience,
    computeCommission,
    negotiationTerms,
    chargeAgentCommission,
    onPromiseOutcome,
    onBrokenTable
  };

  /* ============================================================================
   * 8. EVENTS_1542 (Eventos inesperados breves en el teléfono, anti-spam)
   * ========================================================================== */
  const EVENT_GLOBAL_COOLDOWN = 10;
  const EVENT_TYPE_COOLDOWN = 35;

  const EVENT_TEMPLATES = Object.freeze([
    {
      id: 'fifa_knock',
      sender: 'doctor',
      title: 'Molestia en fecha FIFA',
      body: (ctx) => ctx.playerName + ' regresa de selección con sobrecarga muscular.',
      check: (ctx) => !!ctx.player,
      choices: [
        { id: 'rest', label: 'Dar descanso', tone: 'safe', effect: { daysOff: 5, morale: 2 } },
        { id: 'push', label: 'Incluirlo ya', tone: 'risk', effect: { riskBoost: 25, morale: -2 } }
      ]
    },
    {
      id: 'flash_offer',
      sender: 'assistant',
      title: 'Oferta relámpago',
      body: (ctx) => 'Un club externo propone un pago inmediato por cesión comercial de ' + ctx.playerName + '.',
      check: (ctx) => !!ctx.player && ctx.cashBonus > 0,
      choices: [
        { id: 'accept', label: 'Aceptar', tone: 'cash', effect: { cashMult: 1, fans: -2 } },
        { id: 'reject', label: 'Rechazar', tone: 'identity', effect: { fans: 2 } }
      ]
    },
    {
      id: 'board_pressure',
      sender: 'board',
      title: 'Presión de la directiva',
      body: () => 'La junta pide frenar el gasto mensual este trimestre.',
      check: (ctx) => ctx.highMonthly === true,
      choices: [
        { id: 'commit', label: 'Ajustar gasto', tone: 'safe', effect: { fans: 0, boardTrust: 5 } },
        { id: 'defend', label: 'Mantener plan', tone: 'risk', effect: { fans: 2, boardTrust: -4 } }
      ]
    },
    {
      id: 'promise_risk',
      sender: 'agent',
      title: 'Promesa en riesgo',
      body: (ctx) => 'El agente de ' + ctx.playerName + ' reclama minutos para cumplir el rol pactado.',
      check: (ctx) => !!ctx.promisePlayer,
      choices: [
        { id: 'assure', label: 'Ratificar rol', tone: 'safe', effect: { agencyRep: 4, morale: 3 } },
        { id: 'firm', label: 'Mantener criterio', tone: 'risk', effect: { agencyRep: -6, morale: -3 } }
      ]
    },
    {
      id: 'locker_clash',
      sender: 'assistant',
      title: 'Roce en el vestuario',
      body: (ctx) => 'Discusión en el entrenamiento alrededor de ' + ctx.playerName + '.',
      check: (ctx) => !!ctx.player,
      choices: [
        { id: 'mediate', label: 'Mediar', tone: 'safe', effect: { morale: 3 } },
        { id: 'fine', label: 'Multar', tone: 'firm', effect: { cashFine: true, morale: -2 } }
      ]
    },
    {
      id: 'third_kit_buzz',
      sender: 'marketing',
      title: 'Debate por la tercera',
      body: (ctx) => ctx.kitHeadline || 'La tercera equipación divide comentarios en redes.',
      check: (ctx) => !!ctx.hasThirdKit,
      choices: [
        { id: 'promote', label: 'Impulsar venta', tone: 'cash', effect: { fans: 2, kitBoost: 0.25 } },
        { id: 'ignore', label: 'Mantener silencio', tone: 'safe', effect: { fans: 0 } }
      ]
    },
    {
      id: 'sponsor_clause',
      sender: 'board',
      title: 'Bono de patrocinador',
      body: () => 'El patrocinador principal ofrece un bono extra por asistencia en el próximo partido.',
      check: () => true,
      choices: [
        { id: 'accept', label: 'Aceptar', tone: 'cash', effect: { cashMult: 0.6, fans: 1 } },
        { id: 'decline', label: 'Rechazar', tone: 'safe', effect: { fans: 1 } }
      ]
    }
  ]);

  function pickUnexpectedEvent(world, clubId, ctx = {}) {
    const st = getClubState(world, clubId);
    const day = Number.isFinite(world.day) ? world.day : 0;
    if (st.events.active) return null;
    if (day - st.events.lastDay < EVENT_GLOBAL_COOLDOWN) return null;

    const base = clubBase(world, clubId);
    const enriched = {
      ...ctx,
      playerName: ctx.player?.name || 'un titular',
      cashBonus: round(base * 0.0035),
      hasThirdKit: !!(st.thirdKit && st.thirdKit.stock > 0),
      kitHeadline: st.thirdKit?.headline || ''
    };

    const eligible = EVENT_TEMPLATES.filter((t) => {
      const last = st.events.byType[t.id] ?? -999;
      if (day - last < EVENT_TYPE_COOLDOWN) return false;
      return t.check(enriched);
    });
    if (eligible.length === 0) return null;

    const chosen = eligible[hashStr(clubId + ':' + day) % eligible.length];
    const instance = {
      id: chosen.id + ':' + day,
      type: chosen.id,
      sender: chosen.sender,
      day,
      title: chosen.title,
      body: chosen.body(enriched),
      playerId: ctx.player?.id || ctx.promisePlayer?.id || null,
      cashAmount: enriched.cashBonus,
      choices: chosen.choices.map((c) => ({ id: c.id, label: c.label, tone: c.tone }))
    };
    st.events.active = instance;
    st.events.lastDay = day;
    st.events.byType[chosen.id] = day;
    return instance;
  }

  function resolveUnexpectedEvent(world, clubId, choiceId) {
    const st = getClubState(world, clubId);
    const active = st.events.active;
    if (!active) return { ok: false, msg: 'Sin evento pendiente.' };
    const tpl = EVENT_TEMPLATES.find((t) => t.id === active.type);
    const choice = tpl?.choices.find((c) => c.id === choiceId);
    if (!choice) return { ok: false, msg: 'Opción no válida.' };

    const eff = choice.effect || {};
    const applied = {};
    if (eff.fans) {
      applied.fans = adjustFans(world, clubId, eff.fans);
      applied.fansDelta = eff.fans;
    }
    if (eff.cashMult && active.cashAmount > 0) {
      const amt = round(active.cashAmount * eff.cashMult);
      postEconomyEvent(world, clubId, 'bonus', amt, {
        idPrefix: 'ev1542',
        category: 'event_bonus',
        label: active.title
      });
      applied.cashDelta = amt;
    }
    if (eff.cashFine) {
      const amt = Math.max(25000, round(clubBase(world, clubId) * 0.0004));
      postEconomyEvent(world, clubId, 'income', amt, {
        idPrefix: 'evfine1542',
        category: 'event_fine',
        label: 'Multa interna'
      });
      applied.cashDelta = amt;
    }
    if (eff.kitBoost && st.thirdKit) {
      st.thirdKit.campaignBoost = Math.min(0.6, (st.thirdKit.campaignBoost || 0) + eff.kitBoost);
      applied.kitBoost = eff.kitBoost;
    }
    if (eff.agencyRep && active.playerId && world.people?.[active.playerId]) {
      const ag = agencyForPlayer(world.people[active.playerId]);
      applied.agencyRep = adjustAgencyReputation(world, clubId, ag.agencyId, eff.agencyRep);
    }
    if (eff.morale) applied.moraleDelta = eff.morale;
    if (eff.daysOff) applied.daysOff = eff.daysOff;
    if (eff.riskBoost) applied.riskBoost = eff.riskBoost;

    st.events.active = null;
    return { ok: true, type: active.type, choiceId, applied, msg: choice.label + ' aplicado.' };
  }

  const EVENTS_1542 = {
    GLOBAL_COOLDOWN: EVENT_GLOBAL_COOLDOWN,
    TYPE_COOLDOWN: EVENT_TYPE_COOLDOWN,
    TEMPLATES: EVENT_TEMPLATES,
    pick: pickUnexpectedEvent,
    resolve: resolveUnexpectedEvent
  };

  /* ============================================================================
   * 9. FINANCE_1542 (Giras, primas puntuales y desglose Variable vs Fijo)
   * ========================================================================== */
  const TOUR_TIERS = Object.freeze({
    regional:      { id: 'regional',      label: 'Gira regional',      costFactor: 0.0022, revFactor: 0.0046, fans: 2, fatigue: 6 },
    internacional: { id: 'internacional', label: 'Gira internacional', costFactor: 0.0050, revFactor: 0.0110, fans: 4, fatigue: 12 },
    global:        { id: 'global',        label: 'Gira global',        costFactor: 0.0095, revFactor: 0.0215, fans: 6, fatigue: 18 }
  });

  const BONUS_TIERS = Object.freeze({
    ligero:  { id: 'ligero',  label: 'Prima de jornada', costFactor: 0.0012, morale: 3 },
    clasico: { id: 'clasico', label: 'Prima de clásico', costFactor: 0.0028, morale: 6 },
    final:   { id: 'final',   label: 'Prima de título',  costFactor: 0.0052, morale: 10 }
  });

  function schedulePreseasonTour(world, clubId, tierId = 'regional') {
    const tier = TOUR_TIERS[tierId] || TOUR_TIERS.regional;
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    const base = clubBase(world, clubId);
    const cost = round(base * tier.costFactor);
    const revenue = round(base * tier.revFactor);
    if ((ec.cash - cost) < (ec.reserve || 0)) {
      return { ok: false, msg: 'Sin margen sobre la reserva para organizar la gira.' };
    }
    postEconomyEvent(world, clubId, 'cost', cost, {
      idPrefix: 'tourcost1542',
      category: 'preseason_tour_cost',
      label: tier.label + ' (logística)'
    });
    postEconomyEvent(world, clubId, 'income', revenue, {
      idPrefix: 'tourrev1542',
      category: 'preseason_tour_income',
      label: tier.label + ' (taquilla y derechos)'
    });
    const fans = adjustFans(world, clubId, tier.fans);
    st.finance.tourMonth = round((st.finance.tourMonth || 0) + (revenue - cost));
    st.finance.tours = [{ tier: tier.id, day: world.day || 0, net: revenue - cost }, ...(st.finance.tours || [])].slice(0, 4);
    return { ok: true, tier: tier.id, cost, revenue, net: revenue - cost, fans, fatigue: tier.fatigue, msg: tier.label + ' completada.' };
  }

  function grantMatchBonus(world, clubId, tierId = 'clasico', matchLabel = '') {
    const tier = BONUS_TIERS[tierId] || BONUS_TIERS.clasico;
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    const base = clubBase(world, clubId);
    const cost = round(base * tier.costFactor);
    if ((ec.cash - cost) < (ec.reserve || 0)) {
      return { ok: false, msg: 'La prima compromete la reserva de caja.' };
    }
    postEconomyEvent(world, clubId, 'cost', cost, {
      idPrefix: 'bonus1542',
      category: 'match_bonus',
      label: tier.label + (matchLabel ? ' · ' + matchLabel : '')
    });
    st.finance.bonusMonth = round((st.finance.bonusMonth || 0) + cost);
    st.finance.bonuses = [{ tier: tier.id, day: world.day || 0, cost }, ...(st.finance.bonuses || [])].slice(0, 6);
    return { ok: true, tier: tier.id, cost, morale: tier.morale, msg: tier.label + ' aprobada (+' + tier.morale + ' moral).' };
  }

  function monthlyBreakdown(world, clubId, opts = {}) {
    const st = getClubState(world, clubId);
    const ec = ensureEconomyClub(world, clubId);
    const facMonthly = totalFacilityMonthly(world, clubId);
    const specMonthly = specialistsMonthly(world, clubId);
    const payrollMonthly = Number.isFinite(opts.payrollMonthly) ? opts.payrollMonthly : 0;
    const commissions = st.finance.commissionsMonth || 0;
    const bonuses = st.finance.bonusMonth || 0;

    const namingMonthly = st.naming ? st.naming.monthlyIncome : 0;
    const thirdKitRevenue = st.thirdKit ? st.thirdKit.revenue : 0;
    const tourNet = st.finance.tourMonth || 0;
    const gateMonthly = Number.isFinite(opts.gateMonthly) ? opts.gateMonthly : 0;

    const fixedOut = facMonthly + specMonthly + payrollMonthly;
    const variableOut = commissions + bonuses;
    const variableIn = namingMonthly + thirdKitRevenue + Math.max(0, tourNet) + gateMonthly;
    const netMonthly = variableIn - (fixedOut + variableOut);
    const projected6mCash = ec.cash + netMonthly * 6;
    const reserveAlert = projected6mCash < (ec.reserve || 0);

    return {
      cash: ec.cash,
      reserve: ec.reserve || 0,
      headroom: ec.cash - (ec.reserve || 0),
      fixed: {
        facilities: facMonthly,
        specialists: specMonthly,
        payroll: payrollMonthly,
        total: fixedOut
      },
      variable: {
        naming: namingMonthly,
        thirdKit: thirdKitRevenue,
        tours: tourNet,
        gate: gateMonthly,
        commissions,
        bonuses,
        incomeTotal: variableIn,
        expenseTotal: variableOut
      },
      netMonthly,
      projected6mCash,
      reserveAlert,
      alertText: reserveAlert ? 'El mantenimiento y los costos fijos amenazan la reserva de 6 meses.' : ''
    };
  }

  const FINANCE_1542 = {
    TOUR_TIERS,
    BONUS_TIERS,
    schedulePreseasonTour,
    grantMatchBonus,
    monthlyBreakdown
  };

  /* ============================================================================
   * 10. CORE_HELPERS_1542 (Calendario comprimido, suspensiones, trofeos, anti-choque)
   * ========================================================================== */
  function detectCongestedSchedule(fixtures, clubId, currentDay) {
    const day = Number.isFinite(currentDay) ? currentDay : 0;
    const windowEnd = day + 7;
    const upcoming = (fixtures || []).filter((f) => {
      if (!f || (f.home !== clubId && f.away !== clubId)) return false;
      const d = Number.isFinite(f.day) ? f.day : -1;
      return d >= day && d <= windowEnd;
    });
    const comps = Array.from(new Set(upcoming.map((f) => f.competition || f.tournamentId || 'liga')));
    const congested = upcoming.length >= 3 || (upcoming.length >= 2 && comps.length >= 2);
    return {
      congested,
      countIn7Days: upcoming.length,
      competitions: comps,
      warning: congested ? 'Calendario comprimido: ' + upcoming.length + ' partidos en 7 días.' : ''
    };
  }

  function suspensionOverlay(players, bans = [], setPieces = {}) {
    const banMap = new Map();
    for (const b of bans || []) {
      if (!b || !b.playerId) continue;
      const rem = Number.isFinite(b.remaining) ? b.remaining : (b.matches || 0);
      if (rem > 0) {
        banMap.set(b.playerId, {
          remaining: rem,
          reason: b.reason || (b.yellows >= 5 ? '5 amarillas' : 'Roja')
        });
      }
    }

    const roster = (players || []).map((p) => {
      const ban = banMap.get(p.id);
      return {
        ...p,
        suspended: !!ban,
        blocked: !!ban,
        suspensionReason: ban ? ban.reason : '',
        suspensionRemaining: ban ? ban.remaining : 0
      };
    });

    const available = roster.filter((p) => !p.suspended && !p.injured);
    const bestFor = (stat) => {
      const sorted = available.slice().sort((a, b) => ((b[stat] ?? b.ovr ?? 60) - (a[stat] ?? a.ovr ?? 60)));
      return sorted[0]?.id || null;
    };

    const resolvedSetPieces = { ...setPieces };
    const replacements = [];
    for (const [slot, stat] of [['penalties', 'finishing'], ['freeKicks', 'passing'], ['corners', 'passing']]) {
      const currentId = resolvedSetPieces[slot];
      if (currentId && banMap.has(currentId)) {
        const nextId = bestFor(stat);
        resolvedSetPieces[slot] = nextId;
        replacements.push({ slot, replaced: currentId, assigned: nextId });
      }
    }

    return { roster, setPieces: resolvedSetPieces, replacements };
  }

  function syncTrophyRoom(world, clubId, titles = []) {
    const st = getClubState(world, clubId);
    const existing = new Map((st.trophies || []).map((t) => [t.key, t]));
    let added = 0;
    for (const t of titles || []) {
      if (!t || !t.competition) continue;
      const season = t.season || 1;
      const key = String(t.key || (t.competition + ':' + season));
      if (!existing.has(key)) {
        existing.set(key, {
          key,
          competition: t.competition,
          label: t.label || t.competition,
          season,
          day: Number.isFinite(t.day) ? t.day : (world.day || 0)
        });
        added++;
      }
    }
    st.trophies = Array.from(existing.values()).sort((a, b) => b.season - a.season || b.day - a.day);
    return { total: st.trophies.length, added, trophies: st.trophies };
  }

  // Selector anti-choque unificado (liga, copa, Liguilla, Champions, Mundial)
  // Soporta kits { id: 'home'|'away'|'third', shirt, shorts, socks, pattern, accent }
  const KIT_CONFLICT_THRESHOLD = 1.95;

  function normalizeKitList(club, customThird) {
    const base = Array.isArray(club?.kits) && club.kits.length
      ? club.kits.slice()
      : [
          { id: 'home', shirt: club?.colors?.[0] || '#1c4d8c', accent: club?.colors?.[1] || '#ffffff', pattern: 'solid' },
          { id: 'away', shirt: club?.colors?.[1] || '#f2f4f8', accent: club?.colors?.[0] || '#1c4d8c', pattern: 'solid' }
        ];
    if (customThird && customThird.base) {
      const idx = base.findIndex((k) => k.id === 'third');
      const thirdObj = {
        id: 'third',
        shirt: customThird.base,
        accent: customThird.accent || '#ffffff',
        collar: customThird.collar || customThird.accent || '#ffffff',
        pattern: customThird.pattern || 'solid',
        custom: true
      };
      if (idx >= 0) base[idx] = thirdObj;
      else base.push(thirdObj);
    }
    return base.map((k) => ({
      ...k,
      ink: k.ink || pickInk(k.shirt),
      shorts: k.shorts || k.shirt,
      socks: k.socks || k.shirt
    }));
  }

  function resolveMatchKits(homeClub, awayClub, opts = {}) {
    const homeList = normalizeKitList(homeClub, opts.homeThird);
    const awayList = normalizeKitList(awayClub, opts.awayThird);
    const prefHome = opts.preferHome || 'home';
    const prefAway = opts.preferAway || 'home'; // El visitante también intenta su local si no choca; si choca pasa a visitante/tercera

    const orderBy = (list, pref) => {
      const first = list.find((k) => k.id === pref);
      return first ? [first, ...list.filter((k) => k.id !== pref)] : list;
    };

    const hOrdered = orderBy(homeList, prefHome);
    const aOrdered = orderBy(awayList, prefAway);

    let best = null;
    for (const H of hOrdered) {
      for (const A of aOrdered) {
        const cr = contrastRatio(H.shirt, A.shirt);
        const dist = colorDistance(H.shirt, A.shirt);
        const conflict = cr < KIT_CONFLICT_THRESHOLD && dist < 170;
        const prefScore = (H.id === prefHome ? 4 : 0) + (A.id === prefAway ? 2 : A.id === 'away' ? 1.5 : 1);
        const score = (conflict ? -100 : 0) + prefScore + Math.min(cr, 8) * 0.6;
        if (!best || score > best.score) {
          best = { home: H, away: A, contrast: Number(cr.toFixed(2)), distance: round(dist), conflict, score };
        }
      }
    }

    // Respaldo extremo si ambos clubes solo tenían colores idénticos
    if (best.conflict) {
      const fallbackShirt = contrastRatio(best.home.shirt, '#f4f6fa') >= contrastRatio(best.home.shirt, '#131826')
        ? '#f4f6fa'
        : '#131826';
      best.away = {
        ...best.away,
        id: 'away-fallback',
        shirt: fallbackShirt,
        shorts: fallbackShirt,
        socks: fallbackShirt,
        ink: pickInk(fallbackShirt),
        fallback: true
      };
      best.contrast = Number(contrastRatio(best.home.shirt, best.away.shirt).toFixed(2));
      best.conflict = false;
    }

    return {
      home: best.home,
      away: best.away,
      contrast: best.contrast,
      switchedAway: best.away.id !== prefAway,
      switchedHome: best.home.id !== prefHome,
      conflict: best.conflict
    };
  }

  const CORE_HELPERS_1542 = {
    detectCongestedSchedule,
    suspensionOverlay,
    syncTrophyRoom,
    resolveMatchKits
  };

  /* ============================================================================
   * 11. SERIALIZACIÓN ULTRA COMPACTA (< 15 KB por club)
   * ========================================================================== */
  function serializeClubDelta(world, clubId) {
    const st = getClubState(world, clubId);
    return JSON.stringify(st);
  }

  function hydrateClubDelta(world, clubId, rawJson) {
    if (!world || !clubId || !rawJson) return null;
    const parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
    world.ct1542 = world.ct1542 || {};
    world.ct1542[clubId] = { ...getClubState({ ct1542: {} }, clubId), ...parsed };
    return world.ct1542[clubId];
  }

  return {
    VERSION,
    STORAGE_KEYS,
    STORAGE_ADAPTER,
    createStorageAdapter,
    FACILITIES_1542,
    SPECIALISTS_1542,
    injuryRiskBoard,
    STADIUM_NAMING_1542,
    THIRD_KIT_1542,
    AGENTS_1542,
    EVENTS_1542,
    FINANCE_1542,
    CORE_HELPERS_1542,
    getClubState,
    serializeClubDelta,
    hydrateClubDelta,
    utils: { contrastRatio, colorDistance, pickInk, hashStr }
  };
});
