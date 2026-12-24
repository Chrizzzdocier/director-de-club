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
  function goalRows(m,en) {
    const rows = m?.events?.filter(e=>e.type==='goal') ?? [];
    if (!rows.length) return null;
    const list = el('ul','intervalo-goals');
    list.setAttribute('aria-label',en?'First-half goals':'Goles del primer tiempo');
    for (const e of rows) {
      const player = m.teams?.[e.side]?.players?.find(p=>p.id===e.actor) ??
        Object.values(m.teams??{}).flatMap(t=>t.players??[]).find(p=>p.id===e.actor);
      const row = el('li','');
      row.append(el('time','',String(e.minute??'—')+(e.added?'+'+e.added:'')+'′'),
        el('span','',player?.name??(en?'Scorer not recorded':'Autor no registrado')));
      list.append(row);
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
    const scorers=goalRows(m,en);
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
    controls.classList.add('intervalo-actions');
    panel.classList.add('intervalo');
    panel.replaceChildren(feature,controls,bottom);Banda147.half(panel,m,controls,details,host);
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
