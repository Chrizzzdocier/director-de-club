(() => {
  'use strict';
  const ready = new WeakSet();
  const sectionCopy = {
    market: ['01', 'Mercado de fichajes', 'Las decisiones que cambian el once.', 'Transfer market', 'Decisions that shape your starting XI.'],
    finance: ['02', 'Finanzas del club', 'Caja, compromisos y margen para competir.', 'Club finances', 'Cash, commitments and room to compete.'],
    competitions: ['03', 'Competiciones', 'La jornada, la tabla y lo que viene.', 'Competitions', 'Fixtures, standings and what comes next.'],
    inbox: ['04', 'Buzón del club', 'Avisos de la directiva y del cuerpo técnico.', 'Club inbox', 'Updates from the board and staff.'],
    news: ['05', 'Sala de prensa', 'La actualidad del club.', 'Press room', 'The latest from the club.'],
    training: ['06', 'Entrenamiento', 'El trabajo semanal del plantel.', 'Training', 'Your squad’s week on the training ground.'],
    academy: ['07', 'Cantera y ojeadores', 'Observación, desarrollo y futuro.', 'Academy and scouting', 'Scouting, development and the future.'],
  };
  const el = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content != null) node.textContent = content;
    return node;
  };
  const english = node => (document.documentElement.lang?.startsWith('en') || /^(Full time|THE INTERVAL)$/i.test(node?.textContent?.trim() ?? ''));
  function stadium(wrapper, key, match) {
    const box = el('div', 'intervalo-stadium');
    box.setAttribute('aria-hidden', 'true');
    const art = window.EstadioDemo?.scene?.(key,match?.m?EstadioDemo.sectorColors(match.m.teams,match.r?.focus?.f?.home):undefined,true,match?.m?.league?.venue44?.neutral?undefined:match?.m?.league?.venue44?.crowd);
    if (typeof art === 'string' && art.trim()) {
      const template = document.createElement('template');
      template.innerHTML = '<svg viewBox="0 0 1200 690" preserveAspectRatio="xMidYMid slice" focusable="false">' + art + '</svg>';
      box.append(template.content);
    }
    wrapper.prepend(box);
    return box;
  }
  function teamName(side, native, fallback, id) {
    const node = el('span','intervalo-team');
    node.dataset.side = side;
    const name = native?.textContent?.trim() || fallback;
    const badge = el('i','intervalo-crest',name?.split(/\s+/).slice(0,2).map(s => s[0]).join('').toUpperCase() ?? '');
    badge.setAttribute('aria-hidden','true');
    if(id){badge.innerHTML=EstadioDemo.crest(id);node.style.setProperty('--identity',EstadioDemo.cat(id)?.identity.colors.home??'#9db6d2');}
    node.append(badge,el('span','intervalo-club', name));
    return node;
  }
  // R15.3.1 · Goleadores del medio tiempo separados por equipo (2 columnas bajo cada escudo)
  function goalBenefitSide(m,e) {
    // El lado que suma el gol es e.side. Si algún día existe autogol, el beneficiado es el rival del autor.
    const own = e?.ownGoal === true || e?.own === true || e?.autogol === true;
    const actorSide = ['home','away'].includes(e?.side) ? e.side : null;
    if (!own) return actorSide;
    const scorerSide = ['home','away'].includes(e?.scorerSide) ? e.scorerSide : actorSide;
    return scorerSide === 'home' ? 'away' : scorerSide === 'away' ? 'home' : null;
  }
  function goalTag(m,e,en) {
    const tags = [];
    if (e?.ownGoal === true || e?.own === true || e?.autogol === true) tags.push(en ? 'o.g.' : 'a.g.');
    const pen = e?.penalty === true || e?.setPiece === 'penalty' || e?.route === 'penalty' || e?.restart === 'penalty' || e?.fromPenalty === true;
    if (pen && !tags.length) tags.push('pen.');
    return tags.length ? '(' + tags.join(', ') + ')' : '';
  }
  function goalRows(m,en,leftSide) {
    const events = m?.events ?? [];
    const halfAt = events.findIndex(e=>e.type==='half');
    const rows = events.filter((e,i)=>e.type==='goal' && (halfAt < 0 || i < halfAt));
    if (!rows.length) return null;
    const left = leftSide === 'away' ? 'away' : 'home';
    const right = left === 'home' ? 'away' : 'home';
    const list = el('div','intervalo-goals ct1531-ht-goals');
    list.setAttribute('role','group');
    list.setAttribute('aria-label',en?'First-half goals by team':'Goles del primer tiempo por equipo');
    const cols = {};
    for (const [key,engineSide] of [['local',left],['visita',right]]) {
      const col = el('ul','ct1531-ht-col');
      col.dataset.side = key;
      col.dataset.engineSide = engineSide;
      col.setAttribute('aria-label', m?.teams?.[engineSide]?.name ?? (key==='local' ? (en?'Home':'Local') : (en?'Away':'Visita')));
      cols[engineSide] = col;
      list.append(col);
    }
    for (const e of rows) {
      const benefit = goalBenefitSide(m,e) ?? left;
      const player = Object.values(m.teams??{}).flatMap(t=>t.players??[]).find(p=>p.id===e.actor) ??
        m.teams?.[e.side]?.players?.find(p=>p.id===e.actor);
      const row = el('li','');
      row.dataset.benefit = benefit;
      row.append(el('time','',String(e.minute??'—')+(e.added?'+'+e.added:'')+'′'),
        el('span','',player?.name??(en?'Scorer not recorded':'Autor no registrado')));
      const tag = goalTag(m,e,en);
      if (tag) row.append(el('small','ct1531-goal-tag',tag));
      (cols[benefit] ?? cols[left]).append(row);
    }
    return list;
  }
  function addStat(parent,label,left,right,title) {
    if (left==null||right==null) return;
    const row=el('span','',label+' ');
    row.append(el('b','',left+' : '+right));
    if(title)row.title=title;
    parent.append(row);
  }
  const ICONS1512={
    talk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 12.5z"/></svg>',
    orders:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5h6v3H9zM8.5 11h7M8.5 15h5"/></svg>',
    lineup:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4 4 6.5 6 10l1.5-.8V20h9V9.2L18 10l2-3.5L16 4a4 4 0 0 1-8 0z"/></svg>',
    play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>'
  };
  function decorateHalf1512(controls,m,en){
    if(!controls)return;
    const talk=[...controls.children].find(b=>b.tagName==='BUTTON'&&!b.dataset.live42);
    const spec=[
      [talk,'talk',en?'Team talk':'Charla',en?'Dressing room':'Vestuario'],
      [controls.querySelector('[data-live42="orders145"]'),'orders',en?'Instructions':'Instrucciones',en?'Next 15 minutes':'Próximos 15 minutos'],
      [controls.querySelector('[data-live42="bench68"]'),'lineup',en?'Lineup':'Alineación',en?'Changes and shape':'Cambios y dibujo'],
      [controls.querySelector('[data-live42="play"]'),'play',en?'Continue':'Continuar',en?'Second half':'Segundo tiempo']
    ];
    for(const [b,kind,label,hint] of spec){
      if(!b)continue;
      b.dataset.half1512=kind;b.type='button';
      if(b.dataset.deco1512!=='1'){
        b.dataset.deco1512='1';
        b.innerHTML='<span class="h1512-ico">'+ICONS1512[kind]+'</span><span class="h1512-txt"><b></b><small>'+hint+'</small></span><span class="h1512-state" aria-hidden="true"></span>';
      }
      const strong=b.querySelector('.h1512-txt b');if(strong&&strong.textContent!==label)strong.textContent=label;
    }
    const refresh=()=>{
      if(!controls.isConnected)return;
      const tb=spec[0][0];
      if(tb){const done=!!m?.league?.talk147;tb.classList.toggle('is-done',done);tb.querySelector('.h1512-state').textContent=done?'✓':'';}
      const ob=spec[1][0];
      if(ob){const on=ob.dataset.on==='true'||/·/.test(ob.textContent)&&!ob.querySelector('.h1512-txt');ob.classList.toggle('is-done',ob.dataset.on==='true');ob.querySelector('.h1512-state').textContent=ob.dataset.on==='true'?'✓':'';}
    };
    refresh();
    if(!controls.dataset.watch1512){controls.dataset.watch1512='1';controls.addEventListener('click',()=>setTimeout(refresh,60));document.addEventListener('close',()=>setTimeout(refresh,60),true);}
  }
  function half(host,s,r,m,view) {
    const panel = host.querySelector('#halftime27');
    if (!panel || panel.hidden || !host.hasAttribute('data-half27') || panel.querySelector('.intervalo-feature')) return;
    const eye = panel.querySelector('.match27-eye'), clock = panel.querySelector('h2'), score = panel.querySelector('.match27-halfscore');
    const controls = panel.querySelector('.match27-halfactions'), total = panel.querySelector('.match27-halfstats');
    if (!eye || !clock || !score || !controls || !total) return;
    const details = panel.querySelector('details'), advice = panel.querySelector('.assistant27-interval,.match27-noadv');
    const en = english(eye), viewHeading = el('div','intervalo-banner');
    viewHeading.append(eye,clock);
    const feature = el('section','intervalo-feature');
    feature.setAttribute('aria-label', en ? 'Half-time score' : 'Marcador al descanso');
    stadium(feature,'medio-tiempo',{m,r});
    const scoreline = el('div','intervalo-scoreline'), numbers = score.querySelector('strong');
    const homeNative = score.firstChild, awayNative = score.lastChild;
    const side = r?.focus?.f?.home === m?.teams?.away?.clubId ? 'away' : 'home';
    const other = side === 'home' ? 'away' : 'home';
    scoreline.append(teamName('local',homeNative,m?.teams?.[side]?.name ?? '',m?.teams?.[side]?.clubId),numbers ?? el('strong','','—'),teamName('visita',awayNative,m?.teams?.[other]?.name ?? '',m?.teams?.[other]?.clubId));
    const scorers=goalRows(m,en,side);
    const scoreboard=el('div','intervalo-board');
    scoreboard.append(scoreline);if(scorers)scoreboard.append(scorers);
    feature.append(viewHeading,scoreboard);
    const figures=window.EstadioDemo?.stats?.(m);
    if(figures) {
      const a=figures[side],b=figures[other], actions=(a?.time??0)+(b?.time??0);
      const shots=total.querySelector('span:first-child b');
      if(shots&&Number.isFinite(a?.shots)&&Number.isFinite(b?.shots))shots.textContent=a.shots+' : '+b.shots;
      addStat(total,en?'On target':'A portería',a?.target,b?.target);
      if(actions>0){
        const share=Math.round(a.time/actions*100);
        addStat(total,en?'Est. possession':'Posesión estimada',share+'%',(100-share)+'%',
          en?'Share of observed controlled actions, not elapsed possession time.':'Proporción de acciones observadas con balón controlado, no tiempo efectivo de posesión.');
      }
    }
    const bottom = el('div','intervalo-body'), summary = el('section','intervalo-sheet intervalo-stats'), assistant = el('section','intervalo-sheet intervalo-technical');
    summary.append(el('h3','',en?'First-half numbers':'El primer tiempo en cifras'));if(window.EstadioDemo?.comparison){const graph=el('div','');graph.innerHTML=EstadioDemo.comparison(m,side,other);summary.append(graph);}else summary.append(total);
    if (details) summary.append(details);
    assistant.append(el('h3','',en?'From the bench':'Desde el banquillo'));
    if(advice&&!advice.classList.contains('match27-noadv'))assistant.append(advice);
    const team=m.teams.home,players=team.players.filter(p=>team.xi.includes(p.id)).sort((a,b)=>m.condition[a.id]-m.condition[b.id]);
    const tired=players.slice(0,3),events=m.events.filter(e=>e.type==='goal'||e.discipline||e.injury||e.ballLeg==='strike');
    const ours=figures?.home,theirs=figures?.away;
    const tip=tired.length&&m.condition[tired[0].id]<75?'Considera relevar a '+tired[0].name+' antes de subir la presión.':theirs?.target>ours?.target?'El rival llega con más claridad. Protege el centro antes de adelantar a los laterales.':ours?.shots&&!ours.target?'Ningún tiro a puerta. Busca el pase atrás antes de rematar.':m.score.home>m.score.away?'Vamos arriba. Mantén una salida por banda para evitar que nos encierren.':'Alterna el lado del ataque para mover la línea defensiva.';
    assistant.append(el('p','intervalTip145',tip),el('h3','','Mayor desgaste'));
    for(const p of tired)assistant.append(el('div','tired145',p.name+'   ·   '+Math.round(m.condition[p.id])+'% de energía'));
    const moments=el('section','moments145');moments.append(el('h3','','Así fue la primera parte'));
    for(const e of events.slice(-6)){
     const id=e.injury?.id??e.actor,player=m.teams.home.players.concat(m.teams.away.players).find(p=>p.id===id);
     const event=e.type==='goal'?'⚽ Gol':e.injury?'✚ Lesión':e.discipline==='red'?'■ Roja':e.discipline?'▪ Amarilla':e.type==='header'?'Cabeceo':'Remate';
     moments.append(el('div',e.type==='goal'?'scored145':'',EstadioDemo.formatMinute(e)+'  '+event+' · '+(player?.name??'Balón parado')));
    }
    if(!events.length)moments.append(el('p','','Primer tiempo sin remates ni incidencias.'));
    assistant.append(moments);
    const standing=view?.table?.find(x=>x.id===s?.clubId);
    if (r?.stage==='regular'&&Number.isInteger(standing?.rank)&&Number.isFinite(standing.points)) {
      const block=el('p','intervalo-standing');
      block.append(el('span','',en?'Live position':'Clasificación provisional'),
        el('strong','',standing.rank+(en?'':'º')+' · '+standing.points+' '+(en?'pts':'pts')));
      assistant.append(block);
    }
    bottom.append(summary,assistant);
    controls.classList.add('intervalo-actions','acciones1512');
    panel.classList.add('intervalo');
    panel.replaceChildren(feature,controls,bottom);Banda147.half(panel,m,controls,details,host);decorateHalf1512(controls,m,en);
  }
  function result(host) {
    const report = host.querySelector('article.result27');
    const hero = report?.querySelector('.result27-hero');
    if (!hero || report.classList.contains('intervalo-result')) return;
    const art = stadium(hero,'marcador-final',window.EstadioDemo?.final);
    // Native DOM is retained: actual score, scorer data, replay dialog, competition context, actions.
    report.classList.add('intervalo-result');
    const r14=!!report.querySelector('.r14-acta-extras')||!!host.closest('#wrapped04[data-universe14]');
    const final=window.EstadioDemo?.final;if(!r14&&final?.m&&window.EstadioDemo?.comparison){const board=el('section','intervalo-sheet ct-final-stats');board.append(el('h3','','El partido en cifras'));const graph=el('div','');const left=final.m.teams.home.clubId===final.r?.focus?.f?.home?'home':'away';graph.innerHTML=EstadioDemo.comparison(final.m,left,left==='home'?'away':'home');board.append(graph);hero.after(board);}
    art.style.setProperty('--scene-frame','50% 53%');
  }
  function sheets(host) {
    const area = host.querySelector('.hub45-desk[data-area45]');
    const type = area?.dataset.area45, label = sectionCopy[type];
    if (!label || area.classList.contains('intervalo-office')) return;
    area.classList.add('intervalo-office');
    const en = english(area.querySelector('h3')) || ['Transfer market','Club finances','Competitions','Inbox','Academy'].includes(area.querySelector('h3')?.textContent?.trim());
    const heading = el('header','intervalo-office-head');
    const side = el('div','intervalo-office-rail');
    side.append(el('span', 'intervalo-office-no', label[0]),el('span','',en?'Clubhouse':'Sede del club'));
    const titles = el('div','intervalo-office-copy');
    titles.append(el('h2','',en?label[3]:label[1]),el('p','',en?label[4]:label[2]));
    heading.append(side,titles);
    area.querySelector(':scope>nav')?.after(heading);
  }
  function paint(host,s,r,m,view) {
    if (!(host instanceof Element)) return;
    half(host,s,r,m,view);
  }
  function watch(host) {
    if (!host || ready.has(host)) return;
    ready.add(host);
    let queued = false;
    const refresh = () => {
      queued = false;
      result(host);
      sheets(host);
    };
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(refresh);
    }).observe(host,{childList:true});
    refresh();
  }
  window.IntervaloDemo = Object.freeze({paint,watch});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',()=>watch(document.querySelector('#host04')),{once:true});
  else watch(document.querySelector('#host04'));
})();

/* R15.2 · Lecturas inspiradas en la auditoría (sin copiar): previa táctica, momentum, xG, cambios y medidores antes/después. Solo lectura del motor. */
(() => {
  'use strict';
  const host = document.querySelector('#host04');
  if (!host) return;
  const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
  const SHOTS = ['shot','header','directFree','penalty'];
  const sideOf = e => e?.side ?? (e?.actor?.[0] === 'h' ? 'home' : e?.actor?.[0] === 'a' ? 'away' : null);
  function xgOf(e) {
    const t = e.shotTrace; if (!t) return 0;
    if (e.type === 'penalty') return 0.76;
    const c = t.context ?? {};
    const range = Number.isFinite(c.range) ? c.range : 18;
    const offset = Number.isFinite(c.offset) ? Math.abs(c.offset) : 0.2;
    const pressure = Number.isFinite(c.pressure) ? clamp(c.pressure, 0, 1) : 0;
    let x = 0.72 * Math.exp(-range / 11.5);
    x *= 1 - 0.45 * clamp(offset, 0, 1);
    x *= 1 - 0.35 * pressure;
    if (e.type === 'header') x *= 0.82;
    if (e.type === 'directFree') x *= 0.7;
    if (t.technique === 'chip') x *= 0.9;
    return clamp(x, 0.01, 0.9);
  }
  function metrics(m, limitMinute = Infinity) {
    const xg = { home: 0, away: 0 }, mom = { home: 0, away: 0 };
    const minute = Math.min(m.minute ?? 0, limitMinute);
    for (const e of m.events ?? []) {
      if ((e.minute ?? 0) > limitMinute) break;
      const side = sideOf(e); if (!side || !mom[side] && mom[side] !== 0) continue;
      const strike = SHOTS.includes(e.type) && e.ballLeg === 'strike';
      if (strike || (e.type === 'goal' && e.ballLeg !== 'strike' && !SHOTS.includes(e.type))) {
        if (strike) xg[side] += xgOf(e);
      }
      const age = Math.max(0, minute - (e.minute ?? 0));
      if (age > 15) continue;
      const w = Math.exp(-age / 6);
      let v = 0;
      if (e.type === 'goal') v = 6;
      else if (strike) v = ['goal','save','catch','parry','tip'].includes(e.shotTrace?.verdict) ? 2.2 : 1.2;
      else if (e.type === 'corner') v = 0.8;
      else if (['pass','carry','dribble'].includes(e.type)) v = 0.12;
      else if (e.discipline === 'red') v = -4;
      mom[side] += v * w;
    }
    const diff = mom.home - mom.away;
    const value = Math.round(100 * Math.tanh(diff / 7));
    return { xg, momentum: clamp(value, -100, 100) };
  }
  const fmt = n => (Math.round(n * 100) / 100).toFixed(2);
  function names(m, f) {
    const home = m.teams.home.clubId === f?.home ? 'home' : 'away';
    return [home, home === 'home' ? 'away' : 'home'];
  }
  function livePanel(m, f) {
    if (!m || !f) return;
    const board = host.querySelector('.cmp42-score');
    if (!board || !host.classList.contains('est-live')) return;
    let box = host.querySelector('.pulso1512');
    if (!box) {
      box = document.createElement('div'); box.className = 'pulso1512';
      box.innerHTML = '<div class="pulso1512-mom"><span class="pulso1512-lab">Momentum</span><div class="pulso1512-track" role="meter" aria-label="Momentum"><i></i><b></b></div></div><div class="pulso1512-xg"><span>xG</span><b class="pulso1512-xgh"></b><em>:</em><b class="pulso1512-xga"></b></div><div class="pulso1512-subs" aria-live="polite"></div>';
      const counts = host.querySelector('.est-counts');
      (counts && counts.parentElement === board.parentElement ? counts : board).after(box);
    }
    const [L, R] = names(m, f);
    const k = metrics(m);
    const pos = 50 + k.momentum / 2;
    const i = box.querySelector('.pulso1512-track i');
    const left = Math.min(50, pos), width = Math.abs(pos - 50);
    i.style.left = left + '%'; i.style.width = width + '%';
    i.dataset.dir = k.momentum > 6 ? 'home' : k.momentum < -6 ? 'away' : 'even';
    box.querySelector('.pulso1512-track').setAttribute('aria-valuenow', String(k.momentum));
    box.querySelector('.pulso1512-xgh').textContent = fmt(k.xg[L]);
    box.querySelector('.pulso1512-xga').textContent = fmt(k.xg[R]);
    box.querySelector('.pulso1512-xg').title = 'Goles esperados estimados a partir de la distancia, el ángulo, la presión y el tipo de cada remate real del partido.';
    const subs = (m.events ?? []).filter(e => e.type === 'substitution' || e.substitution || (e.type === 'injuryExit'));
    const last = subs.slice(-2);
    const all = [...(m.teams.home.players ?? []), ...(m.teams.away.players ?? [])];
    const nm = id => all.find(p => p.id === id || p.globalId === id)?.name ?? '';
    const html = last.map(e => {
      const s = e.substitution ?? e;
      const inn = e.type === 'substitution' ? e.actor : (s.in ?? e.actor);
      const outp = e.type === 'substitution' ? e.target : (s.out ?? e.injury?.id ?? e.target);
      const ein = m.condition?.[inn], eout = m.condition?.[outp];
      return '<span class="pulso1512-sub"><b>' + Math.floor(e.minute ?? 0) + '′</b> Cambio: sale ' + (nm(outp) || '—') + (Number.isFinite(eout) ? ' (' + Math.round(eout) + '%)' : '') + ' · entra ' + (nm(inn) || '—') + (Number.isFinite(ein) ? ' (' + Math.round(ein) + '%)' : '') + '</span>';
    }).join('');
    const sb = box.querySelector('.pulso1512-subs');
    if (sb.innerHTML !== html) sb.innerHTML = html;
    sb.hidden = !html;
  }
  function nextFixture1512(st) {
    try {
      const me = st?.clubId; if (!me) return null;
      const played = new Set((st.results ?? []).map(x => x.id));
      const all = [];
      const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 6) return; if (Array.isArray(o)) { for (const x of o) walk(x, d + 1); return; } if (o.id && o.home && o.away && (o.home === me || o.away === me) && !played.has(o.id)) all.push(o); for (const k of Object.keys(o)) if (typeof o[k] === 'object' && k !== 'results') walk(o[k], d + 1); };
      walk(st.calendar25, 0);
      all.sort((a, b) => String(a.date ?? '').localeCompare(String(b.date ?? '')));
      return all[0] ?? null;
    } catch (e) { return null; }
  }
  function preview() {
    const card = [...host.querySelectorAll('*')].find(n => n.children.length < 12 && /^RIESGO ESTIMADO/.test((n.textContent || '').trim()) && n.offsetParent);
    if (!card || card.parentElement.querySelector(':scope > .previa1512')) return;
    const txt = card.textContent.replace(/\s+/g, ' ');
    const risk = Number(((card.querySelector('.risk147 strong')?.textContent ?? txt).match(/(\d+)\s*\/\s*100/) || [])[1]);
    const rival = (txt.match(/·\s*([^·]+?)\s*·\s*(Posesión|Contra|Directo|Bandas|Equilibrio|Presión|[A-ZÁÉÍÓÚ][a-záéíóú]+)\s*·\s*Amenaza:\s*([^·]+?)(?:\s{2,}|Dales|Once|$)/) || []);
    const session = window.EstadioDemo?.session;
    const m = session?.day?.focus?.m;
    const rivalStyle = (txt.match(/·\s*(Posesión|Contragolpe|Contra|Directo|Bandas|Equilibrio|Presión alta|Bloque bajo)/) || [])[1] || '';
    const threat = (txt.match(/Amenaza:\s*([^·]+?\(\d+\))/) || [])[1] || '';
    const rivalName = (txt.match(/Parejo|Favorable|Desfavorable|Difícil|Asequible/) ? '' : '');
    let formation = m?.league?.awayShape ?? '';
    if (!formation) {
      try {
        const st = session?.state, f = session?.day?.focus?.f ?? nextFixture1512(st);
        let opp = f ? (f.home === st?.clubId ? f.away : f.home) : null;
        if (!opp && st?.foundation43) {
          const label = (card.querySelector('.risk147 b')?.textContent ?? '').split('·')[0].trim();
          opp = Object.keys(st.foundation43).find(id => id !== st.clubId && label && (st.foundation43[id]?.name === label || (window.EstadioDemo?.cat?.(id)?.name === label))) ?? null;
        }
        const style = opp && st?.foundation43?.[opp]?.style;
        if (style) formation = ['compact', 'counter'].includes(style) ? '4231' : '433';
      } catch (e) {}
    }
    formation = formation ? String(formation).replace(/[^0-9]/g, '') : '';
    const plan = (host.textContent.match(/Plan activo:\s*([^\n]+?)(?=☏|$)/) || [])[1]?.trim() ?? '';
    const affinity = Number.isFinite(risk) ? clamp(Math.round(100 - risk), 5, 95) : null;
    const edge = !Number.isFinite(risk) ? 'Parejo' : risk <= 42 ? 'Ventaja táctica' : risk >= 58 ? 'Desventaja táctica' : 'Duelo parejo';
    const box = document.createElement('section');
    box.className = 'previa1512';
    box.innerHTML = '<small>LECTURA DEL RIVAL</small><div class="previa1512-grid">' +
      '<span><i>Estilo</i><b>' + (rivalStyle || 'Sin lectura clara') + '</b></span>' +
      '<span><i>Formación rival</i><b>' + (formation ? formation.split('').join('-') + ' (previsto)' : 'Por confirmar') + '</b></span>' +
      '<span><i>Amenaza principal</i><b>' + (threat || 'Sin dato') + '</b></span></div>' +
      '<div class="previa1512-edge" data-edge="' + (edge.startsWith('Ventaja') ? 'up' : edge.startsWith('Desventaja') ? 'down' : 'even') + '"><b>' + edge + '</b>' +
      (affinity != null ? '<span>Afinidad del plan' + (plan ? ' «' + plan + '»' : '') + ': <b>' + affinity + '%</b></span><div class="previa1512-bar"><i style="width:' + affinity + '%"></i></div>' : '') + '</div>';
    card.after(box);
  }
  function meters() {
    const extras = host.querySelector('.r14-acta-extras');
    if (!extras || extras.dataset.meters1512) return;
    const p = [...extras.querySelectorAll('p')].find(x => /→/.test(x.textContent));
    if (!p) return;
    const spans = [...p.querySelectorAll('span')].filter(s => /→/.test(s.textContent));
    if (!spans.length) return;
    let signals = null;
    try {
      const arch = window.EstadioDemo?.session?.archive;
      const reps = arch?.reports ?? [];
      const rep = [...reps].reverse().find(r => r?.record14?.signals);
      signals = rep?.record14?.signals ?? null;
    } catch (e) {}
    const keys = { 'Afición': 'fans', 'Supporters': 'fans', 'Directiva': 'board', 'Board': 'board', 'Vestuario': 'morale', 'Dressing room': 'morale' };
    extras.dataset.meters1512 = '1';
    p.dataset.meters1512 = '1';
    p.classList.add('meters1512');
    const one = n => (Math.round(n * 10) / 10).toFixed(1);
    for (const s of spans) {
      const mm = s.textContent.match(/^(.*?):\s*(-?\d+)\s*→\s*(-?\d+)/);
      if (!mm) continue;
      const label = mm[1].trim();
      let a = +mm[2], b = +mm[3];
      const key = keys[label];
      if (signals && key && Number.isFinite(signals[0]?.[key]) && Number.isFinite(signals[1]?.[key])) { a = signals[0][key]; b = signals[1][key]; }
      const d = Math.round((b - a) * 10) / 10;
      s.classList.add('meter1512');
      s.innerHTML = '<i>' + label + '</i><span class="meter1512-vals">' + one(a) + ' → <b>' + one(b) + '</b></span><em data-d="' + (d > 0 ? 'up' : d < 0 ? 'down' : 'even') + '">' + (d > 0 ? '▲ +' + d.toFixed(1) : d < 0 ? '▼ ' + d.toFixed(1) : '= 0') + '</em>';
    }
    if (!p.querySelector('.meter1512-note')) {
      const note = document.createElement('small'); note.className = 'meter1512-note';
      note.textContent = 'Valores reales antes y después del partido, con un decimal para no ocultar cambios pequeños.';
      p.after(note);
    }
  }
  function halfXg() {
    const panel = host.querySelector('#halftime27');
    if (!panel || panel.hidden || panel.querySelector('.hxg1512')) return;
    const m = window.EstadioDemo?.session?.day?.focus?.m; if (!m) return;
    const sheet = panel.querySelector('.intervalo-stats'); if (!sheet) return;
    const f = window.EstadioDemo.session.day.focus.f;
    const [L, R] = names(m, f);
    const k = metrics(m, 45.99);
    const row = document.createElement('p'); row.className = 'hxg1512';
    row.innerHTML = '<span>xG del primer tiempo</span><b>' + fmt(k.xg[L]) + ' : ' + fmt(k.xg[R]) + '</b>';
    sheet.append(row);
  }

  // ---- R15.3 · Delegación única persistente en #host04 ([t64u], [t66u]) ----
  function ensureDelegation153() {
    if (host.dataset.ct153Delegated === '1') return;
    host.dataset.ct153Delegated = '1';
    host.addEventListener('click', e => {
      const t = e.target;
      if (!(t instanceof Element)) return;

      // 1. Dirección de juego / Equilibrado (botón persistente, nunca recreado)
      const dirTrig = t.closest('[data-ct153-action="toggle-direction"]');
      if (dirTrig) {
        const box = dirTrig.closest('.ct-r7-direction');
        const opts = box?.querySelector('.ct-r7-options');
        if (box && opts) {
          const opening = box.dataset.open !== '1';
          box.dataset.open = opening ? '1' : '0';
          dirTrig.setAttribute('aria-expanded', String(opening));
          opts.hidden = !opening;
        }
        return;
      }
      if (t.closest('[data-ct153-action="close-direction"]')) {
        const box = host.querySelector('.ct-r7-direction');
        if (box) {
          box.dataset.open = '0';
          box.querySelector('.ct153-dir-trigger')?.setAttribute('aria-expanded', 'false');
          const opts = box.querySelector('.ct-r7-options');
          if (opts) opts.hidden = true;
        }
        return;
      }
      const dirChoice = t.closest('.ct-r7-options [data-seg44="directionR7"]');
      if (dirChoice) {
        const box = dirChoice.closest('.ct-r7-direction');
        if (box) {
          box.dataset.open = '0';
          box.querySelector('.ct153-dir-trigger')?.setAttribute('aria-expanded', 'false');
          const opts = box.querySelector('.ct-r7-options');
          if (opts) opts.hidden = true;
          const lbl = box.querySelector('.ct-r7-direction-label');
          const bTxt = dirChoice.querySelector('b')?.textContent;
          if (lbl && bTxt) lbl.textContent = bTxt;
        }
        // Let native seg44 handler on host process the tactical change cleanly
        return;
      }

      // 2. Banquillo dock toggle & sub pick (delegado, sin listeners en nodos internos)
      const dockTog = t.closest('[data-ct152-dock-toggle]');
      if (dockTog) {
        const dock = dockTog.closest('#ct152-bench-dock');
        if (dock) {
          const nextOpen = dock.dataset.open === '1' ? '0' : '1';
          dock.dataset.open = nextOpen;
          dockTog.setAttribute('aria-expanded', String(nextOpen === '1'));
        }
        return;
      }
      const subPick = t.closest('[data-ct152-sub-in]');
      if (subPick) {
        host.openBench152?.(subPick.dataset.ct152SubIn);
        return;
      }

      // 3. Tira de comentarios en vivo -> abrir historial completo del relato ([t59u])
      if (t.closest('[data-ct153-open-feed]')) {
        openFeedHistory153();
        return;
      }

      // 4. Badge de tiempo añadido -> mostrar desglose por causa ([t57u])
      if (t.closest('[data-ct153-added-badge]')) {
        openAddedBreakdown153();
        return;
      }
    });
  }

  function esc153(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
  }

  function eventKind153(e) {
    if (!e) return 'play';
    if (e.type === 'goal' || e.type === 'shootout43') return 'goal';
    if (e.discipline === 'red') return 'red';
    if (e.discipline === 'yellow') return 'yellow';
    if (e.injury || e.type === 'injuryExit') return 'injury';
    if (e.type === 'substitution' || e.substitution) return 'sub';
    if (e.type === 'penalty' || e.varReview153) return 'var';
    if (['shot','header','directFree','save','post'].includes(e.type)) return 'chance';
    if (['half','extraStart43','extraHalf43','finish'].includes(e.type)) return 'whistle';
    return 'play';
  }

  function fmtMin153(e) {
    const m = Math.max(0, Math.floor(e?.minute ?? 0));
    const a = Math.max(0, Math.floor(e?.added ?? 0));
    return a > 0 ? (m + '+' + a + '′') : (m + '′');
  }

  function eventSideClub1544(m, e) {
    if (!m || !e) return null;
    const teams = m.teams || {};
    if (e.side && teams[e.side]?.clubId) return teams[e.side].clubId;
    if (e.actor) {
      const list = Object.values(teams);
      const owner = list.find(t => t?.players?.some(p => p.id === e.actor));
      if (owner?.clubId) return owner.clubId;
      const side = e.actor[0] === 'h' ? 'home' : e.actor[0] === 'a' ? 'away' : null;
      if (side && teams[side]?.clubId) return teams[side].clubId;
    }
    return null;
  }

  function eventIcon1544(e) {
    if (!e) return '';
    const t = e.type;
    if (t === 'goal') return '⚽';
    if (t === 'red' || e.discipline === 'red') return '🟥';
    if (t === 'yellow' || e.discipline === 'yellow') return '🟨';
    if (t === 'substitution') return '🔄';
    if (e.injury) return '✚';
    if (t === 'post' || t === 'save' || t === 'shot' || t === 'header' || t === 'penalty' || t === 'directFree' || t === 'out' || e.ballLeg === 'strike') return '🎯';
    return '';
  }

  function isKeyEvent1544(e) {
    if (!e) return false;
    return !!eventIcon1544(e);
  }

  function openFeedHistory153() {
    const m = window.EstadioDemo?.session?.day?.focus?.m;
    if (!m) return;
    document.querySelector('#ct153-feed-modal')?.remove();
    const allEvs = (m.events || []).filter(e => e && e.text).slice(-80).reverse();
    const keyEvs = allEvs.filter(isKeyEvent1544);
    const added = window.CT153?.addedTimeInfo?.(m);
    const modal = document.createElement('div');
    modal.id = 'ct153-feed-modal';
    modal.className = 'ct153-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Relato del partido');
    const renderRows = (list) => list.length
      ? list.map(e => {
          const cid = eventSideClub1544(m, e);
          const col = cid ? (window.EstadioDemo?.colorUIFor?.(cid) || '#60a5fa') : '#64748b';
          const ico = eventIcon1544(e);
          return '<article class="ct153-feed-item" data-kind="' + eventKind153(e) + '" style="--ev-team:' + col + '">' +
            '<time>' + esc153(fmtMin153(e)) + '</time>' +
            (ico ? '<span class="ct1544-ev-ico" aria-hidden="true">' + ico + '</span>' : '') +
            '<p>' + esc153(e.text) + '</p>' +
          '</article>';
        }).join('')
      : '<p class="ct153-card-note">Sin jugadas registradas todavía.</p>';

    modal.innerHTML =
      '<div class="ct153-card-sheet ct1544-relato-sheet">' +
        '<div class="ct153-card-topbar">' +
          '<span class="ct153-card-kicker">Relato del partido</span>' +
          '<div class="ct1544-relato-filters" role="group" aria-label="Filtrar relato">' +
            '<button type="button" data-relato-filter="all" aria-pressed="true">Todos (' + allEvs.length + ')</button>' +
            '<button type="button" data-relato-filter="key" aria-pressed="false">Clave (' + keyEvs.length + ')</button>' +
          '</div>' +
          '<button type="button" class="ct153-close-btn" data-ct153-close aria-label="Cerrar">✕</button>' +
        '</div>' +
        '<div class="ct153-card-scroll">' +
          (added && added.causes.length ? '<div class="ct153-added-card"><small>Tiempo añadido (' + esc153(added.label) + ')</small><ul>' + added.causes.map(c => '<li><span>' + esc153(c.label) + '</span><b>+' + c.sec + ' s</b></li>').join('') + '</ul></div>' : '') +
          '<div class="ct153-feed-history">' + renderRows(allEvs) + '</div>' +
        '</div>' +
      '</div>';

    modal.addEventListener('click', ev => {
      const fBtn = ev.target.closest('[data-relato-filter]');
      if (fBtn) {
        const mode = fBtn.dataset.relatoFilter;
        modal.querySelectorAll('[data-relato-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === fBtn)));
        const listEl = modal.querySelector('.ct153-feed-history');
        if (listEl) listEl.innerHTML = renderRows(mode === 'key' ? keyEvs : allEvs);
        return;
      }
      if (ev.target === modal || ev.target.closest('[data-ct153-close]')) modal.remove();
    });
    document.body.append(modal);
  }

  function openAddedBreakdown153() {
    const m = window.EstadioDemo?.session?.day?.focus?.m;
    const info = m ? window.CT153?.addedTimeInfo?.(m) : null;
    if (!info) return;
    document.querySelector('#ct153-added-modal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'ct153-added-modal';
    modal.className = 'ct153-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Tiempo añadido');
    modal.innerHTML =
      '<div class="ct153-card-sheet is-compact">' +
        '<div class="ct153-card-topbar">' +
          '<span class="ct153-card-kicker">Tiempo añadido · ' + esc153(info.baseMin) + '+ (' + esc153(info.label) + ')</span>' +
          '<button type="button" class="ct153-close-btn" data-ct153-close aria-label="Cerrar">✕</button>' +
        '</div>' +
        '<div class="ct153-card-scroll">' +
          '<p class="ct153-card-note">Tiempo compensado: <b>' + esc153(info.announced) + ' min</b> (' + info.totalSec + ' s).</p>' +
          (info.causes.length
            ? '<div class="ct153-added-card"><ul>' + info.causes.map(c => '<li><span>' + esc153(c.label) + '</span><b>+' + c.sec + ' s</b></li>').join('') + '</ul></div>'
            : '<p class="ct153-card-note">Sin detenciones registradas en este periodo.</p>') +
        '</div>' +
      '</div>';
    modal.addEventListener('click', ev => { if (ev.target === modal || ev.target.closest('[data-ct153-close]')) modal.remove(); });
    document.body.append(modal);
  }

  // ---- R15.4.4 · Único cintillo editorial de relato en vivo (cero duplicación) ----
  function liveCommentaryStrip153(m) {
    if (!m || !host.classList.contains('est-live') || host.hasAttribute('data-half27')) return;
    const pitch = host.querySelector('.cmp42-pitch');
    if (!pitch) return;
    let strip = host.querySelector('#ct153-live-feed');
    if (!strip) {
      strip = document.createElement('section');
      strip.id = 'ct153-live-feed';
      strip.className = 'ct153-live-feed ct1544-ticker-wrap';
      strip.setAttribute('aria-label', 'Relato en vivo');
      strip.setAttribute('aria-live', 'polite');
      strip.innerHTML =
        '<div class="ct1544-ticker" data-kind="play">' +
          '<span class="ct1544-ticker-accent" aria-hidden="true"></span>' +
          '<time class="ct1544-ticker-min">0′</time>' +
          '<span class="ct1544-ticker-ico" aria-hidden="true" hidden></span>' +
          '<p class="ct1544-ticker-text">Arranca el partido.</p>' +
          '<span class="ct153-feed-added" hidden></span>' +
          '<button type="button" class="ct1544-ticker-btn" data-ct153-open-feed>Relato ▾</button>' +
        '</div>' +
        '<div class="ct153-staff-alert" hidden></div>';
      pitch.after(strip);
    } else if (strip.previousElementSibling !== pitch) {
      pitch.after(strip);
    }

    const evs = (m.events || []).filter(e => e && e.text);
    const last1 = evs[evs.length - 1] || null;
    const ticker = strip.querySelector('.ct1544-ticker');
    if (ticker && last1) {
      const nowMs = Date.now();
      const k1 = eventKind153(last1);
      const isKey = isKeyEvent1544(last1) || k1 === 'goal' || k1 === 'card' || k1 === 'shot';
      const lastAt = ticker.__ctShownAt || 0;
      const lastWasKey = !!ticker.__ctWasKey;
      const minHold = lastWasKey ? 2600 : 1900;
      const sameText = ticker.__ctLastText === last1.text;
      const allowSwap = !sameText && (lastAt === 0 || (isKey && (!lastWasKey || (nowMs - lastAt) >= 850)) || (nowMs - lastAt) >= minHold);
      if (allowSwap) {
        ticker.__ctShownAt = nowMs;
        ticker.__ctWasKey = isKey;
        ticker.__ctLastText = last1.text;
        const t1 = fmtMin153(last1);
        const ico = eventIcon1544(last1);
        const cid = eventSideClub1544(m, last1);
        const col = cid ? (window.EstadioDemo?.colorUIFor?.(cid) || '#60a5fa') : '#64748b';
        if (ticker.dataset.kind !== k1) ticker.dataset.kind = k1;
        if (ticker.__ctCol !== col) { ticker.__ctCol = col; ticker.style.setProperty('--ev-team', col); }
        const tm = ticker.querySelector('.ct1544-ticker-min');
        const ic = ticker.querySelector('.ct1544-ticker-ico');
        const tx = ticker.querySelector('.ct1544-ticker-text');
        if (tm && tm.textContent !== t1) tm.textContent = t1;
        if (ic) {
          if (ico) { ic.hidden = false; if (ic.textContent !== ico) ic.textContent = ico; }
          else ic.hidden = true;
        }
        if (tx) {
          tx.textContent = last1.text;
          tx.classList.remove('is-swap');
          void tx.offsetWidth;
          tx.classList.add('is-swap');
        }
      }
    }

    // Added time mini-pill in strip + fixed badge in scoreboard ([t57u])
    const added = window.CT153?.addedTimeInfo?.(m);
    const headAdded = strip.querySelector('.ct153-feed-added');
    if (headAdded) {
      if (added && (added.inStoppage || added.totalSec >= 45)) {
        const txt = added.isAnnounced ? ('AÑADIDO ' + added.label) : ('EST. ' + added.label);
        headAdded.hidden = false;
        if (headAdded.textContent !== txt) headAdded.textContent = txt;
      } else {
        headAdded.hidden = true;
      }
    }
    const board = host.querySelector('.cmp42-score');
    if (board) {
      let badge = board.querySelector('#ct153-added-badge');
      if (!badge) {
        badge = document.createElement('button');
        badge.id = 'ct153-added-badge';
        badge.type = 'button';
        badge.className = 'ct153-added-badge';
        badge.setAttribute('data-ct153-added-badge', '1');
        badge.hidden = true;
        board.append(badge);
      }
      if (added && (added.inStoppage || added.isAnnounced || (m.minute || 0) >= added.baseMin - 2)) {
        const bTxt = added.isAnnounced ? ('Tiempo añadido ' + added.label) : added.label;
        badge.hidden = false;
        badge.dataset.live = added.inStoppage ? '1' : '0';
        if (badge.textContent !== bTxt) badge.textContent = bTxt;
      } else {
        badge.hidden = true;
      }
    }

    // Live staff alert (Wave 1 #6)
    const alertEl = strip.querySelector('.ct153-staff-alert');
    if (alertEl && window.CT153?.liveStaffAlerts) {
      const s = window.EstadioDemo?.session?.state;
      const al = window.CT153.liveStaffAlerts(m, s)[0] || null;
      if (al) {
        alertEl.hidden = false;
        if (alertEl.dataset.tone !== al.tone) alertEl.dataset.tone = al.tone;
        const aTxt = '◆ Cuerpo técnico: ' + al.text;
        if (alertEl.textContent !== aTxt) alertEl.textContent = aTxt;
      } else {
        alertEl.hidden = true;
      }
    }
  }

  function benchDock(m) {
    if (!m || m.done || !window.CT152) return;
    const st = window.EstadioDemo?.session?.state;
    const t = m.teams?.home; if (!t) return;
    let dock = host.querySelector('#ct152-bench-dock');
    const isHalf = host.hasAttribute('data-half27');
    const mount = isHalf
      ? (host.querySelector('#halftime27 .intervalo-actions') || host.querySelector('#halftime27'))
      : (host.querySelector('.pulso1512') || host.querySelector('#cmp42-actions') || host.querySelector('#est04-stage') || host.querySelector('.est-tabs') || host.firstElementChild);
    if (!mount) return;
    if (!dock) {
      dock = document.createElement('aside');
      dock.id = 'ct152-bench-dock';
      dock.className = 'ct152-bench-dock';
      dock.dataset.open = window.innerWidth >= 900 ? '1' : '0';
      dock.innerHTML = '<button type="button" class="ct152-dock-head" data-ct152-dock-toggle aria-expanded="' + (dock.dataset.open === '1') + '"><span class="ct152-dock-title"><b></b><em class="ct153-sep"> · </em><small></small></span><i>▾</i></button><div class="ct152-dock-body"></div>';
    }
    if (dock.parentElement !== mount.parentElement) mount.after(dock);
    const bench = t.players.filter(p => !t.xi.includes(p.id) && !t.retired.includes(p.id) && !m.league.unavailable?.[p.id]);
    const injured = t.players.filter(p => !t.xi.includes(p.id) && m.league.unavailable?.[p.id]);
    const tiredStarters = t.players.filter(p => t.xi.includes(p.id) && (m.condition[p.id] ?? 100) < 68);
    const alerts = bench.filter(p => {
      const ev = st ? window.CT152.evalPlayer(st, p.globalId || p.id) : null;
      return ev && (ev.needsMinutes || ev.tone === 'upset' || ev.tone === 'conflict' || ev.promise?.status === 'breached' || ev.promise?.status === 'atRisk');
    }).length;
    const left = Math.max(0, 5 - (t.used || 0));

    // Surgical update of persistent header button (Fix #1: 'Banquillo · 13 · 5 cambios' + never recreates button!)
    const hB = dock.querySelector('.ct152-dock-title b');
    const hS = dock.querySelector('.ct152-dock-title small');
    const titleTxt = 'Banquillo · ' + bench.length;
    const subTxt = left + ' cambios · ' + tiredStarters.length + ' fatigados' + (alerts ? ' · ' + alerts + ' avisos' : '');
    if (hB && hB.textContent !== titleTxt) hB.textContent = titleTxt;
    if (hS && hS.textContent !== subTxt) hS.textContent = subTxt;

    // Only rebuild body rows when signature changes (keeps tap targets rock-solid in Safari!)
    const sig = bench.map(p => p.id + ':' + Math.round(m.condition[p.id] ?? 100)).join('|') + '#' + injured.length;
    const body = dock.querySelector('.ct152-dock-body');
    if (body && body.dataset.sig !== sig) {
      body.dataset.sig = sig;
      const rows = bench.map(p => {
        const gid = p.globalId || p.id;
        const ev = st ? window.CT152.evalPlayer(st, gid) : null;
        const cond = Math.round(m.condition[p.id] ?? 100);
        const ovr = p.ovr ?? Math.round(((p.attrs?.finishing ?? 65) + (p.attrs?.passing ?? 65) + (p.attrs?.defence ?? 65) + (p.attrs?.pace ?? 65)) / 4);
        const tags = [];
        if (ev) {
          tags.push('<span class="ct152-pill is-xs" data-tone="' + ev.tone + '">' + esc153(ev.state) + ' ' + ev.score + '</span>');
          if (ev.promiseBadge) tags.push('<span class="ct152-pill is-xs" data-tone="' + ev.promiseBadge.tone + '">' + esc153(ev.promiseBadge.short) + '</span>');
          if (ev.needsMinutes) tags.push('<span class="ct152-tag is-min">Minutos</span>');
          if (ev.contract?.monthsLeft != null && ev.contract.monthsLeft <= 12) tags.push('<span class="ct152-tag is-ctr">' + ev.contract.monthsLeft + 'm</span>');
        }
        return '<button type="button" class="ct152-dock-row" data-ct152-sub-in="' + esc153(p.id) + '"><span><b>' + esc153(p.name) + '</b><small>' + esc153(p.role) + ' · OVR ' + ovr + (ev ? ' · ' + esc153(ev.reason) : '') + '</small>' + (tags.length ? '<div class="ct152-bench-tags">' + tags.join('') + '</div>' : '') + '</span><b>' + cond + '%</b></button>';
      }).join('');
      const med = injured.length ? '<div class="ct152-dock-med"><small>PARTE MÉDICO (' + injured.length + ')</small>' + injured.map(p => { const ij = st ? window.CT152.getInjury(st, p.globalId || p.id) : null; return '<span>' + esc153(p.name) + ' · ' + esc153(ij?.label || 'Lesionado') + (ij?.days ? ' (' + ij.days + 'd)' : '') + '</span>'; }).join('') + '</div>' : '';
      body.innerHTML = rows + med;
    }
  }

  let queued = false;
  function refresh() {
    queued = false;
    try {
      ensureDelegation153();
      const s = window.EstadioDemo?.session, m = s?.day?.focus?.m, f = s?.day?.focus?.f;
      if (m && m.done && window.CT153Engine?.needsShootout43?.(m) && !m.league.shootout153) {
        window.CT153?.runShootout?.(m, s?.state);
      }
      if (m && host.classList.contains('est-live') && !host.hasAttribute('data-half27')) {
        livePanel(m, f);
        liveCommentaryStrip153(m);
      }
      host.querySelector('#ct152-bench-dock')?.remove();
      preview(); meters(); halfXg();
    } catch (e) { /* lectura visual: nunca debe romper el partido */ }
  }
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(refresh); }).observe(host, { childList: true, subtree: true });
  setInterval(refresh, 1200);
  refresh();
})();
