const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});s.prepared44=true;
let d=E.abrir(s),m=d.focus.m,t=m.teams.home,p=t.players[1],w=s.world40;console.log(Object.keys(w.people[p.globalId]),Object.keys(w.clubs[id]),w.club79.clubs[id].fans,Object.keys(w.club79.clubs[id]),Object.keys(w.registration05),s.lineup44,t.xi);require("fs").writeFileSync("/tmp/ex",JSON.stringify({s,m,f:d.focus.f}))
