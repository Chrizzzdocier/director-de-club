const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});
s.prepared44=true;
for(let c of CTCatalog05.clubs.filter(c=>s.foundation43[c.id]))console.log(c.id,Banda147.tier(c),s.foundation43[c.id].style,Banda147.style(s,c.id))
console.log(s.world40.people[Banda147.book(s).req.id].ovr)
