(function(){
'use strict';
const $=id=>document.getElementById(id),E=()=>globalThis.Comunidad05, C=globalThis.CTCatalog05;
const slot='ct.reflectores.demo.v14.1.comunidad', originalSlot='ct.reflectores.demo.v14.1.original', slotFor=s=>s?.original14?originalSlot:slot, legacySlots=['ct.reflectores.demo.v14.comunidad','ct.reflectores.demo.v13.1','ct.reflectores.demo.v13','ct.reflectores.demo.v12','ct.reflectores.demo.v11','ct.reflectores.demo.v10','ct.reflectores.demo.v9','ct.reflectores.demo.v8','ct.reflectores.demo.v7','ct.reflectores.demo.v6','ct.reflectores.demo.v51','ct.reflectores.demo.v5','ct.reflectores.demo.v4','ct.reflectores.demo'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rgb=x=>/^#[a-f\d]{6}$/i.test(x)?x:'#466c4d';
let universe='community',lg='ligamx',ident='documentada',picked=null, session=null, mount=null, timer=null,version=0,freeze=false;
function prefs14(){try{return localStorage.getItem('ct.reflectores.v14.lang')==='en'?'en':'es';}catch{return 'es';}}
function notice(s){$('notice04').textContent=s;$('notice04').hidden=!s;}
const cached=(target=slot)=>{try{return localStorage.getItem(target);}catch{return null;}};
const oldCopy=()=>{try{return legacySlots.map(k=>localStorage.getItem(k)).find(Boolean)??null;}catch{return null;}};
function resumeButtons(){const exist=!!cached();$('resume04').hidden=!exist;$('download04').hidden=!exist;$('restore-previous').hidden=!oldCopy();$('restore-original-previous141').hidden=!cached('ct.reflectores.demo.v14.original');$('resume-original14').hidden=$('export-original14').hidden=!cached(originalSlot);}
function crest(c){const x=c.identity?.crest,k=c.identity?.colors;return x?'<svg aria-hidden="true" viewBox="'+esc(x.viewBox)+'"><path d="'+esc(x.framePath)+'" fill="'+rgb(k.home)+'"/><path d="'+esc(x.motifPath)+'" fill="none" stroke="'+rgb(k.away)+'" stroke-width="2.5" stroke-linecap="round"/></svg>':'';}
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
  $('clubes04').innerHTML=clubs.map((c,i)=>'<button data-club04="'+esc(c.id)+'" aria-pressed="'+(picked===c.id)+'"><b class="r14-initials" style="--hue14:'+((i*43+18)%360)+'">'+esc(c.abbr||c.name.slice(0,3))+'</b><span>'+esc(c.name)+'<small>Universo original</small></span></button>').join('');
  return;
 }
 $('formato04').textContent=lg==='ligamx'?'18 clubes · 17 jornadas por torneo y liguillas.':'20 clubes · 38 jornadas, ida y vuelta.';
 $('clubes04').innerHTML=C.clubs.filter(c=>c.leagueId===lg).map(c=>'<button data-club04="'+esc(c.id)+'" aria-pressed="'+(picked===c.id)+'"'+(picked===c.id?' class="selected"':'')+'>'+crest(c)+'<span>'+esc(title(c))+'<small>'+esc(c.identity?.city)+'</small></span></button>').join('');
}
function dossier(id,jump=true){
 if(universe==='original'){
  const c=E().originales(profile14()).find(x=>x.id===id); if(!c)return;
  picked=id;lista();
  $('ficha04').innerHTML='<article class="ficha" tabindex="-1"><header class="ficha-head"><h3>'+esc(c.name)+'</h3><button id="start04" class="primary04">Iniciar Carrera</button></header><p>Dirige este club en el universo original. Tu nueva plantilla queda guardada al iniciar.</p></article>';
  $('start04').onclick=()=>create(id);if(jump)$('ficha04').firstElementChild.focus();return;
 }
 const c=byId(id);if(!c||c.leagueId!==lg)return;
 picked=id;lista();
 const reviewed=c.players.filter(p=>p.review05?.sources?.length).length;
 $('ficha04').innerHTML='<article class="ficha" tabindex="-1"><header class="ficha-head">'+crest(c)+'<h3>'+esc(title(c))+'</h3><button id="start04" class="primary04">Iniciar Carrera</button></header><p>'+esc(c.identity?.city)+' · '+c.players.length+' futbolistas · '+reviewed+' revisiones individuales de esta entrega</p><details><summary>Consultar plantilla y procedencia</summary><div class="roster">'+c.players.map(p=>{
  const a=p.scoutingProfile05??{},q=p.review05,refs=q?.sources??[];
  return '<details><summary>'+esc(p.shirtNumber??'')+' '+esc(p.name)+' · '+esc(p.position)+' · '+p.rating+' OVR</summary><p>'+(Number.isInteger(p.ageAtCutoff)?p.ageAtCutoff+' años al corte':p.ageEstimate+' años en la simulación; edad no verificada')+'.</p><p>OVR estimado ('+(p.ratingConfidence==='medium'?'confianza media':'confianza baja')+'). Alternativas: '+esc(p.secondaryPositions.join(', ')||'ninguna')+'.</p><p>'+esc(a.style)+' · Fortaleza: '+esc(a.strength)+' · Límite: '+esc(a.weakness)+'</p><p>'+esc(q?.note??(p.positionDerivation==='simulated-line-allocation'?'Posición específica inferida para la simulación.':'Consulta el dossier para distinguir puesto publicado y puesto de juego.'))+'</p>'+(refs.length?'<ul>'+refs.map(s=>'<li><a rel="noopener noreferrer" href="'+esc(s.url)+'">'+esc(s.note??'Fuente')+'</a></li>').join('')+'</ul>':'')+'</details>';
 }).join('')+'</div></details></article>';
 $('start04').onclick=()=>create(id);
 if(jump){$('ficha04').firstElementChild.focus({preventScroll:true});$('ficha04').scrollIntoView({block:'start'});}
}
async function save(s=session){
 if(!s)return false;
 if(timer){clearTimeout(timer);timer=null;}
 const t=++version;
 try{
  const z=await E().guardarCompacto(s);
  if(t!==version)return false;
  localStorage.setItem(slotFor(s.state),z);resumeButtons();
  if($('notice04').dataset.save==='1'){delete $('notice04').dataset.save;notice('');}
  return true;
 }catch(e){
  if(t===version){$('notice04').dataset.save='1';notice('No se guardó en este navegador. Usa Exportar respaldo.');}
  return false;
 }
}
function auto(){if(!timer)timer=setTimeout(function idle(){if(document.querySelector('#cmp42-pitch[data-playback]')){timer=setTimeout(idle,500);return;}save();},1800);}
function open(s){
 document.documentElement.lang=prefs14()==='en'?'en':'es-MX';
 $('lanzador').hidden=true;$('wrapped04').hidden=false;$('career-style').media='all';$('wrapped04').dataset.universe14=s.state.original14?'original':'community';
 document.body.classList.add('ux64-body','uk04');
 try{
  session=s;
  mount=E().montar($('host04'),prefs14(),s,{r14:true,r141:true,onChange:v=>{
   if(!v?.state)return;
   const prev=session;
   const important=prev?.state?.date!==v.state.date||prev?.state?.results?.length!==v.state.results.length||
    prev?.archive?.press?.responses!==v.archive?.press?.responses;
   session=v;
   // A finished official date or an explicitly chosen statement is saved
   // immediately. Mid-match refreshes keep the original debounce.
   if(important)void save(v);else auto();
  },onExit:v=>{if(v?.state)session=v;home();}});
  save();window.scrollTo(0,0);
 }catch(e){
  teardown();
  notice('No se pudo abrir Carrera: '+e.message);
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
  teardown();await save();resumeButtons();
 }finally{freeze=false;}
}
function create(id){
 if(cached(universe==='original'?originalSlot:slot)&&!confirm('¿Reemplazar esta partida de R14.1? Exporta primero un respaldo si quieres conservarla.'))return;
 try{
  const seed=crypto.getRandomValues(new Uint32Array(1))[0];notice('');open(universe==='original'?E().crearOriginal(profile14(),id,seed):E().crear(C,id,{seed,identity:ident,season14:true}));
 }catch(e){notice('No se pudo crear la Carrera: '+e.message);}
}
async function restore(raw,replace=false){
 if(!raw||freeze)return;
 freeze=true;
 try{
  if(raw.length>20_000_000)throw Error('El archivo supera el límite de respaldo.');
  const v=await E().recuperarCompacto(raw);
  if(replace&&cached(slotFor(v.state))&&!confirm('¿Reemplazar la partida de R14 con esta copia? Los guardados anteriores no se tocarán.'))return;
  notice('');open(v);
 }catch(e){notice('No se abrió el respaldo: '+e.message);}
 finally{freeze=false;}
}
function download(raw){
 if(!raw)return;
 const packed=raw.startsWith('CT05-GZIP:'), ref=URL.createObjectURL(new Blob([raw],{type:packed?'text/plain':'application/json'}));
 const a=document.createElement('a');a.href=ref;a.download='CanchaDeTinta-R14.1.'+(packed?'ct05':'json');a.click();setTimeout(()=>URL.revokeObjectURL(ref),1000);
}
Object.defineProperty(window.EstadioDemo,'session',{get:()=>mount?.snapshot?.()??session});
globalThis.CT14Entrada={portada:home,exportar:()=> $('export04').click(),idioma:lang=>{
 if(!['es','en'].includes(lang)||freeze)return false;
 try{localStorage.setItem('ct.reflectores.v14.lang',lang);}catch{return false;}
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
 $('elegir-r5').onclick=()=>showPicker(true);
 $('volver-r5').onclick=()=>showPicker(false);
 $('restore-previous').onclick=()=>restore(oldCopy(),true);
 $('restore-original-previous141').onclick=()=>restore(cached('ct.reflectores.demo.v14.original'),true);
 $('demo-start').onclick=()=>{if(cached()&&!confirm('¿Empezar otra partida R14.1? Exporta antes el respaldo si la quieres conservar.'))return;notice('');open(E().crear(C,'ligamx-santos-laguna',{seed:2703,identity:'documentada',season14:true}));};
 document.querySelectorAll('[data-universe14]').forEach(b=>b.onclick=()=>{universe=b.dataset.universe14;picked=null;lista();$('ficha04').replaceChildren();});
 $('resume-original14').onclick=()=>restore(cached(originalSlot));
 $('export-original14').onclick=()=>download(cached(originalSlot));
 document.querySelectorAll('[data-liga]').forEach(b=>b.onclick=()=>{lg=b.dataset.liga;picked=null;lista();$('ficha04').replaceChildren();});
 document.querySelectorAll('[data-ident]').forEach(b=>b.onclick=()=>{ident=b.dataset.ident;lista();if(picked)dossier(picked,false);});
 $('clubes04').onclick=e=>{const b=e.target.closest('[data-club04]');if(b)dossier(b.dataset.club04);};
 $('home04').onclick=home;$('resume04').onclick=()=>restore(cached());$('download04').onclick=()=>download(cached());
 $('export04').onclick=async()=>{try{download(await E().guardarCompacto(mount?.snapshot?.()??session));}catch(e){notice('No se pudo exportar: '+e.message);}};
 $('restore04').onchange=async e=>{
  try{const f=e.target.files?.[0];if(f?.size>20000000)throw Error('El respaldo supera el límite.');if(f)await restore(await f.text(),true);}
  catch(err){notice(err.message);}finally{e.target.value='';}
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&mount){save(mount.snapshot());}});
}
init();
})();
