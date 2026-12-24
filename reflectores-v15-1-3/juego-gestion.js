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
