(function(){
'use strict';
const $=id=>document.getElementById(id),E=()=>globalThis.Comunidad05, C=globalThis.CTCatalog05;
const slot='ct.reflectores.demo.v13.1', legacySlots=['ct.reflectores.demo.v13','ct.reflectores.demo.v12','ct.reflectores.demo.v11','ct.reflectores.demo.v10','ct.reflectores.demo.v9','ct.reflectores.demo.v8','ct.reflectores.demo.v7','ct.reflectores.demo.v6','ct.reflectores.demo.v51','ct.reflectores.demo.v5','ct.reflectores.demo.v4','ct.reflectores.demo'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rgb=x=>/^#[a-f\d]{6}$/i.test(x)?x:'#466c4d';
let lg='ligamx',ident='documentada',picked=null, session=null, mount=null, timer=null,version=0,freeze=false;
function notice(s){$('notice04').textContent=s;$('notice04').hidden=!s;}
const cached=()=>{try{return localStorage.getItem(slot);}catch{return null;}};
const oldCopy=()=>{try{return legacySlots.map(k=>localStorage.getItem(k)).find(Boolean)??null;}catch{return null;}};
function resumeButtons(){const exist=!!cached();$('resume04').hidden=!exist;$('download04').hidden=!exist;$('restore-previous').hidden=!oldCopy();}
function crest(c){const x=c.identity?.crest,k=c.identity?.colors;return x?'<svg aria-hidden="true" viewBox="'+esc(x.viewBox)+'"><path d="'+esc(x.framePath)+'" fill="'+rgb(k.home)+'"/><path d="'+esc(x.motifPath)+'" fill="none" stroke="'+rgb(k.away)+'" stroke-width="2.5" stroke-linecap="round"/></svg>':'';}
const title=c=>ident==='documentada'?c.name:c.identity?.alias??c.name;
const byId=k=>C.clubs.find(c=>c.id===k);
function lista(){
 document.querySelectorAll('[data-liga]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.liga===lg)));
 document.querySelectorAll('[data-ident]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ident===ident)));
 $('formato04').textContent=lg==='ligamx'?'18 clubes · 17 jornadas por torneo y liguillas.':'20 clubes · 38 jornadas, ida y vuelta.';
 $('clubes04').innerHTML=C.clubs.filter(c=>c.leagueId===lg).map(c=>'<button data-club04="'+esc(c.id)+'" aria-pressed="'+(picked===c.id)+'"'+(picked===c.id?' class="selected"':'')+'>'+crest(c)+'<span>'+esc(title(c))+'<small>'+esc(c.identity?.city)+'</small></span></button>').join('');
}
function dossier(id,jump=true){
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
  localStorage.setItem(slot,z);resumeButtons();
  if($('notice04').dataset.save==='1'){delete $('notice04').dataset.save;notice('');}
  return true;
 }catch(e){
  if(t===version){$('notice04').dataset.save='1';notice('No se guardó en este navegador. Usa Exportar respaldo.');}
  return false;
 }
}
function auto(){if(!timer)timer=setTimeout(function idle(){if(document.querySelector('#cmp42-pitch[data-playback]')){timer=setTimeout(idle,500);return;}save();},1800);}
function open(s){
 $('lanzador').hidden=true;$('wrapped04').hidden=false;$('career-style').media='all';
 document.body.classList.add('ux64-body','uk04');
 try{
  session=s;
  mount=E().montar($('host04'),'es',s,{onChange:v=>{if(v?.state){session=v;auto();}},onExit:v=>{if(v?.state)session=v;home();}});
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
 if(cached()&&!confirm('¿Reemplazar la copia local de Bajo los Reflectores R13.1? Exporta primero la anterior si quieres conservarla.'))return;
 try{
  notice('');open(E().crear(C,id,{seed:crypto.getRandomValues(new Uint32Array(1))[0],identity:ident}));
 }catch(e){notice('No se pudo crear la Carrera: '+e.message);}
}
async function restore(raw,replace=false){
 if(!raw||freeze)return;
 freeze=true;
 try{
  if(raw.length>20_000_000)throw Error('El archivo supera el límite de respaldo.');
  const v=await E().recuperarCompacto(raw);
  if(replace&&cached()&&!confirm('¿Reemplazar la partida de R13.1 con esta copia? Los guardados anteriores no se tocarán.'))return;
  notice('');open(v);
 }catch(e){notice('No se abrió el respaldo: '+e.message);}
 finally{freeze=false;}
}
function download(raw){
 if(!raw)return;
 const packed=raw.startsWith('CT05-GZIP:'), ref=URL.createObjectURL(new Blob([raw],{type:packed?'text/plain':'application/json'}));
 const a=document.createElement('a');a.href=ref;a.download='CanchaDeTinta-Reflectores-R13.1.'+(packed?'ct05':'json');a.click();setTimeout(()=>URL.revokeObjectURL(ref),1000);
}
Object.defineProperty(window.EstadioDemo,'session',{get:()=>mount?.snapshot?.()??session});
function init(){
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
 $('demo-start').onclick=()=>{if(cached()&&!confirm('¿Empezar otra partida R13.1? Exporta antes el respaldo si la quieres conservar.'))return;notice('');open(E().crear(C,'ligamx-santos-laguna',{seed:2703,identity:'documentada'}));};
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
