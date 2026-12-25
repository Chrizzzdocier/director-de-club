/* R5 management presentation only. Native handlers, records and data stay in the motor. */
(() => {
  'use strict';
  const host=document.querySelector('#host04');
  if(!host)return;
  const copy={
    squad:['01','Mi equipo','El once de la jornada','Once, banquillo y desarrollo individual.','My team','The matchday squad','Lineup, bench and individual development.'],
    market:['02','Mercado','La mesa de fichajes','Compara perfiles; las ofertas siguen su curso en la ventana.','Market','Transfer desk','Compare profiles; offers follow the transfer window.'],
    finance:['03','El club por dentro','Proyecto deportivo','El presupuesto sostiene los fichajes y el trabajo diario.','Club operations','The sporting project','Your budget supports transfers and day-to-day operations.'],
    competitions:['04','La jornada','Competiciones','Sigue la tabla y el camino de tu club en el calendario.','Matchday','Competitions','Follow the standings and your club’s fixtures.'],
    inbox:['05','Correspondencia','Buzón','Mensajes, ofertas y avisos dirigidos a tu club.','Correspondence','Inbox','Messages, offers and alerts for your club.'],
    tribuna:['06','Edición del club','Prensa y noticias','Crónicas y reacciones registradas durante la carrera.','Club edition','Press and news','Recorded reports and reactions from your career.'],
    stats:['07','Análisis','Rendimiento','Consulta los registros deportivos de la temporada.','Analysis','Performance','Review your season records.'],
    academy:['08','Desarrollo','Cantera','Observa potencial y prepara a los que vienen.','Development','Academy','Scout potential and look ahead to the next generation.']
  };
  const defs=[
    ['sponsor','Patrocinios','Sponsorships','.finance78-sponsors'],
    ['build','Instalaciones','Facilities','.club79 details:has(button[data-club79=build])'],
    ['staff','Personal','Staff','.club79 details:has(button:is([data-club79=hire],[data-club79=renew],[data-club79=fire]))'],
    ['contracts','Contratos','Contracts',':scope>details.readbox:has([data-club79=termsA])'],
    ['training','Entrenamiento','Training',':scope>details.readbox:has([data-u43=training43])']
  ];
  const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
  const styleNames={worldRenew40:'contract',worldList40:'listing',worldExpect41:'promise',training43:'training',worldBid40:'bid',worldAccept40:'response',worldCounter40:'response',worldReject62:'response'};
  let active=null;
  function target(area,sel){
    // The individual training and contracts share the same native dossier.
    const d=area.querySelector(sel);
    if(d?.matches('details'))d.open=true;
    if(d){d.classList.add('ct5-management-target');d.scrollIntoView({block:'start'});}
  }
  function update(){
    if(host.dataset.screen63==='match')return;
    const area=host.querySelector('.hub45-desk[data-area45]');
    const page=area?.dataset.area45;
    const a=copy[page];
    if(!a)return;
    area.classList.add('ct5-management');
    if(!area.querySelector('.ct5-management-lead')){
      const en=document.documentElement.lang?.startsWith('en');
      const lead=make('header','ct5-management-lead');
      const index=make('span','ct5-management-index',a[0]);index.setAttribute('aria-hidden','true');
      const text=make('div','ct5-management-copy');
      text.append(make('p','ct5-management-eyebrow',a[en?4:1]),make('h2','',a[en?5:2]),make('p','ct5-management-deck',a[en?6:3]));
      lead.append(index,text);
      const nav=area.querySelector(':scope>nav');if(nav)nav.after(lead);else area.prepend(lead);
      const existing=area.querySelector(':scope>.section65');if(existing)existing.hidden=true;
      const shortcuts=make('div','ct5-management-shortcuts');
      for(const [id,es,gb,sel] of defs){
        if((page==='finance'&&!['sponsor','build','staff'].includes(id))||(page==='squad'&&!['contracts','training'].includes(id))||!['squad','finance'].includes(page))continue;
        if(!area.querySelector(sel))continue;
        const b=make('button','',en?gb:es);b.type='button';
        b.addEventListener('click',()=>{active=[page,id];target(area,sel);});
        shortcuts.append(b);
      }
      if(shortcuts.children.length)lead.after(shortcuts);
      if(active?.[0]===page){
        const sel=defs.find(x=>x[0]===active[1])?.[3];
        const d=sel&&area.querySelector(sel);if(d?.matches('details'))d.open=true;
      } else active=null;
    }
    for(const f of area.querySelectorAll('form[data-u43]')){
      if(styleNames[f.dataset.u43])f.dataset.sportModule=styleNames[f.dataset.u43];
    }
  }
  new MutationObserver(update).observe(host,{childList:true,subtree:true});
  update();
})();


/* ==================== R15.3 · Sistemas Autónomos (CT153) ==================== */
globalThis.CT153 = (() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const num = (v, fb = 0) => (Number.isFinite(Number(v)) ? Number(v) : fb);

  const POS_LABEL = { GK:'POR', CB:'DFC', RB:'LD', LB:'LI', RWB:'CAD', LWB:'CAI', DM:'MCD', CM:'MC', AM:'MCO', RM:'MD', LM:'MI', RW:'ED', LW:'EI', ST:'DC' };
  const POS_LINE = r => r === 'GK' ? 'GK' : /^(CB|RB|LB|RWB|LWB)$/.test(r) ? 'DEF' : /^(DM|CM|AM|RM|LM)$/.test(r) ? 'MID' : 'ATT';
  const ovrTone = v => v >= 82 ? 'elite' : v >= 74 ? 'high' : v >= 66 ? 'mid' : 'low';

  const FLAGS = {
    'México':'🇲🇽','Mexico':'🇲🇽','MX':'🇲🇽','Argentina':'🇦🇷','AR':'🇦🇷','Colombia':'🇨🇴','CO':'🇨🇴',
    'Uruguay':'🇺🇾','UY':'🇺🇾','Brasil':'🇧🇷','Brazil':'🇧🇷','BR':'🇧🇷','Chile':'🇨🇱','CL':'🇨🇱',
    'España':'🇪🇸','Spain':'🇪🇸','ES':'🇪🇸','Ecuador':'🇪🇨','EC':'🇪🇨','Perú':'🇵🇪','Peru':'🇵🇪','PE':'🇵🇪',
    'Estados Unidos':'🇺🇸','USA':'🇺🇸','US':'🇺🇸','Paraguay':'🇵🇾','PY':'🇵🇾','Venezuela':'🇻🇪','VE':'🇻🇪',
    'Inglaterra':'🏴󠁧󠁢󠁥󠁮󠁧󠁿','England':'🏴󠁧󠁢󠁥󠁮󠁧󠁿','ENG':'🏴󠁧󠁢󠁥󠁮󠁧󠁿','Francia':'🇫🇷','France':'🇫🇷','FR':'🇫🇷',
    'Italia':'🇮🇹','Italy':'🇮🇹','IT':'🇮🇹','Alemania':'🇩🇪','Germany':'🇩🇪','DE':'🇩🇪','Portugal':'🇵🇹','PT':'🇵🇹'
  };
  function flagOf(country) {
    if (!country) return '🌐';
    const k = String(country).trim();
    return FLAGS[k] || FLAGS[k.toUpperCase()] || k.slice(0, 2).toUpperCase();
  }

  function store(s) {
    const w = s?.world40;
    if (!w) return null;
    w.r153 ??= {
      roles: null,
      dorsals: {},
      callup: null,
      youthRule: { enabled: true, target: 1000, minutes: 0 },
      trainingBlock: 'tactico',
      retraining: {},
      plans: [],
      appeals: {},
      yellows: {},
      bans: {},
      preferredStyle: 'balanced',
      shootouts: []
    };
    w.r153.dorsals ??= {};
    w.r153.youthRule ??= { enabled: true, target: 1000, minutes: 0 };
    w.r153.trainingBlock ??= 'tactico';
    w.r153.retraining ??= {};
    w.r153.plans ??= [];
    w.r153.appeals ??= {};
    w.r153.yellows ??= {};
    w.r153.bans ??= {};
    w.r153.preferredStyle ??= 'balanced';
    w.r153.shootouts ??= [];
    return w.r153;
  }

  function ownSquad(s) {
    const w = s?.world40, me = s?.clubId;
    if (!w || !me) return [];
    const clubOf = globalThis.CT152?.clubOf || ((ww, p) => p?.clubId);
    return Object.values(w.people || {}).filter(p => p && clubOf(w, p) === me && !p.retired).sort((a, b) => (b.ovr || 65) - (a.ovr || 65));
  }

  function isNFM(p) {
    const c = String(p?.country || p?.nationality || p?.nation || 'México');
    return !/^(m[eé]xico|mx)$/i.test(c.trim());
  }

  // ---- 1. Pre-set Squad Roles ([t54u]) ----
  function getRoles(s) {
    const db = store(s);
    const squad = ownSquad(s);
    if (!db || !squad.length) return { penalties:[], freeKicks:[], cornersLeft:[], cornersRight:[], captain:null, viceCaptain:null };
    const valid = new Set(squad.map(p => p.id));
    if (!db.roles) {
      const outfield = squad.filter(p => p.role !== 'GK');
      const byPen = outfield.slice().sort((a, b) => ((b.attrs?.finishing || 60) * 1.1 + (b.ovr || 65)) - ((a.attrs?.finishing || 60) * 1.1 + (a.ovr || 65)));
      const byPass = outfield.slice().sort((a, b) => ((b.attrs?.passing || 60) + (b.attrs?.vision || 60)) - ((a.attrs?.passing || 60) + (a.attrs?.vision || 60)));
      const byLead = squad.slice().sort((a, b) => ((b.age || 24) * 1.3 + (b.ovr || 65)) - ((a.age || 24) * 1.3 + (a.ovr || 65)));
      db.roles = {
        penalties: byPen.slice(0, 5).map(p => p.id),
        freeKicks: byPass.slice(0, 3).map(p => p.id),
        cornersLeft: byPass.slice(0, 3).map(p => p.id),
        cornersRight: byPass.slice(1, 4).concat(byPass.slice(0, 1)).slice(0, 3).map(p => p.id),
        captain: byLead[0]?.id || squad[0].id,
        viceCaptain: byLead[1]?.id || squad[1]?.id || squad[0].id
      };
    }
    const r = db.roles;
    for (const k of ['penalties', 'freeKicks', 'cornersLeft', 'cornersRight']) {
      r[k] = (r[k] || []).filter(id => valid.has(id));
      for (const p of squad) {
        if (r[k].length >= (k === 'penalties' ? 5 : 3)) break;
        if (p.role !== 'GK' && !r[k].includes(p.id)) r[k].push(p.id);
      }
    }
    if (!valid.has(r.captain)) r.captain = squad[0].id;
    if (!valid.has(r.viceCaptain) || r.viceCaptain === r.captain) r.viceCaptain = (squad.find(p => p.id !== r.captain) || squad[0]).id;
    return r;
  }

  function setRole(s, slot, pid, orderIdx = 0) {
    const db = store(s), r = getRoles(s), w = s?.world40;
    if (!db || !w?.people?.[pid]) return { ok: false, msg: 'Jugador no encontrado.' };
    let prevId = null;
    if (slot === 'captain' || slot === 'viceCaptain') {
      prevId = r[slot];
      if (prevId === pid) return { ok: true, msg: 'Sin cambios.' };
      if (slot === 'captain' && r.viceCaptain === pid) r.viceCaptain = prevId;
      if (slot === 'viceCaptain' && r.captain === pid) r.captain = prevId;
      r[slot] = pid;
    } else if (Array.isArray(r[slot])) {
      prevId = r[slot][orderIdx] || null;
      if (prevId === pid) return { ok: true, msg: 'Sin cambios.' };
      r[slot] = r[slot].filter(x => x !== pid);
      r[slot].splice(Math.max(0, Math.min(orderIdx, r[slot].length)), 0, pid);
      r[slot] = r[slot].slice(0, slot === 'penalties' ? 6 : 3);
    } else {
      return { ok: false, msg: 'Rol no reconocido.' };
    }
    let reaction = '';
    // Locker room reaction if removing key role from veteran or star
    if (prevId && prevId !== pid && (slot === 'captain' || (orderIdx === 0 && (slot === 'penalties' || slot === 'freeKicks')))) {
      const prevP = w.people[prevId];
      const prevRole = globalThis.CT152?.inferRole?.(s, prevId);
      const isVetOrKey = prevP && ((prevP.age || 25) >= 29 || prevRole === 'key' || prevRole === 'worldclass' || (prevP.ovr || 65) >= 75);
      if (isVetOrKey) {
        const drop = slot === 'captain' ? 7 : 4;
        if (s.care?.[prevId]) s.care[prevId].morale = clamp((s.care[prevId].morale ?? 65) - drop, 10, 100);
        const db152 = globalThis.CT152?.store?.(s);
        if (db152) {
          db152.psych[prevId] ??= { trust: 62, streakDelta: 0, talkDelta: 0 };
          db152.psych[prevId].trust = clamp((db152.psych[prevId].trust ?? 62) - drop, 10, 100);
        }
        const slotName = slot === 'captain' ? 'la capitanía' : slot === 'penalties' ? 'los penales' : 'los tiros libres';
        reaction = prevP.name + ' expresó molestia en el vestuario al perder ' + slotName + ' (Ánimo -' + drop + ').';
        w.phone147 ??= {};
        const box = w.phone147[s.clubId] ??= { logs: [], counter: 0, used: {}, turn: 0 };
        box.logs.push({ id: prevId, text: 'Míster, no me cayó bien perder ' + slotName + '. Voy a trabajar para recuperarlo.', date: globalThis.CT152?.isoOf?.(s) || '2025-07-01', me: false, read: false });
      }
    }
    const newName = w.people[pid].name;
    return { ok: true, reaction, msg: reaction || ('Rol actualizado: ' + newName + ' asignado.') };
  }

  function pickSetPieceTaker(m, side, kind, available) {
    if (!m || side !== 'home' || !Array.isArray(available) || !available.length) return null;
    const s = globalThis.EstadioDemo?.session?.state;
    if (!s) return null;
    const roles = getRoles(s);
    const list = roles[kind] || [];
    for (const gid of list) {
      const found = available.find(p => p.globalId === gid || p.id === gid);
      if (found) return found;
    }
    return null;
  }

  // ---- 2. Knockout Penalty Shootout respecting pre-set roles ([t56u]) ----
  function runShootout(m, s) {
    if (!m || !m.league?.knockout43) return null;
    if (m.league.shootout153) return m.league.shootout153;
    const roles = s ? getRoles(s) : { penalties: [] };
    const orderFor = (side) => {
      const t = m.teams[side];
      const onPitch = t.players.filter(p => t.xi.includes(p.id) && p.role !== 'GK');
      const ordered = [];
      if (side === 'home' && roles.penalties?.length) {
        for (const gid of roles.penalties) {
          const p = onPitch.find(x => x.globalId === gid || x.id === gid);
          if (p && !ordered.includes(p)) ordered.push(p);
        }
      }
      const rest = onPitch.filter(p => !ordered.includes(p)).sort((a, b) => (b.attrs?.finishing || 60) - (a.attrs?.finishing || 60));
      return ordered.concat(rest);
    };
    const hOrder = orderFor('home'), aOrder = orderFor('away');
    const hGk = m.teams.home.players.find(p => m.teams.home.xi.includes(p.id) && p.role === 'GK') || m.teams.home.players[0];
    const aGk = m.teams.away.players.find(p => m.teams.away.xi.includes(p.id) && p.role === 'GK') || m.teams.away.players[0];
    let seed = ((m.seed || 1337) ^ 0x51a7c3) >>> 0;
    const rnd = () => { seed = (Math.imul(seed ^ (seed >>> 15), 2246822519) + 3266489917) >>> 0; return seed / 4294967296; };
    const kicks = [];
    let hScore = 0, aScore = 0;
    const take = (side, p, gk, round) => {
      const fin = (p?.attrs?.finishing ?? 68) / 100;
      const keep = (gk?.attrs?.keeping ?? 68) / 100;
      const prob = clamp(0.76 + (fin - keep) * 0.18, 0.58, 0.90);
      const goal = rnd() < prob;
      if (side === 'home' && goal) hScore++;
      if (side === 'away' && goal) aScore++;
      const row = { round, side, playerId: p?.globalId || p?.id, name: p?.name || 'Cobrador', goal, score: hScore + '–' + aScore };
      kicks.push(row);
      m.events.push({ type: 'shootout43', minute: 120, added: 0, side, actor: p?.id || null, text: 'Penal (' + round + '): ' + row.name + (goal ? ' ¡GOL! (' + row.score + ')' : ' falla/ataja ' + (gk?.name || 'el portero') + ' (' + row.score + ')'), score: { ...m.score } });
    };
    for (let r = 1; r <= 5; r++) {
      take('home', hOrder[(r - 1) % hOrder.length], aGk, r);
      const remA = 5 - r + 1, remH = 5 - r;
      if (hScore > aScore + remA || aScore > hScore + remH) break;
      take('away', aOrder[(r - 1) % aOrder.length], hGk, r);
      if (hScore > aScore + (5 - r) || aScore > hScore + (5 - r)) break;
    }
    let sd = 6;
    while (hScore === aScore && sd <= 14) {
      take('home', hOrder[(sd - 1) % hOrder.length], aGk, sd);
      take('away', aOrder[(sd - 1) % aOrder.length], hGk, sd);
      sd++;
    }
    if (hScore === aScore) { hScore++; }
    const winnerSide = hScore > aScore ? 'home' : 'away';
    const res = { home: hScore, away: aScore, winnerSide, winnerName: m.teams[winnerSide].name, orderHome: hOrder.slice(0, 5).map(p => ({ id: p.globalId || p.id, name: p.name })), kicks };
    m.league.shootout153 = res;
    m.events.push({ type: 'shootout43', minute: 120, added: 0, side: winnerSide, text: 'Tanda de penales finalizada: ' + m.teams.home.name + ' ' + hScore + '–' + aScore + ' ' + m.teams.away.name + '. Avanza ' + res.winnerName + '.', score: { ...m.score } });
    const db = store(s);
    if (db) { db.shootouts.unshift({ date: globalThis.CT152?.isoOf?.(s) || '', home: m.teams.home.name, away: m.teams.away.name, score: hScore + '–' + aScore, winner: res.winnerName }); if (db.shootouts.length > 15) db.shootouts.length = 15; }
    return res;
  }

  // ---- 3. Added Time Breakdown ([t57u]) ----
  const CAUSE_LABELS = {
    substitution: 'Cambios',
    celebration: 'Goles y festejos',
    treatment: 'Lesiones y atención médica',
    leaveField: 'Salida por lesión',
    discipline: 'Tarjetas y faltas',
    varReview: 'Revisión VAR',
    timeWasting: 'Pérdida de tiempo',
    penaltyPreparation: 'Preparación de penal',
    delayedRestart: 'Demoras en reanudación'
  };
  function addedTimeInfo(m) {
    if (!m?.league?.referee42) return null;
    const L = m.league, r = L.referee42;
    const period = L.knockout43?.period ?? (L.half ? 1 : 0);
    const baseMin = [45, 90, 105, 120][period] || 90;
    const offset = (period >= 1 ? (L.firstExtra ?? 0) : 0) + (period >= 2 ? (L.extra ?? 0) : 0) + (period >= 3 ? (L.knockout43?.firstExtra ?? 0) : 0);
    const relMin = (m.minute || 0) - offset;
    const announced = r.announced?.[period];
    const totalSec = r.totals?.[period] || 0;
    const estMin = announced != null ? announced : Math.max(totalSec > 0 ? 1 : 0, Math.round(totalSec / 60));
    const inStoppage = announced != null || relMin >= baseMin - 0.1;
    const byP = r.byPeriod?.[period] || {};
    const causes = Object.entries(byP).filter(([, sec]) => sec > 0).map(([k, sec]) => ({ key: k, label: CAUSE_LABELS[k] || k, sec: Math.round(sec) })).sort((a, b) => b.sec - a.sec);
    return { period, baseMin, announced: announced != null ? announced : estMin, isAnnounced: announced != null, totalSec: Math.round(totalSec), inStoppage, label: '+' + (announced != null ? announced : estMin) + ' min', causes };
  }

  // ---- 4. Discipline, Bans & Autonomous Red-Card Appeals (Wave 1 #4) ----
  function getDiscipline(s) {
    const db = store(s), squad = ownSquad(s);
    if (!db) return { yellows: [], banned: [], appeals: [] };
    const yellows = squad.map(p => ({ id: p.id, name: p.name, role: p.role, count: db.yellows[p.id] || s.care?.[p.id]?.yellows || 0 })).filter(x => x.count > 0).sort((a, b) => b.count - a.count);
    const banned = squad.map(p => ({ id: p.id, name: p.name, role: p.role, matches: db.bans[p.id]?.matches || s.care?.[p.id]?.suspension || 0, reason: db.bans[p.id]?.reason || 'Sanción disciplinaria', canAppeal: !!(db.bans[p.id]?.canAppeal && !db.appeals[p.id]?.resolved) })).filter(x => x.matches > 0);
    return { yellows, banned, appeals: Object.values(db.appeals || {}) };
  }

  function appealRedCard(s, pid) {
    const db = store(s), w = s?.world40;
    if (!db || !w?.people?.[pid]) return { ok: false, msg: 'Jugador no encontrado.' };
    const ban = db.bans[pid];
    if (!ban || !ban.canAppeal || ban.matches < 2) return { ok: false, msg: 'Esta sanción no es apelable (requiere roja directa ≥2 partidos).' };
    if (db.appeals[pid]?.resolved) return { ok: false, msg: 'La apelación ya fue resuelta por la Comisión Disciplinaria.' };
    const h = (Math.imul((w.day || 1) + 73, 2654435761) ^ pid.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 11)) >>> 0;
    const success = (h % 100) < 48;
    if (success) {
      ban.matches = Math.max(1, ban.matches - 1);
      if (s.care?.[pid]?.suspension > 1) s.care[pid].suspension = ban.matches;
    }
    ban.canAppeal = false;
    const name = w.people[pid].name;
    const msg = success
      ? 'Comisión Disciplinaria: apelación aceptada para ' + name + '. La sanción baja a ' + ban.matches + ' partido(s).'
      : 'Comisión Disciplinaria: apelación rechazada para ' + name + '. Se mantiene la suspensión de ' + ban.matches + ' partido(s).';
    db.appeals[pid] = { playerId: pid, name, resolved: true, success, msg, date: globalThis.CT152?.isoOf?.(s) || '' };
    w.phone147 ??= {};
    const box = w.phone147[s.clubId] ??= { logs: [], counter: 0, used: {}, turn: 0 };
    box.logs.push({ id: 'assistant', text: msg, date: globalThis.CT152?.isoOf?.(s) || '', me: false, read: false });
    return { ok: true, success, msg };
  }

  // ---- 5. Dorsals, Matchday Callup, Strict NFM, Youth Rule, FFP (Wave 1 #5) ----
  function getDorsal(s, pid) {
    const db = store(s), squad = ownSquad(s);
    if (!db) return 1;
    if (!Object.keys(db.dorsals).length) {
      const used = new Set();
      squad.forEach((p, idx) => {
        let d = p.number && !used.has(p.number) ? p.number : (idx + 1);
        while (used.has(d)) d++;
        used.add(d);
        db.dorsals[p.id] = d;
      });
    }
    if (!db.dorsals[pid]) {
      const used = new Set(Object.values(db.dorsals));
      let d = 1; while (used.has(d)) d++;
      db.dorsals[pid] = d;
    }
    return db.dorsals[pid];
  }

  function setDorsal(s, pid, numVal) {
    const db = store(s);
    const n = Math.round(Number(numVal));
    if (!db || !Number.isFinite(n) || n < 1 || n > 99) return { ok: false, msg: 'El dorsal debe ser entre 1 y 99.' };
    getDorsal(s, pid);
    const holder = Object.entries(db.dorsals).find(([id, v]) => id !== pid && v === n);
    const old = db.dorsals[pid];
    if (holder) db.dorsals[holder[0]] = old;
    db.dorsals[pid] = n;
    return { ok: true, msg: 'Dorsal #' + n + ' asignado.' + (holder ? ' (Intercambiado con #' + old + ')' : '') };
  }

  function getCallup(s) {
    const db = store(s), squad = ownSquad(s);
    if (!db) return [];
    const valid = new Set(squad.map(p => p.id));
    if (!Array.isArray(db.callup) || db.callup.length < 11) {
      db.callup = squad.slice(0, 18).map(p => p.id);
    }
    db.callup = db.callup.filter(id => valid.has(id));
    for (const p of squad) {
      if (db.callup.length >= Math.min(18, squad.length)) break;
      if (!db.callup.includes(p.id)) db.callup.push(p.id);
    }
    return db.callup;
  }

  function toggleCallup(s, pid) {
    const db = store(s), list = getCallup(s);
    if (!db) return { ok: false, msg: 'Sin sesión.' };
    const i = list.indexOf(pid);
    if (i >= 0) {
      if (list.length <= 11) return { ok: false, msg: 'Mínimo 11 convocados.' };
      list.splice(i, 1);
      return { ok: true, inCallup: false, msg: 'Retirado de la convocatoria (' + list.length + '/18).' };
    }
    if (list.length >= 18) return { ok: false, msg: 'Convocatoria llena (18/18). Retira primero a otro jugador.' };
    list.push(pid);
    return { ok: true, inCallup: true, msg: 'Añadido a la convocatoria (' + list.length + '/18).' };
  }

  function nfmStatus(s, ids) {
    const w = s?.world40;
    const prof = w?.civil43?.profile || s?.profile || 'mx';
    const cap = prof === 'mx' ? 7 : 17;
    const list = (ids || s?.xi44 || ownSquad(s).slice(0, 11).map(p => p.id)).map(id => w?.people?.[id]).filter(Boolean);
    const count = list.filter(isNFM).length;
    return { count, cap, ok: count <= cap, label: count + '/' + cap + ' NFM en cancha' };
  }

  function youthRuleStatus(s) {
    const db = store(s);
    if (!db) return { enabled: true, target: 1000, minutes: 0, pct: 0 };
    const yr = db.youthRule;
    const pct = clamp(Math.round((yr.minutes / Math.max(1, yr.target)) * 100), 0, 100);
    return { ...yr, pct };
  }

  function toggleYouthRule(s) {
    const db = store(s);
    if (!db) return false;
    db.youthRule.enabled = !db.youthRule.enabled;
    return db.youthRule.enabled;
  }

  function ffpStatus(s) {
    const w = s?.world40, me = s?.clubId;
    if (!w || !me) return { ratio: 0, status: 'Saludable', tone: 'motivated', annualPayroll: 0, annualRevenue: 0 };
    const monthly = globalThis.CT152_LEDGER?.monthlyPayroll ? globalThis.CT152_LEDGER.monthlyPayroll(w, me) : 0;
    const annualPayroll = monthly * 12;
    const eco = w.economy?.clubs?.[me] || {};
    const estRev = Math.max(annualPayroll * 1.38, (eco.cash || 0) * 1.4 + 450000000);
    const ratio = Math.round((annualPayroll / Math.max(1, estRev)) * 100);
    const status = ratio <= 70 ? 'Cumple FFP' : ratio <= 85 ? 'Alerta salarial' : 'Exceso FFP';
    const tone = ratio <= 70 ? 'motivated' : ratio <= 85 ? 'uneasy' : 'conflict';
    return { ratio, status, tone, annualPayroll, annualRevenue: estRev, capPct: 70 };
  }

  // ---- 6. Saved Tactical Plans & Live Staff Alerts (Wave 1 #6) ----
  function getTacticalPlans(s) {
    const db = store(s);
    if (!db) return [];
    if (!db.plans.length) {
      db.plans = [
        { id: 0, name: 'Plan A · Base', formation: s?.shape44 || '433', style: 'balanced', mentality: 'balanced' },
        { id: 1, name: 'Plan B · Presión alta', formation: '4231', style: 'press', mentality: 'attacking' },
        { id: 2, name: 'Plan C · Cer cerrojo', formation: '532', style: 'defend', mentality: 'defensive' }
      ];
      db.plans[2].name = 'Plan C · Bloque bajo';
    }
    return db.plans;
  }

  function saveTacticalPlan(s, idx, name, spec) {
    const plans = getTacticalPlans(s);
    const i = clamp(Number(idx) || 0, 0, 2);
    plans[i] = { id: i, name: String(name || plans[i]?.name || ('Plan ' + (i + 1))).slice(0, 26), formation: spec.formation || s?.shape44 || '433', style: spec.style || 'balanced', mentality: spec.mentality || 'balanced' };
    return plans[i];
  }

  function applyTacticalPlan(s, idx) {
    const plans = getTacticalPlans(s);
    const p = plans[clamp(Number(idx) || 0, 0, 2)];
    if (!p) return null;
    const db = store(s);
    if (db) db.preferredStyle = p.style;
    if (s && ['433','442','4231','352','343','532','541'].includes(p.formation)) s.shape44 = p.formation;
    const m = globalThis.EstadioDemo?.session?.day?.focus?.m;
    if (m && !m.done && globalThis.EstadioDemo?.plans143?.[p.style]) {
      const [own, against, fatigue] = globalThis.EstadioDemo.plans143[p.style];
      m.league.directionR7 = { id: p.style, own, against, fatigue };
      m.league.mentality = p.mentality;
    }
    return p;
  }

  function liveStaffAlerts(m, s) {
    if (!m || m.done) return [];
    const alerts = [];
    const t = m.teams?.home;
    if (!t) return alerts;
    const onPitch = t.players.filter(p => t.xi.includes(p.id));
    const tired = onPitch.filter(p => (m.condition?.[p.id] ?? 100) < 64).sort((a, b) => (m.condition[a.id] ?? 100) - (m.condition[b.id] ?? 100))[0];
    if (tired) alerts.push({ tone: 'warn', text: 'Fatiga alta: ' + tired.name + ' (' + Math.round(m.condition[tired.id]) + '%). Considera cambio.' });
    const bookedDef = onPitch.find(p => m.league?.cautions?.[p.id] && /^(CB|LB|RB|DM)$/.test(p.role));
    if (bookedDef) alerts.push({ tone: 'risk', text: bookedDef.name + ' tiene amarilla en zona defensiva.' });
    if (s) {
      const capped = onPitch.find(p => {
        const ij = globalThis.CT152?.getInjury?.(s, p.globalId || p.id);
        return ij?.returning && ij.minutesCap && (m.minute || 0) >= ij.minutesCap - 5;
      });
      if (capped) alerts.push({ tone: 'risk', text: capped.name + ' cerca de su tope médico de minutos.' });
    }
    const diff = (m.score?.home || 0) - (m.score?.away || 0);
    if ((m.minute || 0) >= 72 && diff === 1 && m.league?.directionR7?.id !== 'defend') {
      alerts.push({ tone: 'info', text: 'Ventaja mínima tras el 70′: Bloque defensivo protege el resultado.' });
    } else if ((m.minute || 0) >= 65 && diff < 0 && m.league?.directionR7?.id === 'defend') {
      alerts.push({ tone: 'info', text: 'Vas abajo en el marcador: pasa a Presión alta o Abrir espacios.' });
    }
    return alerts.slice(0, 2);
  }

  // ---- 7. Weekly Training by Block & Position Retraining (Wave 1 #7) ----
  const TRAINING_BLOCKS = {
    tactico:      { id: 'tactico',      label: 'Táctico',       desc: '+Visión y cohesión de equipo', attrs: ['vision', 'passing'] },
    fisico:       { id: 'fisico',       label: 'Físico',        desc: '+Resistencia y ritmo (más carga)', attrs: ['stamina', 'pace'] },
    definicion:   { id: 'definicion',   label: 'Definición',    desc: '+Remate y calma frente al arco', attrs: ['finishing'] },
    defensa:      { id: 'defensa',      label: 'Defensa',       desc: '+Marca, anticipación y orden', attrs: ['defence', 'keeping'] },
    balon_parado: { id: 'balon_parado', label: 'Balón parado',  desc: '+Eficacia en córners y tiros libres', attrs: ['passing', 'finishing'] },
    recuperacion: { id: 'recuperacion', label: 'Recuperación',  desc: 'Reduce fatiga y riesgo de lesión', attrs: [] }
  };

  function setTrainingBlock(s, blockId) {
    const db = store(s);
    if (!db || !TRAINING_BLOCKS[blockId]) return null;
    db.trainingBlock = blockId;
    return TRAINING_BLOCKS[blockId];
  }

  const RETRAIN_TARGETS = {
    CB:['DM','RB','LB'], RB:['CB','RM','DM'], LB:['CB','LM','DM'], DM:['CB','CM'],
    CM:['DM','AM','RM','LM'], AM:['CM','LW','RW','ST'], RW:['LW','AM','ST'], LW:['RW','AM','ST'], ST:['LW','RW','AM']
  };
  function startRetraining(s, pid, targetRole) {
    const db = store(s), p = s?.world40?.people?.[pid];
    if (!db || !p || p.role === 'GK' || p.role === targetRole) return { ok: false, msg: 'Reconversión no válida.' };
    db.retraining[pid] = { playerId: pid, from: p.role, to: targetRole, progress: 12 };
    return { ok: true, msg: p.name + ' inició reconversión de ' + (POS_LABEL[p.role] || p.role) + ' a ' + (POS_LABEL[targetRole] || targetRole) + '.' };
  }

  // ---- 8. Style Compatibility Traffic-Light ([t63u]) ----
  const STYLE_META = [
    { id: 'balanced', name: 'Equilibrado',      short: 'Balance y control sin sobreexposición' },
    { id: 'press',    name: 'Presión alta',     short: 'Asfixia la salida rival; mayor desgaste' },
    { id: 'defend',   name: 'Bloque defensivo', short: 'Protege área y castiga al contragolpe' },
    { id: 'space',    name: 'Abrir espacios',   short: 'Amplitud ofensiva y pase vertical' },
    { id: 'wings',    name: 'Jugar por bandas', short: 'Desborde exterior y centros al área' }
  ];
  function styleCompatibility(s, nextFixture) {
    const w = s?.world40, me = s?.clubId;
    const own = ownSquad(s);
    const myOvr = own.length ? own.slice(0, 11).reduce((a, p) => a + (p.ovr || 66), 0) / Math.min(11, own.length) : 68;
    const oppId = nextFixture ? (nextFixture.home === me ? nextFixture.away : nextFixture.home) : null;
    const isHome = nextFixture ? nextFixture.home === me : true;
    const clubOf = globalThis.CT152?.clubOf || ((ww, p) => p?.clubId);
    const oppSquad = oppId && w ? Object.values(w.people || {}).filter(p => p && clubOf(w, p) === oppId && !p.retired).sort((a, b) => (b.ovr || 65) - (a.ovr || 65)) : [];
    const oppOvr = oppSquad.length ? oppSquad.slice(0, 11).reduce((a, p) => a + (p.ovr || 66), 0) / Math.min(11, oppSquad.length) : 69;
    const avgCond = own.length ? own.slice(0, 11).reduce((a, p) => a + (s?.condition?.[p.id] ?? 90), 0) / Math.min(11, own.length) : 90;
    const diff = myOvr - oppOvr + (isHome ? 1.5 : -1.5);
    const oppClub = oppId ? globalThis.EstadioDemo?.cat?.(oppId) : null;
    const oppStyle = oppClub?.style || 'balanced';

    const items = STYLE_META.map(st => {
      let score = 70;
      let why = st.short;
      if (st.id === 'balanced') {
        score = 78 + (Math.abs(diff) <= 3 ? 8 : 0);
        why = Math.abs(diff) <= 3 ? 'Duelo parejo: mantiene orden en todas las líneas.' : 'Opción segura que evita desajustes atrás.';
      } else if (st.id === 'press') {
        score = 68 + diff * 3.2 + (avgCond >= 86 ? 9 : -14) + (oppStyle === 'possession' ? 7 : 0);
        why = avgCond < 86 ? 'Plantel con desgaste: presionar arriba dispara riesgo físico.' : diff >= 1 ? 'Superioridad y piernas frescas para robar alto.' : 'Riesgo de dejar espalda descubierta ante rival fuerte.';
      } else if (st.id === 'defend') {
        score = 70 - diff * 3.4 + (!isHome ? 8 : -4) + (oppStyle === 'press' ? 6 : 0);
        why = diff < -1 ? 'Rival superior: cerrar carriles reduce goles en contra.' : isHome ? 'En casa cede demasiada iniciativa al visitante.' : 'Sólido de visita para neutralizar ataques rivales.';
      } else if (st.id === 'space') {
        score = 69 + diff * 2.4 + (isHome ? 5 : -3);
        why = diff >= 0 ? 'Buen encaje para generar ocasiones claras entre líneas.' : 'Expone transición defensiva frente a rival superior.';
      } else if (st.id === 'wings') {
        score = 73 + (isHome ? 4 : 1) + (oppStyle === 'lowblock' ? 9 : 2);
        why = 'Estira al rival por fuera sin romper el equilibrio central.';
      }
      score = clamp(Math.round(score), 38, 96);
      const level = score >= 78 ? 'green' : score >= 62 ? 'yellow' : 'red';
      const levelLabel = level === 'green' ? 'Óptima' : level === 'yellow' ? 'Media' : 'Riesgo';
      return { ...st, score, level, levelLabel, why };
    }).sort((a, b) => b.score - a.score);

    const db = store(s);
    const selectedId = db?.preferredStyle || items[0].id;
    const selected = items.find(x => x.id === selectedId) || items[0];
    const mainRisk = avgCond < 82 ? 'Desgaste acumulado (' + Math.round(avgCond) + '% condición media)'
      : diff < -2.5 ? 'Rival superior (+' + Math.abs(diff).toFixed(1) + ' OVR): protege espalda defensiva'
      : selected.level === 'red' ? 'Estilo actual en zona roja contra este rival'
      : 'Riesgo controlado · ' + (isHome ? 'Factor local a favor' : 'Salida exigente de visita');
    return { items, selected, myOvr: +myOvr.toFixed(1), oppOvr: +oppOvr.toFixed(1), isHome, avgCond: Math.round(avgCond), mainRisk };
  }

  // ---- Post-match hook for Wave 1 systems ----
  function onAfterMatch(s, r, results, recs) {
    const db = store(s);
    const w = s?.world40, me = s?.clubId;
    if (!db || !w || !me) return;
    const myIdx = r.games.findIndex(g => g.f.home === me || g.f.away === me);
    if (myIdx < 0) return;
    const g = r.games[myIdx], rec = recs[myIdx];
    const own = ownSquad(s);
    const playedMap = new Map((rec?.players || []).map(x => [x.id, x]));

    // 1. Youth minutes rule (Sub-23)
    if (db.youthRule?.enabled) {
      for (const p of own) {
        if ((p.age || 25) <= 22) {
          const mins = playedMap.get(p.id)?.minutes || 0;
          if (mins > 0) db.youthRule.minutes += Math.round(mins);
        }
      }
    }

    // 2. Discipline: yellow accumulation (5 -> 1 match ban) & variable red bans (1-3 matches)
    for (const [pid, ban] of Object.entries(db.bans)) {
      if (ban && ban.matches > 0) {
        ban.matches = Math.max(0, ban.matches - 1);
        if (ban.matches === 0) delete db.bans[pid];
      }
    }
    const evs = g.m?.events || [];
    for (const e of evs) {
      if (!e.actor || !e.discipline) continue;
      const pl = g.m.teams?.home?.players?.find(x => x.id === e.actor);
      if (!pl) continue;
      const gid = pl.globalId || pl.id;
      if (!w.people?.[gid]) continue;
      if (e.discipline === 'yellow') {
        db.yellows[gid] = (db.yellows[gid] || 0) + 1;
        if (db.yellows[gid] >= 5) {
          db.yellows[gid] = 0;
          db.bans[gid] = { matches: 1, reason: 'Acumulación de 5 amarillas', canAppeal: false };
          if (s.care?.[gid]) s.care[gid].suspension = Math.max(s.care[gid].suspension || 0, 1);
        }
      } else if (e.discipline === 'red') {
        const straight = e.disciplineReason !== 'second';
        const len = straight ? (2 + ((w.day + gid.length) % 2)) : 1;
        db.bans[gid] = { matches: len, reason: straight ? 'Expulsión directa (' + len + ' PJ)' : 'Doble amarilla (1 PJ)', canAppeal: straight && len >= 2 };
        if (s.care?.[gid]) s.care[gid].suspension = Math.max(s.care[gid].suspension || 0, len);
      }
    }

    // 3. Training block effects & position retraining progress
    const blk = TRAINING_BLOCKS[db.trainingBlock] || TRAINING_BLOCKS.tactico;
    for (const p of own) {
      const row = s.care?.[p.id];
      if (!row) continue;
      if (blk.id === 'recuperacion') {
        row.fatigue = Math.max(0, (row.fatigue || 0) - 4);
      } else if (blk.attrs.length && !row.injury) {
        const k = blk.attrs[(w.day + p.id.length) % blk.attrs.length];
        row.gains ??= {};
        row.gains[k] = Math.min(8, +((row.gains[k] || 0) + 0.08).toFixed(2));
      }
    }
    for (const [pid, rt] of Object.entries(db.retraining)) {
      const p = w.people?.[pid];
      if (!p || !rt) { delete db.retraining[pid]; continue; }
      rt.progress = Math.min(100, (rt.progress || 0) + 14);
      if (rt.progress >= 100) {
        p.role = rt.to;
        delete db.retraining[pid];
        w.phone147 ??= {};
        const box = w.phone147[me] ??= { logs: [], counter: 0, used: {}, turn: 0 };
        box.logs.push({ id: 'assistant', text: p.name + ' completó su reconversión a ' + (POS_LABEL[p.role] || p.role) + '.', date: globalThis.CT152?.isoOf?.(s) || '', me: false, read: false });
      }
    }
  }

  // ---- 9. Full Player Card Modal ([t61u] & [t62u]) ----
  function openPlayerCard(s, pid, opts = {}) {
    const w = s?.world40, p = w?.people?.[pid];
    if (!p) return;
    document.querySelector('#ct153-player-modal')?.remove();
    const me = s.clubId;
    const clubOf = globalThis.CT152?.clubOf || ((ww, q) => q?.clubId);
    const cid = clubOf(w, p);
    const isOwn = cid === me;
    const clubName = cid ? (globalThis.EstadioDemo?.cat?.(cid)?.name || cid) : 'Agente libre (FA)';
    const ovr = num(p.ovr, 68);
    const age = num(p.age ?? s.care?.[pid]?.age, 24);
    const pot = Math.max(ovr, num(p.potential ?? s.care?.[pid]?.potential, age <= 21 ? Math.min(94, ovr + 8) : age <= 24 ? Math.min(92, ovr + 4) : ovr));
    const role = p.role || 'CM';
    const line = POS_LINE(role);
    const posTxt = POS_LABEL[role] || role;
    const country = p.country || p.nationality || (w.civil43?.profile === 'mx' ? 'México' : 'Internacional');
    const flag = flagOf(country);
    const val = globalThis.CT152?.transferValuation?.(s, pid) || { marketValue: Math.round(ovr * ovr * 3500) };
    const mFmt = n => '$' + Math.round((num(n) || 0) / 100).toLocaleString('es-MX');
    const ev = isOwn ? globalThis.CT152?.evalPlayer?.(s, pid) : null;
    const rep = !isOwn ? globalThis.CT152?.getScoutReport?.(s, pid) : null;
    const inj = isOwn ? globalThis.CT152?.getInjury?.(s, pid) : null;
    const risk = isOwn ? globalThis.CT152?.injuryRisk?.(s, pid) : null;
    const dorsal = isOwn ? getDorsal(s, pid) : (p.number || '—');
    const cond = isOwn ? Math.round(num(s.condition?.[pid], 90)) : null;
    const hist = Array.isArray(s.history43?.[pid]) ? s.history43[pid] : [];
    const recentVals = hist.slice(-5).map(x => num(x?.rating ?? x?.performance?.rating, NaN)).filter(Number.isFinite);
    const avgRat = recentVals.length ? (recentVals.reduce((a, b) => a + b, 0) / recentVals.length).toFixed(1) : (Number.isFinite(Number(p.recent)) ? Number(p.recent).toFixed(1) : '—');
    const attrs = p.attrs || {};
    const attrList = role === 'GK'
      ? [['Portería', num(attrs.keeping, ovr)], ['Reflejos/Ritmo', num(attrs.pace, 58)], ['Pase', num(attrs.passing, 60)], ['Visión', num(attrs.vision, 62)], ['Resistencia', num(attrs.stamina, 68)]]
      : [['Ritmo', num(attrs.pace, 65)], ['Pase', num(attrs.passing, 65)], ['Visión', num(attrs.vision, 65)], ['Defensa', num(attrs.defence, 60)], ['Definición', num(attrs.finishing, 62)], ['Resistencia', num(attrs.stamina, 70)]];
    const portrait = globalThis.Banda147?.portrait ? globalThis.Banda147.portrait(p) : '';
    const ctr = isOwn ? globalThis.CT152?.getContract?.(s, pid) : null;

    const modal = document.createElement('div');
    modal.id = 'ct153-player-modal';
    modal.className = 'ct153-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Ficha de ' + p.name);
    modal.innerHTML =
      '<div class="ct153-card-sheet">' +
        '<div class="ct153-card-topbar">' +
          '<span class="ct153-card-kicker">' + (isOwn ? 'FICHA DEL PLANTEL · #' + esc(dorsal) : 'CARTA DE OJEO · MERCADO') + '</span>' +
          '<button type="button" class="ct153-close-btn" data-ct153-close>✕ Cerrar</button>' +
        '</div>' +
        '<div class="ct153-card-scroll">' +
          '<header class="ct153-card-hero">' +
            '<div class="ct153-card-avatar">' + portrait + '<span class="ct153-pos-chip" data-line="' + line + '">' + esc(posTxt) + '</span></div>' +
            '<div class="ct153-card-id">' +
              '<h3>' + esc(p.name) + '</h3>' +
              '<p class="ct153-card-sub"><span>' + esc(flag) + ' ' + esc(country) + '</span> · <span>' + age + ' años</span> · <span>' + (isNFM(p) ? 'NFM' : 'FM') + '</span></p>' +
              '<p class="ct153-card-club">' + esc(clubName) + '</p>' +
            '</div>' +
            '<div class="ct153-card-ratings">' +
              '<div class="ct153-ovr-badge" data-tone="' + ovrTone(ovr) + '"><small>OVR</small><b>' + ovr + '</b></div>' +
              '<div class="ct153-ovr-badge is-pot" data-tone="' + ovrTone(pot) + '"><small>POT</small><b>' + pot + '</b></div>' +
            '</div>' +
          '</header>' +
          '<div class="ct153-card-pills">' +
            (inj?.active ? '<span class="ct152-pill is-xs" data-tone="conflict">Lesionado · ' + esc(inj.label) + ' (' + inj.days + 'd)</span>'
              : inj?.returning ? '<span class="ct152-pill is-xs" data-tone="uneasy">Alta reciente · tope ' + (inj.minutesCap || 60) + '′</span>'
              : '<span class="ct152-pill is-xs" data-tone="motivated">Disponible</span>') +
            (cond != null ? '<span class="ct153-meta-chip">Condición <b>' + cond + '%</b></span>' : '') +
            '<span class="ct153-meta-chip">Nota rec. <b>' + esc(avgRat) + '</b></span>' +
            '<span class="ct153-meta-chip">Valor <b>' + esc(mFmt(val.marketValue || rep?.value || 0)) + '</b></span>' +
          '</div>' +
          '<section class="ct153-card-sec">' +
            '<h4>Atributos clave</h4>' +
            '<div class="ct153-attr-grid">' +
              attrList.map(([k, v]) => '<div class="ct153-attr-row"><span>' + esc(k) + '</span><b>' + Math.round(v) + '</b><div class="ct153-bar"><i data-tone="' + ovrTone(v) + '" style="width:' + clamp(Math.round(v), 10, 100) + '%"></i></div></div>').join('') +
            '</div>' +
          '</section>' +
          '<section class="ct153-card-sec">' +
            '<h4>' + (isOwn ? 'Contrato, psicología y estado' : 'Informe de ojeo y situación') + '</h4>' +
            (isOwn ? (
              '<div class="ct153-kv-grid">' +
                '<div><small>Rol esperado</small><b>' + esc(ev?.roleLabel || 'Plantel') + '</b></div>' +
                '<div><small>Estado mental</small><b>' + esc(ev?.state || 'Neutral') + ' (' + (ev?.score ?? 60) + ')</b></div>' +
                '<div><small>Salario / mes</small><b>' + esc(mFmt(ctr?.contract?.wage || 0)) + '</b></div>' +
                '<div><small>Contrato</small><b>' + (ctr?.monthsLeft != null ? ctr.monthsLeft + ' meses' : 'Vigente') + '</b></div>' +
                '<div><small>Riesgo físico</small><b>' + esc(risk?.label || 'Fresco') + ' (' + (risk?.score ?? 15) + ')</b></div>' +
                '<div><small>Partidos club</small><b>' + (ev?.playedGames ?? hist.length) + ' PJ</b></div>' +
              '</div>' +
              (ev?.reason ? '<p class="ct153-card-note">' + esc(ev.reason) + '</p>' : '')
            ) : (
              '<div class="ct153-kv-grid">' +
                '<div><small>Certeza de ojeo</small><b>' + esc(rep?.stageLabel || 'Lectura inicial') + '</b></div>' +
                '<div><small>Disposición</small><b>' + esc(rep?.willingness?.label || 'Por sondear') + '</b></div>' +
                '<div><small>Situación</small><b>' + (cid ? (rep?.monthsLeft != null ? 'Contrato (' + rep.monthsLeft + 'm)' : 'Con club') : 'Agente libre (FA)') + '</b></div>' +
                '<div><small>Agente</small><b>' + esc(rep?.agent?.label || 'Equilibrado') + '</b></div>' +
                '<div><small>Rol esperado</small><b>' + esc(rep?.desiredRoleLabel || 'Titular') + '</b></div>' +
                '<div><small>Estado médico</small><b>' + esc(rep?.medical || 'Sin alertas') + '</b></div>' +
              '</div>' +
              '<p class="ct153-card-note">Encaje táctico estimado: ' + (ovr >= 74 ? 'Refuerzo de impacto inmediato para el once titular.' : pot - ovr >= 6 ? 'Perfil con proyección de crecimiento a mediano plazo.' : 'Opción útil de rotación y fondo de plantilla.') + '</p>'
            )) +
          '</section>' +
          '<section class="ct153-card-sec">' +
            '<h4>Forma y partidos recientes</h4>' +
            (recentVals.length
              ? '<div class="ct153-form-strip">' + recentVals.map(v => '<span class="ct153-form-pill" data-tone="' + (v >= 7.3 ? 'elite' : v >= 6.6 ? 'high' : v >= 6.0 ? 'mid' : 'low') + '">' + v.toFixed(1) + '</span>').join('') + '</div>'
              : '<p class="ct153-card-note">Sin registros oficiales aún en esta campaña · Valoración base OVR ' + ovr + '.</p>') +
          '</section>' +
        '</div>' +
        '<footer class="ct153-card-actions">' +
          (!isOwn ? '<button type="button" class="ct153-btn-sec" data-ct153-card-scout="' + esc(pid) + '">' + (rep?.requested ? 'Ampliar ojeo' : 'Pedir ojeo') + '</button><button type="button" class="ct153-btn-pri" data-ct153-card-neg="' + esc(pid) + '">Negociar fichaje →</button>' : '') +
          '<button type="button" class="ct153-btn-sec" data-ct153-close>Cerrar</button>' +
        '</footer>' +
      '</div>';

    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.closest('[data-ct153-close]')) { modal.remove(); return; }
      const sc = e.target.closest('[data-ct153-card-scout]');
      if (sc) {
        globalThis.CT152?.requestScoutReport?.(s, sc.dataset.ct153CardScout);
        try { document.querySelector('#host04')?.store147?.(); } catch {}
        modal.remove();
        openPlayerCard(s, pid, opts);
        return;
      }
      const ng = e.target.closest('[data-ct153-card-neg]');
      if (ng) {
        window.__ct152NegId = ng.dataset.ct153CardNeg;
        modal.remove();
        try {
          const mktBtn = document.querySelector('[data-r14to="market"]');
          if (!document.querySelector('.ct152-neg-ai') && mktBtn) mktBtn.click();
          document.querySelector('#host04')?.store147?.();
          setTimeout(() => document.querySelector('.ct152-neg-ai')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 140);
        } catch {}
      }
    });
    document.body.append(modal);
  }

  return {
    POS_LABEL, POS_LINE, TRAINING_BLOCKS, RETRAIN_TARGETS, STYLE_META,
    ovrTone, flagOf, isNFM, store, ownSquad,
    getRoles, setRole, pickSetPieceTaker, runShootout,
    addedTimeInfo, getDiscipline, appealRedCard,
    getDorsal, setDorsal, getCallup, toggleCallup, nfmStatus, youthRuleStatus, toggleYouthRule, ffpStatus,
    getTacticalPlans, saveTacticalPlan, applyTacticalPlan, liveStaffAlerts,
    setTrainingBlock, startRetraining, styleCompatibility, onAfterMatch, openPlayerCard
  };
})();
