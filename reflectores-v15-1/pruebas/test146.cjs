const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});s.prepared44=true;
let d=E.abrir(s),m=d.focus.m;
console.log(m.league.mx146,DT146.prospects(s).map(p=>p.name),E.inscripcion(s).restricted)
const next=E.simular(s,d); console.log(m.score,next.world40.dt146.records,next.world40.dt146.minutes['1-apertura']?.[id],next.results[0],Object.keys(next.actas43[0]),m.events.filter(e=>e.shotTrace).map(e=>e.shotTrace.technique).slice(0,7))
let b=E.recuperar(E.guardar(next));console.log(b.state.world40.dt146.records.length)
let state=b.state;
let q={id:'q',matchId:state.results[0].id,choices:[{id:'direct',quote:'Prueba'}]};
let w=state.world40,me=state.clubId,F=w.finance78.clubs[me],fans=F.fans;
DT146.talk(state,q,'direct');DT146.talk(state,q,'direct');assert.equal(F.fans,fans+2);
assert.equal(DT146.rate(w,'ligamx-club-america','ligamx-guadalajara',{id:'x'}),1.26)
console.log(w.dt146.press)
const box={},host={dtWrite(fn){fn(state,E.plantilla(state))}},belt={after(){}};
document.createElement=()=>box;let f={home:id,away:'ligamx-atlas',tournamentId:'apertura'};
const click=k=>box.onclick({target:{closest:()=>({dataset:{dt146:k}})}});
for(let tab of ['u','r','m','p']){DT146.hub(host,belt,state,f);click(tab);console.log(tab,box.innerHTML.length)}
click('level:hard');click('manual');click('focus:p-ligamx-geovanniperez');
let c=E.recuperar(E.guardar(state)).state;c.prepared44=true;
let day=E.abrir(c);for(let j=0;j<8&&!day.focus;j++){c=E.simular(c,day);c.prepared44=true;day=E.abrir(c)}console.log('IA',day.focus.m.league.difficulty);assert.equal(day.focus.m.league.difficulty,'hard')
for(const g of day.games)for(const t of Object.values(g.m.teams))assert(t.players.filter(p=>t.xi.includes(p.id)&&p.nfm146).length<=7)
console.log('OK');
