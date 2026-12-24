const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});
s.prepared44=true;
let q=Banda147.book(s).req,d=E.plantilla(s),p=d.players.find(x=>x.id===q.id);
let ui={},host={desk147:()=>d,r14Desk:()=>({plans:()=>[{}]}),querySelector:()=>({querySelector:()=>null,append(){}})};
document.createElement=()=>ui;ui.querySelector=()=>({});
const f={home:id,away:'ligamx-cruz-azul'}
Banda147.home(host,s,f,{before(){}});console.log(ui.innerHTML.replace(/<[^>]*>/g,' ').replace(/ +/g,' '))
Banda147.prep(host,s,f,d);console.log(ui.innerHTML.replace(/<[^>]*>/g,' ').replace(/ +/g,' '))
console.log(p.name,p.role,p.available,p.reserve);
Banda147.speak(s,p.id,4,d.lineup);s.xi44=d.lineup.slice();s.xi44[9]=p.id;
let r=E.abrir(s),t=r.focus.m.teams.home;console.log(t.xi.includes(t.players.find(x=>x.globalId===q.id).id));
let next=E.simular(s,r);console.log(next.world40.phone147[id].logs.at(-2))
