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
function sellThird(w,id,{fixture,points,stars=0,post}){
 const c=club(w,id), d=c?.thirdR14, f=w.finance78?.clubs?.[id];
 if(!d||!f||!int(d.stock,1,6000)||!token(fixture)||d.lastFixture===fixture)return 0;
 const key='kit14:sale:'+fixture+':'+id;
 if(w.economy?.events?.some(e=>e.id===key))return 0;
 const demand=num(.10+(f.fans-50)*.004+num(points,0,3)*.019+num(stars,0,4)*.011+(c.campaign?.end>w.day?c.campaign.lift*.7:0)+(hash(w.seed+'/'+fixture+'/'+id)-.5)*.23,0,.48);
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
 const ticket=c.ticket===-1?.85:c.ticket===1?1.15:1;
 // Design attendance, not a claim about a real crowd. Use the price-free demand
 // multiplier of the financial model. Neutral venues have a different split.
 return Math.round(capacity*num(.67*chargedGate/(baseGate*ticket),0,1));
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
 return join('Socios y afición','Grada y comunidad','Decide el precio de entrada o impulsa una campaña en tu ciudad.',
  '<div class="ct14-club-stats">'+info('Apoyo de la afición',Number.isFinite(fan)?fmt.format(fan)+'/100':'—','Es un índice, no un recuento de socios.')+info('Asistencia simulada',ownReport?fmt.format(ownReport.attendance):'Sin dato',ownReport?ownReport.date:'No hay un último partido local con asistencia calculada.')+info('Última taquilla',gate?money(gate.amount):'Sin ingreso registrado',gate?date(gate.day):'Se concilia con caja al cerrar la jornada.')+'</div>'+
  '<article class="ct14-club-card"><h3>Precio de la entrada</h3><p>Popular reduce el precio; Alta puede reducir la demanda. El efecto se calcula al jugar en casa.</p><div class="ct14-club-actions">'+[[-1,'Popular'],[0,'Normal'],[1,'Alta']].map(([n,label])=>button('ticket',n,label,'aria-pressed="'+(n===c.ticket)+'"')).join('')+
  '</div></article><article class="ct14-club-card"><h3>Campaña local</h3><p>'+(active?'Activa hasta '+esc(date(c.campaign.end)):'Inversión inicial: '+esc(money(c.market.adPrice))+' · 56 días. Sin retorno garantizado.')+'</p>'+(active?'':button('advertise','', 'Lanzar campaña'))+'</article>');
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
 return join('Contratos','Despacho deportivo','Revisa los vencimientos y elige qué estructura salarial ofrecer.',
  '<div class="ct14-club-stats">'+info('Plantilla con ficha',String(v.own.length))+info('Vencen en 180 días',String(v.own.filter(p=>Number.isFinite(p.endDay)&&p.endDay-v.day<=180).length))+info('Nómina mensual',money(v.finance78?.payroll))+'</div><div class="ct14-club-rows">'+
  v.own.slice().sort((a,b)=>(a.endDay??Number.MAX_SAFE_INTEGER)-(b.endDay??Number.MAX_SAFE_INTEGER)||a.name.localeCompare(b.name)).map(p=>{const condition=s.condition?.[p.id], end=date(p.endDay), ext18=extensionDay(w,18), ext24=extensionDay(w,24), b18=p.endDay>=ext18?'disabled title="No ampliaría el contrato actual"':'', b24=p.endDay>=ext24?'disabled title="No ampliaría el contrato actual"':'', meta=esc(pnames[p.role]??p.role)+' · '+esc(p.ovr)+' OVR · '+pct(condition);return '<details><summary><span><strong>'+esc(p.name)+'</strong><small>'+meta+'</small></span><span><b>'+esc(money(p.wage))+'/mes</b><small>Hasta '+esc(end)+'</small></span></summary><section><p>La renovación entra en vigor al aceptar. El club revisa la caja y los compromisos futuros.</p><dl><div><dt>Salario base solicitado</dt><dd>'+esc(money(p.minWage))+'</dd></div><div><dt>Cláusula vigente</dt><dd>'+(p.terms79?.clause?esc(money(p.terms79.clause)):'Sin cláusula registrada')+'</dd></div></dl><div class="ct14-club-actions">'+button('balanced',p.id,'Equilibrado · 18 meses',b18)+button('incentives',p.id,'Más primas · 18 meses',b18)+button('protect',p.id,'Proteger · 24 meses',b24)+(b24?'<p>El plazo vigente ya supera el que ofrecen estos planes.</p>':'')+'</div><details><summary>Terminar contrato</summary><p>Se aplicará la compensación vigente si la operación es válida.</p><label><input type="checkbox" data-r14-release> Acepto que se calcule y cobre la compensación.</label>'+button('release',p.id,'Confirmar terminación')+'</details></section></details>';}).join('')+'</div>');
}
function invite(){
 let link='';try{const u=new URL(g.location.href);if(['http:','https:'].includes(u.protocol)&&!u.hostname.endsWith('.invalid')){u.search='';u.hash='';u.username='';u.password='';link=u.href;}}catch{}
 const text=link?'Prueba Cancha de Tinta: '+link:'Prueba Cancha de Tinta. Extrae el ZIP del juego y abre ABRIR.html. Empieza tu carrera con el club que elijas.';
 return join('Invitar a un amigo','Comparte el juego','No envía mensajes ni comparte partidas, datos personales o identificadores de tu Carrera.','<article class="ct14-club-card"><label for="ct14-invite-message">Texto de invitación</label><textarea id="ct14-invite-message" rows="4" data-r14-invite readonly>'+esc(text)+'</textarea><p>'+(link?'El enlace solo funciona para quien pueda llegar a la misma instalación.':'Como estás jugando desde una copia local, envía también el ZIP ejecutable del juego.')+'</p>'+button('invite','','Copiar invitación')+'</article>');
}
function render(id,ctx,el){
 if(!['contracts','socios','third-kit','invite'].includes(id))return false;
 const x=getParams(ctx,el);
 const built=id==='contracts'?contracts(x):id==='socios'?socios(x):id==='third-kit'?kitPanel(x):invite();
 if(!built)return false;
 el.innerHTML=built;el.onclick=e=>action(el,x,e);
 const output=el.querySelector('output'), launch=el.querySelector('[data-r14-kit-form]');
 const stateKey={contracts:['balanced','incentives','protect','release'],socios:['ticket','advertise'],'third-kit':['launch','wear']}[id]??[];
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
