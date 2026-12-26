/* R15.4.5 · Presentación Once Titulares, Bienvenida Temporada/Club, Selector Base de Datos y Hoja Interactiva */
(() => {
  'use strict';
  const WELCOME_KEY = 'ct.reflectores.welcome1545.v1';
  const shownFixtures = new Set();
  const shownWelcomes = new Set();
  let lastGoalIdx = '';
  let lastHalfSeen = false;
  let lastFinalSeen = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function initials(name) {
    const cleaned = String(name || 'CL').replace(/^(Club|CD|CF|FC|AC|SC|Real|Deportivo)\s+/i, '').replace(/[^A-Za-zÀ-ÿ0-9 ]+/g, '').trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (!parts.length) return 'CL';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function clubColor(clubId) {
    try {
      const cat = globalThis.CTCatalog05;
      const c = cat?.clubs?.find(x => x.id === clubId);
      if (c?.color && /^#[0-9a-f]{6}$/i.test(c.color)) return c.color;
    } catch {}
    return '#d9b24c';
  }

  function inkFor(hex) {
    const m = String(hex || '').match(/[a-f0-9]{2}/gi);
    if (!m || m.length < 3) return '#ffffff';
    const [r, g, b] = m.map(x => parseInt(x, 16));
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? '#12151c' : '#ffffff';
  }

  function formatMoney(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return '—';
    if (Math.abs(n) >= 1e6) return '$' + (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (Math.abs(n) >= 1e3) return '$' + Math.round(n / 1e3) + 'K';
    return '$' + Math.round(n);
  }

  /* 1. Hoja táctil interactiva de jugador (usada por sede.js y r14-equipo.js, cero <select>) */
  function openPlayerSheet(opts) {
    document.querySelector('.ct1545-sheet-backdrop')?.remove();
    const wrap = document.createElement('div');
    wrap.className = 'ct1545-sheet-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', opts.title || 'Jugador');

    const sectionsHtml = (opts.sections || []).map((sec, si) =>
      '<div class="ct1545-sheet-sec"><h4>' + esc(sec.label) + '</h4><div class="ct1545-chip-row">' +
      sec.chips.map((ch, ci) =>
        '<button type="button" class="ct1545-chip' + (ch.active ? ' is-active' : '') + '" data-si="' + si + '" data-ci="' + ci + '">' +
        '<span>' + esc(ch.label) + '</span>' +
        (ch.sub ? '<small>' + esc(ch.sub) + '</small>' : '') +
        '</button>'
      ).join('') +
      '</div></div>'
    ).join('');

    wrap.innerHTML =
      '<div class="ct1545-sheet">' +
      '<div class="ct1545-sheet-head"><div><h3>' + esc(opts.title || '') + '</h3>' +
      (opts.subtitle ? '<small>' + esc(opts.subtitle) + '</small>' : '') +
      '</div><button type="button" class="ct1545-sheet-close" aria-label="Cerrar">×</button></div>' +
      sectionsHtml +
      '</div>';

    const close = () => {
      document.removeEventListener('keydown', onKey);
      wrap.remove();
    };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);

    wrap.addEventListener('click', e => {
      if (e.target === wrap || e.target.closest('.ct1545-sheet-close')) {
        close();
        return;
      }
      const btn = e.target.closest('.ct1545-chip');
      if (!btn) return;
      const si = Number(btn.dataset.si), ci = Number(btn.dataset.ci);
      const chip = opts.sections?.[si]?.chips?.[ci];
      if (chip?.onSelect) {
        const keepOpen = chip.onSelect();
        if (keepOpen !== true) close();
      } else {
        close();
      }
    });

    document.body.appendChild(wrap);
  }

  /* 2. Presentación compacta de los Once Titulares pre-partido (referencia KAISER) */
  function extractLiveMatchInfo() {
    const sess = globalThis.EstadioDemo?.session;
    const st = sess?.state;
    const w = st?.world40;
    const host = document.getElementById('host04');
    if (!host || !host.classList.contains('est-live')) return null;
    const scoreEl = host.querySelector('.cmp42-score[data-fixture44]');
    const fixtureId = scoreEl?.dataset?.fixture44;
    if (!fixtureId) return null;

    const live = st?.live42 || st?.match42 || null;
    const focusM = live?.focus?.m || null;
    const focusF = live?.focus?.f || null;

    const homeId = focusF?.home || focusM?.teams?.home?.clubId || host.dataset.estHomeClub || st?.clubId;
    const awayId = focusF?.away || focusM?.teams?.away?.clubId || scoreEl?.dataset?.rival44;

    const getClubName = (cid, fallbackEl) => {
      const n = w?.clubs?.[cid]?.name || globalThis.CTCatalog05?.clubs?.find(x => x.id === cid)?.name;
      return n || fallbackEl?.textContent?.replace(/·\s*Tú/i, '').trim() || 'Club';
    };
    const teamEls = scoreEl ? [...scoreEl.querySelectorAll('.team strong, .team b, .team')] : [];
    const homeName = getClubName(homeId, teamEls[0]);
    const awayName = getClubName(awayId, teamEls[teamEls.length - 1]);

    const getXI = (side, cid) => {
      const teamObj = focusM?.teams?.[side];
      if (teamObj?.xi?.length && teamObj?.players?.length) {
        const byId = new Map(teamObj.players.map(p => [p.id, p]));
        return teamObj.xi.slice(0, 11).map((pid, idx) => {
          const p = byId.get(pid);
          return { num: p?.number || (idx + 1), name: p?.name || 'Jugador ' + (idx + 1) };
        });
      }
      if (w?.people && cid) {
        const club = w.clubs?.[cid];
        const xiIds = club?.lineup?.length >= 11 ? club.lineup.slice(0, 11) :
          Object.values(w.people).filter(p => p && !p.retired && (p.club === cid || p.clubId === cid || globalThis.CT152?.clubOf?.(w, p) === cid)).sort((a, b) => (b.ovr || 0) - (a.ovr || 0)).slice(0, 11).map(p => p.id);
        return xiIds.map((pid, idx) => {
          const p = w.people[pid];
          return { num: p?.number || (idx + 1), name: p?.name || 'Jugador ' + (idx + 1) };
        });
      }
      return [];
    };

    const homeXI = getXI('home', homeId);
    const awayXI = getXI('away', awayId);
    if (homeXI.length < 7 || awayXI.length < 7) return null;

    const contextText = (
      host.querySelector('.est-stamp h2, .est-stamp strong, .est-context h2, .est-context strong')?.textContent ||
      host.querySelector('.est-context')?.textContent || ''
    ).replace(/\s+/g, ' ').trim();
    const roundNumRaw = Number(focusF?.round || live?.round || w?.round || st?.round || 0);
    const roundMatch = contextText.match(/Jornada\s*(\d+)|\bJ(\d+)\b|Cuartos(?:\s+de\s+final)?|Semifinal|Final/i);
    let roundLabel = 'JORNADA 1';
    if (roundMatch) {
      const n = roundMatch[1] || roundMatch[2];
      roundLabel = n ? 'JORNADA ' + n : roundMatch[0].toUpperCase();
    } else if (Number.isFinite(roundNumRaw) && roundNumRaw > 0) {
      roundLabel = 'JORNADA ' + roundNumRaw;
    } else if (focusF?.stage && /final|semi|cuartos/i.test(String(focusF.stage))) {
      roundLabel = String(focusF.stage).toUpperCase();
    }

    const catClub = globalThis.CTCatalog05?.clubs?.find(x => x.id === homeId || x.id === awayId);
    const catLeague = catClub && globalThis.CTCatalog05?.leagues?.find(l => l.id === catClub.leagueId);
    let compName = contextText
      .replace(/^\s*CT\s*(?=[A-ZÁÉÍÓÚÑ])/i, '').replace(/DESDE\s+LA\s+BANDA/ig, '')
      .replace(/·?\s*(?:Apertura|Clausura)?\s*·?\s*(?:Jornada\s*\d+|J\d+).*$/i, '')
      .replace(/^\s*·\s*|\s*·\s*$/g, '')
      .trim();
    if (!compName || /^liga$/i.test(compName)) {
      compName = catLeague?.name || w?.league?.name || 'Liga';
    }

    return {
      fixtureId,
      compName,
      roundLabel,
      home: { id: homeId, name: homeName, color: (getComputedStyle(host).getPropertyValue('--team-home').trim() || clubColor(homeId)), form: focusM?.teams?.home?.formation || w?.clubs?.[homeId]?.formation || '', xi: homeXI },
      away: { id: awayId, name: awayName, color: (getComputedStyle(host).getPropertyValue('--team-away').trim() || clubColor(awayId)), form: focusM?.teams?.away?.formation || w?.clubs?.[awayId]?.formation || '', xi: awayXI },
    };
  }

  function renderCrestMarkup(club) {
    try {
      if (globalThis.CTCrest && typeof globalThis.CTCrest.svg === 'function') {
        const markup = globalThis.CTCrest.svg(club.id || club.name, 'ct1545-xi-crest-svg');
        if (markup && markup.includes('<svg')) return markup;
      }
    } catch {}
    const bg = esc(club.color || '#2c4d8a');
    const fg = esc(inkFor(club.color || '#2c4d8a'));
    return '<svg class="ct1545-xi-crest-svg" viewBox="0 0 48 52" aria-hidden="true">' +
      '<path d="M7 6H41V24Q41 38 24 46Q7 38 7 24Z" fill="' + bg + '" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>' +
      '<text x="24" y="29" text-anchor="middle" fill="' + fg + '" font-size="13" font-weight="900" font-family="system-ui,sans-serif">' + esc(initials(club.name)) + '</text>' +
      '</svg>';
  }

  function showPreMatchXI(info) {
    if (!info || shownFixtures.has(info.fixtureId)) return;
    if (document.querySelector('.ct1545-xi-overlay')) return;
    shownFixtures.add(info.fixtureId);

    const host = document.getElementById('host04');
    const pauseBtn = host?.querySelector('.deck44-transport');
    let autoPaused = false;
    if (pauseBtn && host?.dataset.estPaused !== 'true') {
      try { pauseBtn.click(); autoPaused = true; } catch {}
    }

    const shortName = full => {
      const s = String(full || '').trim();
      if (s.length <= 18) return s;
      const parts = s.split(/\s+/);
      if (parts.length >= 2) return parts[0][0] + '. ' + parts.slice(1).join(' ');
      return s.slice(0, 17) + '…';
    };

    const trophySvg = '<svg class="ct1545-xi-trophy" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M18 4h2a1 1 0 0 1 1 1v2a5 5 0 0 1-4.1 4.92A6 6 0 0 1 13 14.9V17h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a6 6 0 0 1-3.9-2.98A5 5 0 0 1 3 7V5a1 1 0 0 1 1-1h2V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1ZM5 6v1a3 3 0 0 0 1.8 2.75A6.9 6.9 0 0 1 6 6.5V6H5Zm14 0h-1v.5c0 1.15-.28 2.25-.8 3.25A3 3 0 0 0 19 7V6Z"/></svg>';

    const overlay = document.createElement('div');
    overlay.className = 'ct1545-xi-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Once titulares');

    const homeList = info.home.xi.map(p => '<li>' + esc(shortName(p.name)) + '</li>').join('');
    const awayList = info.away.xi.map(p => '<li>' + esc(shortName(p.name)) + '</li>').join('');

    overlay.innerHTML =
      '<div class="ct1545-xi-stage">' +
        '<div class="ct1545-xi-head">' +
          '<div class="ct1545-xi-comp">' + trophySvg + '<span>' + esc(info.compName) + '</span></div>' +
          '<h2 class="ct1545-xi-round">' + esc(info.roundLabel) + '</h2>' +
        '</div>' +
        '<div class="ct1545-xi-versus">' +
          '<div class="ct1545-xi-club">' +
            '<div class="ct1545-xi-crest">' + renderCrestMarkup(info.home) + '</div>' +
            '<div class="ct1545-xi-club-name">' + esc(info.home.name) + '</div>' +
          '</div>' +
          '<div class="ct1545-xi-divider" aria-hidden="true"></div>' +
          '<div class="ct1545-xi-club">' +
            '<div class="ct1545-xi-crest">' + renderCrestMarkup(info.away) + '</div>' +
            '<div class="ct1545-xi-club-name">' + esc(info.away.name) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ct1545-xi-cols">' +
          '<ul class="ct1545-xi-col is-home">' + homeList + '</ul>' +
          '<ul class="ct1545-xi-col is-away">' + awayList + '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="ct1545-xi-actions">' +
        '<button type="button" class="ct1545-xi-skip" data-xi-skip>Saltar</button>' +
      '</div>';

    let closed = false;
    const finish = () => {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKey);
      overlay.remove();
      if (autoPaused && host?.dataset.estPaused === 'true') {
        const pb = host.querySelector('.deck44-transport');
        try { pb?.click(); } catch {}
      }
      globalThis.CT1545Audio?.startCrowd?.();
      globalThis.CT1545Audio?.playWhistle?.('kickoff');
    };
    const onKey = e => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', finish);
    overlay.querySelector('[data-xi-skip]').onclick = e => { e.stopPropagation(); finish(); };
    document.body.appendChild(overlay);
  }

  /* 3. Presentación editorial al iniciar nueva temporada / nuevo club */
  function readWelcomeSeen() {
    try { return JSON.parse(localStorage.getItem(WELCOME_KEY) || '{}') || {}; } catch { return {}; }
  }
  function markWelcomeSeen(key) {
    try {
      const m = readWelcomeSeen();
      m[key] = Date.now();
      localStorage.setItem(WELCOME_KEY, JSON.stringify(m));
    } catch {}
  }

  function showWelcomeIfNeeded() {
    if (document.querySelector('.ct1545-welcome-overlay') || document.querySelector('.ct1545-xi-overlay')) return;
    const wrapped = document.getElementById('wrapped04');
    const host = document.getElementById('host04');
    if (!wrapped || wrapped.hidden || !host || host.classList.contains('est-live')) return;

    const sess = globalThis.EstadioDemo?.session;
    const st = sess?.state;
    const w = st?.world40;
    if (!st || !w || !st.clubId) return;

    const club = w.clubs?.[st.clubId];
    if (!club) return;
    const seasonNum = Number(w.season || st.season || 1);
    const key = st.clubId + ':s' + seasonNum;
    const isFreshCareer = !!globalThis.__ct1545NewCareer;
    const seen = readWelcomeSeen();

    if (shownWelcomes.has(key)) { globalThis.__ct1545NewCareer = false; return; }
    if (!isFreshCareer && seen[key]) { shownWelcomes.add(key); return; }
    const roundNum = Number(w.round || w.jornada || 1);
    if (!isFreshCareer && roundNum > 2) {
      shownWelcomes.add(key);
      markWelcomeSeen(key);
      return;
    }

    globalThis.__ct1545NewCareer = false;
    shownWelcomes.add(key);
    markWelcomeSeen(key);

    const color = clubColor(st.clubId);
    const league = globalThis.CTCatalog05?.leagues?.find(l => l.id === club.leagueId) ||
      globalThis.CTCatalog05?.worldLeagues?.find(l => l.id === club.leagueId);
    const compName = league?.name || 'Primera División';
    const catClub = globalThis.CTCatalog05?.clubs?.find(x => x.id === st.clubId);
    const rawStad = catClub?.stadium || catClub?.venue || (typeof club.stadium === 'string' && !/^\d+$/.test(club.stadium) ? club.stadium : '') || (typeof club.venue === 'string' ? club.venue : '');
    const stadiumName = rawStad || ('Estadio ' + club.name.replace(/^Club\s+/i, ''));
    const rawCap = Number(catClub?.capacity || club.capacity || club.stadiumCapacity || (typeof club.stadium === 'object' ? club.stadium?.capacity : 0) || 28000);
    const capacity = (Number.isFinite(rawCap) && rawCap >= 1000 && rawCap <= 150000 ? rawCap : 28000).toLocaleString('es-MX');
    const budget = formatMoney(club.budget ?? club.transferBudget ?? w.finances?.[st.clubId]?.cash ?? 12000000);
    const objText = club.boardObjective || club.objective || (
      (club.tier === 1 || (club.reputation || 70) >= 78) ? 'Pelear por el título y clasificar a fase final' :
      (club.reputation || 65) >= 66 ? 'Clasificar a la fase final y consolidar el proyecto' :
      'Mantener la categoría y desarrollar talento joven'
    );

    let stadiumSvg = '';
    try {
      if (globalThis.EstadioDemo?.scene) {
        stadiumSvg = '<svg viewBox="0 0 1200 690" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          globalThis.EstadioDemo.scene('wel1545', { home: color, away: '#d9b24c' }, false, 0.85) + '</svg>';
      }
    } catch {}

    const overlay = document.createElement('div');
    overlay.className = 'ct1545-welcome-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Inicio de temporada');

    overlay.innerHTML =
      '<article class="ct1545-welcome-card">' +
        '<div class="ct1545-welcome-hero">' +
          stadiumSvg +
          '<div class="ct1545-welcome-badge">' +
            '<div class="ct1545-welcome-crest" style="background:' + esc(color) + ';color:' + esc(inkFor(color)) + '">' + esc(initials(club.name)) + '</div>' +
            '<div class="ct1545-welcome-title">' +
              '<small>Temporada ' + esc(seasonNum) + ' · ' + esc(compName) + '</small>' +
              '<h2>' + esc(club.name) + '</h2>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ct1545-welcome-body">' +
          '<div class="ct1545-welcome-grid">' +
            '<div class="ct1545-welcome-stat"><small>Estadio</small><strong>' + esc(stadiumName) + '</strong></div>' +
            '<div class="ct1545-welcome-stat"><small>Aforo · Presupuesto</small><strong>' + esc(capacity) + ' · ' + esc(budget) + '</strong></div>' +
          '</div>' +
          '<div class="ct1545-welcome-obj"><small>Objetivo de la directiva</small><p>' + esc(objText) + '</p></div>' +
          '<button type="button" class="ct1545-welcome-btn" data-welcome-go>Continuar</button>' +
        '</div>' +
      '</article>';

    overlay.querySelector('[data-welcome-go]').onclick = () => {
      globalThis.CT1545Audio?.playConfirm?.();
      overlay.remove();
    };
    document.body.appendChild(overlay);
  }

  /* 4. Selector limpio de «Base de datos» en Nueva Carrera (R15.4.6) */
  const DB_CHOICE_KEY = 'ct.reflectores.dbchoice1546.v1';
  function mountDbSelector() {
    const clubsBox = document.getElementById('clubes04');
    if (!clubsBox || !clubsBox.parentElement) return;
    const NP = globalThis.CTNamePack;
    if (!NP) return;
    const cfg = globalThis.CT_NAMEPACK_CONFIG || { edition: 'store', allowPackImport: true };
    const isPrivate = cfg.edition === 'private';
    const allowImport = cfg.allowPackImport !== false;

    let box = document.getElementById('ct1545-db-selector');
    if (!box) {
      box = document.createElement('section');
      box.id = 'ct1545-db-selector';
      box.className = 'ct1545-db-box';
      box.setAttribute('aria-label', 'Base de datos');
      clubsBox.parentElement.insertBefore(box, clubsBox);
    }

    const defaultId = isPrivate ? 'classic' : 'standard';
    const getActiveId = () => {
      try {
        const saved = localStorage.getItem(DB_CHOICE_KEY);
        if (saved) {
          if (saved === 'classic' && !isPrivate) return 'standard';
          return saved;
        }
      } catch {}
      return defaultId;
    };
    const setActiveId = id => {
      try { localStorage.setItem(DB_CHOICE_KEY, id); } catch {}
    };

    const renderDb = () => {
      const packs = typeof NP.listLocalPacks === 'function' ? NP.listLocalPacks() : [];
      const activeId = getActiveId();
      const pillsArr = [];
      if (isPrivate) {
        pillsArr.push(
          '<button type="button" class="ct1545-db-pill' + (activeId === 'classic' ? ' is-active' : '') + '" data-db-id="classic">Clásica</button>'
        );
      }
      pillsArr.push(
        '<button type="button" class="ct1545-db-pill' + (activeId === 'standard' ? ' is-active' : '') + '" data-db-id="standard">Estándar</button>'
      );
      for (const p of packs) {
        const pid = p?.meta?.id || p?.id;
        const pname = p?.meta?.name || p?.name || pid;
        if (!pid) continue;
        pillsArr.push(
          '<button type="button" class="ct1545-db-pill' + (activeId === pid ? ' is-active' : '') + '" data-db-id="' + esc(pid) + '">' + esc(pname) + '</button>'
        );
      }

      const noteText = isPrivate
        ? 'Elige Clásica o Estándar con un toque. Los archivos importados se guardan en tu dispositivo.'
        : 'Estándar incluida de fábrica. Puedes importar archivos locales en tu dispositivo.';

      box.innerHTML =
        '<div class="ct1545-db-head">' +
          '<strong>Base de datos</strong>' +
          (allowImport ? '<button type="button" class="ct1545-db-import" data-db-import>Importar</button>' : '') +
        '</div>' +
        '<div class="ct1545-db-pills" role="group" aria-label="Elegir base de datos">' + pillsArr.join('') + '</div>' +
        '<p class="ct1545-db-note">' + esc(noteText) + '</p>' +
        (allowImport ? '<input type="file" accept=".json,.zip,application/json,application/zip" hidden data-db-file>' : '');

      box.querySelectorAll('[data-db-id]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.dbId;
          if (id === 'classic' && isPrivate) {
            setActiveId('classic');
            globalThis.CT14Entrada?.restaurarBaseOriginal?.();
          } else if (id === 'standard') {
            setActiveId('standard');
            const std = globalThis.CT_STANDARD_PACK;
            if (std && globalThis.CT14Entrada?.aplicarPaquete) {
              globalThis.CT14Entrada.aplicarPaquete(std, true);
            }
          } else {
            const loaded = packs.find(p => (p?.meta?.id || p?.id) === id);
            if (loaded && globalThis.CT14Entrada?.aplicarPaquete) {
              setActiveId(id);
              globalThis.CT14Entrada.aplicarPaquete(loaded, false);
            }
          }
          renderDb();
        };
      });

      const impBtn = box.querySelector('[data-db-import]');
      const fileInp = box.querySelector('[data-db-file]');
      if (impBtn && fileInp) {
        impBtn.onclick = () => fileInp.click();
        fileInp.onchange = async () => {
          const f = fileInp.files?.[0];
          if (!f) return;
          try {
            const res = typeof NP.importPackFile === 'function' ? await NP.importPackFile(f) : null;
            const pack = res?.pack || res;
            if (pack && globalThis.CT14Entrada?.aplicarPaquete) {
              if (typeof NP.saveLocalPack === 'function') NP.saveLocalPack(pack);
              const pid = pack.meta?.id || ('local-' + Date.now().toString(36));
              setActiveId(pid);
              globalThis.CT14Entrada.aplicarPaquete(pack, false);
              globalThis.CT1545Audio?.playConfirm?.();
            }
            renderDb();
          } catch (err) {
            const n = document.getElementById('notice04');
            if (n) { n.hidden = false; n.textContent = 'No se pudo importar: ' + (err?.message || err); }
          } finally {
            fileInp.value = '';
          }
        };
      }
    };

    renderDb();
  }

  // Click delegation for direct role chips inside in-match Alineación modal (zero <select>)
  document.addEventListener('click', e => {
    const chip = e.target?.closest?.('[data-role1546-pid]');
    if (!chip) return;
    e.preventDefault();
    e.stopPropagation();
    const pid = chip.dataset.role1546Pid;
    const gid = chip.dataset.role1546Gid || pid;
    const roleVal = chip.dataset.role1546Val || 'balanced';
    const sess = globalThis.EstadioDemo?.session;
    const m = sess?.day?.focus?.m;
    const st = sess?.state;
    if (m?.league) {
      m.league.roles1546 = m.league.roles1546 || {};
      m.league.roles1546[pid] = roleVal;
    }
    if (st?.plans63) {
      const slot = Number.isInteger(st.r14Team?.activePlan) ? st.r14Team.activePlan : 0;
      if (st.plans63[slot]) {
        st.plans63[slot].roles = st.plans63[slot].roles || {};
        if (roleVal === 'balanced') delete st.plans63[slot].roles[gid];
        else st.plans63[slot].roles[gid] = roleVal;
      }
    }
    const bar = chip.closest('.ct1546-role-chips');
    if (bar) {
      bar.querySelectorAll('[data-role1546-pid]').forEach(b => {
        const active = b === chip;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
    // Update pitch node badge immediately
    const node = document.querySelector('.ct1546-pitch-node[data-value44="' + CSS.escape(pid) + '"]');
    if (node) {
      let em = node.querySelector('.ct1546-p-role');
      if (roleVal === 'balanced') { em?.remove(); }
      else {
        if (!em) { em = document.createElement('em'); em.className = 'ct1546-p-role'; node.appendChild(em); }
        em.textContent = chip.textContent.trim();
      }
    }
    globalThis.CT1545Audio?.playClick?.();
  }, true);

  /* 5. Observador ligero de estado del partido y sede */
  let pollTimer = 0;
  function tickState() {
    const host = document.getElementById('host04');
    if (host && host.classList.contains('est-live')) {
      const info = extractLiveMatchInfo();
      if (info && !shownFixtures.has(info.fixtureId)) {
        showPreMatchXI(info);
      }
      const A = globalThis.CT1545Audio;
      if (A) {
        A.syncButtons();
        const paused = host.dataset.estPaused === 'true';
        if (paused) A.setCrowdEnergy(0.08);
        else {
          const phase = host.querySelector('#mode70, .match27-phase')?.textContent || '';
          A.setCrowdEnergy(/destacada|ocasión|remate|peligro/i.test(phase) ? 0.72 : 0.32);
        }
        const gIdx = host.dataset.estGoalIndex || '';
        if (gIdx && gIdx !== lastGoalIdx) {
          lastGoalIdx = gIdx;
          A.playGoalRoar(host.dataset.estGoal === 'away');
        }
        const isHalf = !!host.querySelector('#halftime27:not([hidden])');
        if (isHalf && !lastHalfSeen) { lastHalfSeen = true; A.playWhistle('halftime'); }
        if (!isHalf) lastHalfSeen = false;

        const isFinal = !!host.querySelector('.result27:not([hidden])');
        if (isFinal && !lastFinalSeen) { lastFinalSeen = true; A.playWhistle('fulltime'); A.stopCrowd(); }
        if (!isFinal) lastFinalSeen = false;
      }
    } else {
      globalThis.CT1545Audio?.stopCrowd?.();
      showWelcomeIfNeeded();
    }

    const settingsBox = document.querySelector('#ct-np-settings-slot, [data-panel="ajustes"], .ct14-settings-card');
    if (settingsBox && !settingsBox.querySelector('[data-ct1545-audio-toggle]')) {
      const row = document.createElement('div');
      row.style.cssText = 'margin:10px 0;padding:10px 12px;border-radius:12px;background:#13161e;border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;gap:10px;';
      row.innerHTML = '<div><strong style="display:block;font-size:.86rem;color:#f4f7fc">Audio del juego</strong><small style="color:#9ba7ba;font-size:.74rem">Ambiente de estadio, silbato y toques de menú</small></div><button type="button" class="ct1545-db-import" data-ct1545-audio-toggle aria-pressed="' + String(globalThis.CT1545Audio?.isEnabled?.() ?? true) + '">' + (globalThis.CT1545Audio?.isEnabled?.() !== false ? 'Sonido: Activado' : 'Sonido: Silenciado') + '</button>';
      row.querySelector('[data-ct1545-audio-toggle]').onclick = () => globalThis.CT1545Audio?.toggle?.();
      settingsBox.prepend(row);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountDbSelector();
    if (!pollTimer) pollTimer = setInterval(tickState, 420);
  });

  document.addEventListener('click', e => {
    const btn = e.target?.closest?.('[data-live42="sound27"]');
    if (btn && globalThis.CT1545Audio) {
      globalThis.CT1545Audio.toggle();
    }
  }, true);

  globalThis.CT1545UI = Object.freeze({
    openPlayerSheet,
    showPreMatchXI,
    showWelcomeIfNeeded,
    mountDbSelector,
  });
})();
