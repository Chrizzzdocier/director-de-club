const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});s.prepared44=true;
let p=DT146.prospects(s)[1],box={},host={dtWrite(fn){fn(s,E.plantilla(s))}},belt={after(){}};
global.confirm=()=>true;global.alert=console.log;document.createElement=()=>box;
DT146.hub(host,belt,s,{home:id,away:'ligamx-cruz-azul',tournamentId:'apertura'});
box.onclick({target:{closest:()=>({dataset:{dt146:'rise:'+p.id}})}});
console.log(p.name,s.xi44?.includes(p.id));let d=E.abrir(s),t=d.focus.m.teams.home;console.log(t.xi.includes(t.players.find(q=>q.globalId===p.id).id));
let next=E.simular(s,d);console.log(next.world40.dt146.minutes['1-apertura'][id],next.world40.dt146.records[0])
