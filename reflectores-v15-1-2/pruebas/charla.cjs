const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});
s.prepared44=true;
let a=Banda147.book(s),d=E.abrir(s),m=d.focus.m;
console.log('clubs',CTCatalog05.clubs.slice(0,18).map(c=>[c.id,Banda147.tier(c),Banda147.style(s,c.id)]))
console.log('members',s.world40.inbox.length,s.world40.life41?.inbox?.length, m.teams.away.style,m.teams.home.style,typeof m.teams.home.xi[0],m.teams.home.initialXI)
while(!m.done&&!m.events.some(x=>x.type==='half'))E.avanzar(s,d)
E.ordenar(d,'talk147',['all',2]);console.log(m.league.talk147)
const back=E.recuperar(E.guardar(s,d));assert.deepEqual(back.day.focus.m.league.talk147,m.league.talk147);
