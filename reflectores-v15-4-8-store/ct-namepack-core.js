/*!
 * Cancha de Tinta · R15.4.4 — Capa namePack (ct-namepack/v1)
 * Sin DOM. IIFE + CommonJS. Navegador, Node, PWA y Capacitor.
 * Solo reemplaza etiquetas visibles; los IDs internos no cambian.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CTNamePack = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SCHEMA = 'ct-namepack/v1';
  const PACKS_KEY = 'ct.reflectores.namepacks.v1';
  const STORAGE_KEYS = Object.freeze({
    comunidad: 'ct.reflectores.demo.v14.7.comunidad',
    original: 'ct.reflectores.demo.v14.7.original',
    lang: 'ct.reflectores.v14.lang',
    legacySlots: 'legacySlots',
    packs: PACKS_KEY
  });
  const LIMITS = Object.freeze({
    maxUncompressed: 10 * 1024 * 1024,
    maxEntries: 50,
    maxJsonChars: 10 * 1024 * 1024,
    maxLabel: 60,
    maxMeta: 80,
    maxKeysPerMap: 20000
  });
  const MAPS = ['leagues', 'clubs', 'stadiums', 'cities', 'players', 'abbrs', 'rivals', 'coaches'];
  const KINDS = ['standard', 'custom', 'private'];
  const BAD_KEYS = new Set(['__proto__', 'prototype', 'constructor']);

  /* ---------- almacenamiento intercambiable ---------- */
  let backend = null;
  const memory = new Map();
  function setBackend(next) { backend = next || null; }
  function storage() {
    const shared = (typeof globalThis !== 'undefined') && globalThis.CT1542Core && globalThis.CT1542Core.STORAGE_ADAPTER;
    if (shared && typeof shared.get === 'function' && typeof shared.set === 'function') return shared;
    const ls = () => {
      if (backend) return backend;
      try { return (typeof globalThis !== 'undefined' && globalThis.localStorage) || null; } catch (_) { return null; }
    };
    return {
      get(key) {
        const s = ls();
        if (s) { try { const v = s.getItem(key); if (v !== null && v !== undefined) return v; } catch (_) {} }
        return memory.has(key) ? memory.get(key) : null;
      },
      set(key, value) {
        const str = String(value);
        memory.set(key, str);
        const s = ls();
        if (s) { try { s.setItem(key, str); } catch (_) {} }
        return true;
      },
      remove(key) {
        memory.delete(key);
        const s = ls();
        if (s) { try { s.removeItem(key); } catch (_) {} }
        return true;
      }
    };
  }

  /* ---------- texto ---------- */
  function sanitizeText(value, max) {
    let s = String(value ?? '');
    s = s.replace(/<\s*\/?\s*script[^>]*>/gi, ' ');
    s = s.replace(/<[^>]*>/g, ' ');
    s = s.replace(/javascript\s*:/gi, '');
    s = s.replace(/data\s*:\s*text\/html/gi, '');
    s = s.replace(/on[a-z]+\s*=/gi, '');
    s = s.replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]/g, '');
    s = s.replace(/[<>]/g, '');
    s = s.replace(/\s+/g, ' ').trim();
    const limit = max || LIMITS.maxLabel;
    if (s.length > limit) s = s.slice(0, limit).trim();
    return s;
  }
  function looksDangerous(value) {
    const s = String(value ?? '');
    return /<\s*\/?\s*script/i.test(s) || /javascript\s*:/i.test(s) || /<\s*iframe/i.test(s) || /\bon[a-z]+\s*=/i.test(s) || /https?:\/\//i.test(s);
  }
  function isPlainObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }

  function cleanMap(src, max, errors, label) {
    const out = {};
    if (src == null) return out;
    if (!isPlainObject(src)) { errors.push(label + ' debe ser un objeto'); return out; }
    const keys = Object.keys(src);
    if (keys.length > LIMITS.maxKeysPerMap) { errors.push(label + ' excede el número de entradas'); return out; }
    for (const k of keys) {
      if (BAD_KEYS.has(k)) { errors.push('Clave no permitida en ' + label); continue; }
      if (typeof k !== 'string' || !k || k.length > 120) { errors.push('Clave inválida en ' + label); continue; }
      const v = src[k];
      if (typeof v !== 'string') { errors.push('Valor no textual en ' + label); continue; }
      if (looksDangerous(v) || looksDangerous(k)) { errors.push('Contenido no permitido en ' + label); continue; }
      const clean = sanitizeText(v, max);
      if (!clean) { errors.push('Etiqueta vacía en ' + label); continue; }
      out[k] = clean;
    }
    return out;
  }

  function validatePack(input) {
    const errors = [];
    if (!isPlainObject(input)) return { ok: false, errors: ['El paquete debe ser un objeto JSON'], pack: null };
    if (input.schema !== SCHEMA) errors.push('Esquema no compatible');
    const metaIn = isPlainObject(input.meta) ? input.meta : null;
    if (!metaIn) errors.push('Falta meta');
    const meta = {
      id: sanitizeText(metaIn && metaIn.id, LIMITS.maxMeta),
      name: sanitizeText(metaIn && metaIn.name, LIMITS.maxMeta),
      author: sanitizeText(metaIn && metaIn.author, LIMITS.maxMeta),
      version: sanitizeText(metaIn && metaIn.version, 24),
      kind: metaIn && KINDS.includes(metaIn.kind) ? metaIn.kind : null,
      createdAt: sanitizeText(metaIn && metaIn.createdAt, 40)
    };
    if (metaIn) {
      if (!meta.id) errors.push('Falta meta.id');
      if (!meta.name) errors.push('Falta meta.name');
      if (!meta.kind) errors.push('meta.kind debe ser standard, custom o private');
      for (const f of ['id', 'name', 'author', 'version', 'createdAt']) if (metaIn[f] != null && typeof metaIn[f] !== 'string') errors.push('meta.' + f + ' debe ser texto');
      for (const f of ['id', 'name', 'author']) if (looksDangerous(metaIn[f])) errors.push('Contenido no permitido en meta');
    }
    const allowedTop = new Set(['schema', 'meta', ...MAPS]);
    for (const k of Object.keys(input)) if (!allowedTop.has(k)) errors.push('Campo desconocido: ' + sanitizeText(k, 40));
    const pack = { schema: SCHEMA, meta };
    for (const m of MAPS) pack[m] = cleanMap(input[m], m === 'players' ? 48 : LIMITS.maxLabel, errors, m);
    const total = MAPS.reduce((n, m) => n + Object.keys(pack[m]).length, 0);
    if (!total) errors.push('El paquete no contiene nombres');
    return { ok: errors.length === 0, errors, pack: errors.length ? null : pack };
  }

  function clonePack(pack) { return JSON.parse(JSON.stringify(pack)); }

  /* ---------- aplicación sobre catálogo ---------- */
  const originals = typeof WeakMap === 'function' ? new WeakMap() : null;

  function allClubLists(cat) {
    const lists = [];
    if (Array.isArray(cat.clubs)) lists.push(cat.clubs);
    if (Array.isArray(cat.worldLeagues)) for (const lg of cat.worldLeagues) if (Array.isArray(lg.clubs)) lists.push(lg.clubs);
    if (Array.isArray(cat.worldClubs)) lists.push(cat.worldClubs);
    if (isPlainObject(cat.secondDivisions)) for (const s of Object.values(cat.secondDivisions)) if (s && Array.isArray(s.clubs)) lists.push(s.clubs);
    if (Array.isArray(cat.freeAgents)) lists.push(null);
    return lists;
  }

  function snapshotCatalog(cat) {
    const snap = { clubs: [], players: [], leagues: [], rivals: [], free: [] };
    const seenClub = new Set(), seenPlayer = new Set();
    const visitClub = (c) => {
      if (!c || typeof c !== 'object' || seenClub.has(c)) return;
      seenClub.add(c);
      snap.clubs.push({ ref: c, name: c.name, stadium: c.stadium, abbr: c.abbr, abbreviation: c.abbreviation, shortName: c.shortName,
        alias: c.identity ? c.identity.alias : undefined, city: c.identity ? c.identity.city : undefined });
      for (const r of c.rivalries || []) if (r && typeof r === 'object') snap.rivals.push({ ref: r, name: r.name });
      for (const p of c.players || []) visitPlayer(p);
    };
    const visitPlayer = (p) => {
      if (!p || typeof p !== 'object' || seenPlayer.has(p)) return;
      seenPlayer.add(p);
      snap.players.push({ ref: p, name: p.name, scoutName: p.scout ? p.scout.name : undefined, scoutClub: p.scout ? p.scout.club : undefined });
    };
    for (const list of allClubLists(cat)) if (list) for (const c of list) visitClub(c);
    for (const p of cat.freeAgents || []) visitPlayer(p);
    for (const lg of cat.leagues || []) snap.leagues.push({ ref: lg, name: lg.name });
    for (const lg of cat.worldLeagues || []) snap.leagues.push({ ref: lg, name: lg.name });
    if (isPlainObject(cat.secondDivisions)) for (const [lid, s] of Object.entries(cat.secondDivisions)) if (s) snap.leagues.push({ ref: s, name: s.name, second: lid });
    return snap;
  }

  function restoreSnapshot(snap) {
    for (const c of snap.clubs) {
      const r = c.ref;
      if (c.name !== undefined) r.name = c.name;
      if (c.stadium !== undefined) r.stadium = c.stadium;
      if (c.abbr !== undefined) r.abbr = c.abbr;
      if (c.abbreviation !== undefined) r.abbreviation = c.abbreviation;
      if (c.shortName !== undefined) r.shortName = c.shortName;
      if (r.identity) {
        if (c.alias !== undefined) r.identity.alias = c.alias;
        if (c.city !== undefined) r.identity.city = c.city;
      }
    }
    for (const p of snap.players) {
      if (p.name !== undefined) p.ref.name = p.name;
      if (p.ref.scout) {
        if (p.scoutName !== undefined) p.ref.scout.name = p.scoutName;
        if (p.scoutClub !== undefined) p.ref.scout.club = p.scoutClub;
      }
    }
    for (const l of snap.leagues) if (l.name !== undefined) l.ref.name = l.name;
    for (const r of snap.rivals) if (r.name !== undefined) r.ref.name = r.name;
  }

  let lastAliases = null;

  function buildPositionalAliases(cat, pack) {
    const clubKeys = Object.keys(pack.clubs || {});
    if (!clubKeys.length) return null;
    const sampleClub = (cat.clubs && cat.clubs[0]) || null;
    if (sampleClub && pack.clubs[sampleClub.id]) return null; // Direct IDs already match
    const byLeague = {};
    let hasPositional = false;
    for (const k of clubKeys) {
      const m = /^([a-z0-9]+)-cl_\d+$/i.exec(k);
      if (!m) continue;
      hasPositional = true;
      (byLeague[m[1]] = byLeague[m[1]] || []).push(k);
    }
    if (!hasPositional) return null;
    const cursor = {};
    const clubs = Object.create(null);
    const players = Object.create(null);
    let pIdx = 1;
    const seenIds = new Set();
    const visitList = (arr, fallbackLid) => {
      for (const c of (arr || [])) {
        if (!c || typeof c !== 'object' || seenIds.has(c.id)) continue;
        seenIds.add(c.id);
        const lid = c.leagueId || fallbackLid || '';
        const idx = cursor[lid] || 0;
        const keys = byLeague[lid] || [];
        if (idx < keys.length) {
          clubs[c.id] = keys[idx];
          cursor[lid] = idx + 1;
        }
        for (const p of (c.players || [])) {
          if (!p || typeof p !== 'object') continue;
          const pKey = 'pl_' + String(pIdx).padStart(4, '0');
          if (pack.players && pack.players[pKey]) players[p.id] = pKey;
          pIdx++;
        }
      }
    };
    visitList(cat.clubs);
    visitList(cat.worldClubs);
    if (Array.isArray(cat.worldLeagues)) for (const lg of cat.worldLeagues) visitList(lg.clubs, lg.id);
    if (isPlainObject(cat.secondDivisions)) for (const [lid, s] of Object.entries(cat.secondDivisions)) visitList(s && s.clubs, lid);
    return { clubs, players };
  }

  function applyClub(c, pack, stats, aliases) {
    const id = (aliases && aliases.clubs[c.id]) || c.id;
    if (pack.clubs[id]) { c.name = pack.clubs[id]; if (c.identity) c.identity.alias = pack.clubs[id]; stats.clubs++; }
    if (pack.stadiums[id] && 'stadium' in c) { c.stadium = pack.stadiums[id]; stats.stadiums++; }
    if (pack.cities && pack.cities[id] && c.identity) { c.identity.city = pack.cities[id]; stats.cities++; }
    if (pack.abbrs[id]) {
      if ('abbr' in c) c.abbr = pack.abbrs[id];
      if ('abbreviation' in c) c.abbreviation = pack.abbrs[id];
      if ('shortName' in c) c.shortName = pack.abbrs[id];
      stats.abbrs++;
    }
    for (const r of c.rivalries || []) {
      if (!r || typeof r !== 'object') continue;
      const rid = (aliases && aliases.clubs[r.clubId]) || r.clubId;
      const key = id + '>' + rid;
      if (pack.rivals[key]) { r.name = pack.rivals[key]; stats.rivals++; }
    }
    for (const p of c.players || []) applyPlayer(p, pack, stats, aliases);
  }
  function applyPlayer(p, pack, stats, aliases) {
    if (!p || typeof p !== 'object') return;
    const pid = (aliases && aliases.players[p.id]) || p.id;
    if (pack.players[pid]) { p.name = pack.players[pid]; stats.players++; }
    if (p.scout && typeof p.scout === 'object') {
      const sid = p.scout.id ? ((aliases && aliases.players[p.scout.id]) || p.scout.id) : null;
      if (sid && pack.players[sid]) p.scout.name = pack.players[sid];
      else if (pack.players[pid]) p.scout.name = pack.players[pid];
    }
  }

  function applyPackToCatalog(cat, pack, options) {
    const opts = options || {};
    if (!cat || typeof cat !== 'object') throw new Error('Catálogo inválido');
    if (opts.revert) return revertCatalog(cat);
    const v = validatePack(pack);
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    const clean = v.pack;
    if (originals && !originals.has(cat)) originals.set(cat, snapshotCatalog(cat));
    else if (originals && originals.has(cat) && opts.reset !== false) restoreSnapshot(originals.get(cat));
    const aliases = buildPositionalAliases(cat, clean);
    lastAliases = aliases;
    const stats = { clubs: 0, stadiums: 0, cities: 0, players: 0, abbrs: 0, rivals: 0, leagues: 0 };
    const seen = new Set();
    for (const list of allClubLists(cat)) if (list) for (const c of list) { if (seen.has(c)) continue; seen.add(c); applyClub(c, clean, stats, aliases); }
    for (const p of cat.freeAgents || []) applyPlayer(p, clean, stats, aliases);
    for (const lg of cat.leagues || []) if (clean.leagues[lg.id]) { lg.name = clean.leagues[lg.id]; stats.leagues++; }
    for (const lg of cat.worldLeagues || []) if (clean.leagues[lg.id]) { lg.name = clean.leagues[lg.id]; stats.leagues++; }
    if (isPlainObject(cat.secondDivisions)) for (const [lid, s] of Object.entries(cat.secondDivisions)) {
      if (s && clean.leagues['second:' + lid]) { s.name = clean.leagues['second:' + lid]; stats.leagues++; }
    }
    return { catalog: cat, stats, pack: clean };
  }

  function revertCatalog(cat) {
    if (originals && originals.has(cat)) { restoreSnapshot(originals.get(cat)); originals.delete(cat); return { catalog: cat, reverted: true }; }
    return { catalog: cat, reverted: false };
  }

  /* ---------- aplicación sobre estado de partida ---------- */
  function collectStateIds(state) {
    return state;
  }

  function applyPackToState(state, pack, options) {
    const opts = options || {};
    if (!state || typeof state !== 'object') throw new Error('Estado inválido');
    if (opts.revert) {
      const saved = state.__ctNamePackOriginals;
      if (saved && Array.isArray(saved)) {
        for (const item of saved) if (item && item.ref) item.ref[item.key] = item.value;
      }
      delete state.__ctNamePackOriginals;
      if (opts.clearPack !== false) delete state.namePack;
      return { state, reverted: !!saved };
    }
    const v = validatePack(pack);
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    const clean = v.pack;
    const originalsList = [];
    const seen = new Set();
    const stats = { labels: 0 };
    const remember = (ref, key) => { originalsList.push({ ref, key, value: ref[key] }); };
    const touch = (ref, key, value) => {
      if (typeof ref[key] !== 'string' || ref[key] === value) return;
      remember(ref, key);
      ref[key] = value;
      stats.labels++;
    };
    const visit = (node, depth) => {
      if (!node || typeof node !== 'object' || depth > 14 || seen.has(node)) return;
      seen.add(node);
      if (Array.isArray(node)) { for (const x of node) visit(x, depth + 1); return; }
      const rawId = typeof node.id === 'string' ? node.id : null;
      const pKey = rawId && (clean.players[rawId] ? rawId : (lastAliases && lastAliases.players[rawId]));
      const cKey = rawId && (clean.clubs[rawId] ? rawId : (lastAliases && lastAliases.clubs[rawId]));
      if (rawId) {
        if (pKey && clean.players[pKey] && typeof node.name === 'string') touch(node, 'name', clean.players[pKey]);
        if (cKey && clean.clubs[cKey]) {
          if (typeof node.name === 'string') touch(node, 'name', clean.clubs[cKey]);
          if (typeof node.aliasName === 'string') touch(node, 'aliasName', clean.clubs[cKey]);
          if (typeof node.realName === 'string') touch(node, 'realName', clean.clubs[cKey]);
          if (typeof node.stadium === 'string' && clean.stadiums[cKey]) touch(node, 'stadium', clean.stadiums[cKey]);
          if (typeof node.abbr === 'string' && clean.abbrs[cKey]) touch(node, 'abbr', clean.abbrs[cKey]);
        } else if (clean.stadiums[rawId] && typeof node.stadium === 'string') touch(node, 'stadium', clean.stadiums[rawId]);
        if (clean.leagues[rawId] && typeof node.name === 'string' && !(cKey && clean.clubs[cKey]) && !(pKey && clean.players[pKey])) touch(node, 'name', clean.leagues[rawId]);
      }
      const cidKey = typeof node.clubId === 'string' ? (clean.clubs[node.clubId] ? node.clubId : (lastAliases && lastAliases.clubs[node.clubId])) : null;
      if (cidKey && clean.clubs[cidKey] && typeof node.clubName === 'string') touch(node, 'clubName', clean.clubs[cidKey]);
      for (const k of Object.keys(node)) {
        if (k === 'namePack' || k === '__ctNamePackOriginals') continue;
        const val = node[k];
        if (val && typeof val === 'object') visit(val, depth + 1);
      }
    };
    if (state.__ctNamePackOriginals) applyPackToState(state, pack, { revert: true, clearPack: false });
    visit(state, 0);
    Object.defineProperty(state, '__ctNamePackOriginals', { value: originalsList, enumerable: false, configurable: true, writable: true });
    state.namePack = {
      schema: SCHEMA,
      id: clean.meta.id,
      name: clean.meta.name,
      kind: clean.meta.kind,
      version: clean.meta.version,
      pack: clonePack(clean)
    };
    return { state, stats, pack: clean };
  }

  function resolveLabel(kind, id, fallback, pack) {
    const p = pack && pack.pack && pack.schema !== SCHEMA ? pack.pack : pack;
    if (!p || typeof p !== 'object') return fallback;
    const map = kind === 'stadium' ? p.stadiums : kind === 'player' ? p.players : kind === 'abbr' ? p.abbrs : kind === 'league' ? p.leagues : kind === 'city' ? p.cities : kind === 'rival' ? p.rivals : kind === 'coach' ? p.coaches : p.clubs;
    if (map && typeof map[id] === 'string' && map[id]) return map[id];
    return fallback;
  }

  /* ---------- biblioteca local de paquetes ---------- */
  function listLocalPacks() {
    try {
      const raw = storage().get(PACKS_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map(x => validatePack(x)).filter(v => v.ok).map(v => v.pack);
    } catch (_) { return []; }
  }
  function saveLocalPack(pack) {
    const v = validatePack(pack);
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    if (v.pack.meta.kind === 'standard') throw new Error('El paquete estándar no se sobrescribe');
    const list = listLocalPacks().filter(p => p.meta.id !== v.pack.meta.id);
    list.push(v.pack);
    storage().set(PACKS_KEY, JSON.stringify(list));
    return v.pack;
  }
  function removeLocalPack(id) {
    const list = listLocalPacks().filter(p => p.meta.id !== id);
    storage().set(PACKS_KEY, JSON.stringify(list));
    return list;
  }

  /* ---------- JSON ---------- */
  function exportPackJSON(pack) {
    const v = validatePack(pack);
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    return JSON.stringify(v.pack, null, 2);
  }
  function importAllowed() {
    const cfg = (typeof globalThis !== 'undefined') && globalThis.CT_NAMEPACK_CONFIG;
    return !(cfg && cfg.allowPackImport === false);
  }
  function importPackJSON(text) {
    if (!importAllowed()) throw new Error('La importación está desactivada');
    if (typeof text !== 'string') throw new Error('JSON inválido');
    if (text.length > LIMITS.maxJsonChars) throw new Error('El archivo supera 10 MB');
    let data;
    try { data = JSON.parse(text); } catch (_) { throw new Error('JSON inválido'); }
    const v = validatePack(data);
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    return v.pack;
  }

  /* ---------- ZIP sin dependencias ---------- */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function u16(view, off) { return view.getUint16(off, true); }
  function u32(view, off) { return view.getUint32(off, true); }
  function toBytes(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    throw new Error('ZIP inválido');
  }
  function enc(str) { return new TextEncoder().encode(str); }
  function dec(bytes) { return new TextDecoder('utf-8', { fatal: false }).decode(bytes); }

  function nodeZlib() {
    try {
      if (typeof require === 'function') return require('zlib');
    } catch (_) {}
    return null;
  }

  async function inflateRaw(bytes, expected) {
    const z = nodeZlib();
    if (z && typeof z.inflateRawSync === 'function') {
      const out = z.inflateRawSync(bytes, { maxOutputLength: LIMITS.maxUncompressed });
      return new Uint8Array(out.buffer, out.byteOffset, out.byteLength);
    }
    if (typeof DecompressionStream === 'function') {
      const ds = new DecompressionStream('deflate-raw');
      const stream = new Blob([bytes]).stream().pipeThrough(ds);
      const reader = stream.getReader();
      const chunks = [];
      let total = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > LIMITS.maxUncompressed) { try { await reader.cancel(); } catch (_) {} throw new Error('El contenido supera 10 MB'); }
        chunks.push(value);
      }
      const out = new Uint8Array(total);
      let off = 0;
      for (const c of chunks) { out.set(c, off); off += c.byteLength; }
      return out;
    }
    throw new Error('Este entorno no puede descomprimir el ZIP');
  }

  function deflateRaw(bytes) {
    const z = nodeZlib();
    if (z && typeof z.deflateRawSync === 'function') {
      const out = z.deflateRawSync(bytes);
      return new Uint8Array(out.buffer, out.byteOffset, out.byteLength);
    }
    return null;
  }

  async function deflateRawAsync(bytes) {
    const sync = deflateRaw(bytes);
    if (sync) return sync;
    if (typeof CompressionStream === 'function') {
      const cs = new CompressionStream('deflate-raw');
      const stream = new Blob([bytes]).stream().pipeThrough(cs);
      const buf = await new Response(stream).arrayBuffer();
      return new Uint8Array(buf);
    }
    throw new Error('Este entorno no puede comprimir el ZIP');
  }

  function findEOCD(bytes) {
    const min = Math.max(0, bytes.length - 22 - 65535);
    for (let i = bytes.length - 22; i >= min; i--) {
      if (bytes[i] === 0x50 && bytes[i + 1] === 0x4b && bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) return i;
    }
    return -1;
  }

  async function readZip(input) {
    const bytes = toBytes(input);
    if (bytes.length < 22) throw new Error('ZIP inválido');
    if (bytes.length > LIMITS.maxUncompressed) throw new Error('El archivo supera 10 MB');
    const eocd = findEOCD(bytes);
    if (eocd < 0) throw new Error('ZIP inválido');
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const count = u16(view, eocd + 10);
    const cdSize = u32(view, eocd + 12);
    const cdOff = u32(view, eocd + 16);
    if (count > LIMITS.maxEntries) throw new Error('El ZIP tiene demasiadas entradas');
    if (cdOff + cdSize > bytes.length) throw new Error('ZIP inválido');
    const entries = [];
    let p = cdOff;
    let declared = 0;
    for (let i = 0; i < count; i++) {
      if (p + 46 > bytes.length || u32(view, p) !== 0x02014b50) throw new Error('ZIP inválido');
      const method = u16(view, p + 10);
      const crc = u32(view, p + 16);
      const compSize = u32(view, p + 20);
      const uncompSize = u32(view, p + 24);
      const nameLen = u16(view, p + 28);
      const extraLen = u16(view, p + 30);
      const commentLen = u16(view, p + 32);
      const localOff = u32(view, p + 42);
      const name = dec(bytes.subarray(p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
      if (name.endsWith('/')) continue;
      if (method !== 0 && method !== 8) throw new Error('Compresión ZIP no admitida');
      declared += uncompSize;
      if (uncompSize > LIMITS.maxUncompressed || declared > LIMITS.maxUncompressed) throw new Error('El contenido supera 10 MB');
      if (localOff + 30 > bytes.length || u32(view, localOff) !== 0x04034b50) throw new Error('ZIP inválido');
      const lNameLen = u16(view, localOff + 26);
      const lExtraLen = u16(view, localOff + 28);
      const dataStart = localOff + 30 + lNameLen + lExtraLen;
      if (dataStart + compSize > bytes.length) throw new Error('ZIP inválido');
      const payload = bytes.subarray(dataStart, dataStart + compSize);
      let data;
      if (method === 0) data = payload;
      else data = await inflateRaw(payload, uncompSize);
      if (data.length > LIMITS.maxUncompressed) throw new Error('El contenido supera 10 MB');
      if (data.length !== uncompSize) throw new Error('ZIP dañado');
      if (crc32(data) !== crc) throw new Error('ZIP dañado');
      entries.push({ name, data });
    }
    const total = entries.reduce((n, e) => n + e.data.length, 0);
    if (total > LIMITS.maxUncompressed) throw new Error('El contenido supera 10 MB');
    return entries;
  }

  function baseName(name) {
    const parts = String(name).replace(/\\/g, '/').split('/');
    return parts[parts.length - 1].toLowerCase();
  }

  function parseJsonBytes(data) {
    const text = dec(data);
    if (text.length > LIMITS.maxJsonChars) throw new Error('El archivo supera 10 MB');
    try { return JSON.parse(text); } catch (_) { throw new Error('JSON inválido'); }
  }

  function mergeSplit(files) {
    const pack = { schema: SCHEMA, meta: { id: 'importado', name: 'Importado', author: 'Local', version: '1.0.0', kind: 'custom', createdAt: new Date().toISOString() }, leagues: {}, clubs: {}, stadiums: {}, players: {}, abbrs: {}, rivals: {}, coaches: {} };
    const assign = (target, src) => {
      if (!isPlainObject(src)) throw new Error('JSON inválido');
      for (const [k, v] of Object.entries(src)) {
        if (BAD_KEYS.has(k)) continue;
        if (typeof v === 'string') target[k] = v;
        else if (isPlainObject(v) && typeof v.name === 'string') target[k] = v.name;
      }
    };
    if (files.leagues) assign(pack.leagues, files.leagues.leagues && isPlainObject(files.leagues.leagues) ? files.leagues.leagues : files.leagues);
    if (files.clubs) {
      const src = files.clubs.clubs && isPlainObject(files.clubs.clubs) ? files.clubs.clubs : files.clubs;
      if (isPlainObject(src)) {
        for (const [k, v] of Object.entries(src)) {
          if (typeof v === 'string') pack.clubs[k] = v;
          else if (isPlainObject(v)) {
            if (typeof v.name === 'string') pack.clubs[k] = v.name;
            if (typeof v.stadium === 'string') pack.stadiums[k] = v.stadium;
            if (typeof v.abbr === 'string') pack.abbrs[k] = v.abbr;
          }
        }
      }
    }
    if (files.stadiums) assign(pack.stadiums, files.stadiums.stadiums && isPlainObject(files.stadiums.stadiums) ? files.stadiums.stadiums : files.stadiums);
    if (files.players) assign(pack.players, files.players.players && isPlainObject(files.players.players) ? files.players.players : files.players);
    if (files.meta && isPlainObject(files.meta)) pack.meta = { ...pack.meta, ...files.meta, kind: KINDS.includes(files.meta.kind) ? files.meta.kind : 'custom' };
    return pack;
  }

  async function importPackZIP(input) {
    if (!importAllowed()) throw new Error('La importación está desactivada');
    const entries = await readZip(input);
    const byBase = {};
    for (const e of entries) byBase[baseName(e.name)] = e.data;
    if (byBase['pack.json']) return importPackJSON(dec(byBase['pack.json']));
    const files = {};
    for (const key of ['clubs', 'players', 'stadiums', 'leagues', 'meta']) if (byBase[key + '.json']) files[key] = parseJsonBytes(byBase[key + '.json']);
    if (!files.clubs && !files.players && !files.stadiums && !files.leagues) throw new Error('El ZIP no contiene un paquete');
    const v = validatePack(mergeSplit(files));
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    return v.pack;
  }

  function dosTime(date) {
    const d = date || new Date();
    const time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((Math.floor(d.getSeconds() / 2)) & 31);
    const day = (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
    return { time, day };
  }

  async function writeZip(files, method) {
    const useDeflate = method === 'deflate' || method === 8;
    const chunks = [];
    const central = [];
    let offset = 0;
    const stamp = dosTime(new Date('2026-12-25T00:00:00Z'));
    const push = (arr) => { chunks.push(arr); offset += arr.length; };
    for (const f of files) {
      const nameBytes = enc(f.name);
      const raw = typeof f.data === 'string' ? enc(f.data) : toBytes(f.data);
      const crc = crc32(raw);
      let payload = raw;
      let m = 0;
      if (useDeflate) { payload = await deflateRawAsync(raw); m = 8; }
      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0, true);
      lv.setUint16(8, m, true);
      lv.setUint16(10, stamp.time, true);
      lv.setUint16(12, stamp.day, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, payload.length, true);
      lv.setUint32(22, raw.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      local.set(nameBytes, 30);
      const localOffset = offset;
      push(local);
      push(payload);
      const cen = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cen.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0, true);
      cv.setUint16(10, m, true);
      cv.setUint16(12, stamp.time, true);
      cv.setUint16(14, stamp.day, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, payload.length, true);
      cv.setUint32(24, raw.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, localOffset, true);
      cen.set(nameBytes, 46);
      central.push(cen);
    }
    const cdOffset = offset;
    let cdSize = 0;
    for (const c of central) { push(c); cdSize += c.length; }
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, central.length, true);
    ev.setUint16(10, central.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, cdOffset, true);
    push(end);
    const out = new Uint8Array(offset);
    let o = 0;
    for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  }

  async function exportPackZIP(pack, options) {
    const opts = options || {};
    const json = exportPackJSON(pack);
    return writeZip([{ name: 'pack.json', data: json }], opts.method === 'deflate' ? 'deflate' : 'store');
  }

  async function importPackFile(name, data) {
    if (!importAllowed()) throw new Error('La importación está desactivada');
    if (/^https?:\/\//i.test(String(name || ''))) throw new Error('Solo se aceptan archivos locales');
    const lower = String(name || '').toLowerCase();
    if (lower.endsWith('.zip')) return importPackZIP(data);
    const text = typeof data === 'string' ? data : dec(toBytes(data));
    return importPackJSON(text);
  }

  /* ---------- editor ---------- */
  function createEditor(basePack) {
    const v = validatePack(basePack);
    if (!v.ok) throw new Error('Paquete inválido: ' + v.errors.join('; '));
    let draft = clonePack(v.pack);
    const original = clonePack(v.pack);
    return {
      search(query, catalog) {
        const q = sanitizeText(query, 60).toLowerCase();
        const hits = [];
        const scan = (map, kind) => {
          for (const [id, name] of Object.entries(map || {})) {
            if (!q || String(name).toLowerCase().includes(q) || id.toLowerCase().includes(q)) hits.push({ kind, id, name });
          }
        };
        scan(draft.clubs, 'club');
        scan(draft.players, 'player');
        return hits.slice(0, 80);
      },
      rename(kind, id, value) {
        const map = kind === 'stadium' ? 'stadiums' : kind === 'abbr' ? 'abbrs' : kind === 'player' ? 'players' : kind === 'league' ? 'leagues' : kind === 'city' ? 'cities' : 'clubs';
        if (!draft[map]) draft[map] = {};
        if (looksDangerous(value)) throw new Error('Contenido no permitido');
        const clean = sanitizeText(value, map === 'players' ? 48 : LIMITS.maxLabel);
        if (!clean) throw new Error('Nombre vacío');
        draft[map][id] = clean;
        return clean;
      },
      restore() { draft = clonePack(original); return clonePack(draft); },
      saveAsCustom(name) {
        const custom = clonePack(draft);
        custom.meta = {
          id: 'custom-' + Date.now().toString(36),
          name: sanitizeText(name || 'Personalizado', LIMITS.maxMeta) || 'Personalizado',
          author: 'Local',
          version: '1.0.0',
          kind: 'custom',
          createdAt: new Date().toISOString()
        };
        return saveLocalPack(custom);
      },
      exportJSON() { return exportPackJSON(draft); },
      current() { return clonePack(draft); }
    };
  }

  return {
    SCHEMA,
    STORAGE_KEYS,
    LIMITS,
    setBackend,
    sanitizeText,
    validatePack,
    applyPackToCatalog,
    revertCatalog,
    applyPackToState,
    resolveLabel,
    listLocalPacks,
    saveLocalPack,
    removeLocalPack,
    exportPackJSON,
    importPackJSON,
    importAllowed,
    exportPackZIP,
    importPackZIP,
    importPackFile,
    readZip,
    writeZip,
    createEditor,
    clonePack
  };
});
