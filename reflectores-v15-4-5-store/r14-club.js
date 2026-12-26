/* R14 club decisions. No second ledger: commands settle through World40. */
(function(g){
'use strict';
const num=(n,lo,hi)=>Math.max(lo,Math.min(hi,n)), fmt=new Intl.NumberFormat('es-MX'), pct=x=>Number.isFinite(x)?fmt.format(Math.round(x))+'%':'—',
 esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]),
 colorNames={ocean:'Azul marino',sky:'Azul cielo',cream:'Crema',ember:'Terracota',onyx:'Carbón',gold:'Dorado',wine:'Vino',mint:'Menta',snow:'Blanco'},
 colors={ocean:'#163956',sky:'#54a9db',cream:'#f3e8cf',ember:'#bb593b',onyx:'#232833',gold:'#ecbb55',wine:'#651b3b',mint:'#6dc7a9',snow:'#ffffff'},
 patterns={solid:'Liso',sash:'Diagonal',split:'Dos tonos'}, validColor=x=>Object.values(colors).includes(x),
 pnames={GK:'POR',CB:'DFC',LB:'LI',RB:'LD',DM:'MCD',CM:'MC',AM:'MCO',LM:'MI',RM:'MD',LW:'EI',RW:'ED',ST:'DC'},
 allowed=(a,k)=>Object.hasOwn(a,k), price=(base,f)=>Math.max(1,Math.round(base*f));
const teams=w=>w?.club79?.clubs, club=(w,id)=>teams(w)?.[id];
const int=(n,l,h)=>Number.isSafeInteger(n)&&n>=l&&n<=h, token=x=>typeof x==='string'&&/^[A-Za-z0-9:_-]{1,120}$/.test(x);
function quoteThird(w,id,units){
 const c=club(w,id);if(!c||!Number.isFinite(c.base)||c.base<=0)return null;
 const typical=num(Math.round(c.base/6000000),250,12000), lot=Math.max(100,Math.round(typical*.11/25)*25);
 if(![lot,lot*2,lot*4].includes(units))return null;
 const unit=price(c.base,.00000078), setup=price(c.base,.00014), sale=Math.round(unit*1.67),cost=setup+unit*units;
 return {units,unit,setup,sale,cost,breakEven:Math.ceil(cost/sale)};
}
function optionsThird(w,id){const c=club(w,id);if(!c)return [];const lot=Math.max(100,Math.round(num(Math.round(c.base/6000000),250,12000)*.11/25)*25);return [lot,2*lot,4*lot].map(n=>quoteThird(w,id,n));}
function commitThird(w,id,cmd,v,post,emit){
 const c=club(w,id), q=quoteThird(w,id,cmd.units), {design,base,accent,pattern}=cmd;
 if(!c||!q||typeof design!=='string'||!/^[-a-zA-Z0-9ÁÉÍÓÚÜÑáéíóúüñ .]{3,28}$/.test(design.trim())||!validColor(base)||!validColor(accent)||base===accent||!allowed(patterns,pattern))throw Error('Diseño o tiraje no válido.');
 if(c.thirdR14?.stock>0)throw Error('Primero vende las unidades del tiraje anterior.');
 if(c.thirdR14?.day===w.day)throw Error('Ya se lanzó una equipación hoy.');
 if(!v||v.cash-q.cost<v.reserve||v.lowest-q.cost<0)throw Error('La inversión no cubre la reserva de caja.');
 const key='kit14:'+id+':'+w.day;
 if(w.economy?.events?.some(e=>e.id===key))throw Error('Este lanzamiento ya se registró.');
 post(key,id,'cost',q.cost);
 c.thirdR14={design:design.trim(),base,accent,pattern,day:w.day,units:q.units,stock:q.units,sold:0,revenue:0,cost:q.cost,sale:q.sale,lastFixture:null};
 emit?.(key,'thirdKitLaunch14',id,{design:design.trim(),units:q.units,cost:q.cost});
 return c.thirdR14;
}
function hash(str){let h=2166136261;for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619)>>>0;return h/4294967296;}
function sellThird(w,id,{fixture,points,stars=0,post,fill=.70,storeMult=1}){
 const c=club(w,id), d=c?.thirdR14, f=w.finance78?.clubs?.[id];
 if(!d||!f||!int(d.stock,1,6000)||!token(fixture)||d.lastFixture===fixture)return 0;
 const key='kit14:sale:'+fixture+':'+id;
 if(w.economy?.events?.some(e=>e.id===key))return 0;
 const attMult=.65+.50*num(fill,.3,1);const demand=num((.10+(f.fans-50)*.004+num(points,0,3)*.019+num(stars,0,4)*.011+(c.campaign?.end>w.day?c.campaign.lift*.7:0)+(hash(w.seed+'/'+fixture+'/'+id)-.5)*.23)*attMult*num(storeMult,.8,1.6),0,.60);
 const n=Math.min(d.stock,Math.round(d.units*demand)), total=n*d.sale;
 if(total>0)post(key,id,'income',total);
 d.stock-=n;d.sold+=n;d.revenue+=total;d.lastFixture=fixture;
 (c.thirdHistoryR14??=[]).push({fixture,day:w.day,units:n,total});
 c.thirdHistoryR14=c.thirdHistoryR14.slice(-72);
 return total;
}
function attendance(w,id,capacity,baseGate,chargedGate){
 const c=club(w,id);
 if(!c||!int(capacity,100,200000)||!Number.isFinite(baseGate)||baseGate<=0||!Number.isFinite(chargedGate)||chargedGate<=0)return null;
 const capMult=1+(c.levels?.stadium??0)*.08;
 const effCap=Math.round(capacity*capMult);
 if(c.lastGate151&&Number.isFinite(c.lastGate151.fill))return Math.round(effCap*num(c.lastGate151.fill,0,1));
 const ticket=c.ticket===-1?.85:c.ticket===1?1.15:1;
 return Math.round(effCap*num(.70*chargedGate/(baseGate*ticket*capMult),0,1));
}
function thirdKit(w,id,identity){const d=club(w,id)?.thirdR14;if(!d||!validColor(d.base)||!validColor(d.accent))return identity;const r=parseInt(d.base.slice(1,3),16),z=parseInt(d.base.slice(3,5),16),b=parseInt(d.base.slice(5,7),16);return {...identity,kits:identity.kits.map(k=>k.id!=='third'?k:{...k,shirt:d.base,shorts:d.base,socks:d.base,ink:.2126*r+.7152*z+.0722*b>145?'#101820':'#FFFFFF',accent:d.accent,pattern:{solid:'plain',sash:'diagonal',split:'split'}[d.pattern]??'plain'})};}
const join=(title,kicker,sub,body)=>'<section class="ct14-clubwork"><header class="ct14-clubwork-head"><p>'+esc(kicker)+'</p><h2>'+esc(title)+'</h2><div>'+esc(sub)+'</div></header><output class="ct14-club-response" aria-live="polite"></output>'+body+'</section>';
const info=(title,value,extra='')=>'<article class="ct14-club-stat"><small>'+esc(title)+'</small><b>'+esc(value)+'</b>'+(extra?'<p>'+esc(extra)+'</p>':'')+'</article>';
const button=(kind,key,label,extra='')=>'<button type="button" data-r14-club-action="'+esc(kind)+'" data-key="'+esc(key)+'" '+extra+'>'+esc(label)+'</button>';
function getParams(x,el){
 const host=el.closest('#host04')??el.closest('[data-screen63]'), ctx=host?.r14Desk?.()??{};
 x={...ctx,...x};
 const s=x.state,w=s?.world40,view=x.w??{},id=s?.clubId;
 const money=x.money??(value=>new Intl.NumberFormat('es-MX',{style:'currency',currency:view.finance78?.currency??(s?.profile==='eng'?'GBP':'MXN'),maximumFractionDigits:0}).format((Number(value)||0)/100));
 const date=x.date??(day=>Number.isFinite(day)?new Date(Date.UTC(2025,6,1)+day*86400000).toISOString().slice(0,10):'—');
 return {s,w,view,id,locale:x.locale??'es',money,date,archive:x.archive,clubView:view.club79,c:club(w,id),name:x.name, go:cmd=>{const fn=x.command??host?.r14Command;return typeof fn==='function'?fn(cmd):'No se pudo abrir el registro de Carrera.';}};
}
const statusMemory=new Map();
const errorsES={'Insufficient working capital':'La caja no permite cubrir la operación y la reserva.',
 'Operation not available':'Operación no disponible.', 'Unsold inventory':'Todavía queda mercancía en inventario.',
 'Cannot release player':'No se puede terminar este contrato: revisa la profundidad de la plantilla y la situación del jugador.',
 'Cannot afford compensation':'La caja no permite cubrir la compensación sin afectar la reserva.',
 'Player already renewed today':'Ya hay una renovación registrada hoy para este jugador.',
 'Renewal declined':'El jugador no aceptó las condiciones de renovación.'};
const translateError=x=>errorsES[x]??x;
function action(el,x,event){
 const b=event.target.closest('[data-r14-club-action]');if(!b||!el.contains(b))return;
 event.preventDefault();const {r14ClubAction:t,key}=b.dataset, area=el.querySelector('output'), c=x.c;
 const command=cmd=>{b.disabled=true;statusMemory.set(t,'Decisión registrada.');try{const result=x.go(cmd);if(result===true||result?.ok===true){if(area.isConnected)area.textContent='Decisión registrada.';return;}statusMemory.delete(t);area.textContent=translateError(typeof result==='string'?result:result?.error??'La decisión no se pudo registrar.');}catch(e){statusMemory.delete(t);area.textContent=translateError(e.message??'Operación no disponible.');}finally{b.disabled=false;}};
 if(t==='ticket'||t==='advertise'){command({kind:'worldClub79',op:t,id:t==='ticket'?'price':'ad',n:t==='ticket'?Number(key):0});return;}
 if(t==='build'||t==='precinct'||t==='engage'){command({kind:'worldClub79',op:t,id:key,n:1});return;}
 if(['balanced','incentives','protect'].includes(t)){command({kind:'worldTerms79',playerId:key,package:t});return;}
 if(t==='release'){const d=b.closest('details'), q=d?.querySelector('input[data-r14-release]');if(!q?.checked){area.textContent='Confirma que entiendes la compensación antes de terminar el contrato.';return;}command({kind:'worldRelease79',playerId:key});return;}
 if(t==='wear'){const prefs=x.w.kitPrefs41?.[x.id]??{};command({kind:'worldKit41',home:key==='third'?'third':'home',away:prefs.away??'away'});return;}
 if(t==='cancel'){const form=b.closest('form');form?.reset();form?.dispatchEvent(new Event('input'));area.textContent='Vista previa descartada. No se cobró nada.';return;}
 if(t==='launch'){
  const form=b.closest('form');
  const data=new FormData(form);
  command({kind:'worldThirdR14',design:data.get('design'),base:data.get('base'),accent:data.get('accent'),pattern:data.get('pattern'),units:Number(data.get('units'))});
  return;
 }
 if(t==='invite'){
  const out=el.querySelector('textarea[data-r14-invite]');out?.focus();out?.select();
  const write=g.navigator?.clipboard?.writeText?.(out.value);
  if(write)write.then(()=>area.textContent='Invitación copiada. Tú decides con quién compartirla.',()=>area.textContent='Usa el texto seleccionado para copiar la invitación.');
  else area.textContent='Usa el texto seleccionado para copiar la invitación.';
 }
}
function socios(x){
 const {view:v,clubView:c,money,date,w,id,archive}=x;if(!c)return false;
 const ownReport=(archive?.reports??[]).slice().reverse().find(r=>r.money?.some(m=>m.clubId===id&&m.id==='gate:'+r.id)&&Number.isFinite(r.attendance));
 const gate=w.economy?.events?.slice().reverse().find(m=>m.clubId===id&&m.id.startsWith('gate:')&&m.status!=='pending');
 const fan=v.finance78?.fans, active=c.campaign?.end>v.day;
 const eng=c.engagement151??{score:50,sponsorBonusPct:0,actions:[]};
 const baseCap=g.CTCatalog05?.clubs?.find(k=>k.id===id)?.stadiumCapacity??32000;
 const effCap=Math.round(baseCap*(c.stadiumCapMult151??1));
 const subsEst=Math.round(effCap*(.16+num(eng.score,0,100)*.0038));
 const tierLabel={power:'Club grande',mid:'Club mediano',modest:'Club modesto'}[c.tier151]??'Club';
 const baseElast=c.elasticity151??1.05;
 const highNext=Boolean(c.lastGate151?.highDemand);
 const effElast=highNext?+(baseElast*.60).toFixed(2):baseElast;
 const preview=(ticketVal)=>{
  const rawClub=club(w,id);if(!rawClub||!g.CT151Economy?.gateModel151)return null;
  const saved=rawClub.ticket;rawClub.ticket=ticketVal;
  const res=g.CT151Economy.gateModel151(w,id,w.clubs[id]?.venue??1000000,id,null,'',{highDemand:highNext});
  rawClub.ticket=saved;return res;
 };
 const tiers=[
  [-1,'Popular','0.85×','+0.8 afición · +1.5 conectada · potencia entorno y tienda'],
  [0,'Normal','1.00×','Neutro en afición y fidelidad'],
  [1,'Alta','1.15×',highNext?'−0.4 afición · −0.8 conectada (atenuado en alta demanda)':'−1.0 afición · −1.8 conectada · más margen si hay alta fidelidad']
 ];
 const tierCards=tiers.map(([n,lbl,mult,note])=>{
  const pr=preview(n);
  const fillPct=pr?Math.round(pr.fill*100)+'%':'—';
  const estGate=pr?money(pr.charged):'—';
  return '<div class="ct151-price-card" data-active="'+(n===c.ticket)+'"><div class="ct151-price-top"><strong>'+esc(lbl)+' ('+mult+')</strong><span>'+fillPct+' aforo</span></div><small>Taquilla est.: <b>'+esc(estGate)+'</b></small><p>'+esc(note)+'</p>'+button('ticket',n,n===c.ticket?'Seleccionada':'Elegir '+lbl,'aria-pressed="'+(n===c.ticket)+'"')+'</div>';
 }).join('');
 const engActs=(eng.actions??[]).map(a=>{
  const on=a.activeUntil&&a.activeUntil>v.day;
  return '<article class="ct151-mini-card"><div><strong>'+esc(a.label[0])+'</strong><p>'+esc(a.desc)+'</p><small>'+(on?'Activa hasta '+esc(date(a.activeUntil)):'Inversión: '+esc(money(a.cost))+' · '+a.days+' días')+'</small></div>'+(on?'<span class="ct151-pill on">Activa</span>':button('engage',a.id,'Activar'))+'</article>';
 }).join('');
 return join('Socios y afición conectada','Grada, taquilla y afición','Gestiona el precio de entrada, el pulso de tu afición conectada y las activaciones en casa.',
  '<div class="ct14-club-stats">'+
   info('Afición conectada',fmt.format(eng.score)+'/100','Bono en patrocinios: '+(eng.sponsorBonusPct>=0?'+':'')+eng.sponsorBonusPct+'% · Fidelidad y ambiente')+
   info('Apoyo de la afición',Number.isFinite(fan)?fmt.format(Math.round(fan))+'/100':'—','Alimentado por resultados, campañas y política de precios.')+
   info('Abonados estimados',fmt.format(subsEst),'Aforo efectivo: '+fmt.format(effCap)+' · Última entrada: '+(ownReport?fmt.format(ownReport.attendance):'Sin dato'))+
   info('Última taquilla',gate?money(gate.amount):'Sin ingreso registrado',gate?date(gate.day):'Se concilia con caja al cerrar la jornada.')+
  '</div>'+
  '<article class="ct14-club-card"><div class="ct151-headrow"><h3>Precio de la entrada y elasticidad</h3><span class="ct151-pill">'+esc(tierLabel)+' · Elasticidad '+effElast.toFixed(2)+(highNext?' (Alta demanda ×0.60)':'')+'</span></div><p>Popular llena más butacas y dispara el gasto en entorno comercial y tienda; Alta exige mayor fidelidad (mejor en clásicos, Liguilla o copas).</p><div class="ct151-price-grid">'+tierCards+'</div></article>'+
  '<article class="ct14-club-card"><h3>Activaciones de afición conectada</h3><p>Acciones con efecto real en asistencia, ambiente, ventas de tienda y negociación de patrocinios.</p><div class="ct151-mini-grid">'+engActs+'</div></article>'+
  '<article class="ct14-club-card"><h3>Campaña local</h3><p>'+(active?'Activa hasta '+esc(date(c.campaign.end)):'Inversión inicial: '+esc(money(c.market.adPrice))+' · 56 días. Sin retorno garantizado.')+'</p>'+(active?'':button('advertise','', 'Lanzar campaña'))+'</article>');
}
function stadiumPrecinct(x){
 const {view:v,clubView:c,money,id}=x;if(!c)return false;
 const prec=c.precinct151??{revenue:0,monthly:0,items:[]};
 const stadLv=c.projects?.find(p=>p.id==='stadium')?.active??0;
 const capPct=Math.round(((c.stadiumCapMult151??1)-1)*100);
 const baseCap=g.CTCatalog05?.clubs?.find(k=>k.id===id)?.stadiumCapacity??32000;
 const effCap=Math.round(baseCap*(c.stadiumCapMult151??1));
 const projEffects={
  stadium:'Aforo efectivo +8%/nivel y techo de taquilla ampliado.',
  training:'Mejora el desarrollo semanal de la plantilla.',
  medical:'Reduce duración de lesiones y acelera recuperación.',
  academy:'Eleva calidad y volumen de canteranos.',
  hotel:'Reduce desgaste físico en viajes (efecto inmediato).',
  transport:'Optimiza traslados del plantel (efecto inmediato).'
 };
 const bars=n=>'<span class="ct151-bars" aria-label="Nivel '+n+' de 3">'+[1,2,3].map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</span>';
 const renderRow=(p,kind)=>{
  const q=p.queue, max=p.active>=3, daysLeft=q?Math.max(1,q.ready-v.day):0;
  return '<article class="ct151-build-card"><header><div><strong>'+esc(p.label[0])+'</strong><small>Nivel '+p.active+'/3</small></div>'+bars(p.active)+'</header><p>'+esc(p.desc??projEffects[p.id]??'')+'</p><div class="ct151-build-meta"><span>'+(max?'Nivel máximo':q?'En obra · '+daysLeft+' días restantes':'Inversión: '+esc(money(p.price))+' · '+p.days+'d')+'</span><span>Mant.: '+esc(money(p.upkeep))+'/mes</span></div>'+(max?'<span class="ct151-pill on">Completado</span>':q?'<span class="ct151-pill wait">En construcción (N'+q.level+')</span>':button(kind,p.id,'Construir N'+(p.active+1)))+'</article>';
 };
 return join('Estadio y entorno comercial','Infraestructura e ingresos','Amplía el estadio para crecer tu aforo real y construye el entorno comercial que genera caja cada jornada.',
  '<div class="ct14-club-stats">'+
   info('Estadio y aforo','Nivel '+stadLv+'/3 · '+fmt.format(effCap),capPct?'+'+capPct+'% capacidad ganada por ampliaciones':'Amplía el estadio para sumar +8% / +16% / +24% de aforo')+
   info('Entorno construido',prec.items.filter(i=>i.active>0).length+'/'+prec.items.length+' áreas','Ingresos acumulados del entorno: '+money(prec.revenue))+
   info('Mantenimiento mensual',money(c.monthly),'Incluye estadio, instalaciones, entorno y cuerpo técnico')+
   info('Caja disponible',money(v.economy?.cash??0),'Reserva mínima protegida: '+money(v.economy?.reserve??0))+
  '</div>'+
  '<article class="ct14-club-card"><h3>Entorno comercial del estadio</h3><p>Cada área liquida ingresos reales en el libro mayor del club y escala con tu asistencia real y tus títulos.</p><div class="ct151-build-grid">'+prec.items.map(p=>renderRow(p,'precinct')).join('')+'</div></article>'+
  '<article class="ct14-club-card"><h3>Estadio e instalaciones deportivas</h3><p>Obras estructurales del club. Mejorar el estadio amplía el aforo real y el potencial de taquilla.</p><div class="ct151-build-grid">'+(c.projects??[]).map(p=>renderRow(p,'build')).join('')+'</div></article>'+
  (g.CT1542Core&&g.CT1542UI?(()=>{
    const cur=x.view?.finance78?.currency||'MXN';
    const clubName=x.w?.clubs?.[x.id]?.name||x.id;
    const stadBase=x.w?.clubs?.[x.id]?.stadium||'Estadio del Club';
    const facRows=Object.keys(g.CT1542Core.FACILITIES_1542.DEFS).map(k=>{
      const q=g.CT1542Core.FACILITIES_1542.quoteUpgrade(x.w,x.id,k);
      const def=g.CT1542Core.FACILITIES_1542.DEFS[k];
      return '<div class="ct1542-risk-row"><div style="flex:1"><strong>'+esc(def.label)+'</strong><small style="display:block;opacity:.8">Nv. '+q.current+'/10 · '+esc((q.tierName||('Nivel '+(q.current||0))))+' · Mant.: '+esc(money((q.prevMonthly||0)))+'/mes</small></div>'+
        (q.maxed?'<span class="ct1542-badge" data-tone="ok">Máx</span>':q.inProgress?'<span class="ct1542-badge" data-tone="warn">En obra</span>':'<button type="button" class="ct1542-btn" style="flex-shrink:0;white-space:nowrap" data-variant="primary" data-ct1542="fac-upgrade:'+esc(k)+'">Invertir Nv.'+q.next+'</button>')+'</div>';
    }).join('');
    return g.CT1542UI.renderHospitalCard(x.w,x.id,cur)+
      '<section class="ct1542-card" aria-label="Instalaciones nv. 0-10"><div class="ct1542-head"><h3>Plan maestro de instalaciones (Nv. 0–10)</h3><span class="ct1542-badge" data-tone="ok">Mant. '+esc(money(g.CT1542Core.FACILITIES_1542.totalFacilityMonthly(x.w,x.id)))+'/mes</span></div><div class="ct1542-risk-list">'+facRows+'</div></section>'+
      g.CT1542UI.renderNamingCard(x.w,x.id,clubName,stadBase,cur);
  })():''));
}
function uniformSVG(d){
 return '<svg class="ct14-kit-art" viewBox="0 0 180 150" role="img" aria-label="Vista previa de camiseta"><defs><clipPath id="ct14-kit-cut"><path d="M57 16 25 32 10 63l29 13 12-13v68h78V63l12 13 29-13-15-31-32-16q-10 17-33 17t-33-17Z"/></clipPath></defs><g clip-path="url(#ct14-kit-cut)"><path fill="'+esc(d.base)+'" d="M0 0h180v150H0z"/>'+(d.pattern==='sash'?'<path fill="'+esc(d.accent)+'" d="M32 0h28l99 150h-31z"/>':d.pattern==='split'?'<path fill="'+esc(d.accent)+'" d="M90 0h90v150H90z"/>':'')+'<path d="M56 20q16 17 34 17t33-17M10 64l29 13 12-13m78 0 12 13 29-13" fill="none" stroke="'+esc(d.accent)+'" stroke-width="4"/></g><path d="M57 16 25 32 10 63l29 13 12-13v68h78V63l12 13 29-13-15-31-32-16q-10 17-33 17t-33-17Z" fill="none" stroke="#ffffff50" stroke-width="1.5"/></svg>';
}
function kitPanel(x){
 const {c,w,id,money,date}=x,d=c?.thirdR14;if(!c)return false;
 const picker=(name,current)=>Object.entries(colors).map(([n,value])=>'<label title="'+esc(colorNames[n])+'"><input name="'+name+'" type="radio" value="'+value+'" '+(current===value?'checked':'')+' aria-label="'+esc(colorNames[n])+'"><span style="--cloth:'+value+'" aria-hidden="true"></span></label>').join('');
 const css='<div class="ct14-kit-preview" data-r14-kit-preview>'+uniformSVG(d??{base:colors.onyx,accent:colors.mint,pattern:'sash'})+'</div>';
 const last=c.thirdHistoryR14?.slice(-6).reverse()??[], quotes=optionsThird(w,id), prefs=w.kitPrefs41?.[id]??{};
 return join('Tercera equipación','Identidad del club','Vista previa gratuita. El tiraje se cobra una sola vez; las ventas dependen de los partidos en casa.',
  (d?'<div class="ct14-club-stats">'+info(d.design,'En catálogo',date(d.day))+info('Inventario',fmt.format(d.stock),'Unidades vendidas: '+fmt.format(d.sold))+info('Ventas del tiraje',money(d.revenue),'Balance: '+money(d.revenue-d.cost))+'</div>':'')+
  '<div class="ct14-kit-layout">'+css+
  (d&&d.stock>0?'<div class="ct14-club-card"><h3>En catálogo</h3><p>No se permite otro tiraje hasta vender el actual.</p><div class="ct14-club-actions">'+button('wear','third','Preferir la tercera','aria-pressed="'+(prefs.home==='third')+'"')+button('wear','home','Preferir la primera','aria-pressed="'+(prefs.home!=='third')+'"')+'</div><small>El contraste con el rival tiene prioridad sobre la preferencia.</small></div>':
  '<form class="ct14-club-card ct14-kit-form" data-r14-kit-form><label>Nombre del lanzamiento<input name="design" maxlength="28" value="Edición de la afición"></label><fieldset><legend>Color principal</legend><div class="ct14-swatches">'+picker('base',d?.base??colors.onyx)+'</div></fieldset><fieldset><legend>Color de detalle</legend><div class="ct14-swatches">'+picker('accent',d?.accent??colors.mint)+'</div></fieldset><fieldset><legend>Diseño</legend><div class="ct14-club-actions">'+Object.entries(patterns).map(([p,label])=>'<label class="ct14-kit-chip"><input name="pattern" type="radio" value="'+p+'" '+((d?.pattern??'sash')===p?'checked':'')+'><span>'+label+'</span></label>').join('')+'</div></fieldset><fieldset><legend>Unidades</legend><div class="ct14-club-actions">'+quotes.map((q,i)=>'<label class="ct14-kit-chip"><input name="units" type="radio" value="'+q.units+'" '+(!i?'checked':'')+'><span>'+fmt.format(q.units)+'</span></label>').join('')+'</div></fieldset><p data-r14-kit-cost></p><div class="ct14-club-actions">'+button('launch','','Confirmar tiraje')+button('cancel','','Descartar vista previa')+'</div></form>')+'</div>'+
  (g.CT1542Core&&g.CT1542UI?g.CT1542UI.renderThirdKitCard(w,id,{base:d?.base||colors.onyx,accent:d?.accent||colors.mint,collar:d?.accent||colors.mint,pattern:d?.pattern||'sash'},{currency:x.view?.finance78?.currency||'MXN',abbr:(w.clubs?.[id]?.abbr||String(id).slice(0,3).toUpperCase())}):'')+
  (last.length?'<article class="ct14-club-card"><h3>Ventas en casa</h3><ul>'+last.map(r=>'<li>'+esc(date(r.day))+' · '+fmt.format(r.units)+' unidades · '+esc(money(r.total))+'</li>').join('')+'</ul></article>':''));
}
function extensionDay(w,months){
 if(!w.civil43)return w.day+months*30-1;
 const ms=Date.parse(w.civil43.startDate+'T00:00:00Z'), dt=new Date(ms+w.day*86400000), original=dt.getUTCDate();
 dt.setUTCDate(1);dt.setUTCMonth(dt.getUTCMonth()+months);
 const max=new Date(Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth()+1,0)).getUTCDate();
 dt.setUTCDate(Math.min(max,original));
 return Math.round((dt.valueOf()-ms)/86400000)-1;
}
function contracts(x){
 const {s,w,view:v,money,date}=x;
 if(!Array.isArray(v.own))return false;
 const ct=g.CT152;
 const payroll=v.finance78?.payroll??v.own.reduce((n,p)=>n+(p.wage||0),0);
 const availCash=Math.max(0,(v.cash??0)-(v.reserve??0));
 const brokenCount=ct?v.own.filter(p=>ct.evalPlayer(s,p.id).promise?.status==='breached').length:0;
 const rows=v.own.slice().sort((a,b)=>(a.endDay??Number.MAX_SAFE_INTEGER)-(b.endDay??Number.MAX_SAFE_INTEGER)||a.name.localeCompare(b.name)).map(p=>{
  const condition=s.condition?.[p.id], end=date(p.endDay), meta=esc(pnames[p.role]??p.role)+' · '+esc(p.ovr)+' OVR · '+pct(condition);
  const soon=Number.isFinite(p.endDay)&&p.endDay-v.day<=180;
  const ev=ct?ct.evalPlayer(s,p.id):null;
  const st=ct?.store(s)?.contracts?.[p.id]||{};
  const defWage=st.counter?.wage||Math.max(p.minWage||p.wage||100000, p.wage||100000);
  const defRole=st.counter?.role||ev?.promise?.role||ev?.roleKey||'rotation';
  const defMonths=st.counter?.months||24;
  const defClause=st.counter?.clause||p.terms79?.clause||Math.round(defWage*24);
  const pills=(ev?'<span class="ct152-pill is-xs" data-tone="'+ev.tone+'">'+esc(ev.state)+' '+ev.score+'</span>':'')
   +(ev?.promiseBadge?'<span class="ct152-pill is-xs" data-tone="'+ev.promiseBadge.tone+'">'+esc(ev.promiseBadge.label)+'</span>':'')
   +(ev?.needsMinutes?'<span class="ct152-tag is-min">Necesita minutos ('+ev.totalMins+'′)</span>':'');
  const roleOpts=ct?Object.entries(ct.ROLES).map(([rk,rd])=>'<button type="button" class="ct152-role-btn" data-c152-role="'+rk+'" aria-pressed="'+(rk===defRole)+'"><b>'+esc(rd.short)+'</b><small>'+esc(rd.desc)+'</small></button>').join(''):'';
  const counterBox=st.counter?'<div class="ct152-counter"><strong>Contraoferta del agente · Paciencia '+(st.patience??2)+'/3</strong><span>Pide '+esc(money(st.counter.wage))+'/mes · '+esc(ct?.ROLES[st.counter.role]?.label||st.counter.role)+'</span></div>':'';
  return '<article class="r149-contract-card ct152-ctr-card'+(soon?' is-soon':'')+(ev?.promise?.status==='breached'?' is-breached':'')+'" data-c152-player="'+esc(p.id)+'" data-c152-min="'+Math.round(p.minWage||p.wage||100000)+'" data-c152-cur="'+Math.round(p.wage||0)+'">'
   +'<header class="r149-contract-head"><div><strong>'+esc(p.name)+'</strong><small>'+meta+'</small><div class="ct152-bench-tags">'+pills+'</div></div>'
   +'<div class="r149-contract-pay"><b>'+esc(money(p.wage))+'/mes</b><span class="r149-contract-end'+(soon?' urgent':'')+'">'+(soon?'⚠ ':'')+'Hasta '+esc(end)+'</span></div></header>'
   +'<dl class="r149-contract-dl"><div><dt>Salario pedido</dt><dd>'+esc(money(p.minWage))+'</dd></div><div><dt>Cláusula</dt><dd>'+(p.terms79?.clause||st.clause?esc(money(st.clause||p.terms79.clause)):'Sin cláusula')+'</dd></div><div><dt>Minutos</dt><dd>'+(ev?ev.totalMins+'′ / '+ev.expectedMins+'′':'—')+'</dd></div></dl>'
   +counterBox
   +'<details class="ct152-neg-fold"><summary>Negociar contrato, cláusulas y promesa</summary>'
   +'<div class="ct152-neg-body">'
   +'<div class="ct152-field"><small>Salario mensual ofrecido</small><div class="ct152-pills-row">'
   +[[-5,'−5%'],[0,'Pedido'],[10,'+10%'],[20,'+20%']].map(([pctD,lab])=>'<button type="button" data-c152-wage="'+Math.round((p.minWage||p.wage||100000)*(1+pctD/100))+'">'+lab+'</button>').join('')
   +'</div><input type="number" data-c152-wage-in value="'+Math.round(defWage/100)+'" min="100" step="500" aria-label="Salario mensual"></div>'
   +'<div class="ct152-field"><small>Duración</small><div class="ct152-pills-row">'
   +[12,18,24,36].map(m=>'<button type="button" data-c152-months="'+m+'" aria-pressed="'+(m===defMonths)+'">'+m+' meses</button>').join('')
   +'</div></div>'
   +'<div class="ct152-field"><small>Promesa de minutos</small><div class="ct152-role-grid">'+roleOpts+'</div></div>'
   +'<div class="ct152-field"><small>Cláusulas y bonos</small><div class="ct152-pills-row">'
   +[[18,'Cláusula 18×'],[24,'Cláusula 24×'],[36,'Cláusula 36×']].map(([mult,lab])=>'<button type="button" data-c152-clause="'+mult+'" aria-pressed="'+(mult===24)+'">'+lab+'</button>').join('')
   +'</div><div class="ct152-checks"><label><input type="checkbox" data-c152-bonus-app checked> Prima por partido / portería en cero</label><label><input type="checkbox" data-c152-bonus-goal> Prima por gol</label><label><input type="checkbox" data-c152-opt-year> Opción de renovación +1 año</label></div></div>'
   +(ct?(()=>{const fp=ct.financialPreview(s,{pid:p.id,newWage:defWage,months:defMonths,isRenewal:true});const expR=ct.expectedRoleFor(s,p.id,s.clubId);return '<div class="ct152-budget-impact" data-c152-impact><span>Rol esperado: <b>'+esc(ct.ROLES[expR]?.label||expR)+'</b></span><span>Nómina/mes: <b>'+esc(money(fp.curPayroll))+' → '+esc(money(fp.newPayroll))+'</b> ('+(fp.deltaPayroll>=0?'+':'')+esc(money(fp.deltaPayroll))+')</span><span>Costo ('+fp.months+'m): <b>'+esc(money(fp.totalContractCost))+'</b></span><span class="ct152-pill is-xs" data-tone="'+fp.tone+'">'+esc(fp.status)+'</span></div>';})():'')
   +'<div class="ct152-neg-actions"><button type="button" class="ct152-primary-btn" data-c152-submit>Enviar propuesta al agente</button></div>'
   +'<p class="ct152-neg-msg" data-c152-msg role="status"></p>'
   +'</div></details>'
   +'<details class="r149-danger-fold"><summary>Terminar contrato</summary><p>Se aplicará la compensación vigente si la operación es válida.</p><label><input type="checkbox" data-r14-release> Acepto que se calcule y cobre la compensación.</label>'+button('release',p.id,'Confirmar terminación')+'</details></article>';
 }).join('');
 return join('Contratos y promesas','Despacho deportivo','Negocia salarios, cláusulas y promesas de minutos. Incumplir una promesa de titularidad baja el ánimo y el rendimiento en cancha.',
  '<div class="ct14-club-stats">'+info('Plantilla',String(v.own.length))+info('Por vencer (180d)',String(v.own.filter(p=>Number.isFinite(p.endDay)&&p.endDay-v.day<=180).length))+info('Promesas rotas',String(brokenCount))+info('Nómina/mes',money(payroll))+'</div><div class="ct14-club-rows">'+rows+'</div>'+(g.CT1542Core&&g.CT1542UI?g.CT1542UI.renderAgenciesCard(w,x.id,6):''));
}
function invite(){
 let link='';try{const u=new URL(g.location.href);if(['http:','https:'].includes(u.protocol)&&!u.hostname.endsWith('.invalid')){u.search='';u.hash='';u.username='';u.password='';link=u.href;}}catch{}
 const text=link?'Prueba Cancha de Tinta: '+link:'Prueba Cancha de Tinta. Extrae el ZIP del juego y abre ABRIR.html. Empieza tu carrera con el club que elijas.';
 return join('Invitar a un amigo','Comparte el juego','No envía mensajes ni comparte partidas, datos personales o identificadores de tu Carrera.','<article class="ct14-club-card"><label for="ct14-invite-message">Texto de invitación</label><textarea id="ct14-invite-message" rows="4" data-r14-invite readonly>'+esc(text)+'</textarea><p>'+(link?'El enlace solo funciona para quien pueda llegar a la misma instalación.':'Como estás jugando desde una copia local, envía también el ZIP ejecutable del juego.')+'</p>'+button('invite','','Copiar invitación')+'</article>');
}
function render(id,ctx,el){
 if(!['contracts','socios','third-kit','invite','build'].includes(id))return false;
 const x=getParams(ctx,el);
 const built=id==='contracts'?contracts(x):id==='socios'?socios(x):id==='third-kit'?kitPanel(x):id==='build'?stadiumPrecinct(x):invite();
 if(!built)return false;
 el.innerHTML=built;el.onclick=e=>{
  const b1542=e.target.closest('[data-ct1542]');
  if(b1542&&g.CT1542Core){
   const act=b1542.dataset.ct1542||'';
   let res=null;
   const clubName=x.w?.clubs?.[x.id]?.name||x.id, stadBase=x.w?.clubs?.[x.id]?.stadium||'Estadio del Club';
   if(act.startsWith('fac-upgrade:'))res=g.CT1542Core.FACILITIES_1542.startUpgrade(x.w,x.id,act.slice(12));
   else if(act.startsWith('spec-hire:')){const [,sid,tier]=act.split(':');res=g.CT1542Core.SPECIALISTS_1542.hireSpecialist(x.w,x.id,sid,Number(tier)||1);}
   else if(act.startsWith('spec-fire:'))res=g.CT1542Core.SPECIALISTS_1542.fireSpecialist(x.w,x.id,act.slice(10));
   else if(act.startsWith('naming-accept:'))res=g.CT1542Core.STADIUM_NAMING_1542.acceptOffer(x.w,x.id,act.slice(14),clubName,stadBase);
   else if(act==='naming-reject')res=g.CT1542Core.STADIUM_NAMING_1542.rejectOffers(x.w,x.id);
   else if(act==='naming-terminate')res=g.CT1542Core.STADIUM_NAMING_1542.terminateDeal(x.w,x.id);
   else if(act.startsWith('kit-launch:')){
    const tier=act.slice(11)||'estandar';
    const form=el.querySelector('[data-r14-kit-form]');
    const fd=form?Object.fromEntries(new FormData(form)):{};
    const design={base:fd.base||colors.onyx,accent:fd.accent||colors.mint,collar:fd.accent||colors.mint,pattern:fd.pattern||'sash'};
    res=g.CT1542Core.THIRD_KIT_1542.launch(x.w,x.id,design,tier,{});
   }
   else if(act==='kit-campaign')res=g.CT1542Core.THIRD_KIT_1542.campaign(x.w,x.id);
   else if(act==='kit-liquidate')res=g.CT1542Core.THIRD_KIT_1542.liquidate(x.w,x.id);
   if(res){
    try{g.document.querySelector('#host04')?.store147?.();}catch{}
    render(id,ctx,el);
    const outEl=el.querySelector('output');
    if(outEl)outEl.textContent=res.msg||'Decisión aplicada.';
    return;
   }
  }
  const b=e.target.closest('button');
  if(b&&b.closest('.ct152-ctr-card')){
   const card=b.closest('.ct152-ctr-card'), pid=card.dataset.c152Player, minW=+card.dataset.c152Min||100000, curW=+card.dataset.c152Cur||0;
   const wageIn=card.querySelector('[data-c152-wage-in]'), imp=card.querySelector('[data-c152-impact]'), msg=card.querySelector('[data-c152-msg]');
   const updateImpact=()=>{if(imp&&wageIn&&g.CT152){const wCents=Math.round((+wageIn.value||0)*100);const mo=+(card.querySelector('[data-c152-months][aria-pressed=true]')?.dataset.c152Months||24);const fp=g.CT152.financialPreview(x.s,{pid,newWage:wCents,months:mo,isRenewal:true});const expR=g.CT152.expectedRoleFor(x.s,pid,x.s.clubId);imp.innerHTML='<span>Rol esperado: <b>'+esc(g.CT152.ROLES[expR]?.label||expR)+'</b></span><span>Nómina/mes: <b>'+esc(x.money(fp.curPayroll))+' → '+esc(x.money(fp.newPayroll))+'</b> ('+(fp.deltaPayroll>=0?'+':'')+esc(x.money(fp.deltaPayroll))+')</span><span>Costo ('+fp.months+'m): <b>'+esc(x.money(fp.totalContractCost))+'</b></span><span class="ct152-pill is-xs" data-tone="'+fp.tone+'">'+esc(fp.status)+'</span>';}};
   if(b.dataset.c152Wage){if(wageIn)wageIn.value=String(Math.round(+b.dataset.c152Wage/100));updateImpact();return;}
   if(b.dataset.c152Months){for(const q of card.querySelectorAll('[data-c152-months]'))q.setAttribute('aria-pressed',String(q===b));return;}
   if(b.dataset.c152Role){for(const q of card.querySelectorAll('[data-c152-role]'))q.setAttribute('aria-pressed',String(q===b));return;}
   if(b.dataset.c152Clause){for(const q of card.querySelectorAll('[data-c152-clause]'))q.setAttribute('aria-pressed',String(q===b));return;}
   if('c152Submit' in b.dataset && g.CT152){
    const wCents=Math.max(1000,Math.round((+(wageIn?.value)||0)*100));
    const months=+(card.querySelector('[data-c152-months][aria-pressed=true]')?.dataset.c152Months||24);
    const role=card.querySelector('[data-c152-role][aria-pressed=true]')?.dataset.c152Role||'rotation';
    const mult=+(card.querySelector('[data-c152-clause][aria-pressed=true]')?.dataset.c152Clause||24);
    const res=g.CT152.negotiateContract(x.s,pid,{
     minWage:minW,wage:wCents,months,role,clause:wCents*mult,
     bonusAppearance:!!card.querySelector('[data-c152-bonus-app]')?.checked,
     bonusGoal:!!card.querySelector('[data-c152-bonus-goal]')?.checked,
     optionYear:!!card.querySelector('[data-c152-opt-year]')?.checked
    });
    if(msg){msg.textContent=res.msg;msg.dataset.ok=res.ok?'1':'0';}
    if(res.ok){
     try{g.document.querySelector('#host04')?.store147?.();}catch{}
    }else if(res.counter){
     if(wageIn)wageIn.value=String(Math.round(res.counter.wage/100));
     updateImpact();
     try{g.document.querySelector('#host04')?.store147?.();}catch{}
    }
    return;
   }
  }
  return action(el,x,e);
 };
 const output=el.querySelector('output'), launch=el.querySelector('[data-r14-kit-form]');
 const stateKey={contracts:['balanced','incentives','protect','release'],socios:['ticket','advertise','engage'],build:['build','precinct'],'third-kit':['launch','wear']}[id]??[];
 if(stateKey.some(k=>statusMemory.delete(k)))output.textContent='Decisión registrada.';
 if(launch){
  const repaint=()=>{const d=Object.fromEntries(new FormData(launch));const q=quoteThird(x.w,x.id,Number(d.units));const label=el.querySelector('[data-r14-kit-cost]');el.querySelector('[data-r14-kit-preview]').innerHTML=uniformSVG(d);
   label.textContent=q?'Incluye diseño: '+x.money(q.setup)+' · Coste total: '+x.money(q.cost)+' · Precio unitario: '+x.money(q.sale)+' · Para recuperar la inversión: '+fmt.format(q.breakEven)+' ventas'+(q.breakEven>q.units?' (más que el tiraje; no recupera el coste)':''):'Selecciona el tiraje.';};
  launch.oninput=repaint;launch.onsubmit=e=>e.preventDefault();repaint();
 }
 return true;
}
g.CT14Club={render,quoteThird,optionsThird,commitThird,sellThird,thirdKit,attendance};
})(globalThis);
