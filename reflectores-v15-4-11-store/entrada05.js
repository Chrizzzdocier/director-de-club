(function(){
'use strict';
const $=id=>document.getElementById(id),E=()=>globalThis.Comunidad05, C=globalThis.CTCatalog05;
const slot='ct.reflectores.demo.v14.7.comunidad', originalSlot='ct.reflectores.demo.v14.7.original', slotFor=s=>s?.original14?originalSlot:slot, legacySlots=['ct.reflectores.demo.v14.6.comunidad','ct.reflectores.demo.v14.5.comunidad','ct.reflectores.demo.v14.4.comunidad','ct.reflectores.demo.v14.3.comunidad','ct.reflectores.demo.v14.2.comunidad','ct.reflectores.demo.v14.1.comunidad','ct.reflectores.demo.v14.comunidad','ct.reflectores.demo.v13.1','ct.reflectores.demo.v13','ct.reflectores.demo.v12','ct.reflectores.demo.v11','ct.reflectores.demo.v10','ct.reflectores.demo.v9','ct.reflectores.demo.v8','ct.reflectores.demo.v7','ct.reflectores.demo.v6','ct.reflectores.demo.v51','ct.reflectores.demo.v5','ct.reflectores.demo.v4','ct.reflectores.demo'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rgb=x=>/^#[a-f\d]{6}$/i.test(x)?x:'#466c4d';
const step=(n,d)=>{try{globalThis.CT1512Diag?.step?.(n,d);}catch{}};
const ACTIVE='ct.reflectores.demo.v14.7.activa';
const saGet=k=>{try{return globalThis.CT1542Core?.STORAGE_ADAPTER?globalThis.CT1542Core.STORAGE_ADAPTER.get(k):saGet(k);}catch{return null;}};
const saSet=(k,v)=>{try{if(globalThis.CT1542Core?.STORAGE_ADAPTER)return globalThis.CT1542Core.STORAGE_ADAPTER.set(k,v);saSet(k,v);return true;}catch{return false;}};
const markActive=v=>{try{if(v)sessionStorage.setItem(ACTIVE,v);else sessionStorage.removeItem(ACTIVE);}catch{}};
const activeMark=()=>{try{return sessionStorage.getItem(ACTIVE);}catch{return null;}};
let universe='community',lg='ligamx',ident='documentada',picked=null, session=null, mount=null, timer=null,version=0,freeze=false;
function prefs14(){try{return saGet('ct.reflectores.v14.lang')==='en'?'en':'es';}catch{return 'es';}}
function notice(s){$('notice04').textContent=s;$('notice04').hidden=!s;}
function askChoice1513({title,body,primaryLabel,secondaryLabel,cancelLabel='Cancelar'}){
 return new Promise(resolve=>{
  const old=$('ct1513-modal');if(old)old.remove();
  const wrap=document.createElement('div');
  wrap.id='ct1513-modal';wrap.className='ct1513-modal-backdrop';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');
  wrap.innerHTML='<div class="ct1513-modal-card"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p><div class="ct1513-modal-actions">'
   +(primaryLabel?'<button type="button" class="is-primary" data-m1513="primary">'+esc(primaryLabel)+'</button>':'')
   +(secondaryLabel?'<button type="button" data-m1513="secondary">'+esc(secondaryLabel)+'</button>':'')
   +'<button type="button" class="is-cancel" data-m1513="cancel">'+esc(cancelLabel)+'</button></div></div>';
  const done=val=>{document.removeEventListener('keydown',onKey);wrap.remove();resolve(val);};
  const onKey=e=>{if(e.key==='Escape')done('cancel');};
  wrap.addEventListener('click',e=>{
   if(e.target===wrap){done('cancel');return;}
   const b=e.target.closest('[data-m1513]');if(b)done(b.dataset.m1513);
  });
  document.addEventListener('keydown',onKey);
  document.body.appendChild(wrap);
  const first=wrap.querySelector('[data-m1513]');if(first)try{first.focus();}catch{}
 });
}
const cached=(target=slot)=>{try{return saGet(target);}catch{return null;}};
const oldCopy=()=>{try{return legacySlots.map(k=>saGet(k)).find(Boolean)??null;}catch{return null;}};
function showContinue1512(){
 const box=$('portada');if(!box)return;
 let bar=$('continuar1512');
 const com=cached(),ori=cached(originalSlot);
 if(!com&&!ori){bar?.remove();return;}
 if(!bar){bar=document.createElement('div');bar.id='continuar1512';bar.className='ct1512-continue';box.insertBefore(bar,$('demo-start'));}
 bar.innerHTML=(com?'<button type="button" class="primary04" data-cont1512="community">Continuar carrera guardada <span aria-hidden="true">↗</span></button>':'')+(ori?'<button type="button" class="ct-picker-trigger" data-cont1512="original">Continuar universo original</button>':'');
 bar.querySelectorAll('[data-cont1512]').forEach(b=>b.onclick=()=>{step('continuar','boton visible de portada · '+b.dataset.cont1512);restore(b.dataset.cont1512==='original'?cached(originalSlot):cached());});
}
function resumeButtons(){showContinue1512();const exist=!!cached();$('resume04').hidden=!exist;$('download04').hidden=!exist;$('restore-previous').hidden=!oldCopy();$('restore-original-previous141').hidden=!(cached('ct.reflectores.demo.v14.4.original')||cached('ct.reflectores.demo.v14.3.original')||cached('ct.reflectores.demo.v14.2.original')||cached('ct.reflectores.demo.v14.1.original')||cached('ct.reflectores.demo.v14.original'));$('resume-original14').hidden=$('export-original14').hidden=!cached(originalSlot);}
function crest(c){return globalThis.CTCrest?globalThis.CTCrest.svg(c,'ct-club-crest'):'';}
const title=c=>ident==='documentada'?c.name:c.identity?.alias??c.name;
const byId=k=>C.clubs.find(c=>c.id===k);
const profile14=()=>lg==='ligamx'?'mx':'eng';
function lista(){
 document.querySelectorAll('[data-universe14]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.universe14===universe)));
 document.querySelectorAll('[data-liga]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.liga===lg)));
 document.querySelectorAll('[data-ident]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ident===ident)));
 if(universe==='original'){
  const clubs=E().originales(profile14());
  $('formato04').textContent=clubs.length+' clubes históricos del juego · plantillas procedurales nuevas.';
  $('clubes04').innerHTML=clubs.map((c,i)=>'<button type="button" data-club04="'+esc(c.id)+'" aria-pressed="'+(picked===c.id)+'"><b class="r14-initials" style="--hue14:'+((i*43+18)%360)+'">'+esc(c.abbr||c.name.slice(0,3))+'</b><span>'+esc(c.name)+'<small>Universo original</small></span></button>').join('');
  return;
 }
 const worldNote=(C.worldLeagues||[]).length?' · Mundo (Champions/mercado): '+C.worldLeagues.map(w=>w.name).join(', '):'';$('formato04').textContent=(lg==='ligamx'?'18 clubes · 17 jornadas por torneo y Liguilla directa (8 clasificados), ascenso y descenso.':'20 clubes · 38 jornadas ida y vuelta, ascenso y descenso.')+worldNote;
 $('clubes04').innerHTML=C.clubs.filter(c=>c.leagueId===lg).map(c=>'<button type="button" data-club04="'+esc(c.id)+'" aria-pressed="'+(picked===c.id)+'"'+(picked===c.id?' class="selected"':'')+'>'+crest(c)+'<span>'+esc(title(c))+'<small>'+esc(c.identity?.city)+' · '+Banda147.tier(c)+'</small></span></button>').join('');
}
function dossier(id,jump=true){
 if(universe==='original'){
  const c=E().originales(profile14()).find(x=>x.id===id); if(!c)return;
  picked=id;lista();
  $('ficha04').innerHTML='<article class="ficha" tabindex="-1"><header class="ficha-head"><h3>'+esc(c.name)+'</h3><button type="button" id="start04" class="primary04">Iniciar Carrera</button></header><p>Dirige este club en el universo original. Tu nueva plantilla queda guardada al iniciar.</p></article>';
  $('start04').onclick=()=>create(id);if(jump)$('ficha04').firstElementChild.focus();return;
 }
 const c=byId(id);if(!c||c.leagueId!==lg)return;
 picked=id;lista();step('elegir_club',id);
 const reviewed=c.players.filter(p=>p.review05?.sources?.length).length;
 $('ficha04').innerHTML='<article class="ficha" tabindex="-1"><header class="ficha-head">'+crest(c)+'<h3>'+esc(title(c))+'</h3><button type="button" id="start04" class="primary04">Iniciar Carrera</button></header><p>'+esc(c.identity?.city)+' · '+Banda147.tier(c)+' · '+c.players.length+' futbolistas · '+reviewed+' revisiones individuales de esta entrega</p><details><summary>Consultar plantilla y procedencia</summary><div class="roster">'+c.players.map(p=>{
  const a=p.scoutingProfile05??{},q=p.review05,refs=q?.sources??[];
  return '<details><summary>'+esc(p.shirtNumber??'')+' '+esc(p.name)+' · '+esc(p.position)+' · '+p.rating+' OVR</summary><p>'+(Number.isInteger(p.ageAtCutoff)?p.ageAtCutoff+' años al corte':p.ageEstimate+' años en la simulación; edad no verificada')+'.</p><p>OVR estimado ('+(p.ratingConfidence==='medium'?'confianza media':'confianza baja')+'). Alternativas: '+esc(p.secondaryPositions.join(', ')||'ninguna')+'.</p><p>'+esc(a.style)+' · Fortaleza: '+esc(a.strength)+' · Límite: '+esc(a.weakness)+'</p><p>'+esc(q?.note??(p.positionDerivation==='simulated-line-allocation'?'Posición específica inferida para la simulación.':'Consulta el dossier para distinguir puesto publicado y puesto de juego.'))+'</p>'+(refs.length?'<ul>'+refs.map(s=>'<li><a target="_blank" rel="noopener noreferrer" href="'+esc(s.url)+'">'+esc(s.note??'Enlace')+'</a></li>').join('')+'</ul>':'')+'</details>';
 }).join('')+'</div></details></article>';
 $('start04').onclick=()=>create(id);
 if(jump){$('ficha04').firstElementChild.focus({preventScroll:true});$('ficha04').scrollIntoView({block:'start'});}
}
async function save(s=session){
 if(!s)return false;
 if(timer){clearTimeout(timer);timer=null;}
 const t=++version;
 try{
  let z=await E().guardarCompacto(s);
  if(t!==version)return false;
  try{
   saSet(slotFor(s.state),z);resumeButtons();step('guardar','ok · '+Math.round(z.length/1024)+' KB guardados');
  }catch(qe){
   const isQuota=qe&&(qe.name==='QuotaExceededError'||qe.code===22||/quota/i.test(String(qe.message||'')));
   if(isQuota&&E().podarEmergencia){
    const pruned={...s,state:E().podarEmergencia(s.state)};
    z=await E().guardarCompacto(pruned);
    if(t!==version)return false;
    saSet(slotFor(s.state),z);resumeButtons();
    step('guardar','ok tras compactación de emergencia · '+Math.round(z.length/1024)+' KB');
   }else{
    throw qe;
   }
  }
  if($('notice04').dataset.save==='1'){delete $('notice04').dataset.save;notice('');}
  return true;
 }catch(e){
  const isQuota=e&&(e.name==='QuotaExceededError'||e.code===22||/quota/i.test(String(e.message||'')));
  if(t===version){
   $('notice04').dataset.save='1';
   notice(isQuota?'Almacenamiento del navegador lleno: tu partida sigue activa en memoria, pero usa "Exportar respaldo" para no perder el avance.':'No se guardó en este navegador. Usa Exportar respaldo.');
   step('guardar','FALLO · '+(e?.name??'')+' '+(e?.message??e));
  }
  return false;
 }
}
function auto(){if(!timer)timer=setTimeout(function idle(){if(document.querySelector('#cmp42-pitch[data-playback],#host04[data-est-goal],#host04[data-screen63=match]:not([data-half27]):not([data-est-paused=true])')){timer=setTimeout(idle,500);return;}save();},1800);}
function open(s){
 document.documentElement.lang=prefs14()==='en'?'en':'es-MX';
 if(s?.state&&!s.state.original14&&s.state.namePack?.pack&&globalThis.CTNamePack){try{globalThis.CTNamePack.applyPackToCatalog(C,s.state.namePack.pack);globalThis.CTNamePack.applyPackToState(s.state,s.state.namePack.pack);}catch{}}
 $('lanzador').hidden=true;$('wrapped04').hidden=false;$('career-style').media='all';$('wrapped04').dataset.universe14=s.state.original14?'original':'community';
 document.body.classList.add('ux64-body','uk04');
 try{
  session=s;
  step('abrir_carrera','montando');
  mount=E().montar($('host04'),prefs14(),s,{r14:true,r141:true,onChange:v=>{
   if(!v?.state)return;
   const prev=session;
   const important=prev?.state?.date!==v.state.date||prev?.state?.results?.length!==v.state.results.length||
    prev?.archive?.press?.responses!==v.archive?.press?.responses;
   session=v;
   // A finished official date or an explicitly chosen statement is saved
   // immediately. Mid-match refreshes keep the original debounce.
   if(important||v.checkpoint145||v.day?.actions?.at(-1)?.[0]==='order145')void save(v);else auto();
  },onExit:v=>{if(v?.state)session=v;home();}});
  markActive(s.state.original14?'original':'community');
  globalThis.CT1512Diag?.armGuard?.(1400);
  step('sede','carrera abierta');
  save();window.scrollTo(0,0);
 }catch(e){
  teardown();
  notice('No se pudo abrir Carrera: '+e.message);
  step('sede','FALLO al abrir · '+(e?.message??e));
  globalThis.CT1512Diag?.report?.('abrir carrera',e);
 }
}
function teardown(){
 mount?.unmount?.();mount=null;
 const host=$('host04');host.replaceChildren();host.className='ux63-shell ux64-shell';
 for(const k of Object.keys(host.dataset))delete host.dataset[k];
 $('wrapped04').hidden=true;$('lanzador').hidden=false;$('career-style').media='not all';
 document.body.classList.remove('ux64-body','uk04');window.scrollTo(0,0);
}
async function home(){
 if(freeze)return;freeze=true;
 try{
  const final=mount?.snapshot?.();if(final?.state)session=final;
  teardown();markActive(null);step('volver_portada','salida voluntaria');
  await save();resumeButtons();showContinue1512();
 }finally{freeze=false;}
}
let creating=0;
async function create(id){
 if(Date.now()-creating<1200){step('iniciar_carrera','toque repetido ignorado');return;}
 step('iniciar_carrera',id);
 const targetSlot=universe==='original'?originalSlot:slot;
 if(cached(targetSlot)){
  const clubName=universe==='original'?(E().originales(profile14()).find(x=>x.id===id)?.name??id):(byId(id)?title(byId(id)):id);
  const ans=await askChoice1513({
   title:'Ya tienes una partida guardada',
   body:'Puedes empezar una carrera nueva con '+clubName+' o continuar donde te quedaste.',
   primaryLabel:'Empezar nueva con '+clubName,
   secondaryLabel:'Continuar mi partida guardada'
  });
  if(ans==='secondary'){await restore(cached(targetSlot));return;}
  if(ans!=='primary'){step('iniciar_carrera','cancelado por usuario');return;}
 }
 try{
  creating=Date.now();globalThis.__ct1545NewCareer=true;
  const seed=crypto.getRandomValues(new Uint32Array(1))[0];notice('');open(universe==='original'?E().crearOriginal(profile14(),id,seed):E().crear(C,id,{seed,identity:ident,season14:true}));
 }catch(e){creating=0;notice('No se pudo crear la Carrera: '+e.message);step('iniciar_carrera','FALLO · '+(e?.message??e));globalThis.CT1512Diag?.report?.('iniciar carrera',e);}
}
async function restore(raw,replace=false){
 if(!raw||freeze)return;
 freeze=true;
 try{
  if(raw.length>20_000_000)throw Error('El archivo supera el límite de respaldo.');
  const v=await E().recuperarCompacto(raw);
  if(replace&&cached(slotFor(v.state))){
   const ans=await askChoice1513({title:'Reemplazar partida guardada',body:'¿Quieres cargar esta copia de respaldo? Los guardados de versiones anteriores no se tocarán.',primaryLabel:'Sí, cargar copia'});
   if(ans!=='primary')return;
  }
  notice('');step('continuar','abriendo respaldo guardado');open(v);
 }catch(e){notice('No se abrió el respaldo: '+e.message);}
 finally{freeze=false;}
}
function download(raw){
 if(!raw)return;
 const packed=raw.startsWith('CT05-GZIP:'), ref=URL.createObjectURL(new Blob([raw],{type:packed?'text/plain':'application/json'}));
 const a=document.createElement('a');a.href=ref;a.download='CanchaDeTinta-R15.4.11.'+(packed?'ct05':'json');a.click();setTimeout(()=>URL.revokeObjectURL(ref),1000);
}
Object.defineProperty(window.EstadioDemo,'session',{get:()=>mount?.snapshot?.()??session});
globalThis.CT14Entrada={portada:home,exportar:()=> $('export04').click(),restaurarBaseOriginal:()=>{
 const NP=globalThis.CTNamePack;
 if(!NP)return false;
 const cur=mount?.snapshot?.()??session;
 try{
  NP.revertCatalog(C);
  if(cur?.state&&!cur.state.original14){
   NP.applyPackToState(cur.state,null,{revert:true,clearPack:true});
   delete cur.state.namePack;
   teardown();open(cur);
  } else { lista(); }
  return true;
 }catch(e){notice('No se pudo restaurar la base de datos: '+(e?.message??e));return false;}
},aplicarPaquete:(pack,isStandard)=>{
 const NP=globalThis.CTNamePack;
 if(!NP||!pack)return false;
 const cur=mount?.snapshot?.()??session;
 try{
  if(isStandard){NP.revertCatalog(C);NP.applyPackToCatalog(C,pack);}
  else{NP.applyPackToCatalog(C,pack);}
  if(cur?.state&&!cur.state.original14){
   if(isStandard){NP.applyPackToState(cur.state,pack,{revert:true,clearPack:true});NP.applyPackToState(cur.state,pack);delete cur.state.namePack;}
   else{NP.applyPackToState(cur.state,pack);cur.state.namePack={id:pack.meta?.id||'custom',name:pack.meta?.name||'Local',pack};}
   teardown();open(cur);
  } else { lista(); }
  return true;
 }catch(e){notice('No se pudo aplicar el paquete: '+(e?.message??e));return false;}
},idioma:lang=>{
 if(!['es','en'].includes(lang)||freeze)return false;
 try{saSet('ct.reflectores.v14.lang',lang);}catch{return false;}
 const state=mount?.snapshot?.()??session;
 if(state){teardown();open(state);}else document.documentElement.lang=lang==='en'?'en':'es-MX';
 return true;
}};
function init(){
 const invited=new URLSearchParams(location.search).get('desafio');
 if(invited&&C?.clubs.some(c=>c.id===invited)){
  const club=C.clubs.find(c=>c.id===invited);
  lg=club.leagueId;
  queueMicrotask(()=>{$('elegir-r5').click();dossier(invited,false);});
 }
 if(!C||!E()){notice('Faltan archivos. Extrae el ZIP completo antes de abrir ABRIR.html.');return;}
 lista();resumeButtons();
 const showPicker=v=>{
  $('seleccion').hidden=!v;$('elegir-r5').setAttribute('aria-expanded',String(v));
  $('lanzador').classList.toggle('est-picking',v);
  if(v){$('escoger-title').tabIndex=-1;$('escoger-title').focus({preventScroll:true});}
  else $('elegir-r5').focus({preventScroll:true});
  window.scrollTo(0,0);
 };
 $('elegir-r5').onclick=()=>{step('selector','abierto');showPicker(true);};
 $('volver-r5').onclick=()=>{step('portada','desde selector');showPicker(false);};
 $('restore-previous').onclick=()=>restore(oldCopy(),true);
 $('restore-original-previous141').onclick=()=>restore((cached('ct.reflectores.demo.v14.4.original')||cached('ct.reflectores.demo.v14.3.original')||cached('ct.reflectores.demo.v14.2.original')||cached('ct.reflectores.demo.v14.1.original')||cached('ct.reflectores.demo.v14.original')),true);
 let enterBusy=0,touchFallbackTimer=null;
 const resetStartBtn=()=>{const b=$('demo-start');if(b){b.removeAttribute('aria-busy');b.innerHTML='Entrar a la sede <span aria-hidden="true">↗</span>';}globalThis.__ct1513Status?.('',false);};
 const enter1513=async ev=>{
  if(touchFallbackTimer){clearTimeout(touchFallbackTimer);touchFallbackTimer=null;}
  if(Date.now()-enterBusy<400)return;
  enterBusy=Date.now();
  try{
   resetStartBtn();
   step('entrar','Entrar a la sede · '+(ev?.type??'auto'));
   const defClub=(C?.clubs||[]).find(c=>c.leagueId===lg)||C?.clubs?.[0];
   if(!defClub)throw new Error('No hay clubes disponibles en el catálogo.');
   const defName=title(defClub);
   if(cached()){
    const ans=await askChoice1513({
     title:'Ya tienes una partida guardada',
     body:'Elige si quieres continuar tu carrera donde te quedaste o empezar una nueva con '+defName+'.',
     primaryLabel:'Continuar mi partida',
     secondaryLabel:'Empezar nueva ('+defName+')'
    });
    if(ans==='primary'){await restore(cached());return;}
    if(ans!=='secondary'){step('entrar','cancelado por usuario');return;}
   }
   notice('');
   open(E().crear(C,defClub.id,{seed:2703,identity:'documentada',season14:true}));
  }catch(e){
   try{$('lanzador').hidden=false;$('wrapped04').hidden=true;}catch{}
   notice('No se pudo entrar a la sede: '+(e?.message??e));
   globalThis.__ct1513Status?.('No se pudo entrar a la sede: '+(e?.message??e),true);
   globalThis.CT1511Diag?.report?.('Entrar a la sede',e);
  }
 };
 globalThis.__ct1513Enter=enter1513;
 $('demo-start').onclick=enter1513;
 /* R15.3: el click rapido (touch-action:manipulation) es primario; touchend solo actua como respaldo si un visor iOS suprime el click sintetico tras 320 ms. */
 $('demo-start').addEventListener('touchstart',ev=>{const t=ev.changedTouches&&ev.changedTouches[0];enter1513.sx=t?t.clientX:0;enter1513.sy=t?t.clientY:0;},{passive:true});
 $('demo-start').addEventListener('touchend',ev=>{
  if(ev.changedTouches&&ev.changedTouches.length>1)return;
  const t=ev.changedTouches&&ev.changedTouches[0];
  if(t){const el=document.elementFromPoint(t.clientX,t.clientY);if(el&&!$('demo-start').contains(el))return;if(Math.hypot(t.clientX-(enter1513.sx||0),t.clientY-(enter1513.sy||0))>18)return;}
  const stamp=enterBusy;
  if(touchFallbackTimer)clearTimeout(touchFallbackTimer);
  touchFallbackTimer=setTimeout(()=>{touchFallbackTimer=null;if(enterBusy===stamp&&!$('lanzador').hidden)enter1513({type:'touchend-fallback'});},320);
 },{passive:true});
 document.querySelectorAll('[data-universe14]').forEach(b=>b.onclick=()=>{universe=b.dataset.universe14;picked=null;lista();$('ficha04').replaceChildren();});
 $('resume-original14').onclick=()=>restore(cached(originalSlot));
 $('export-original14').onclick=()=>download(cached(originalSlot));
 document.querySelectorAll('[data-liga]').forEach(b=>b.onclick=()=>{lg=b.dataset.liga;picked=null;step('liga',lg);lista();$('ficha04').replaceChildren();});
 document.querySelectorAll('[data-ident]').forEach(b=>b.onclick=()=>{ident=b.dataset.ident;lista();if(picked)dossier(picked,false);});
 $('clubes04').onclick=e=>{const b=e.target.closest('[data-club04]');if(b)dossier(b.dataset.club04);};
 $('home04').onclick=home;$('resume04').onclick=()=>restore(cached());$('download04').onclick=()=>download(cached());
 $('export04').onclick=async()=>{try{download(await E().guardarCompacto(mount?.snapshot?.()??session));}catch(e){notice('No se pudo exportar: '+e.message);}};
 $('restore04').onchange=async e=>{
  try{const f=e.target.files?.[0];if(f?.size>20000000)throw Error('El respaldo supera el límite.');if(f)await restore(await f.text(),true);}
  catch(err){notice(err.message);}finally{e.target.value='';}
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&mount){save(mount.snapshot()).catch(()=>{});}});
 $('ficha04').addEventListener('toggle',e=>{const d=e.target;if(d&&d.tagName==='DETAILS'&&d.open)step(d.parentElement?.classList.contains('roster')?'expandir_jugador':'expandir_plantilla',(d.querySelector('summary')?.textContent??'').trim().slice(0,50));},true);
 showContinue1512();
}
async function autoResume1512(){
 const mark=activeMark();if(!mark)return;
 const raw=mark==='original'?cached(originalSlot):cached();
 if(!raw){markActive(null);return;}
 step('reanudar','la carrera seguia abierta antes de recargar · '+mark);
 await restore(raw);
 if($('wrapped04').hidden){step('reanudar','no se pudo reanudar');markActive(null);}
}
try{init();globalThis.CT1511Diag&&(globalThis.CT1511Diag.entradaLista=true);autoResume1512().then(()=>{if(globalThis.__ctWantStart&&!$('lanzador').hidden){globalThis.__ctWantStart=false;globalThis.__ct1513Enter?.({type:'queued-start'});}}).catch(e=>{step('reanudar','FALLO · '+(e?.message??e));if(globalThis.__ctWantStart&&!$('lanzador').hidden){globalThis.__ctWantStart=false;globalThis.__ct1513Enter?.({type:'queued-start'});}});}catch(e){notice('No se pudo preparar la portada: '+(e?.message??e));globalThis.CT1511Diag?.report?.('arranque de portada',e);}
})();
