/* R14 · La Casa del Club. UI glue only; state and match actions stay in the Career engine. */
(() => {
  'use strict';
  const host = document.querySelector('#host04');
  if (!host) return;
  const tr = (es,en) => document.documentElement.lang.startsWith('en') ? en : es;
  const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const el = (tag, cls, html='') => { const x=document.createElement(tag); x.className=cls; x.innerHTML=html; return x; };
  const path={
    home:'M3 11 12 3l9 8v10h-6v-6H9v6H3Z',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    team:'m8 4-5 3 2.5 5L8 10v10h8V10l2.5 2L21 7l-5-3a4 4 0 0 1-8 0Z',
    club:'M3 21h18M5 20V9l7-6 7 6v11M9 20v-5h6v5M9 10h6m-3-3v6',
    business:'M3 6h18v14H3z M3 10h18m-6 5h3M6 3h12',
    season:'M3 5h18v16H3z M8 2v6m8-6v6M3 10h18M7 14h4m2 0h4m-10 3h5',
    media:'M6 3h12v18H6zM9 6h6m-5 12h4',
    field:'M3 5h18v14H3zM12 5v14m3-7a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    list:'M5 4h14v16H5z M8 8h8m-8 4h8m-8 4h6',
    tactics:'M5 17 17 5m-4 0h4v4M5 7l3 3m0-3-3 3m10 5 4 4m0-4-4 4',
    training:'M3 11v2m3-5v8m3-4h6m3-4v8m3-5v2',
    star:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',
    academy:'m2 7 10-4 10 4-10 4zM6 9v7c4 3 8 3 12 0V9m4-2v8',
    market:'M3 7h17m-4-4 4 4-4 4m5 6H4m4-4-4 4 4 4',
    contract:'M5 3h10l4 4v14H5zm9 0v5h5M8 12h8m-8 4h6',
    staff:'M6 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0zm7 9H3v-1c0-3 3-4 6-4s6 1 6 4v1m1-12a3 3 0 1 1 0 6m2 2c2 0 3 2 3 4h-3',
    cup:'M7 4h10v5c0 4-2 6-5 6s-5-2-5-6ZM7 6H3v2c0 3 2 4 4 4m10-6h4v2c0 3-2 4-4 4m-5 3v5m-4 1h8',
    link:'M10 13a4 4 0 0 1 0-6l3-3a4 4 0 0 1 6 6l-2 2m-3-1a4 4 0 0 1 0 6l-3 3a4 4 0 0 1-6-6l2-2',
    chart:'M4 4v16h16M8 16v-4m5 4V7m5 9v-6',
    shield:'M12 3l8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6zM8 12l3 3 5-6',
    earth:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18Z',
    envelope:'M3 5h18v14H3zm1 1 8 7 8-7',
    paper:'M4 4h14v15H4zm14 5h3v10H4m3-11h8m-8 4h8m-8 4h5',
    press:'M4 9h10l6-5v16l-6-5H4Zm3 6 1 5h3l-1-5',
    mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM6 10v1a6 6 0 0 0 12 0v-1m-6 7v4m-4 0h8',
    bolt:'m13 2-9 12h7l-1 8 10-13h-7z',
    gear:'M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2m-1 4a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    arrow:'M5 12h14m-5-5 5 5-5 5', back:'M19 12H5m5-5-5 5 5 5'
  };
  const icon = k => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.72" stroke-linejoin="round" stroke-linecap="round" d="'+(path[k]??path.grid)+'"/></svg>';
  const groups={
    team:{es:'Equipo',en:'Squad',color:'#f5c885',hint:'Once, entrenamiento y desarrollo',items:[
      ['lineup','field','Alineación','Starting XI','Define tu once titular','squad'],
      ['squad','team','Plantilla','Squad','Condición, posiciones y fichas','squad'],
      ['tactics','tactics','Tácticas','Tactics','Planes y lectura del rival','prep'],
      ['training','training','Entrenamiento','Training','Prepara la semana de trabajo','squad'],
      ['specialism','star','Especialización','Specialisation','Trabaja las cualidades de cada jugador','squad'],
      ['academy','academy','Cantera','Academy','Informes y futbolistas jóvenes','academy']]},
    club:{es:'Club',en:'Club',color:'#88d8e4',hint:'Proyecto, fichajes e instalaciones',items:[
      ['market','market','Fichajes y ojeadores','Transfers and scouts','Explora el mercado y negocia','market'],
      ['contracts','contract','Contratos','Contracts','Salarios, cláusulas y renovaciones','squad'],
      ['build','club','Estadio y entorno','Stadium & precinct','Ampliaciones, entorno comercial e instalaciones','finance'],
      ['staff','staff','Personal','Staff','Cuerpo técnico y especialistas','finance'],
      ['board','shield','Sala de juntas','Boardroom','Confianza, perspectivas y objetivos','finance'],
      ['trophies','cup','Sala de trofeos','Trophy room','Títulos e historia del proyecto','story'],
      ['invite','link','Invitar a un amigo','Invite a friend','Comparte el juego sin enviar tu carrera','next']]},
    business:{es:'Negocio',en:'Business',color:'#f6a9af',hint:'Recursos, acuerdos y afición',items:[
      ['finance','chart','Finanzas','Finances','Caja, ingresos y compromisos','finance'],
      ['sponsor','business','Patrocinios','Sponsorships','Revisa propuestas comerciales','finance'],
      ['socios','staff','Socios','Supporters','Asistencia y relación con la grada','finance'],
      ['third-kit','team','Tercera equipación','Third kit','Diseña, compara y gestiona su venta','finance']]},
    season:{es:'Temporada',en:'Season',color:'#b5baff',hint:'Calendario, resultados y competiciones',items:[
      ['calendar','season','Calendario','Calendar','Fechas y próximos compromisos','competitions'],
      ['table','chart','Clasificación','Standings','Posición, puntos y zonas','competitions'],
      ['cups','cup','Copas','Cups','Cruces, sorteos y eliminatorias','competitions'],
      ['international','earth','Fútbol internacional','International football','Ventanas y selección nacional','competitions'],
      ['rank','shield','Ranking interclubes','Club ranking','Registros y opciones de clasificación','competitions']]},
    media:{es:'Medios',en:'Media',color:'#a6e0ad',hint:'Buzón, noticias y ecos de la jornada',items:[
      ['phone','envelope','Teléfono y buzón','Phone and inbox','Mensajes y decisiones por resolver','inbox'],
      ['news','paper','Noticias','News','Resultados, movimientos y avisos del club','next'],
      ['press','press','Prensa','Press','La Tribuna y las voces del fútbol','tribuna'],
      ['conference','mic','Rueda de prensa','Press conference','Encuentros con la prensa y declaraciones','next'],
      ['rivals','bolt','Rivalidades','Rivalries','Historia y próximos duelos','competitions']]}
  };
  const rows=Object.entries(groups).flatMap(([g,def])=>def.items.map((x,i)=>({g,id:x[0],icon:x[1],es:x[2],en:x[3],desc:x[4],native:x[5],i:i+1})));
  const get=id=>rows.find(x=>x.id===id);
  const label=row=>tr(row.es,row.en);
  let group='team', pick=null, drawer=false, transferTop=false, updateQueued=false;
  const context=()=>{
    const bridge=typeof host.r14Desk==='function'?host.r14Desk():null;
    const state=bridge?.state??window.EstadioDemo?.session?.state;
    return {...bridge,state,name:bridge?.name??(id=>window.EstadioDemo?.cat(id)?.name??state?.foundation43?.[id]?.name??id)};
  };
  function cta(id,text,iq='arrow',cl=''){
    return '<button class="'+cl+'" type="button" data-r14to="'+id+'">'+icon(iq)+'<span>'+esc(text)+'</span></button>';
  }
  const info=(key,val)=>'<div class="r14-info"><small>'+esc(key)+'</small><strong>'+esc(val??'—')+'</strong></div>';
  function funds(c,v){
    const curr=c.state?.world40?.finance78?.clubs?.[c.state.clubId]?.currency??(c.state?.profile==='eng'?'GBP':'MXN');
    return Number.isFinite(v)?new Intl.NumberFormat(tr('es-MX','en-GB'),{style:'currency',currency:curr,notation:'compact',maximumFractionDigits:1}).format(v/100):'—';
  }
  const ours=(r,id)=>r.home===id||r.away===id;
  const stadium=(accent='#d8a577') => '<svg class="r14-stadium" viewBox="0 0 810 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="r14-stand" y2="1"><stop stop-color="#202c39"/><stop offset="1" stop-color="#0f141c"/></linearGradient><pattern id="r14-fans" width="26" height="17" patternUnits="userSpaceOnUse"><path d="M1 8h5m6-4h3m5 7h4" stroke="'+esc(accent)+'" stroke-opacity=".58" stroke-width="2" stroke-linecap="round"/><path d="M2 13h3m14-11h5" stroke="#bbc6ca" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></pattern></defs><path d="M0 0h810v300H0z" fill="#131d2a"/><path d="M345 94 680 9l130 32v259H114Z" fill="url(#r14-stand)" stroke="#526474"/><path d="M423 104 690 34l120 31v88L240 250Z" fill="url(#r14-fans)"/><path d="M325 164 810 74m-527 115 527-83M290 215l520-77" stroke="#7f8c95" stroke-opacity=".4" stroke-width="2"/><path d="M456 207 757 162l53 138H319Z" fill="#304838"/><path d="m518 201 30-5-54 104h-40zm110-16 25-3 4 118h-43zm86-13 22-3 48 131h-46z" fill="#60856a" opacity=".38"/><path d="m487 222 264-38 51 109H419Zm165-23 19 94" fill="none" stroke="#b9cdc1" stroke-opacity=".5" stroke-width="2"/><path d="m696 48 10-34m-20 3h42M668 87l23-13m73 30 36-22" stroke="#e8cda2" stroke-opacity=".63" stroke-width="2"/></svg>';
  
  function styleDropdown153(c, opts={}){
    const s=c?.state; if(!s||!window.CT153)return null;
    const nextF=c.next||null;
    const comp=window.CT153.styleCompatibility(s,nextF);
    const oppName=nextF?c.name(nextF.home===s.clubId?nextF.away:nextF.home):'Próximo rival';
    const whereTxt=nextF?(nextF.home===s.clubId?'Local':'Visita'):'Preparación';
    const wrap=document.createElement('section');
    wrap.className='ct153-style-box';
    wrap.dataset.open=opts.open?'1':'0';
    wrap.innerHTML=
      '<div class="ct153-style-head">' +
        '<div><small>LECTURA DEL RIVAL · '+esc(whereTxt.toUpperCase())+'</small><strong>'+esc(oppName)+' · OVR '+comp.myOvr+' vs '+comp.oppOvr+'</strong></div>' +
        '<span class="ct153-risk-chip" data-level="'+comp.selected.level+'">'+esc(comp.mainRisk)+'</span>' +
      '</div>' +
      '<button type="button" class="ct153-style-trigger" data-ct153-style-toggle aria-expanded="'+(opts.open?'true':'false')+'">' +
        '<span class="ct153-dot" data-level="'+comp.selected.level+'"></span>' +
        '<span class="ct153-style-cur"><small>Estilo seleccionado</small><b>'+esc(comp.selected.name)+' · '+comp.selected.score+'% ('+esc(comp.selected.levelLabel)+')</b></span>' +
        '<span class="ct153-chev">▾</span>' +
      '</button>' +
      '<div class="ct153-style-menu" '+(opts.open?'':'hidden')+'>' +
        comp.items.map(it=>'<button type="button" class="ct153-style-opt" data-ct153-style-pick="'+it.id+'" aria-pressed="'+(it.id===comp.selected.id)+'"><div class="ct153-style-opt-top"><span class="ct153-dot" data-level="'+it.level+'"></span><b>'+esc(it.name)+'</b><span class="ct153-sem-badge" data-level="'+it.level+'">'+it.score+'% · '+esc(it.levelLabel)+'</span></div><div class="ct153-bar"><i data-level="'+it.level+'" style="width:'+it.score+'%"></i></div><small>'+esc(it.why)+'</small></button>').join('') +
      '</div>';
    wrap.addEventListener('click', ev => {
      const tog = ev.target.closest('[data-ct153-style-toggle]');
      if (tog) {
        const open = wrap.dataset.open !== '1';
        wrap.dataset.open = open ? '1' : '0';
        tog.setAttribute('aria-expanded', String(open));
        const menu = wrap.querySelector('.ct153-style-menu');
        if (menu) menu.hidden = !open;
        return;
      }
      const pk = ev.target.closest('[data-ct153-style-pick]');
      if (pk) {
        const db153 = window.CT153.store(s);
        if (db153) db153.preferredStyle = pk.dataset.ct153StylePick;
        const fresh = styleDropdown153(c, { open: false });
        if (fresh) wrap.replaceWith(fresh);
        try { document.querySelector('#host04')?.store147?.(); } catch {}
      }
    });
    return wrap;
  }

  function assistantBrief1515(c){
    const s=c.state,id=s?.clubId,w=s?.world40;if(!s||!id||!w)return null;
    const rows=Object.keys(s.history43??{}).map(pid=>{
      const h=(s.history43[pid]||[]).filter(x=>x.clubId===id);
      const rated=h.filter(x=>Number.isFinite(x.rating));
      return {id:pid,p:w.people?.[pid],name:w.people?.[pid]?.name??pid,goals:h.reduce((n,x)=>n+(x.goals||0),0),assists:h.reduce((n,x)=>n+(x.assists||0),0),apps:h.length,mean:rated.length?rated.reduce((n,x)=>n+x.rating,0)/rated.length:null,recent:rated.slice(-3)};
    }).filter(x=>x.apps&&x.p);
    const top=(key)=>rows.filter(x=>Number.isFinite(x[key])&&x[key]>0).sort((a,b)=>b[key]-a[key]||a.name.localeCompare(b.name))[0];
    const best=rows.filter(x=>x.mean!=null&&x.apps>=1).sort((a,b)=>b.mean-a.mean)[0];
    const hot=rows.filter(x=>x.recent.length).map(x=>({...x,form:x.recent.reduce((n,r)=>n+r.rating,0)/x.recent.length})).sort((a,b)=>b.form-a.form)[0];
    const cards=[];
    const pushCard=(tag,p,metric,pct,sub)=>{
      if(!p)return;
      const posL=window.CT153?.POS_LINE?.(p.role)||'MID', posT=window.CT153?.POS_LABEL?.[p.role]||p.role||'MC';
      const tone=window.CT153?.ovrTone?.(p.ovr||68)||'mid';
      const flag=window.CT153?.flagHTML?.(p.country||p.nationality||p?.biography?.country||'México')||'';
      cards.push({id:p.id,tag,name:p.name,posL,posT,ovr:p.ovr||68,tone,flag,metric,pct:Math.max(18,Math.min(100,Math.round(pct))),sub});
    };
    // R15.3.1 · Un jugador aparece como máximo una vez (dedupe por id) y etiquetas cortas que caben en 390 px
    const usedIds=new Set();
    const pushUnique=(tag,p,metric,pct,sub)=>{ if(!p||usedIds.has(p.id))return false; usedIds.add(p.id); pushCard(tag,p,metric,pct,sub); return true; };
    const sc=top('goals'); if(sc)pushUnique('GOLEADOR',sc.p,sc.goals+' G',Math.min(100,sc.goals*18+35),sc.apps+' PJ oficiales');
    if(best&&Number.isFinite(best.mean))pushUnique('FIGURA',best.p,best.mean.toFixed(1),best.mean*11.5,'Mejor nota · media de campaña');
    const ast=top('assists'); if(ast)pushUnique('ASISTENCIAS',ast.p,ast.assists+' A',Math.min(100,ast.assists*20+35),ast.apps+' PJ oficiales');
    if(hot&&Number.isFinite(hot.form))pushUnique('EN FORMA',hot.p,hot.form.toFixed(1),hot.form*11.5,'Últimos 3 partidos');

    // Rich pre-season / empty-state fallback ([t62u]): NEVER show dull "SIN REGISTROS"
    const isPreview = !cards.length;
    if (window.CT153 && (isPreview || cards.length < 4)) {
      const sq = window.CT153.ownSquad(s);
      const free = () => sq.filter(p => !usedIds.has(p.id));
      const star = free()[0];
      if (star) pushUnique('LÍDER', star, 'OVR '+(star.ovr||68), star.ovr||68, isPreview?'Líder técnico proyectado':'Referente del plantel');
      const u23 = free().filter(p => (p.age || 25) <= 22).sort((a,b)=>(b.potential||b.ovr||65)-(a.potential||a.ovr||65))[0]
        || free().slice().sort((a,b)=>(a.age||25)-(b.age||25))[0];
      if (u23) pushUnique('PROMESA', u23, 'POT '+(globalThis.CT1532?globalThis.CT1532.coherentPotential(u23.ovr||65,u23.age||20,u23.potential??s.care?.[u23.id]?.potential):(u23.potential||Math.min(92,(u23.ovr||65)+7))), u23.potential||76, (u23.age||20)+' años · Proyección');
      const gk = free().find(p => p.role === 'GK');
      if (gk) pushUnique('ARQUERO', gk, 'OVR '+(gk.ovr||67), gk.ovr||67, 'Condición '+Math.round(s.condition?.[gk.id]??95)+'%');
      const mid = free().find(p => /^(DM|CM|AM)$/.test(p.role));
      if (mid) pushUnique('MOTOR', mid, 'OVR '+(mid.ovr||67), mid.ovr||67, 'Ritmo y distribución');
      for (const p of free()) { if (cards.length >= 4) break; pushUnique('FIGURA', p, 'OVR '+(p.ovr||67), p.ovr||67, 'Pieza importante del plantel'); }
    }

    const box=document.createElement('section');
    box.className='ct1515-assistant ct153-featured';
    box.innerHTML=
      '<header><div><small>SEGUNDO ASISTENTE · '+(isPreview?'LECTURA DE PLANTEL':'RENDIMIENTO EN CAMPAÑA')+'</small><h3>Jugadores destacados</h3></div><span class="ct153-tap-hint">Toca para ver ficha</span></header>' +
      '<div class="ct153-feat-grid">'+cards.map(k=>
        '<button type="button" class="ct153-feat-card" data-ct153-open-card="'+esc(k.id)+'">' +
          '<div class="ct153-feat-top"><span class="ct153-pos-chip" data-line="'+k.posL+'">'+esc(k.posT)+'</span><small>'+esc(k.tag)+'</small><span class="ct153-ovr-mini" data-tone="'+k.tone+'">'+esc(k.metric)+'</span></div>' +
          '<b>'+k.flag+' '+esc(k.name)+'</b>' +
          '<div class="ct153-bar"><i data-tone="'+k.tone+'" style="width:'+k.pct+'%"></i></div>' +
          '<span class="ct153-feat-sub">'+esc(k.sub)+'</span>' +
        '</button>'
      ).join('')+'</div>';
    box.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-ct153-open-card]');
      if (btn && window.CT153) window.CT153.openPlayerCard(s, btn.dataset.ct153OpenCard);
    });
    return box;
  }

  function decorateHome(c){
    const hub=host.querySelector('.hub45'); if(!hub||hub.dataset.r14)return;
    hub.dataset.r14='on';
    const s=c.state,id=s?.clubId,w=c.w;
    const club=window.EstadioDemo?.cat(id), color=club?.identity?.colors?.home;
    const safe=typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color)?color:'#d8a577';
    if(safe)hub.style.setProperty('--r14-club',safe);
    const mast=hub.querySelector('.hub45-mast');
    mast?.prepend(el('div','r14-mast-art',stadium(safe)));
    if(mast){let mark=mast.querySelector('.r14-club-mark');if(!mark&&id&&window.EstadioDemo?.crest){mark=el('div','r14-club-mark',window.EstadioDemo.crest(id));mast.querySelector('#hub45-title')?.before(mark);}}
    const hero=hub.querySelector('.hub45-actions');
    const play=hero?.querySelector('[data-live42=kickoff]'),prep=hero?.querySelector('[data-live42=open]');
    if(play&&prep){
      play.textContent=tr('Jugar sin preparar','Play with current setup');play.classList.remove('hub45-primary');
      if(window.CT152&&s){
        const wm=window.CT152.windowMeta(s);
        let wb=hub.querySelector('.ct152-win-banner');
        if(!wb){wb=el('aside','ct152-win-banner','');hub.querySelector('.hub45-match')?.before(wb);}
      let qb=hub.querySelector('.ct152-sede-quick');
      if(!qb){qb=el('nav','ct152-sede-quick','<button type="button" data-r14to="squad">Plantilla</button><button type="button" data-r14to="market">Mercado</button><button type="button" data-r14to="phone">Buzón</button><button type="button" data-r14to="academy">Sub-19</button>');wb.after(qb);}
        wb.dataset.open=wm.open?'1':'0';
        wb.innerHTML='<div><small>VENTANA DE FICHAJES · HOY '+esc(wm.date)+'</small><strong>'+(wm.open?'Abierta · '+esc(wm.name)+' ('+wm.daysLeft+' días restantes)':'Cerrada · Próxima: '+esc(wm.nextName)+' ('+esc(wm.nextDate)+')')+'</strong></div>'+cta('market',wm.open?'Ir al mercado':'Explorar','market');
        const mCard=hub.querySelector('.hub45-match');
        if(mCard&&!hub.querySelector('.ct153-style-box')){const sd=styleDropdown153(c,{open:false});if(sd)mCard.prepend(sd);}
      }
      prep.innerHTML=esc(tr('Preparar partido','Prepare match'))+icon('arrow');prep.classList.add('hub45-primary');hero.prepend(prep);
    }
    const recent=s?.results?.filter(r=>ours(r,id)).slice(-5)??[];
    const latest=recent.at(-1), board=w?.club79?.board, story=w?.story44;
    const trust=board?.trusted, press=c.archive?.press, quotes=press?.responses??[];
    const moral=(w?.own??[]).map(p=>s?.care?.[p.id]?.morale).filter(Number.isFinite);
    const morale=moral.length?Math.round(moral.reduce((a,b)=>a+b,0)/moral.length):null;
    const rank=story?.row?.played?story.row.rank:null;
    const relation=Object.values(press?.relations??{}).filter(Number.isFinite).reduce((a,b)=>a+b,0);
    const form=recent.map(r=>{
      const margin=(r.home===id?1:-1)*(r.homeGoals-r.awayGoals),state=margin>0?'win':margin<0?'loss':'draw';
      const desc=margin>0?tr('Victoria','Win'):margin<0?tr('Derrota','Loss'):tr('Empate','Draw');
      return '<span data-form="'+state+'" title="'+esc(desc+' · '+scoreTitle(r,c.name))+'" aria-label="'+esc(desc)+'">'+(margin>0?tr('V','W'):margin<0?tr('D','L'):tr('E','D'))+'</span>';
    }).join('');
    const fanScore=w?.finance78?.fans??s?.world40?.finance78?.clubs?.[id]?.fans;
    const goal=Number.isInteger(story?.target)?tr('Entre los primeros ','Top ')+story.target:tr('Meta sin definir','Target not set');
    const boardStatuses={secure:tr('En función','In post'),renewed:tr('Contrato renovado','Contract renewed'),warning:tr('En revisión','Under review'),dismissed:tr('Cese registrado','Dismissal recorded')};
    const boardLabel=boardStatuses[board?.status]??(Number.isFinite(trust)?tr('Confianza registrada','Confidence recorded'):tr('Sin dato','Not recorded'));
    const mediaLabel=!quotes.length?tr('Sin respuesta','No statements'):relation>0?tr('Saldo favorable','Favourable balance'):relation<0?tr('Saldo crítico','Critical balance'):tr('Saldo mixto','Mixed balance');
    const smallDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)?new Intl.DateTimeFormat(tr('es-MX','en-GB'),{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z')):'—';
    const recordCard=(k,v,n,state='neutral')=>'<div class="r141-signal" data-tone="'+state+'"><small>'+esc(k)+'</small><strong>'+esc(v)+'</strong><span>'+esc(n)+'</span></div>';
    const metrics=el('section','r14-scoreline r141-scoreline',
      '<div class="r141-signal r141-form"><small>'+esc(tr('Forma · últimos cinco','Form · last five'))+'</small><strong class="r14-form">'+(form||esc(tr('Por empezar','Not started')))+'</strong><span>'+esc(latest?scoreTitle(latest,c.name):tr('Todavía no hay un resultado oficial.','There is no official result yet.'))+'</span></div>'
      +recordCard(tr('Objetivo de liga','League target'),goal,rank?(rank+'º · '+story.row.points+tr(' pts',' pts')):tr('Sin posición consolidada','No settled position'),rank&&story?.target?(rank<=story.target?'positive':'watch'):'neutral')
      +recordCard(tr('Moral del plantel','Squad morale'),Number.isFinite(morale)?morale+'/100':'—',tr('Media actual de la plantilla','Current squad average'))
      +recordCard(tr('Directiva','Board'),Number.isFinite(trust)?Math.round(trust)+'/100':'—',boardLabel,board?.status==='warning'||board?.status==='dismissed'?'watch':board?.status==='renewed'?'positive':'neutral')
      +recordCard(tr('Afición','Supporters'),Number.isFinite(fanScore)?Math.round(fanScore)+'/100':'—',tr('Indicador actual del club','Current club indicator'))
      +recordCard(tr('Prensa','Media'),mediaLabel,quotes.length?quotes.length+tr(' declaraciones guardadas',' statements on record'):tr('Responder es opcional','Answers are optional'),quotes.length?relation>0?'positive':relation<0?'watch':'neutral':'neutral'));
    hero?.closest('.hub45-match')?.after(metrics);
    const unread=c.w?.inbox?.filter(x=>!x.read).length??0;
    const reports=(c.archive?.reports??[]).filter(a=>a.owner===id);
    const lastReport=reports.at(-1);
    const upcoming=[...(c.tt?.batch??[]),...(c.tt?.season?.fixtures??[]),...Object.values(c.tt?.status?.tournaments??{}).flatMap(x=>x.playoffs?.fixtures??[])];
    const played=new Set((s?.results??[]).map(x=>x.id)), seen=new Set();
    const later=upcoming.filter(x=>x?.date&&ours(x,id)&&!played.has(x.id)&&!seen.has(x.id)&&seen.add(x.id)).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
    const feed=el('aside','r14-touchline r141-lanes',
      '<article><small>'+esc(tr('BANDEJA DEL CLUB','CLUB INBOX'))+'</small><h3>'+esc(unread?unread+tr(unread===1?' mensaje pendiente':' mensajes pendientes',unread===1?' unread message':' unread messages'):tr('Buzón al día','Inbox up to date'))+'</h3>'
      +'<p>'+esc(tr('Consulta avisos sin avanzar la jornada.','Read notices without advancing the matchday.'))+'</p>'+cta('phone',tr('Ir al buzón','Open inbox'),'envelope')+'</article>'
      +'<article><small>'+esc(tr('EN EL CALENDARIO','ON THE CALENDAR'))+'</small><h3>'+esc(tr('Siguientes compromisos','Upcoming fixtures'))+'</h3>'
      +(later.length?'<ul>'+later.map(x=>'<li><time datetime="'+esc(x.date)+'">'+esc(smallDate(x.date))+'</time><b>'+esc(c.name(x.home===id?x.away:x.home))+'</b></li>').join('')+'</ul>':'<p>'+esc(tr('No hay cruces confirmados en el calendario.','There are no confirmed fixtures on the calendar.'))+'</p>')+cta('calendar',tr('Ver fechas','See dates'),'season')+'</article>'
      +'<article><small>'+esc(tr('LA TRIBUNA','THE STAND'))+'</small><h3>'+esc(lastReport?.official?scoreTitle(lastReport.official,c.name):tr('Todavía sin crónicas','No reports yet'))+'</h3><p>'+esc(lastReport?tr('Acta y cobertura de la fecha ','Report and coverage for ')+smallDate(lastReport.date):tr('Los partidos oficiales abren el archivo del club.','Official fixtures build your club archive.'))+'</p>'+cta('news',tr('Leer noticias','Read news'),'paper')+'</article>');
    const cup=c.tt?.batch?.find(f=>ours(f,id)&&['national-cup','league-cup','super-cup','europe-a','europe-b','europe-c','north-champions','north-crossborder'].includes(f.tournamentId));
    if(cup){
      const n=cup.home===id?cup.away:cup.home, t=c.label?.(cup.tournamentId)??tr('Copa','Cup');
      const note=el('aside','r14-cup-note','<div><small>'+esc(tr('CRUCE CONFIRMADO','CONFIRMED CUP TIE')+' · '+t)+'</small><strong>'+esc(c.name(n))+'</strong><time>'+esc(cup.date)+'</time></div>'+cta('cups',tr('Ver los cruces','See cup ties'),'cup'));
      hub.querySelector('.r14-scoreline')?.after(note);
    }
    const advance=hub.querySelector('.r141-advance-open');
    if(advance)feed.querySelector('article:nth-child(2)')?.append(advance);
    hub.append(feed);
    const fixture=later[0],opp=x=>x.home===id?x.away:x.home;
    const paint=k=>{const v=EstadioDemo.cat(k)?.identity?.colors?.home;return /^#[a-f0-9]{6}$/i.test(v)?v:'#378cff'};
    const visitor=fixture?paint(opp(fixture)):'#327aff';
    hub.style.setProperty('--foe',visitor);
    if(mast){
      const home=fixture?.home||id,road=fixture?.away;
      mast.innerHTML='<svg aria-hidden="true" class="sky142" viewBox="0 0 1200 690" preserveAspectRatio="xMidYMid slice">'+EstadioDemo.scene('hq142',{home:paint(home),away:paint(road)})+'</svg>'+
      '<div class="intro142"><div class="mark142">'+EstadioDemo.crest(id)+'<b>'+esc(tr('DIRECCIÓN TÉCNICA','MANAGER')+'  /  '+(window.CT152?.windowMeta?.(s)?.date||window.CT152?.isoOf?.(s)||s.date||c.tt?.day||''))+'</b></div>'+
      '<h2 id="hub45-title">'+esc(c.name(id))+'</h2><div class="location142">'+icon('field')+esc(EstadioDemo.cat(home)?.stadium||c.name(home))+'</div>'+
      '<div class="quick142">'+cta('lineup',tr('Ver mi once','My XI')+(s.shape44?'  ·  '+String(s.shape44).split('').join('–'):''),'team')+cta('tactics',tr('Plan de juego','Game plan'),'tactics')+'</div></div>';
    }
    const belt=el('section','agenda142',later.map((x,i)=>{
      const rival=opp(x),j=x.round??x.matchday??'',league=c.label?.(x.tournamentId)||x.tournamentId||'';
      return '<button data-r14to="calendar" style="--badge:'+paint(rival)+'">'+EstadioDemo.crest(rival)+'<span><small>'+esc(smallDate(x.date))+' · '+esc(x.home===id?tr('Local','Home'):tr('Visita','Away'))+'</small><b>'+esc(c.name(rival))+'</b><small>'+icon('cup')+esc(league+(j?' · J'+j:''))+'</small></span></button>'
    }).join('')+'<button class="cash142" data-r14to="finance">'+icon('business')+'<span><small>'+tr('Caja del club','Club cash')+'</small><b>'+esc(funds(c,w.cash))+'</b></span></button>');
    metrics.before(belt);globalThis.DT146?.hub?.(host,belt,s,fixture);Banda147.home(host,s,fixture,belt);
    ['table','board','squad','board','socios','press'].forEach((target,i)=>{
      const old=metrics.children[i],btn=el('button',old.className,old.innerHTML);
      btn.dataset.r14to=target;btn.dataset.tone=old.dataset.tone||'neutral';
      const n=[null,null,morale,trust,fanScore][i];
      if(Number.isFinite(n)){
        btn.classList.add('dial142');btn.style.setProperty('--pct',Math.round(n)+'%');
        btn.style.setProperty('--signal',n<40?'#ff5872':n<60?'#ffbf37':['#32f6b0','#53c6ff','#ffc24f'][i-2]);
        btn.querySelector('strong').textContent=Math.round(n);
      }
      old.replaceWith(btn)
    });
  }
  function menuSummary(row,{state:s,w,tt,archive}){
    const id=s?.clubId;
    switch(row.id){
      case 'lineup':return w?.own?.length?tr('Once y banquillo','Lineup and bench'):null;
      case 'squad':return w?.own?.length? w.own.length+tr(' futbolistas con contrato',' players under contract'):null;
      case 'market':return w?tr(w.open?'Ventana de fichajes abierta':'Mercado cerrado · consulta fechas',w.open?'Transfer window open':'Transfer window closed'):null;
      case 'academy':return Number.isInteger(w?.academy44?.active)?w.academy44.active+tr(' en seguimiento',' under observation'):null;
      case 'contracts':return w?.story44?.expiring?.length? w.story44.expiring.length+tr(' por vencer',' expiring soon'):null;
      case 'phone':return w?.inbox?.filter(x=>!x.read).length? w.inbox.filter(x=>!x.read).length+tr(' sin leer',' unread'):null;
      case 'calendar':return tt?.day?tr('Próxima fecha · ','Next date · ')+tt.day:null;
      case 'table':return w?.story44?.row?.played? w.story44.row.rank+'º · '+w.story44.row.points+' pts':null;
      case 'news':return archive?.reports?.length? archive.reports.length+tr(' crónicas conservadas',' reports archived'):null;
      case 'finance':return w&&Number.isFinite(w.cash)?tr('Caja · ','Cash · ')+funds({state:s},w.cash):null;
      default:return null;
    }
  }
  function directory(c,home){
    const cards=Object.entries(groups).map(([k,g])=>{
      const txt=tr(g.es,g.en);
      return '<button type="button" data-r14group="'+k+'" aria-expanded="'+(group===k)+'" style="--room:'+g.color+'">'+icon(k)+'<span><b>'+esc(txt)+'</b><small>'+esc(tr(g.hint,g.en+' management'))+'</small></span><i>'+g.items.length+'</i></button>';
    }).join('');
    const current=groups[group];
    const buttons=rows.filter(x=>x.g===group).map(row=>'<button type="button" data-r14to="'+row.id+'" '+(pick===row.id?'aria-current="page" ':'')+'>'+icon(row.icon)+'<span><b>'+esc(label(row))+'</b><small>'+esc(menuSummary(row,c)??tr(row.desc,row.en))+'</small></span>'+icon('arrow')+'</button>').join('');
    return el('section','r14-directory',
      '<div class="r14-directory-title"><p>'+esc(tr('CENTRO DE MANDO','CONTROL CENTRE'))+'</p><h2>'+esc(tr('Gestiona tu club','Manage your club'))+'</h2><small>'+esc(tr('Gestionar no avanza el calendario','Management does not advance the calendar'))+'</small></div>'
      +(home?'<div class="ct1515-quick">'+[['lineup','Alineación'],['squad','Plantilla'],['tactics','Tácticas'],['training','Entrenamiento'],['specialism','Especialización'],['academy','Cantera']].map(([id,lab])=>'<button type="button" data-r14to="'+id+'">'+lab+'</button>').join('')+'</div>':'')+'<div class="r14-family" role="group" aria-label="'+esc(tr('Áreas de gestión','Management areas'))+'">'+cards+'</div>'
      +'<div class="r14-destinations" style="--room:'+current.color+'" aria-label="'+esc(tr(current.es,current.en))+'">'+buttons+'</div>');
  }
  function dock(isHome){
    return el('nav','r14-dock',
      cta('home',tr('Sede','Clubhouse'),'home',isHome?'is-here':'')
      +cta('menu',tr('Gestión','Manage'),'grid')
      +cta('calendar',tr('Calendario','Calendar'),'season',pick==='calendar'?'is-here':'')
      +cta('phone',tr('Buzón','Inbox'),'envelope',pick==='phone'?'is-here':'')
      +cta('settings',tr('Ajustes','Settings'),'gear'));
  }
  const blank=(h,p)=>'<article class="r14-blank">'+icon('field')+'<h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>';
  const articleLink=(id,label)=>'<button type="button" data-article68="'+esc(id)+'">'+esc(label)+icon('arrow')+'</button>';
  const scoreTitle=(r,n)=>n(r.home)+' '+r.homeGoals+'–'+r.awayGoals+' '+n(r.away);
  function rosterPanel(c,wrap){
    const s=c.state;
    const model=window.Comunidad05?.plantilla?.(s);
    if(!model?.players)return false;
    const role={GK:'POR · Portero',CB:'DFC · Defensa central',LB:'LI · Lateral izquierdo',RB:'LD · Lateral derecho',DM:'MCD · Mediocentro defensivo',CM:'MC · Mediocampista',AM:'MCO · Mediocentro ofensivo',LW:'EI · Extremo izquierdo',RW:'ED · Extremo derecho',ST:'DC · Delantero centro',LM:'MI · Medio izquierdo',RM:'MD · Medio derecho',LWB:'CAI · Carrilero izquierdo',RWB:'CAD · Carrilero derecho'};
    const groups=[['xi',tr('Titulares','Starting XI'),p=>model.lineup.includes(p.id)],['bench',tr('Banquillo y rotación','Bench and rotation'),p=>!p.reserve&&!model.lineup.includes(p.id)],['reserve',tr('Reservas','Reserves'),p=>p.reserve&&!model.lineup.includes(p.id)]];
    const market=new Map((c.w?.own??[]).map(p=>[p.id,p]));
    const card=p=>{
      const profile=market.get(p.id),care=s.care?.[p.id],form=(s.history43?.[p.id]??[]).filter(x=>x.clubId===s.clubId&&Number.isFinite(x.rating)).at(-1);
      const fis=Number.isFinite(p.condition)?p.condition:'—', st=p.available?tr('Disponible','Available'):tr('No disponible','Unavailable');
      const reg=care?.injury?tr('Lesión registrada','Recorded injury'):care?.concern?tr('Molestias registradas','Recorded concern'):p.registration05?.eligible===false?tr('No inscrito','Not registered'):st;
      const statNames={GK:[['keeping','Portería'],['vision','Lectura']],CB:[['defence','Defensa'],['pace','Velocidad']],LB:[['defence','Defensa'],['passing','Pase']],RB:[['defence','Defensa'],['passing','Pase']],DM:[['defence','Defensa'],['vision','Visión']],CM:[['passing','Pase'],['vision','Visión']],AM:[['vision','Visión'],['finishing','Definición']],LW:[['pace','Velocidad'],['passing','Pase']],RW:[['pace','Velocidad'],['passing','Pase']],ST:[['finishing','Definición'],['pace','Velocidad']]};
      const stats=(statNames[p.role]??[['passing','Pase']]).filter(([k])=>Number.isFinite(p.attrs?.[k])).map(([k,n])=>info(n,Math.round(p.attrs[k]))).join('');
      const shirt='<span class="r14-roster-shirt" aria-hidden="true">'+icon('team')+'<b>'+esc(p.number??'')+'</b></span>';
      const ev152=window.CT152?window.CT152.evalPlayer(s,p.id):null;
      const inj152=ev152?.injury;
      const sumBadge=(ev152?'<span class="ct152-pill is-xs" data-tone="'+ev152.tone+'">'+esc(ev152.state)+' '+ev152.score+'</span>':'')+(inj152?.active?' <span class="ct152-tag is-inj">🏥 '+esc(inj152.label)+' · '+inj152.days+'d</span>':'');
      const psychHtml=window.CT152?window.CT152.psychCardHtml(s,p.id,c.name):'';
      return '<details class="r14-roster-card"><summary>'+shirt+'<span><b>'+esc(p.name)+'</b><small>'+esc(role[p.role]??p.role??'')+'</small><div class="ct152-roster-pills">'+sumBadge+'</div></span><strong>'+esc(p.ovr)+'</strong><span class="r14-roster-fit">'+esc(fis)+(Number.isFinite(fis)?'%':'')+'</span></summary><div class="r14-roster-extra">'
        +info(tr('Estado','Status'),reg)+info(tr('Última nota','Last rating'),form?form.rating.toFixed(1):'—')
        +info(tr('Vence contrato','Contract expiry'),Number.isInteger(profile?.endDay)&&c.date?c.date(profile.endDay):'—')
        +info(tr('Salario mensual','Monthly wage'),Number.isFinite(profile?.wage)&&c.money?c.money(profile.wage):'—')
        +stats+'</div>'+psychHtml+'</details>';
    };
    wrap.innerHTML='<section class="r14-roster"><header><p>'+esc(tr('EXPEDIENTES DEL CLUB','CLUB DOSSIERS'))+'</p><h3>'+esc(tr('Las caras de tu vestuario','The faces in your dressing room'))+'</h3><small>'+esc(tr('Abre una ficha para ver disponibilidad, contrato y cualidades.','Open a dossier to see availability, contract and abilities.'))+'</small>'+cta('lineup',tr('Editar el once','Edit the starting XI'),'field')+'</header>'
      +'<div class="r14-roster-filter" role="group" aria-label="'+esc(tr('Grupos de plantilla','Squad groups'))+'">'+groups.map(([k,l,condition])=>'<button type="button" data-r14-roster="'+k+'" aria-pressed="'+(k==='xi')+'">'+esc(l)+' · '+model.players.filter(condition).length+'</button>').join('')+'</div>'
      +groups.map(([k,l,condition])=>'<div class="r14-roster-grid" data-r14-roster-panel="'+k+'" '+(k==='xi'?'':'hidden')+'>'+model.players.filter(condition).map(card).join('')+'</div>').join('')+'</section>';
    wrap.querySelectorAll('[data-r14-roster]').forEach(b=>b.onclick=()=>{
      const k=b.dataset.r14Roster;for(const v of wrap.querySelectorAll('[data-r14-roster]'))v.setAttribute('aria-pressed',String(v===b));
      for(const q of wrap.querySelectorAll('[data-r14-roster-panel]'))q.hidden=q.dataset.r14RosterPanel!==k;
    });
    wrap.addEventListener('click',e=>{
      const b=e.target.closest('[data-ct152-med]');
      if(!b||!window.CT152)return;
      const [act,pid]=b.dataset.ct152Med.split(':');
      const res=window.CT152.setMedical(s,pid,act);
      if(res.ok){try{document.querySelector('#host04')?.store147?.();}catch{}}
    });
    return true;
  }
  let currentReport141=null, deferredReport141=null, lastStatement141=null;
  const mediaSignals={
    fans:['Grada','Supporters','envelope'],board:['Dirección','Club leadership','shield'],dressingRoom:['Vestuario','Dressing room','team']
  };
  const pressTones={
    rivalry:['Rivalidad','Rivalry'],reporting:['Comunicado','Report'],mixed:['Contraste','Mixed reaction'],analysis:['Análisis','Analysis'],
    supportive:['A favor','Supportive'],critical:['Crítica','Critical'],humor:['Grada','Terrace humour']
  };
  function signed(v){
    return v>0?'+'+v:v<0?'−'+Math.abs(v):'0';
  }
  function relations141(c){
    const relation=c.archive?.press?.relations??{}, answers=c.archive?.press?.responses??[];
    return '<aside class="r141-echo"><header><p>'+esc(tr('ECO DE TUS DECLARACIONES','REACTION TO YOUR STATEMENTS'))+'</p><h3>'+esc(tr('Tres puntos de vista','Three points of view'))+'</h3><small>'+esc(tr('Saldos narrativos. No modifican la clasificación ni la confianza formal de la directiva.','Narrative balances. These do not change league standings or formal board confidence.'))+'</small></header><div>'
      +Object.entries(mediaSignals).map(([key,[es,en,glyph]])=>{const v=Number.isFinite(relation[key])?relation[key]:0;return '<article data-tone="'+(v>0?'positive':v<0?'watch':'neutral')+'">'+icon(glyph)+'<span><b>'+esc(tr(es,en))+'</b><small>'+esc(!answers.length?tr('Sin declaraciones','No statements'):v===0?tr('Sin saldo neto','No net change'):v>0?tr('Saldo favorable','Favourable balance'):tr('Saldo crítico','Critical balance'))+'</small></span><strong>'+signed(v)+'</strong></article>';}).join('')
      +'</div></aside>';
  }
  function newsroom141(id,c,wrap){
    const s=c.state,archive=c.archive??{},reports=(archive.reports??[]).filter(a=>a?.official&&(!s?.clubId||a.owner===s.clubId)).slice().reverse();
    const appointment=reports.find(a=>a.id===currentReport141)??reports[0];
    const news=c.pressReport?.(appointment?.id)??null;
    const pressNews=(news?.posts??[]).filter(x=>x?.author&&x?.text);
    const chooser=reports.length>1?'<div class="r141-archive" role="group" aria-label="'+esc(tr('Ediciones del club','Club issues'))+'">'+reports.map(a=>'<button type="button" data-r141-report="'+esc(a.id)+'" aria-pressed="'+(a.id===appointment?.id)+'"><time datetime="'+esc(a.date)+'">'+esc(a.date)+'</time><b>'+esc(scoreTitle(a.official,c.name))+'</b></button>').join('')+'</div>':'';
    const latestTitle=appointment?scoreTitle(appointment.official,c.name):tr('La primera edición está por escribirse','The first issue has yet to be written');
    const archiveHeader='<header class="r141-edition"><div><p>'+esc(tr('LA TRIBUNA · EDICIÓN DE CARRERA','THE STAND · CAREER EDITION'))+'</p><h3>'+esc(latestTitle)+'</h3><small>'+esc(appointment?appointment.date+' · '+(c.label?.(appointment.tournament)??tr('Partido oficial','Official fixture')):tr('Las crónicas nacen de los partidos oficiales. Aquí no se simulan hechos que aún no ocurrieron.','Reports come from official matches. Events that have not happened are not simulated here.'))+'</small></div>'
      +(appointment?articleLink(appointment.id,tr('Abrir acta','Open match report')):cta('calendar',tr('Ver calendario','See schedule'),'season'))+'</header>';
    const toneKey=v=>pressTones[v]?v:'reporting';
    const story=(item,i)=>{const k=toneKey(item.tone),badge=pressTones[k];return '<article class="r141-voice" data-r141-voice="'+esc(k)+'"><span>'+icon(k==='analysis'?'chart':k==='humor'?'bolt':'mic')+'</span><div><small>'+esc(tr(...badge))+'</small><h4>'+esc(item.author)+'</h4><p>'+esc(item.text)+'</p></div></article>';};
    let middle;
    if(id==='conference'){
      const invitation=news?.invitation, done=!!appointment?.pressInput?.matchId&&(archive.press?.responses??[]).some(x=>x.matchId===appointment.pressInput.matchId);
      const yes=invitation?.choices?.length&&typeof c.answerPress==='function';
      const changed=lastStatement141?.id===appointment?.id&&lastStatement141?.snapshot;
      const now=archive.press?.relations??{};
      const recap=changed?Object.entries(mediaSignals).flatMap(([k,[es,en]])=>{
        const b=lastStatement141.snapshot[k]??0,a=now[k]??0;return a!==b?[tr(es,en)+' '+signed(a-b)+' ('+signed(b)+' → '+signed(a)+')']:[];
      }):[];
      let action;
      if(yes&&deferredReport141!==appointment.id){
        action='<div class="r141-interview-live"><div><small>'+esc(tr('CONVOCATORIA OPCIONAL','OPTIONAL INTERVIEW'))+'</small><h4>'+esc(invitation.author)+'</h4><blockquote>'+esc(invitation.question)+'</blockquote></div><div class="r141-replies">'
          +invitation.choices.map(o=>{
            const preview=c.pressPreview?.(appointment.id,o.id);
            const dd=preview?Object.entries(mediaSignals).flatMap(([k,[es,en]])=>Number.isFinite(preview[k])&&preview[k]!==Number(now[k]??0)?[tr(es,en)+' '+signed(preview[k]-Number(now[k]??0))]:[]):[];
            return '<button type="button" data-r141-statement="'+esc(o.id)+'"><b>'+esc(o.label)+'</b><small>'+esc(o.quote??'')+'</small>'+(preview?'<span>'+esc(dd.join(' · ')||tr('Sin cambio previsto en los saldos narrativos.','No expected change in narrative balances.'))+'</span>':'')+'</button>';
          }).join('')
          +'<button type="button" class="r141-reply-later" data-r141-interview="defer">'+esc(tr('Ahora no','Not now'))+'</button></div></div>';
      }else if(yes){
        action='<div class="r141-press-rest">'+icon('mic')+'<h4>'+esc(tr('Entrevista aplazada','Interview set aside'))+'</h4><p>'+esc(tr('No se registró ninguna respuesta ni cambiaron los saldos narrativos. Puedes volver a abrir la pregunta.','No answer was recorded and narrative balances did not change. You can open the question again.'))+'</p><button type="button" data-r141-interview="resume">'+esc(tr('Volver a la pregunta','Return to the question'))+'</button></div>';
      }else if(done){
        const quote=pressNews.find(x=>x.kind==='quote');
        action='<div class="r141-press-rest">'+icon('mic')+'<h4>'+esc(tr('Declaración registrada','Statement recorded'))+'</h4><p>'+esc(quote?.text??tr('La respuesta forma parte del archivo de esta jornada.','The reply is part of this matchday record.'))+'</p>'+(recap.length?'<small class="r141-response-delta">'+esc(recap.join(' · '))+'</small>':'')+'</div>';
      }else{
        action='<div class="r141-press-rest">'+icon('mic')+'<h4>'+esc(tr('Sin entrevista pendiente','No pending interview'))+'</h4><p>'+esc(appointment?tr('No hay una pregunta disponible para esta edición. Consulta el acta o las reacciones de La Tribuna.','There is no question for this edition. Open the match report or read reactions in The Stand.'):tr('Después de un partido oficial puede abrirse una pregunta de prensa. No tienes que responder para seguir tu carrera.','After an official match you may get a press question. You do not have to answer to continue your career.'))+'</p>'+cta('press',tr('Ir a La Tribuna','Go to The Stand'),'press')+'</div>';
      }
      middle='<div class="r141-news-grid"><section class="r141-interview">'+action+'<p role="status" class="r141-press-feedback"></p></section>'+relations141(c)+'</div>';
    }else{
      const filters=[...new Set(pressNews.map(x=>toneKey(x.tone)))];
      const filterControls=filters.length>1?'<div class="r141-voice-filters" role="group" aria-label="'+esc(tr('Filtrar voces','Filter reactions'))+'"><button type="button" data-r141-tone="all" aria-pressed="true">'+esc(tr('Todas las voces','All reactions'))+'</button>'+filters.map(k=>'<button type="button" data-r141-tone="'+esc(k)+'" aria-pressed="false">'+esc(tr(...pressTones[k]))+'</button>').join('')+'</div>':'';
      const storyLatest=appointment?('<p>'+esc(tr('La cobertura distingue el análisis del resultado y las reacciones del entorno.','Coverage distinguishes match analysis from voices around the club.'))+'</p>'):('<p>'+esc(tr('Mientras tanto, consulta los avisos del club y prepara la próxima fecha.','In the meantime you can read club notices and prepare the next fixture.'))+'</p>');
      const lead=id==='news'?'<div class="r141-news-lead"><h4>'+esc(tr('En portada','Front page'))+'</h4>'+storyLatest+cta('phone',tr('Ver avisos del club','Read club notices'),'envelope')+'</div>':'';
      middle='<div class="r141-news-grid"><section class="r141-voices">'+lead+'<h4>'+esc(tr('Voces de la jornada','Matchday voices'))+'</h4>'+filterControls
        +(pressNews.length?pressNews.map(story).join(''):'<p class="r141-no-voices">'+esc(appointment?tr('No se conservaron reacciones para esta acta. El resultado sigue en el archivo.','Reactions for this report were not retained. The result remains on file.'):tr('Aún no hay reacciones publicadas en esta carrera.','This career has no published reactions yet.'))+'</p>')
        +(news?.invitation?cta('conference',tr('Ir a la entrevista opcional','Open the optional interview'),'mic'):'')+'</section>'+relations141(c)+'</div>';
    }
    wrap.innerHTML='<section class="r141-newsroom">'+archiveHeader+chooser+middle+'</section>';
    wrap.onclick=e=>{
      const r=e.target.closest('[data-r141-report]');
      if(r){currentReport141=r.dataset.r141Report;newsroom141(id,c,wrap);[...wrap.querySelectorAll('[data-r141-report]')].find(x=>x.dataset.r141Report===currentReport141)?.focus({preventScroll:true});return;}
      const t=e.target.closest('[data-r141-tone]');
      if(t){for(const x of wrap.querySelectorAll('[data-r141-tone]'))x.setAttribute('aria-pressed',String(x===t));for(const x of wrap.querySelectorAll('[data-r141-voice]'))x.hidden=t.dataset.r141Tone!=='all'&&x.dataset.r141Voice!==t.dataset.r141Tone;return;}
      const k=e.target.closest('[data-r141-interview]');
      if(k){deferredReport141=k.dataset.r141Interview==='defer'?appointment?.id:null;newsroom141(id,c,wrap);return;}
      const d=e.target.closest('[data-r141-statement]');
      if(d&&appointment?.id&&news?.invitation&&typeof c.answerPress==='function'){
        const saved={id:appointment.id,snapshot:{...archive.press?.relations}};
        const prevScroll154=window.scrollY;const result=c.answerPress(appointment.id,d.dataset.r141Statement);requestAnimationFrame(()=>{window.scrollTo(0,prevScroll154);const box154=wrap.querySelector('.r141-press-rest');if(box154){box154.setAttribute('tabindex','-1');box154.focus({preventScroll:true});}});
        if(result===true){lastStatement141=saved;deferredReport141=null;}
        else{const p=wrap.querySelector('.r141-press-feedback');if(p)p.textContent=String(result||tr('La pregunta ya no está disponible.','This interview is no longer available.'));}
      }
    };
    return true;
  }
  function readPanel(id,c,wrap){
    if(id==='squad')return rosterPanel(c,wrap);
    if(id==='settings'){
      wrap.innerHTML='<div class="r14-editorial"><article><small>'+esc(tr('CARRERA','CAREER'))+'</small><h3>'+esc(tr('Tu partida, bajo control','Keep your career safe'))+'</h3><p>'+esc(tr('Exporta una copia CT05 antes de cambiar de navegador. Para importar un respaldo o cambiar de carrera, vuelve a la portada.','Export a CT05 backup before changing browsers. To import or switch careers, return to the start screen.'))+'</p>'
      +cta('export',tr('Exportar respaldo CT05','Export CT05 backup'),'contract')+cta('import',tr('Abrir respaldo CT05','Open CT05 backup'),'link')+cta('launcher',tr('Volver a la portada','Back to start'),'back')+'</article>'
      +'<article id="ct-namepacks-panel" data-ct-namepacks-panel><small>'+esc(tr('BASE DE DATOS','DATABASE'))+'</small><div id="ct-namepacks-host"></div></article>'
      +'<article><small>'+esc(tr('GUÍA DE BANQUILLO','DUGOUT GUIDE'))+'</small><h3>'+esc(tr('La primera semana','Your first week'))+'</h3><ul class="r149-guide-list"><li>'+esc(tr('Gestionar plantilla, mercado o finanzas no avanza la fecha; «Preparar partido» te deja revisar el encuentro antes de jugar.','Squad, transfer and finance work do not advance the date. Prepare match opens a preview.'))+'</li><li>'+esc(tr('Cuando el mercado está cerrado, puedes buscar jugadores y revisar la fecha de apertura.','When the window is closed you can scout players and check when it reopens.'))+'</li><li>'+esc(tr('Durante el directo, pausa, consulta la narración y el estado físico, y prepara cambios. El siguiente encuentro nunca empieza desde el acta.','In live mode, pause to read commentary and fitness, or prepare substitutions. The next match never starts from the match report.'))+'</li></ul></article></div>';
      const npHost=wrap.querySelector('#ct-namepacks-host');
      if(npHost&&globalThis.CTNamePackUI&&globalThis.CT_STANDARD_PACK){
        const curState=c?.state||window.EstadioDemo?.session?.state;
        const selId=curState?.namePack?.id||'ct-standard';
        globalThis.CTNamePackUI.mount(npHost,{
          title:tr('Paquetes de datos','Data packs'),
          hideContinue:true,
          standardPack:globalThis.CT_STANDARD_PACK,
          catalog:globalThis.CTCatalog05,
          selectedId:selId,
          onApply:pack=>{
            const isStd=!pack||pack.meta?.id==='ct-standard'||pack.meta?.kind==='standard';
            globalThis.CT14Entrada?.aplicarPaquete?.(pack,isStd);
          },
          onRestore:stdPack=>{
            globalThis.CT14Entrada?.aplicarPaquete?.(stdPack||globalThis.CT_STANDARD_PACK,true);
          }
        });
      }
      return true;
    }
    if(['news','press','conference'].includes(id))return newsroom141(id,c,wrap);
    return false;
  }
  function bridge(id,c,area){
    const panel=el('section','r14-room-core');panel.dataset.r14Panel=id;
    /* R15.1.2: 'build' (Estadio y entorno) lo dibuja CT14Club con las 6 areas comerciales precinct151 + obras project79. */
    const office1511=window.CT141Office??window.CT141Oficina;
    const extend=id==='build'?[window.CT14Club,office1511,window.CT14Team,window.CT14Comp]:[office1511,window.CT14Team,window.CT14Club,window.CT14Comp];
    const handle=extend.find(mod=>mod?.render?.(id,c,panel));
    const mounted=handle?true:readPanel(id,c,panel);
    if(mounted){area.append(panel);host.classList.add('r14-native-replaced');return true;}
    if(window.CTSeason14?.render){
      const x=window.CTSeason14.render(id,c);
      if(typeof x==='string'&&x.trim()){panel.innerHTML=x;area.append(panel);host.classList.add('r14-native-replaced');return true;}
    }
    return false;
  }
  const financeSelectors={
    build:'.club79 > details:has([data-club79=build])',
    staff:'.club79 > details:has([data-club79=hire],[data-club79=renew],[data-club79=fire])',
    board:'.club79 > details:has(summary)',
    socios:'.club79 > details:has([data-club79=advertise])',
    sponsor:'.finance78-sponsors'
  };
  function nativeFocus(id,area){
    if(id==='finance'){area.querySelector(':scope > .club79')?.classList.add('r14-room-hidden');area.querySelector('.finance78-sponsors')?.classList.add('r14-room-hidden');return;}
    if(id in financeSelectors){
      let block=area.querySelector(financeSelectors[id]);
      if(id==='board')block=[...area.querySelectorAll('.club79 > details')].find(n=>/directiva|board/.test(n.firstElementChild?.textContent.toLowerCase()));
      if(!block)return;
      if(id==='sponsor'){area.querySelector(':scope > .club79')?.classList.add('r14-room-hidden');for(const x of area.querySelector('.finance78')?.children??[])if(x!==block)x.classList.add('r14-room-hidden');}
      else {area.querySelector('.finance78')?.classList.add('r14-room-hidden');for(const x of area.querySelector('.club79')?.children??[])if(x!==block)x.classList.add('r14-room-hidden');}
      if(block.tagName==='DETAILS'){block.open=true;block.classList.add('r14-feature-detail');}
      return;
    }
    if(id==='training'||id==='contracts'||id==='specialism'){
      const parent=[...area.querySelectorAll(':scope > details.readbox')].find(n=>/contratos|contracts/.test(n.firstElementChild?.textContent.toLowerCase()));
      if(parent)parent.open=true;
    }
    if(id==='squad'||id==='lineup'){
      for(const b of area.querySelectorAll('button[data-squad44-player]')){
        const aria=b.getAttribute('aria-label')??b.textContent.trim();
        if(!b.title)b.title=aria;
      }
    }
    if(transferTop&&(id==='calendar'||id==='table')){
      const v=id==='calendar'?'calendar':'table';
      const q=host.querySelector('[data-comp62="tab"][data-value62="'+v+'"]');
      if(q&&q.getAttribute('aria-pressed')!=='true'&&!host.dataset.r14Swapping){host.dataset.r14Swapping='1';q.click();queueMicrotask(()=>delete host.dataset.r14Swapping);}
    }
  }
  function select(id){
    if(id==='export'||id==='launcher'||id==='import'){
      if(id!=='export')currentReport141=deferredReport141=lastStatement141=null;
      document.querySelector(id==='export'?'#export04':'#home04')?.click();
      if(id==='import')requestAnimationFrame(()=>{const q=document.querySelector('.ct-local-copies');if(q?.tagName==='DETAILS')q.open=true;document.querySelector('#restore04')?.focus({preventScroll:false});});
      return;
    }
    if(id==='menu'){const home=host.querySelector('.hub45 .r14-directory');if(home&&!host.classList.contains('r14-hide-hub')){home.scrollIntoView({block:'start'});home.querySelector('[aria-expanded=true]')?.focus({preventScroll:true});return;}drawer=!drawer;host.querySelector(':scope > .r14-directory')?.remove();if(drawer){const q=directory(context(),false);host.querySelector('.r14-dock')?.after(q);q.scrollIntoView({block:'nearest'});}return;}
    if(id==='home'){
      pick=null;drawer=false;
      if(typeof host.r14Go==='function')host.r14Go('next');
      else (host.querySelector('[data-bank43=next]')??host.querySelector('[data-live42=backdesk],[data-live42=afterback68]'))?.click();
      window.scrollTo(0,0);return;
    }
    const row=get(id);if(!row&&id!=='settings')return;
    pick=id;drawer=false;if(row)group=row.g;transferTop=true;
    const n=row?.native??'next', custom=n==='prep'&&typeof window.CT14Team?.render==='function';
    if(typeof host.r14Go==='function'&&host.r14Go(custom?'next':n)!==false)return;
    const old=host.querySelector('[data-bank43="'+n+'"]');
    if(old){old.click();return;}
    if(n==='prep'){const b=host.querySelector('[data-live42=open]');if(b){b.click();return;}}
    host.querySelector('.hub45-desk')?.removeAttribute('data-r14-wired');
    schedule();
  }
  function paint(){
    const desk=host.querySelector(':scope > .hub45-desk');
    const prep=host.querySelector(':scope > .prep45a');
    const dialog=host.querySelector(':scope > .after68');
    if(!desk&&!prep&&!dialog){
      host.classList.remove('r14-native-replaced');
      if(!host.children.length){pick=null;currentReport141=deferredReport141=lastStatement141=null;}
      return;
    }
    if(!desk){host.classList.remove('r14-native-replaced');return;}
    if(desk.dataset.r14Wired)return;
    const c=context(); if(!c.state){schedule();return;}
    host.classList.add('r14-career','estadio27-sede');
    host.classList.remove('r14-native-replaced');
    desk.dataset.r14Wired='1';
    for(const x of host.querySelectorAll(':scope > .r14-directory,:scope > .r14-dock,:scope > .r14-room-title'))x.remove();
    const native=desk.dataset.area45;
    const item=get(pick);
    if(native==='next'&&pick&&item&&!['next','prep'].includes(item.native)&&!transferTop)pick=null;
    if(native!=='next'&&!pick){
      pick={squad:'lineup',academy:'academy',market:'market',finance:'finance',inbox:'phone',story:'trophies',competitions:'table',tribuna:'press'}[native]??null;
    }
    const active=get(pick),isHome=native==='next'&&!pick;
    host.dataset.r141Room=isHome?'hq':pick??native;
    if(active)group=active.g;
    const oldnav=desk.querySelector(':scope > nav');oldnav?.classList.add('r14-original-nav');if(oldnav)oldnav.hidden=true;
    const d=dock(isHome); host.prepend(d);
    if(isHome){
      decorateHome(c);
      const dir1515=directory(c,true);
      const matchCard=host.querySelector('.hub45-match');
      if(matchCard)matchCard.after(dir1515);else (host.querySelector('.r14-cup-note')??host.querySelector('.r14-scoreline'))?.before(dir1515);
      const brief=assistantBrief1515(c);
      if(brief)dir1515.before(brief);
      if(window.CT1542Core&&window.CT1542UI&&c.state?.world40){
        try{
          const tt1542=window.Comunidad05?.calendario?.(c.state);
          const allFix=[...(tt1542?.season?.fixtures||[]),...(tt1542?.batch||[])];
          const cong=window.CT1542Core.CORE_HELPERS_1542.detectCongestedSchedule(allFix,c.state.clubId,c.state.world40.day||0);
          if(cong?.congested){const cb=el('div','ct1542-home-cong',window.CT1542UI.renderCongestionBanner(cong));dir1515.before(cb);}
        }catch{}
      }
    }else{
      const name=pick==='settings'?tr('Ajustes y respaldo','Settings and backup'):active?label(active):tr('Tu club','Your club');
      const tag=active?tr(groups[active.g].es,groups[active.g].en):tr('Tu club','Your club');
      const title=el('header','r14-room-title','<div>'+cta('home',tr('Sede','Clubhouse'),'back')+'<p>'+esc(tag)+' · '+esc(c.name(c.state.clubId))+'</p><h2 tabindex="-1">'+esc(name)+'</h2></div>'+icon(active?.icon??'gear'));
      title.style.setProperty('--room',groups[active?.g]?.color??'#e4b778');
      desk.before(title);host.querySelector(':scope > .hub45-subhead')?.classList.add('r14-room-hidden');
      if(native==='next')host.classList.add('r14-hide-hub');else host.classList.remove('r14-hide-hub');
      if(pick&&!bridge(pick,c,desk))nativeFocus(pick,desk);
      
      if(pick==='market'&&window.CT152){
        const st=c.state, me=st.clubId, w=st.world40, wm=window.CT152.windowMeta(st), db=window.CT152.store(st);
        const rivals=Object.values(w?.people||{}).filter(p=>p&&p.clubId&&p.clubId!==me&&!p.retired).sort((a,b)=>(b.ovr||65)-(a.ovr||65)).slice(0,28);
        const ownSwap=Object.values(w?.people||{}).filter(p=>p&&p.clubId===me&&!p.retired).slice(0,18);
        const selId=window.__ct152NegId && w?.people?.[window.__ct152NegId]?.clubId!==me ? window.__ct152NegId : (rivals[0]?.id||'');
        const pack=selId?window.CT152.getNeg(st,selId):null;
        const mFmt=n=>c.money?c.money(n):'$'+Math.round((n||0)/100).toLocaleString('es-MX');
        const winStrip='<div class="ct152-win-strip">'+wm.windows.map(x=>'<article data-active="'+(wm.id===x.id?'1':'0')+'"><small>'+esc(x.start)+' → '+esc(x.end)+'</small><b>'+esc(x.name)+'</b><span>'+esc(x.note)+'</span></article>').join('')+'</div>';
        const negBox=pack?(()=>{
          const {neg,val}=pack;
          const pPct=neg.patience;
          const pTone=pPct>=65?'motivated':pPct>=35?'upset':'conflict';
          const gap=Math.max(0,Math.round((1-(neg.lastOffer||0)/Math.max(1,neg.lastCounter))*100));
          const dist=neg.clubAgreed?'Acuerdo con club':gap<=8?'Muy cerca':gap<=18?'Cerca':gap<=32?'Lejos':'Muy lejos';
          const fp=window.CT152.financialPreview(st,{pid:selId,newWage:neg.wage||val.estimatedWage,months:neg.months||24,upfrontFee:Math.round((neg.lastOffer||val.ask)/Math.max(1,neg.installments||1)),isRenewal:false});
          const pCounterHtml=neg.playerCounter?'<div class="ct152-counter"><strong>Contraoferta del jugador · Paciencia '+(neg.playerPatience??2)+'/3</strong><span>Exige '+esc(mFmt(neg.playerCounter.wage))+'/mes · Rol: '+esc(window.CT152.ROLES[neg.playerCounter.role]?.label||neg.playerCounter.role)+'</span><button type="button" data-m152-accept-pc>Aplicar términos del jugador</button></div>':'';
          return '<div class="ct152-neg-ai" data-m152-pid="'+esc(selId)+'">'
            +'<header><div><small>NEGOCIACIÓN DUAL · CLUB + JUGADOR</small><h4>'+esc(val.name)+' · '+esc(val.seller?c.name(val.seller):'Agente libre')+'</h4><small>OVR '+val.ovr+' · Rol: <b>'+esc(val.desiredRoleLabel)+'</b> · '+esc(val.agent?.label||'Agente')+' ('+(val.agent?.commPct||4.5)+'%)</small></div><span class="ct152-pill is-xs" data-tone="'+val.willingness.tone+'">'+esc(val.willingness.label)+'</span></header>'
            +(neg.clubAgreed&&neg.status==='open'?'<div class="ct152-pill is-xs" data-tone="motivated" style="margin-bottom:.45rem">✓ Club acordado · Negociando contrato con el jugador</div>':'')
            +'<div class="ct152-neg-select"><label><small>Elegir objetivo</small><select data-m152-target>'+rivals.map(p=>{const cid=window.CT152.clubOf(w,p);return '<option value="'+esc(p.id)+'" '+(p.id===selId?'selected':'')+'>'+esc(p.name)+' · '+esc(cid?c.name(cid):'Agente libre')+' ('+(p.ovr||68)+')</option>';}).join('')+'</select></label></div>'
            +'<div class="ct152-neg-kpis"><div><small>Postura rival</small><b>'+esc(mFmt(neg.lastCounter))+'</b></div><div><small>Distancia</small><b>'+esc(dist)+(neg.clubAgreed?'':' ('+gap+'%)')+'</b></div><div><small>Salario est.</small><b>'+esc(mFmt(val.estimatedWage))+'/m</b></div></div>'
            +'<div class="ct152-patience"><small>Paciencia del club · '+pPct+'%</small><div class="ct152-bar" data-tone="'+pTone+'"><i style="width:'+pPct+'%"></i></div></div>'
            +'<div class="ct152-field"><small>1) Oferta al club (monto fijo)</small><div class="ct152-pills-row">'
            +[[-10,'−10%'],[-5,'−5%'],[5,'+5%'],[10,'+10%']].map(([d,l])=>'<button type="button" data-m152-step="'+d+'">'+l+'</button>').join('')
            +'</div><input type="number" inputmode="numeric" data-m152-fee value="'+Math.round((neg.lastOffer||val.ask)/100)+'" step="50000" aria-label="Oferta fija"></div>'
            +'<div class="ct152-field"><small>Cláusulas de traspaso</small><div class="ct152-pills-row">'
            +[0,10,15,20].map(sv=>'<button type="button" data-m152-sellon="'+sv+'" aria-pressed="'+(neg.sellOn===sv)+'">Reventa '+sv+'%</button>').join('')
            +'</div><div class="ct152-pills-row">'
            +[1,2,3].map(cu=>'<button type="button" data-m152-inst="'+cu+'" aria-pressed="'+(neg.installments===cu)+'">'+(cu===1?'Pago único':cu+' cuotas')+'</button>').join('')
            +'</div></div>'
            +'<div class="ct152-neg-select"><label><small>Trueque opcional (reduce monto)</small><select data-m152-swap><option value="">Sin intercambio</option>'+ownSwap.map(p=>'<option value="'+esc(p.id)+'" '+(neg.swapId===p.id?'selected':'')+'>'+esc(p.name)+' ('+(p.ovr||65)+')</option>').join('')+'</select></label></div>'
            +'<div class="ct152-field"><small>2) Contrato con el jugador · Promesa de rol</small><div class="ct152-pills-row">'
            +[['worldclass','Estrella'],['key','Indiscutible'],['starter','Titular'],['rotation','Rotación'],['development','Joven'],['backup','Suplente']].map(([rk,rl])=>'<button type="button" data-m152-role="'+rk+'" aria-pressed="'+(neg.role===rk)+'">'+rl+'</button>').join('')
            +'</div></div>'
            +'<div class="ct152-field"><small>Salario mensual y duración</small><div class="ct152-pills-row">'
            +[[1,'Pedido'],[1.15,'+15%'],[1.25,'+25%']].map(([k,l])=>'<button type="button" data-m152-wage-pre="'+Math.round((val.estimatedWage||120000)*k)+'">'+l+'</button>').join('')
            +[12,24,36].map(mo=>'<button type="button" data-m152-months="'+mo+'" aria-pressed="'+((neg.months||24)===mo)+'">'+mo+'m</button>').join('')
            +'</div><input type="number" inputmode="numeric" data-m152-wage value="'+Math.round((neg.wage||val.estimatedWage||120000)/100)+'" step="5000" aria-label="Salario mensual"></div>'
            +pCounterHtml
            +'<div class="ct152-budget-impact" data-m152-fin>'
            +'<span>Nómina/mes: <b>'+esc(mFmt(fp.curPayroll))+' → '+esc(mFmt(fp.newPayroll))+'</b> (+'+esc(mFmt(fp.deltaPayroll))+')</span>'
            +'<span>Contrato ('+fp.months+'m + com. '+esc(mFmt(fp.agentCommission))+'): <b>'+esc(mFmt(fp.totalContractCost))+'</b> · Caja: <b>'+esc(mFmt(fp.cashAfterFee))+'</b></span>'
            +'<span class="ct152-pill is-xs" data-tone="'+fp.tone+'">'+esc(fp.status)+'</span></div>'
            +'<div class="ct152-neg-actions"><button type="button" class="ct152-primary-btn" data-m152-send>'+(neg.clubAgreed?'Enviar oferta al jugador':wm.open?'Enviar oferta (Club + Jugador)':'Negociar preacuerdo ('+esc(wm.nextName)+')')+'</button><button type="button" data-m152-short>'+(db.shortlist.includes(selId)?'★ En preselección':'☆ Preseleccionar')+'</button></div>'
            +(neg.history.length?'<ul class="ct152-neg-log">'+neg.history.slice(-3).reverse().map(h=>'<li><b>Ronda '+h.round+'</b> · '+esc(mFmt(h.fee))+' → '+esc(h.reply)+'</li>').join('')+'</ul>':'')
            +'<p class="ct152-neg-msg" data-m152-msg role="status"></p>'
            +'</div>';
        })():'';
        const qHtml=db.queuedDeals.length?'<div class="ct152-queued"><small>PREACUERDOS EN COLA ('+db.queuedDeals.length+')</small><ul>'+db.queuedDeals.map(q=>'<li><b>'+esc(w.people?.[q.playerId]?.name||q.playerId)+'</b> · llega en '+esc(q.targetWindow)+'</li>').join('')+'</ul></div>':'';
        
        const sf=window.__ct152ScoutFilter||(window.__ct152ScoutFilter={name:'',role:'',minAge:16,maxAge:38,minPot:60,minVal:'',maxVal:'',category:'',avail:'all',league:'',club:'',country:'',nfm:'all',limit:15});
        const matches=window.CT152.searchPlayers(st,sf);
        const shown=matches.slice(0,sf.limit||15);
        const activeReports=Object.keys(db.scoutReports||{}).map(pid=>window.CT152.getScoutReport(st,pid)).filter(Boolean).slice(0,6);
        const scoutHtml='<div class="ct152-scout-desk">'
          +'<header><small>OJEO Y BÚSQUEDA DIRIGIDA</small><h4>Buscar jugadores en el mercado mundial</h4></header>'
          +'<div class="ct152-scout-filters">'
          +'<input type="search" data-s152-name value="'+esc(sf.name)+'" placeholder="Nombre del jugador…" aria-label="Buscar por nombre">'
          +'<select data-s152-role aria-label="Posición"><option value="">Posición (todas)</option>'+['POR','DFC','LI','LD','MCD','MC','MCO','EI','ED','DC'].map(r=>'<option value="'+r+'" '+(sf.role===r?'selected':'')+'>'+r+'</option>').join('')+'</select>'
          +'<select data-s152-avail aria-label="Disponibilidad"><option value="all" '+(sf.avail==='all'?'selected':'')+'>Disponibilidad: Todos</option><option value="free" '+(sf.avail==='free'?'selected':'')+'>Agentes libres (FA)</option><option value="listed" '+(sf.avail==='listed'?'selected':'')+'>Transferibles</option><option value="expiring" '+(sf.avail==='expiring'?'selected':'')+'>Contrato ≤12m</option><option value="healthy" '+(sf.avail==='healthy'?'selected':'')+'>Solo sin lesión</option></select>'
          +'<select data-s152-cat aria-label="Categoría / rol"><option value="">Categoría (todas)</option>'+[['worldclass','Clase mundial'],['key','Clave / Indiscutible'],['starter','Titular'],['rotation','Rotación'],['development','Joven promesa'],['backup','Suplente']].map(([k,l])=>'<option value="'+k+'" '+(sf.category===k?'selected':'')+'>'+l+'</option>').join('')+'</select>'
          +'<input type="number" inputmode="numeric" data-s152-minval value="'+esc(sf.minVal)+'" placeholder="Valor mín (MXN)" aria-label="Valor económico mínimo">'
          +'<input type="number" inputmode="numeric" data-s152-maxval value="'+esc(sf.maxVal)+'" placeholder="Valor máx (MXN)" aria-label="Valor económico máximo">'
          +'</div>'
          +'<details class="ct152-more-filters"><summary>Más filtros (liga, club, país, FM/NFM, edad, potencial)</summary><div class="ct152-scout-filters">'
          +'<select data-s152-league aria-label="Liga"><option value="">Liga (todas)</option>'+([["ligamx","División MX"],["premier","División ENG"],["laliga","División ESP"],["seriea","División ITA"]].map(([lid,fb])=>{const nm=(globalThis.CTCatalog05?.leagues||[]).find(l=>l.id===lid)?.name||(globalThis.CTCatalog05?.worldLeagues||[]).find(l=>l.id===lid)?.name||fb;return '<option value="'+lid+'" '+(sf.league===lid?'selected':'')+'>'+esc(nm)+'</option>';}).join(''))+'</select>'
          +'<input type="search" data-s152-club value="'+esc(sf.club)+'" placeholder="Club…" aria-label="Club">'
          +'<input type="search" data-s152-country value="'+esc(sf.country)+'" placeholder="Nacionalidad…" aria-label="Nacionalidad">'
          +'<select data-s152-nfm aria-label="Estatus FM/NFM"><option value="all" '+(sf.nfm==='all'?'selected':'')+'>FM / NFM (todos)</option><option value="FM" '+(sf.nfm==='FM'?'selected':'')+'>Solo FM (México)</option><option value="NFM" '+(sf.nfm==='NFM'?'selected':'')+'>Solo NFM (extranjero)</option></select>'
          +'<input type="number" inputmode="numeric" data-s152-minage value="'+sf.minAge+'" min="15" max="42" aria-label="Edad mínima" title="Edad mín">'
          +'<input type="number" inputmode="numeric" data-s152-maxage value="'+sf.maxAge+'" min="16" max="45" aria-label="Edad máxima" title="Edad máx">'
          +'<input type="number" inputmode="numeric" data-s152-minpot value="'+sf.minPot+'" min="50" max="96" aria-label="Potencial mínimo" title="Potencial mín">'
          +'</div></details>'
          +'<div class="ct152-neg-actions" style="margin-top:.45rem"><button type="button" class="ct152-primary-btn" data-s152-go>Buscar ('+matches.length+' resultados)</button><button type="button" data-s152-reset>Limpiar filtros</button></div>'
          +(activeReports.length?'<div class="ct152-scout-reports"><small>INFORMES DE OJEO ACTIVOS ('+activeReports.length+')</small>'+activeReports.map(rep=>'<article class="ct152-rep-card"><header><div><b>'+esc(rep.name)+'</b><small>'+esc(rep.clubId?c.name(rep.clubId):'Agente libre')+' · '+esc(rep.role)+' · '+rep.age+' años · '+esc(rep.nfm)+'</small></div><span class="ct152-pill is-xs" data-tone="'+rep.stageTone+'">'+esc(rep.stageLabel)+'</span></header><div class="ct152-rep-grid"><span>OVR <b>'+esc(rep.ovrText)+'</b></span><span>Pot. <b>'+esc(rep.potText)+'</b></span><span>Valor <b>'+esc(mFmt(rep.value))+'</b></span><span>Contrato <b>'+(rep.isFree?'FA':rep.monthsLeft!=null?rep.monthsLeft+'m':'—')+'</b></span><span>Rol esp. <b>'+esc(rep.desiredRoleLabel||'Titular')+'</b></span><span>Agente <b>'+esc(rep.agent?.label?.replace('Agente ','')||'Eq.')+'</b></span><span>Forma <b>'+esc(rep.formText)+'</b></span><span>'+esc(rep.medical)+'</span></div><div class="ct152-rep-foot"><span class="ct152-pill is-xs" data-tone="'+rep.willingness.tone+'">'+esc(rep.willingness.label)+'</span><div>'+(rep.stage<3?'<button type="button" data-s152-req="'+esc(rep.playerId)+'">Ampliar informe</button>':'')+'<button type="button" class="ct152-primary-btn" data-s152-neg="'+esc(rep.playerId)+'">Ir a negociar →</button></div></div></article>').join('')+'</div>':'')
          +'<div class="ct152-scout-list"><small>RESULTADOS ('+shown.length+' de '+matches.length+')</small>'+(shown.length?shown.map(rep=>{
            const rawP=w?.people?.[rep.playerId];
            const posL=window.CT153?.POS_LINE?.(rep.role)||'MID', posT=window.CT153?.POS_LABEL?.[rep.role]||rep.role||'MC';
            const ovrNum=Number(rawP?.ovr)||68, potNum=globalThis.CT1532?globalThis.CT1532.coherentPotential(ovrNum, rep.age ?? rawP?.age ?? 25, Number(rawP?.potential)||Number(st?.care?.[rep.playerId]?.potential)||ovrNum):Math.max(ovrNum,Number(rawP?.potential)||ovrNum+4);
            const tone=window.CT153?.ovrTone?.(ovrNum)||'mid';
            const flag=window.CT153?.flagHTML?.(rawP?.country||rawP?.nationality||rawP?.biography?.country||'México')||'';
            const clubTag=rep.clubId?c.name(rep.clubId):'FA · Agente libre';
            const stTag=rep.requested?'Ojeado':rep.isFree?'Libre':'Disponible';
            return '<article class="ct153-scout-card" data-ct153-card-tap="'+esc(rep.playerId)+'">'
              +'<div class="ct153-sc-main">'
                +'<span class="ct153-pos-chip" data-line="'+posL+'">'+esc(posT)+'</span>'
                +'<div class="ct153-sc-id"><b>'+flag+' '+esc(rep.name)+'</b><small>'+esc(clubTag)+' · '+rep.age+'a · '+esc(rep.nfm)+'</small></div>'
                +'<div class="ct153-sc-ovr"><span class="ct153-ovr-badge is-sm" data-tone="'+tone+'"><small>OVR</small><b>'+esc(rep.ovrText)+'</b></span><span class="ct153-ovr-badge is-sm is-pot" data-tone="'+(window.CT153?.ovrTone?.(potNum)||'high')+'"><small>POT</small><b>'+esc(rep.potText)+'</b></span></div>'
              +'</div>'
              +'<div class="ct153-sc-foot">'
                +'<span class="ct153-sc-val">'+esc(mFmt(rep.value))+'</span>'
                +'<span class="ct152-pill is-xs" data-tone="'+(rep.requested?'motivated':rep.isFree?'happy':'neutral')+'">'+esc(stTag)+'</span>'
                +'<div class="ct153-sc-acts">'
                  +'<button type="button" class="ct153-btn-card" data-ct153-view="'+esc(rep.playerId)+'">Ver ficha</button>'
                  +'<button type="button" class="ct153-btn-neg" data-s152-neg="'+esc(rep.playerId)+'">Negociar</button>'
                +'</div>'
              +'</div>'
            +'</article>';
          }).join(''):'<p class="ct152-cal-ok">Sin coincidencias con estos filtros.</p>')+(matches.length>shown.length?'<button type="button" class="ct152-more-btn" data-s152-more>Ver más ('+(matches.length-shown.length)+' restantes)</button>':'')+'</div>'
          +'</div>';

        const box=el('section','ct152-market-panel',
          '<header><div class="ct152-mkt-top"><small>MERCADO Y VENTANAS · HOY '+esc(wm.date)+'</small></div><h3>'+(wm.open?'Ventana abierta: '+esc(wm.name)+' · '+wm.daysLeft+' días restantes':'Mercado cerrado · Próxima: '+esc(wm.nextName)+' ('+esc(wm.nextDate)+')')+'</h3><div class="ct152-mkt-fin"><span>Caja libre: <b>'+esc(mFmt(Math.max(0,(w.economy?.clubs?.[me]?.cash||0)-(w.economy?.clubs?.[me]?.reserve||0))))+'</b></span><span>Nómina/mes: <b>'+esc(mFmt(globalThis.CT152_LEDGER?.monthlyPayroll?globalThis.CT152_LEDGER.monthlyPayroll(w,me):0))+'</b></span></div><p>'+(wm.open?'Traspasos club a club habilitados. Toca cualquier jugador para abrir su carta completa.':'Fuera de ventana puedes explorar fichas, preseleccionar, negociar preacuerdos o fichar agentes libres.')+'</p></header>'
          +winStrip+qHtml+scoutHtml+negBox);
        if(window.__ct152NegMsg){const mEl=box.querySelector('[data-m152-msg]');if(mEl){mEl.textContent=window.__ct152NegMsg.msg;mEl.dataset.ok=window.__ct152NegMsg.ok?'1':'0';}}
        box.onchange=e=>{
          const sel=e.target.closest('[data-m152-target]');
          if(sel){window.__ct152NegId=sel.value; try{document.querySelector('#host04')?.store147?.();}catch{}}
        };
        box.onclick=e=>{
          const viewBtn=e.target.closest('[data-ct153-view]');
          if(viewBtn&&window.CT153){window.CT153.openPlayerCard(st,viewBtn.dataset.ct153View);return;}
          const b=e.target.closest('button');
          if(!b){const tapCard=e.target.closest('[data-ct153-card-tap]');if(tapCard&&window.CT153)window.CT153.openPlayerCard(st,tapCard.dataset.ct153CardTap);return;}
          const feeIn=box.querySelector('[data-m152-fee]');
          if(b.dataset.m152Step&&feeIn){feeIn.value=String(Math.max(50000,Math.round((+feeIn.value||1000000)*(1+(+b.dataset.m152Step)/100))));return;}
          if(b.dataset.m152Sellon!=null){for(const q of box.querySelectorAll('[data-m152-sellon]'))q.setAttribute('aria-pressed',String(q===b));return;}
          if(b.dataset.m152Inst!=null){for(const q of box.querySelectorAll('[data-m152-inst]'))q.setAttribute('aria-pressed',String(q===b));return;}
          if(b.dataset.m152Role!=null){for(const q of box.querySelectorAll('[data-m152-role]'))q.setAttribute('aria-pressed',String(q===b));return;}
          if('s152Reset' in b.dataset){
            window.__ct152ScoutFilter={name:'',role:'',minAge:16,maxAge:38,minPot:60,minVal:'',maxVal:'',category:'',avail:'all',league:'',club:'',country:'',nfm:'all',limit:15};
            try{document.querySelector('#host04')?.store147?.();}catch{}
            return;
          }
          if('s152More' in b.dataset){
            window.__ct152ScoutFilter.limit=(window.__ct152ScoutFilter.limit||15)+15;
            try{document.querySelector('#host04')?.store147?.();}catch{}
            return;
          }
          if('s152Go' in b.dataset){
            window.__ct152ScoutFilter={
              name:box.querySelector('[data-s152-name]')?.value||'',
              role:box.querySelector('[data-s152-role]')?.value||'',
              minAge:+(box.querySelector('[data-s152-minage]')?.value||16),
              maxAge:+(box.querySelector('[data-s152-maxage]')?.value||38),
              minPot:+(box.querySelector('[data-s152-minpot]')?.value||60),
              minVal:box.querySelector('[data-s152-minval]')?.value||'',
              maxVal:box.querySelector('[data-s152-maxval]')?.value||'',
              category:box.querySelector('[data-s152-cat]')?.value||'',
              avail:box.querySelector('[data-s152-avail]')?.value||'all',
              league:box.querySelector('[data-s152-league]')?.value||'',
              club:box.querySelector('[data-s152-club]')?.value||'',
              country:box.querySelector('[data-s152-country]')?.value||'',
              nfm:box.querySelector('[data-s152-nfm]')?.value||'all',
              limit:15
            };
            try{document.querySelector('#host04')?.store147?.();}catch{}
            return;
          }
          if(b.dataset.s152Req){
            window.CT152.requestScoutReport(st,b.dataset.s152Req);
            try{document.querySelector('#host04')?.store147?.();}catch{}
            return;
          }
          if(b.dataset.s152Neg){
            window.__ct152NegId=b.dataset.s152Neg;
            try{document.querySelector('#host04')?.store147?.();}catch{}
            setTimeout(()=>document.querySelector('.ct152-neg-ai')?.scrollIntoView({behavior:'smooth',block:'start'}),120);
            return;
          }
          if('m152Short' in b.dataset&&selId){
            const i=db.shortlist.indexOf(selId); if(i>=0)db.shortlist.splice(i,1);else db.shortlist.push(selId);
            try{document.querySelector('#host04')?.store147?.();}catch{}
            return;
          }
          const wageIn=box.querySelector('[data-m152-wage]');
          const refreshFin=()=>{
            const finEl=box.querySelector('[data-m152-fin]');
            if(!finEl||!selId)return;
            const fee=Math.round((+(feeIn?.value)||0)*100);
            const inst=+(box.querySelector('[data-m152-inst][aria-pressed=true]')?.dataset.m152Inst||1);
            const wC=Math.round((+(wageIn?.value)||0)*100);
            const mo=+(box.querySelector('[data-m152-months][aria-pressed=true]')?.dataset.m152Months||24);
            const fp=window.CT152.financialPreview(st,{pid:selId,newWage:wC,months:mo,upfrontFee:Math.round(fee/Math.max(1,inst)),isRenewal:false});
            finEl.innerHTML='<span>Nómina/mes: <b>'+esc(mFmt(fp.curPayroll))+' → '+esc(mFmt(fp.newPayroll))+'</b> (+'+esc(mFmt(fp.deltaPayroll))+')</span><span>Contrato ('+fp.months+'m): <b>'+esc(mFmt(fp.totalContractCost))+'</b> · Caja tras pago: <b>'+esc(mFmt(fp.cashAfterFee))+'</b></span><span class="ct152-pill is-xs" data-tone="'+fp.tone+'">'+esc(fp.status)+'</span>';
          };
          if(b.dataset.m152WagePre&&wageIn){wageIn.value=String(Math.round(+b.dataset.m152WagePre/100));refreshFin();return;}
          if(b.dataset.m152Months){for(const q of box.querySelectorAll('[data-m152-months]'))q.setAttribute('aria-pressed',String(q===b));refreshFin();return;}
          if('m152AcceptPc' in b.dataset&&pack?.neg?.playerCounter){
            const pc=pack.neg.playerCounter;
            if(wageIn)wageIn.value=String(Math.round(pc.wage/100));
            for(const q of box.querySelectorAll('[data-m152-role]'))q.setAttribute('aria-pressed',String(q.dataset.m152Role===pc.role));
            refreshFin();return;
          }
          if('m152Send' in b.dataset&&selId){
            const fee=Math.round((+(feeIn?.value)||0)*100);
            const sellOn=+(box.querySelector('[data-m152-sellon][aria-pressed=true]')?.dataset.m152Sellon||0);
            const installments=+(box.querySelector('[data-m152-inst][aria-pressed=true]')?.dataset.m152Inst||1);
            const role=box.querySelector('[data-m152-role][aria-pressed=true]')?.dataset.m152Role||'starter';
            const swapId=box.querySelector('[data-m152-swap]')?.value||'';
            const wage=Math.round((+(wageIn?.value)||0)*100);
            const months=+(box.querySelector('[data-m152-months][aria-pressed=true]')?.dataset.m152Months||24);
            let res;try{res=window.CT152.submitTransferOffer(st,selId,{fee,sellOn,installments,role,swapId,wage,months});}catch(e152){res={ok:false,msg:'La oferta supera la caja disponible después de la reserva del club. Baja el monto, divide el pago en más cuotas o espera a tener más caja.'};}
            window.__ct152NegMsg={msg:res.msg,ok:!!res.ok};
            const msg=box.querySelector('[data-m152-msg]');
            if(msg){msg.textContent=res.msg;msg.dataset.ok=res.ok?'1':'0';}
            try{document.querySelector('#host04')?.store147?.();}catch{}
          }
        };
        desk.prepend(box);
      }
      if((pick==='lineup'||pick==='tactics')&&window.CT152){
        const st=c.state, me=st.clubId, chem=window.CT152.teamChemistry(st);
        const xi=Object.values(st.world40?.people||{}).filter(p=>p&&window.CT152.clubOf(st.world40,p)===me&&!p.retired).sort((a,b)=>(b.ovr||0)-(a.ovr||0)).slice(0,11);
        const tacCard=el('section','ct152-tac-card',
          '<header><div><small>QUÍMICA E INSTRUCCIONES INDIVIDUALES</small><h3>Química de plantilla: '+chem.score+'/100 · '+esc(chem.label)+'</h3></div><span class="ct152-pill is-xs" data-tone="'+chem.tone+'">'+(chem.mod>=0?'+':'')+(chem.mod*100).toFixed(1)+'% cancha</span></header>'
          +'<div class="ct1545-player-grid">'+xi.map(p=>{
            const cur=window.CT152.getInstruction(st,p.id);
            const curLbl=window.CT152.INSTRUCTIONS[cur]?.label||cur;
            return '<button type="button" class="ct1545-player-card" data-t152-pick="'+esc(p.id)+'"><div class="pc-top"><span class="pc-name">'+esc(p.name)+'</span><span class="pc-ovr">'+(p.ovr||68)+'</span></div><div class="pc-meta">'+esc(p.role)+'</div><div class="pc-tags"><span class="pc-tag">'+esc(curLbl)+'</span></div></button>';
          }).join('')+'</div>');
        tacCard.onclick=ev=>{
          const btn=ev.target.closest('[data-t152-pick]'); if(!btn)return;
          const pid=btn.dataset.t152Pick, p=xi.find(x=>x.id===pid); if(!p)return;
          const cur=window.CT152.getInstruction(st,pid);
          window.CT1545UI?.openPlayerSheet({
            title: p.name,
            subtitle: p.role+' · OVR '+(p.ovr||68)+' · Instrucción individual',
            sections: [{
              label: 'Instrucción en cancha',
              chips: Object.entries(window.CT152.INSTRUCTIONS).map(([k,v])=>({
                label: v.label,
                active: k===cur,
                onSelect: ()=>{
                  window.CT152.setInstruction(st,pid,k);
                  const tag=btn.querySelector('.pc-tag'); if(tag)tag.textContent=v.label;
                  try{document.querySelector('#host04')?.store147?.();}catch{}
                }
              }))
            }]
          });
        };
        desk.prepend(tacCard);
      }
      if((pick==='next'||pick==='tactics')&&window.CT153){
        const sd=styleDropdown153(c,{open:pick==='next'});
        if(sd)desk.prepend(sd);
      }
      if((pick==='lineup'||pick==='tactics')&&window.CT153){
        const st=c.state, plans=window.CT153.getTacticalPlans(st);
        const pCard=el('section','ct153-panel',
          '<header><small>PLANES TÁCTICOS GUARDADOS (1 TOQUE)</small><h3>Presets de partido</h3></header>'
          +'<div class="ct153-plan-grid">'+plans.map(pl=>'<div class="ct153-plan-chip"><div><b>'+esc(pl.name)+'</b><small>'+esc(String(pl.formation).split('').join('-'))+' · '+esc(pl.style)+' · '+esc(pl.mentality)+'</small></div><div class="ct153-plan-acts"><button type="button" data-p153-apply="'+pl.id+'">Aplicar</button><button type="button" data-p153-save="'+pl.id+'">Guardar actual</button></div></div>').join('')+'</div><p class="ct152-neg-msg" data-p153-msg>'+(window.__ct153PlanMsg?esc(window.__ct153PlanMsg):'')+'</p>');
        pCard.onclick=ev=>{
          const ap=ev.target.closest('[data-p153-apply]');
          if(ap){const res=window.CT153.applyTacticalPlan(st,+ap.dataset.p153Apply);window.__ct153PlanMsg='Plan aplicado: '+(res?.name||'');try{document.querySelector('#host04')?.store147?.();}catch{}return;}
          const sv=ev.target.closest('[data-p153-save]');
          if(sv){const db153=window.CT153.store(st);window.CT153.saveTacticalPlan(st,+sv.dataset.p153Save,null,{formation:st.shape44||'433',style:db153?.preferredStyle||'balanced',mentality:'balanced'});window.__ct153PlanMsg='Configuración actual guardada en Plan '+(+sv.dataset.p153Save+1)+'.';try{document.querySelector('#host04')?.store147?.();}catch{}}
        };
        desk.prepend(pCard);
      }
      if((pick==='squad'||pick==='lineup')&&window.CT153){
        const st=c.state, sq=window.CT153.ownSquad(st), roles=window.CT153.getRoles(st);
        const callup=window.CT153.getCallup(st), nfm=window.CT153.nfmStatus(st), yr=window.CT153.youthRuleStatus(st);
        const shortName1541=(nm)=>{const parts=String(nm||'').trim().split(/\s+/);return parts.length>2?(parts[0][0]+'. '+parts.slice(1).join(' ')):parts.length===2&&nm.length>16?(parts[0][0]+'. '+parts[1]):nm;};
        const roleDefs=[
          {slot:'captain',idx:0,label:'Capitán',short:'C',noGk:false},
          {slot:'viceCaptain',idx:0,label:'Subcapitán',short:'SC',noGk:false},
          {slot:'penalties',idx:0,label:'Penales #1',short:'PEN 1',noGk:true},
          {slot:'penalties',idx:1,label:'Penales #2',short:'PEN 2',noGk:true},
          {slot:'penalties',idx:2,label:'Penales #3',short:'PEN 3',noGk:true},
          {slot:'freeKicks',idx:0,label:'Tiros libres',short:'TL',noGk:true},
          {slot:'cornersLeft',idx:0,label:'Córner izq.',short:'CI',noGk:true},
          {slot:'cornersRight',idx:0,label:'Córner der.',short:'CD',noGk:true},
        ];
        const holderId=(def)=>def.slot==='captain'?roles.captain:def.slot==='viceCaptain'?roles.viceCaptain:(roles[def.slot]||[])[def.idx];
        const nameOf=(pid)=>{const p=sq.find(x=>x.id===pid);return p?shortName1541(p.name):'Sin asignar';};
        const tagsFor=(pid)=>roleDefs.filter(d=>holderId(d)===pid).map(d=>d.short);
        const roleWarns=window.CT153.roleWarnings?window.CT153.roleWarnings(st):[];
        const rCard=el('section','ct153-panel',
          '<header><small>BALÓN PARADO Y CAPITANÍA</small><h3>Toca un jugador para asignar roles</h3></header>'
          +'<div class="ct1545-role-summary">'
            +roleDefs.slice(0,6).map(d=>'<span class="ct1545-role-pill"><b>'+esc(d.short)+'</b> '+esc(nameOf(holderId(d)))+'</span>').join('')
          +'</div>'
          +(roleWarns.length?'<div class="ct1541-role-warns">'+roleWarns.map(w=>'<p class="ct1541-role-warn">⚠ <b>'+esc(w.label)+'</b> ('+esc(w.playerName)+', '+esc(w.reason)+')'+(w.fallbackName?' → cubrirá automáticamente <b>'+esc(w.fallbackName)+'</b>':' → elige un reemplazo disponible')+'.</p>').join('')+'</div>':'')
          +(window.__ct153RoleMsg?'<p class="ct152-neg-msg" data-ok="1">'+esc(window.__ct153RoleMsg)+'</p>':'')
          +'<div class="ct153-reg-strip">'
            +'<span class="ct152-pill is-xs" data-tone="'+(nfm.ok?'motivated':'conflict')+'">'+esc(nfm.label)+'</span>'
            +'<span class="ct152-pill is-xs" data-tone="happy">Convocatoria: '+callup.length+'/18</span>'
            +'<button type="button" class="ct153-mini-tog" data-r153-youth>'+(yr.enabled?'Menores: '+yr.minutes+'/'+yr.target+'′ ('+yr.pct+'%)':'Regla menores: OFF')+'</button>'
          +'</div>'
          +'<div class="ct1545-player-grid">'+sq.slice(0,20).map(p=>{
            const posT=window.CT153.POS_LABEL[p.role]||p.role;
            const d=window.CT153.getDorsal(st,p.id), inC=callup.includes(p.id);
            const ij=window.CT152?.getInjury?.(st,p.id);
            const pTags=tagsFor(p.id);
            return '<button type="button" class="ct1545-player-card" data-r1545-player="'+esc(p.id)+'">'
              +'<div class="pc-top"><span class="pc-name">#'+d+' '+esc(shortName1541(p.name))+'</span><span class="pc-ovr">'+(p.ovr||66)+'</span></div>'
              +'<div class="pc-meta">'+esc(posT)+' · '+(p.age||24)+'a · '+(window.CT153.isNFM(p)?'NFM':'FM')+(inC?'':' · Fuera')+(ij?.active?' · Les. '+ij.days+'d':'')+'</div>'
              +(pTags.length?'<div class="pc-tags">'+pTags.map(t=>'<span class="pc-tag">'+esc(t)+'</span>').join('')+'</div>':'')
            +'</button>';
          }).join('')+'</div>');
        rCard.onclick=ev=>{
          const pl=ev.target.closest('[data-r1545-player]');
          if(pl){
            const pid=pl.dataset.r1545Player, p=sq.find(x=>x.id===pid); if(!p)return;
            const inC=callup.includes(pid), d=window.CT153.getDorsal(st,pid), posT=window.CT153.POS_LABEL[p.role]||p.role;
            window.CT1545UI?.openPlayerSheet({
              title: '#'+d+' '+p.name,
              subtitle: posT+' · OVR '+(p.ovr||66)+' · '+(inC?'Convocado':'Fuera de convocatoria'),
              sections: [
                {
                  label: 'Asignar rol',
                  chips: roleDefs.filter(rd=>!rd.noGk||p.role!=='GK').map(rd=>{
                    const curId=holderId(rd);
                    return {
                      label: rd.label,
                      sub: curId===pid?'Actual':'Ahora: '+nameOf(curId),
                      active: curId===pid,
                      onSelect: ()=>{
                        const res=window.CT153.setRole(st,rd.slot,pid,rd.idx);
                        window.__ct153RoleMsg=res.msg;
                        try{document.querySelector('#host04')?.store147?.();}catch{}
                      }
                    };
                  })
                },
                {
                  label: 'Acciones',
                  chips: [
                    {
                      label: inC?'Sacar de convocatoria':'Incluir en convocatoria',
                      active: inC,
                      onSelect: ()=>{
                        const r=window.CT153.toggleCallup(st,pid);
                        window.__ct153RoleMsg=r.msg;
                        try{document.querySelector('#host04')?.store147?.();}catch{}
                      }
                    },
                    {
                      label: 'Ver ficha completa',
                      onSelect: ()=>{ window.CT153.openPlayerCard(st,pid); }
                    }
                  ]
                }
              ]
            });
            return;
          }
          if(ev.target.closest('[data-r153-youth]')){window.CT153.toggleYouthRule(st);try{document.querySelector('#host04')?.store147?.();}catch{}}
        };
        desk.prepend(rCard);
      }
      if(pick==='training'&&window.CT153){
        const st=c.state, db153=window.CT153.store(st), sq=window.CT153.ownSquad(st).filter(p=>p.role!=='GK');
        const rets=Object.values(db153.retraining||{});
        const tCard=el('section','ct153-panel',
          '<header><small>ENTRENAMIENTO SEMANAL POR BLOQUE</small><h3>Planificación y reconversión</h3></header>'
          +'<div class="ct153-blk-grid">'+Object.values(window.CT153.TRAINING_BLOCKS).map(b=>'<button type="button" class="ct153-blk-btn" data-t153-blk="'+b.id+'" aria-pressed="'+(db153.trainingBlock===b.id)+'"><b>'+esc(b.label)+'</b><small>'+esc(b.desc)+'</small></button>').join('')+'</div>'
          +'<div class="ct153-retrain-box"><small>RECONVERSIÓN DE POSICIÓN</small>'
          +(rets.length?rets.map(rt=>{const p=st.world40?.people?.[rt.playerId];return '<div class="ct153-rt-row"><div><b>'+esc(p?.name||rt.playerId)+'</b><small>'+(window.CT153.POS_LABEL[rt.from]||rt.from)+' → '+(window.CT153.POS_LABEL[rt.to]||rt.to)+' · '+rt.progress+'%</small></div><div class="ct153-bar"><i data-tone="high" style="width:'+rt.progress+'%"></i></div></div>';}).join(''):'<p class="ct153-card-note">Selecciona un jugador para iniciar su reconversión.</p>')
          +'<div class="ct1545-player-grid">'+sq.slice(0,12).map(p=>'<button type="button" class="ct1545-player-card" data-t153-pick="'+esc(p.id)+'"><div class="pc-top"><span class="pc-name">'+esc(p.name)+'</span><span class="pc-ovr">'+(p.ovr||65)+'</span></div><div class="pc-meta">'+(window.CT153.POS_LABEL[p.role]||p.role)+'</div></button>').join('')+'</div>'
          +(window.__ct153TrainMsg?'<p class="ct152-neg-msg" data-ok="1">'+esc(window.__ct153TrainMsg)+'</p>':'')+'</div>');
        tCard.onclick=ev=>{
          const bk=ev.target.closest('[data-t153-blk]');
          if(bk){const res=window.CT153.setTrainingBlock(st,bk.dataset.t153Blk);window.__ct153TrainMsg='Bloque semanal activado: '+(res?.label||'');try{document.querySelector('#host04')?.store147?.();}catch{}return;}
          const tp=ev.target.closest('[data-t153-pick]');
          if(tp){
            const pid=tp.dataset.t153Pick, p=sq.find(x=>x.id===pid); if(!p)return;
            window.CT1545UI?.openPlayerSheet({
              title: p.name,
              subtitle: 'Posición actual: '+(window.CT153.POS_LABEL[p.role]||p.role),
              sections: [{
                label: 'Nueva posición',
                chips: ['DM','CM','AM','LW','RW','ST','CB','RB','LB'].filter(r=>r!==p.role).map(r=>({
                  label: window.CT153.POS_LABEL[r]||r,
                  onSelect: ()=>{
                    const res=window.CT153.startRetraining(st,pid,r);
                    window.__ct153TrainMsg=res.msg;
                    try{document.querySelector('#host04')?.store147?.();}catch{}
                  }
                }))
              }]
            });
          }
        };
        desk.prepend(tCard);
      }
      if(pick==='phone'&&window.CT153){
        const st=c.state, disc=window.CT153.getDiscipline(st);
        const dCard=el('section','ct153-panel',
          '<header><small>COMISIÓN DISCIPLINARIA Y APELACIONES</small><h3>Tarjetas y sanciones</h3></header>'
          +(disc.banned.length?'<div class="ct153-disc-list">'+disc.banned.map(b=>'<div class="ct153-disc-row"><div><b>'+esc(b.name)+'</b><small>'+esc(b.reason)+' · '+b.matches+' PJ restantes</small></div>'+(b.canAppeal?'<button type="button" class="ct153-btn-pri" data-d153-appeal="'+esc(b.id)+'">Apelar sanción</button>':'<span class="ct152-pill is-xs" data-tone="conflict">Sancionado</span>')+'</div>').join('')+'</div>':'<p class="ct153-card-note">Sin jugadores sancionados en este momento.</p>')
          +(disc.yellows.length?'<div class="ct153-yel-strip">'+disc.yellows.slice(0,6).map(y=>'<span class="ct152-pill is-xs" data-tone="'+(y.count>=4?'upset':'neutral')+'">'+esc(y.name)+' · '+y.count+'/5 TA</span>').join('')+'</div>':'')
          +(window.__ct153DiscMsg?'<p class="ct152-neg-msg" data-ok="1">'+esc(window.__ct153DiscMsg)+'</p>':''));
        dCard.onclick=ev=>{
          const ap=ev.target.closest('[data-d153-appeal]');
          if(ap){const res=window.CT153.appealRedCard(st,ap.dataset.d153Appeal);window.__ct153DiscMsg=res.msg;try{document.querySelector('#host04')?.store147?.();}catch{}}
        };
        desk.prepend(dCard);
      }
      if(pick==='finance'&&window.CT153){
        const st=c.state, ffp=window.CT153.ffpStatus(st);
        const mFmt=n=>c.money?c.money(n):'$'+Math.round((n||0)/100).toLocaleString('es-MX');
        const fCard=el('section','ct153-panel',
          '<header><small>FAIR PLAY FINANCIERO Y TECHO SALARIAL</small><h3>Masa salarial vs ingresos</h3></header>'
          +'<div class="ct153-ffp-row"><div><b>'+ffp.ratio+'% de ingresos</b><small>Nómina anual: '+esc(mFmt(ffp.annualPayroll))+' · Tope recomendado: '+ffp.capPct+'%</small></div><span class="ct152-pill is-xs" data-tone="'+ffp.tone+'">'+esc(ffp.status)+'</span></div>'
          +'<div class="ct153-bar"><i data-tone="'+(ffp.ratio<=70?'elite':ffp.ratio<=85?'mid':'low')+'" style="width:'+Math.min(100,ffp.ratio)+'%"></i></div>');
        desk.prepend(fCard);
      }
      if(pick==='calendar'&&window.CT152){
        const st=c.state, me=st.clubId, wm=window.CT152.windowMeta(st);
        const injured=Object.values(st.world40?.people||{}).filter(p=>p&&window.CT152.clubOf(st.world40,p)===me&&window.CT152.getInjury(st,p.id)?.active).map(p=>({id:p.id,name:p.name,inj:window.CT152.getInjury(st,p.id)}));
        const calCard=el('section','ct152-cal-card',
          '<header><small>VENTANAS Y PARTE MÉDICO</small><h3>'+(wm.open?'Mercado abierto: '+esc(wm.name)+' ('+wm.daysLeft+'d)':'Próxima ventana: '+esc(wm.nextName)+' ('+esc(wm.nextDate)+')')+'</h3></header>'
          +'<div class="ct152-win-strip">'+wm.windows.map(x=>'<article data-active="'+(wm.id===x.id?'1':'0')+'"><small>'+esc(x.start)+' → '+esc(x.end)+'</small><b>'+esc(x.name)+'</b></article>').join('')+'</div>'
          +(injured.length?'<div class="ct152-cal-med"><small>PARTE MÉDICO ACTIVO ('+injured.length+')</small><ul>'+injured.map(x=>'<li><div><b>'+esc(x.name)+'</b><span>'+esc(x.inj.label)+' · '+esc(x.inj.returnDate)+' ('+x.inj.days+'d · '+esc(x.inj.treatment)+')</span></div><div class="ct152-med-btns"><button type="button" data-med153="'+esc(x.id)+'" data-act153="conservador" aria-pressed="'+(x.inj.treatment==='conservador')+'">Conservador</button><button type="button" data-med153="'+esc(x.id)+'" data-act153="intensivo" aria-pressed="'+(x.inj.treatment==='intensivo')+'">Intensivo</button><button type="button" class="is-risk" data-med153="'+esc(x.id)+'" data-act153="infiltracion">Infiltración (45′)</button></div></li>').join('')+'</ul>'+(window.__ct153MedMsg?'<p class="ct152-neg-msg" data-ok="1">'+esc(window.__ct153MedMsg)+'</p>':'')+'</div>':'<small class="ct152-cal-ok">Plantilla sin bajas médicas activas.</small>'));
        calCard.onclick=ev=>{
          const mb=ev.target.closest('[data-med153]'); if(!mb)return;
          const r=window.CT152.setMedical(st,mb.dataset.med153,mb.dataset.act153);
          window.__ct153MedMsg=r.msg;
          try{document.querySelector('#host04')?.store147?.();}catch{}
        };
        if(window.CT1542Core&&window.CT1542UI){
          try{
            const riskHtml=window.CT1542UI.renderInjuryRiskCard(st,{limit:10});
            if(riskHtml){const rw=el('div','ct1542-risk-wrap',riskHtml);calCard.append(rw);}
          }catch{}
        }
        desk.prepend(calCard);
      }
      if(pick==='academy'){
        const st=c.state, me=st.clubId, ac=st.world40?.dt146?.academy?.[me]??{};
        const card=el('section','ct1515-sub19','<small>Sub-19</small><h3>'+(ac.manual?'Tú al mando':'Sub-19 automática: Activada')+'</h3><p>'+(ac.manual?'Diriges el plan de la Sub-19. Los resultados siguen quedando registrados.':'El cuerpo técnico juega la Sub-19 en automático al avanzar la jornada.')+'</p><button type="button" data-ct1515-sub19>'+(ac.manual?'Sub-19 automática: Activada':'Dirigir Sub-19')+'</button>');
        card.querySelector('button').onclick=()=>{
          const w=st.world40; if(!w) return;
          w.dt146??={levels:{},aches:{},youth:{},relations:{},press:{},academy:{},minutes:{},records:[]}; w.dt146.youth??={}; w.dt146.academy??={}; const a=w.dt146.academy[me]??={};
          a.manual=!a.manual; w.dt146.academy[me]=a; try{document.querySelector('#host04')?.store147?.();}catch(e){}
          card.querySelector('h3').textContent=a.manual?'Tú al mando':'Sub-19 automática: Activada';
          card.querySelector('p').textContent=a.manual?'Diriges el plan de la Sub-19. Los resultados siguen quedando registrados.':'El cuerpo técnico juega la Sub-19 en automático al avanzar la jornada.';
          card.querySelector('button').textContent=a.manual?'Sub-19 automática: Activada':'Dirigir Sub-19';
        };
        const brief=assistantBrief1515(c);
        (desk.querySelector('.r14-room-title')||desk).before(card);
        if(brief) card.after(brief);
        if(window.CT152){
          const db152=window.CT152.store(st);
          const s19Box=el('section','ct152-sub19-live','');
          const paintSub19=()=>{
            const m=db152?.sub19;
            if(!ac.manual){s19Box.innerHTML='';s19Box.hidden=true;return;}
            s19Box.hidden=false;
            if(!m){
              s19Box.innerHTML='<header><small>PARTIDO SUB-19 JUGABLE</small><h4>Dirige a tu cantera en cancha</h4></header><p>Juega un partido juvenil interactivo con decisiones tácticas y cambios para sumar progreso real a tus promesas sin alterar la tabla del primer equipo.</p><button type="button" class="ct152-primary-btn" data-s19-start>Iniciar partido Sub-19</button>';
            }else{
              s19Box.innerHTML='<header><div><small>SUB-19 EN VIVO · '+m.minute+'′</small><h4>'+esc(c.name(me))+' Sub-19 '+m.homeGoals+' – '+m.awayGoals+' '+esc(m.rivalName)+'</h4></div><span class="ct152-pill is-xs" data-tone="'+(m.done?'motivated':'happy')+'">'+(m.done?'Finalizado':'Jugando')+'</span></header>'
                +(m.done?'':'<div class="ct152-pills-row">'+[['press','Presionar'],['balanced','Equilibrado'],['counter','Contragolpe']].map(([k,l])=>'<button type="button" data-s19-tac="'+k+'" aria-pressed="'+(m.tactic===k)+'">'+l+'</button>').join('')+'</div><div class="ct152-neg-actions"><button type="button" class="ct152-primary-btn" data-s19-step>Avanzar 15′</button><button type="button" data-s19-sub '+(m.subsUsed>=3?'disabled':'')+'>Cambio juvenil ('+(3-m.subsUsed)+' disp.)</button></div>')
                +'<ul class="ct152-neg-log">'+m.log.slice(-4).reverse().map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul>'
                +(m.done?'<button type="button" data-s19-start>Jugar nuevo amistoso Sub-19</button>':'');
            }
          };
          s19Box.onclick=ev=>{
            const bt=ev.target.closest('button'); if(!bt)return;
            if('s19Start' in bt.dataset){window.CT152.startSub19Match(st);paintSub19();return;}
            if(bt.dataset.s19Tac){window.CT152.stepSub19Match(st,bt.dataset.s19Tac,false);paintSub19();return;}
            if('s19Step' in bt.dataset){window.CT152.stepSub19Match(st,null,false);paintSub19();return;}
            if('s19Sub' in bt.dataset){window.CT152.stepSub19Match(st,null,true);paintSub19();return;}
          };
          paintSub19();
          card.after(s19Box);

          const loans=Object.values(db152?.loans||{});
          const u23=Object.values(st.world40?.people||{}).filter(p=>p&&window.CT152.clubOf(st.world40,p)===me&&!p.retired&&(p.age??25)<=23&&!db152?.loans?.[p.id]).slice(0,8);
          const loanBox=el('section','ct152-loan-card',
            '<header><small>CESIONES FORMATIVAS (SUB-23)</small><h4>Enviar promesas a préstamo</h4></header>'
            +(loans.length?'<div class="ct152-loan-active"><small>CEDIDOS ACTIVOS ('+loans.length+')</small>'+loans.map(ln=>'<div class="ct152-scout-row"><div><b>'+esc(ln.name)+'</b><small>Cedido a '+esc(c.name(ln.to))+' · '+ln.games+' PJ · +'+ln.growth.toFixed(1)+' prog.</small></div><button type="button" data-l152-ret="'+esc(ln.playerId)+'">Repescar</button></div>').join('')+'</div>':'')
            +'<div class="ct152-loan-list">'+(u23.length?u23.map(p=>'<div class="ct152-scout-row"><div><b>'+esc(p.name)+'</b><small>'+esc(p.role)+' · '+(p.age||20)+'a · OVR '+(p.ovr||65)+'</small></div><div><button type="button" data-l152-out="'+esc(p.id)+'" data-l152-dur="half">Ceder 6m</button><button type="button" data-l152-out="'+esc(p.id)+'" data-l152-dur="full">1 año</button></div></div>').join(''):'<small>No hay jugadores Sub-23 disponibles para cesión.</small>')+'</div><p class="ct152-neg-msg" data-l152-msg></p>');
          if(window.__ct152LoanMsg){const lm=loanBox.querySelector('[data-l152-msg]');if(lm){lm.textContent=window.__ct152LoanMsg.msg;lm.dataset.ok=window.__ct152LoanMsg.ok?'1':'0';}}
          loanBox.onclick=ev=>{
            const bt=ev.target.closest('button'); if(!bt)return;
            const msg=loanBox.querySelector('[data-l152-msg]');
            if(bt.dataset.l152Out){const r=window.CT152.loanOut(st,bt.dataset.l152Out,null,bt.dataset.l152Dur);window.__ct152LoanMsg={msg:r.msg,ok:!!r.ok};if(msg){msg.textContent=r.msg;msg.dataset.ok=r.ok?'1':'0';}try{document.querySelector('#host04')?.store147?.();}catch{}}
            if(bt.dataset.l152Ret){const r=window.CT152.returnLoan(st,bt.dataset.l152Ret);window.__ct152LoanMsg={msg:r.msg,ok:!!r.ok};if(msg){msg.textContent=r.msg;msg.dataset.ok=r.ok?'1':'0';}try{document.querySelector('#host04')?.store147?.();}catch{}}
          };
          s19Box.after(loanBox);
        }
      }
      if(transferTop){window.scrollTo(0,0);title.querySelector('h2')?.focus({preventScroll:true});}
    }
    if(isHome)host.classList.remove('r14-hide-hub');
    transferTop=false;
  }
  function schedule(){if(updateQueued)return;updateQueued=true;requestAnimationFrame(()=>{updateQueued=false;paint();});}
  new MutationObserver(schedule).observe(host,{childList:true,subtree:false});
  host.addEventListener('click',e=>{
    if(e.target.closest('[data-live42=afterback68],[data-live42=backdesk],[data-live42=kickoff],[data-live42=quick64]')){pick=null;drawer=false;}
  },true);
  host.addEventListener('click',e=>{
    const g=e.target.closest('[data-r14group]');
    if(g&&groups[g.dataset.r14group]){
      group=g.dataset.r14group;
      const shell=g.closest('.r14-directory'),replace=directory(context(),true);
      shell.replaceWith(replace);replace.querySelector('[data-r14group="'+group+'"]')?.focus({preventScroll:true});return;
    }
    const d=e.target.closest('[data-r14to]');if(d)select(d.dataset.r14to);
  });
  schedule();
})();
