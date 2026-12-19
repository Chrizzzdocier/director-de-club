/* Presentación local; no toca guardados, datos, motor ni eventos de juego. */
(() => {
  const host = document.querySelector('#host04');
  if (!host) return;
  const scope = 'estadio27-sede';
  host.classList.add(scope);
  const ns='http://www.w3.org/2000/svg';
  function stadium(){
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('class','reflector-sky');
    svg.setAttribute('viewBox','0 0 850 480');
    svg.setAttribute('preserveAspectRatio','xMidYMid slice');
    svg.setAttribute('aria-hidden','true');
    const dots=Array.from({length:214},(_,i)=>{
      const x=4+(i*153.19)%837,y=215+(i*371.7)%106;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${1+(i%3)*.3}" opacity="${.17+(i%5)*.12}" fill="${i%4===0?'#cef371':'#cfdbce'}"/>`;
    }).join('');
    svg.innerHTML=`<defs>
      <linearGradient id="reflector-night" x2="0" y2="1"><stop stop-color="#0a1119"/><stop offset=".63" stop-color="#213e42"/><stop offset="1" stop-color="#121d25"/></linearGradient>
      <radialGradient id="reflector-lamp"><stop stop-color="#fff0c8" stop-opacity=".88"/><stop offset=".28" stop-color="#f6f4af" stop-opacity=".27"/><stop offset="1" stop-color="#d7ff95" stop-opacity="0"/></radialGradient>
      <linearGradient id="reflector-grass" x2="0" y2="1"><stop stop-color="#6a9963"/><stop offset="1" stop-color="#182f23"/></linearGradient>
      <pattern id="reflector-net" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M0 0H8V7" fill="none" stroke="#d7ded0" stroke-opacity=".38"/></pattern>
    </defs>
    <path d="M0 0H850V480H0Z" fill="url(#reflector-night)"/>
    <path d="M0 215 83 193 241 195 443 136 672 177 850 197V267H0Z" fill="#16282f"/>
    <path d="M0 230 207 205 568 203 850 230V318H0Z" fill="#172c38"/>
    <path d="M0 244 222 220 621 220 850 250M0 270 222 244 621 244 850 276M0 301 222 267 621 267 850 303" fill="none" stroke="#6e8a85" stroke-width="3"/>
    ${dots}
    <path d="M221 276H645L848 480H0Z" fill="url(#reflector-grass)"/>
    <path d="M245 281H272L144 480H80ZM314 281H349L313 480H260ZM402 281H442L463 480H405ZM497 281H539L622 480H563ZM583 281H620L790 480H731Z" fill="#d1eb84" opacity=".14"/>
    <path d="M255 291H615L766 454H73ZM198 344H666M372 291l-31 34h164l-26-34M397 291l-11 14h73l-12-14" fill="none" stroke="#ebf0d4" stroke-opacity=".57" stroke-width="2.5"/>
    <ellipse cx="422" cy="344" rx="47" ry="15" fill="none" stroke="#ebf0d4" stroke-opacity=".57" stroke-width="2.5"/>
    <path d="M391 294V270H443V294Z" fill="url(#reflector-net)" stroke="#e6ebd7" stroke-width="2"/>
    <path d="M46 224 67 127M780 225 762 111" fill="none" stroke="#596976" stroke-width="4"/>
    <circle cx="69" cy="117" r="116" fill="url(#reflector-lamp)"/><circle cx="761" cy="104" r="125" fill="url(#reflector-lamp)"/><path d="M52 113h33m-33 8h33m690-22h-33m33 8h-33" stroke="#fff4ce" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"/>
    <path d="M641 248h47m-38-12h18M115 262h45" stroke="#cae98f" stroke-width="2" opacity=".65"/>`;
    return svg;
  }
  const glyphs={next:'M2 4h20v16H2z M12 4v16 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',squad:'M5 3l4-1 3 3 3-3 4 1 4 5-5 3v10H6V11L1 8z',inbox:'M2 4h20v15H2z M2 5l10 8L22 5',competitions:'M7 3h10v7a5 5 0 0 1-10 0V3 M7 5H3v3a4 4 0 0 0 4 4 M17 5h4v3a4 4 0 0 1-4 4 M12 15v5 M8 21h8',finance:'M3 5h18v15H3z M3 9h18 M8 14h3m3 0h3 M8 17h3m3 0h3',more:'M3 5h18M3 12h18M3 19h18'};
  const make=(tag,txt,cl)=>{const node=document.createElement(tag);if(txt!=null)node.textContent=txt;if(cl)node.className=cl;return node;};
  function quickNav(){
    const desk=host.querySelector('.hub45-desk'),nav=desk?.querySelector(':scope > nav');if(!nav||nav.classList.contains('reflector-dock'))return;
    nav.classList.add('reflector-dock');
    for(const control of nav.querySelectorAll(':scope > button, :scope > details > summary')){
      const key=control.dataset.bank43||'more',txt=control.textContent.trim();const svg=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${glyphs[key]??glyphs.more}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      if(control.querySelector('svg'))control.querySelectorAll('svg').forEach(n=>n.remove());
      control.innerHTML=svg;control.append(make('span',txt==='Gestión del club'?'Gestión':txt));
    }
  }
  function clubPulse(mast){
    const s=window.EstadioDemo?.session?.state;
    if(!s)return;
    const club=EstadioDemo.cat(s.clubId), hub=mast.closest('.hub45');
    if(mast.querySelector('.reflector-identity'))return;
    const badge=make('div',null,'reflector-identity');badge.innerHTML=EstadioDemo.crest(s.clubId);
    const name=mast.querySelector('#hub45-title');if(!name)return;
    name.before(badge);badge.after(make('p',club?.stadium??'Estadio del club','reflector-venue'));
    const w=s.world40, f=w.finance78?.clubs[s.clubId], e=w.economy.clubs[s.clubId];
    const recent=s.results.filter(x=>x.home===s.clubId||x.away===s.clubId).slice(-5);
    const form=recent.length?recent.map(x=>{const d=(x.home===s.clubId?1:-1)*(x.homeGoals-x.awayGoals);return d>0?'V':d===0?'E':'D';}).join(' · '):'Aún sin partidos';
    const fmt=val=>new Intl.NumberFormat('es-MX',{style:'currency',currency:f?.currency??'MXN',maximumFractionDigits:1,notation:'compact'}).format(val/100);
    const band=make('section',null,'reflector-pulse');
    const row=(k,v)=>{const x=make('article');x.append(make('small',k),make('strong',v));band.append(x);};
    row('Presupuesto de fichajes',Number.isFinite(e?.transferBudget)?fmt(e.transferBudget):'No disponible');
    row('Estado de la afición',Number.isFinite(f?.fans)?Math.round(f.fans)+' / 100':'No disponible');
    row('Forma reciente',form);
    const squad=Comunidad05.plantilla(s), best=squad.players.filter(p=>squad.lineup.includes(p.id)).sort((x,y)=>y.ovr-x.ovr).slice(0,3);
    const players=make('section',null,'reflector-players');players.append(make('h3','Jugadores destacados'));
    const positions={GK:'POR',CB:'DFC',LB:'LI',RB:'LD',DM:'MCD',CM:'MC',AM:'MCO',LW:'EI',RW:'ED',ST:'DC',LM:'MI',RM:'MD',LWB:'CAI',RWB:'CAD'};
    for(const p of best){
      const c=club?.players.find(q=>q.id===p.id),item=make('article');
      item.append(make('span',String(p.number??'–'),'reflector-num'),make('b',p.name),make('small',[positions[p.role]??p.role,c?.listedNationality??'Nacionalidad no informada',p.ovr+' val.',Math.round(p.condition)+'% condición'].filter(x=>typeof x==='string'&&x).join(' · ')));players.append(item);
    }
    const alerts=hub.querySelector('.hub45-alerts');alerts?.before(band);alerts?.after(players);
  }
  const apply=()=>{
    if(!host.classList.contains(scope)) host.classList.add(scope);
    quickNav();
    const mast=host.querySelector('.hub45-mast');
    if(mast&&!mast.querySelector('.reflector-sky')){
      mast.prepend(stadium());
      const caption=document.createElement('span');
      caption.className='reflector-edition'; caption.textContent='BAJO LOS REFLECTORES';
      mast.append(caption);
      clubPulse(mast);
    }
  };
  new MutationObserver(apply).observe(host,{childList:true,subtree:true});
  apply();
})();
