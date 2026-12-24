const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
for(const key of ['left','right','press','defend']){
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});s.prepared44=true;
let d=E.abrir(s),m=d.focus.m;
E.ordenar(d,'directionR7','space');E.ordenar(d,'order145',key);
const back=E.recuperar(E.guardar(s,d));m=back.day.focus.m;assert.equal(m.league.instruction145.id,key);
E.simular(back.state,back.day);assert.equal(m.league.directionR7.id,'space');assert(!m.league.instruction145);
console.log(key,m.score,m.events.filter(x=>x.minute<=15&&x.actor?.startsWith('h')&&x.target?.startsWith('h')).map(e=>Math.round(e.after.ball.x)));
}
