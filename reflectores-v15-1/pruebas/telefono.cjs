const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});
s.prepared44=true;
let a=Banda147.book(s);console.log(a,Banda147.style(s,id),Banda147.tier(CTCatalog05.clubs[0]),Object.keys(s.foundation43[id].players[0].attrs))
let pid=a.req.id;Banda147.speak(s,pid,4,[]);let d=E.abrir(s);let post=E.simular(s,d);console.log(post.world40.phone147[id]);console.log(E.recuperar(E.guardar(post)).state.world40.phone147[id].logs.length)
