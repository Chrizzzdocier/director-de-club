const fs=require('fs'),assert=require('assert/strict');process.chdir(__dirname+'/..');
global.window=global;global.document={addEventListener(){}};
for(const f of ['datos/catalogo05','estadio','canvas-r6','r14-equipo','r14-competicion','integracion/motor-demo'])require('../'+f+'.js')
const E=Comunidad05,A=EstadioDemo,id='ligamx-santos-laguna';
let {state:s}=E.crear(CTCatalog05,id,{seed:2703,identity:'documentada',season14:true});
s.prepared44=true;
let d=E.abrir(s),m=d.focus.m,t=m.teams.home;
console.log('Jornada',d.focus.m.teams.away.name,t.players.length,m.league.formation);
const xi=t.players.filter(p=>t.xi.includes(p.id)&&p.role!=='GK'),sub=t.players.filter(p=>!t.xi.includes(p.id)&&p.role!=='GK'&&!m.league.unavailable?.[p.id]);
const render=(i)=>A.bench(m,{ability:p=>p.role,remaining:5-t.used,compat:()=> 'natural',out:xi[i]?.id,in:sub[i]?.id});
for(const k of Object.keys(A.plans143)){E.ordenar(d,'directionR7',k);let {own,against,fatigue}=m.league.directionR7;assert.deepEqual([own,against,fatigue],A.plans143[k].slice(0,3))}
E.ordenar(d,'directionR7','press');
for(let i=0;i<5;i++){
 const html=render(i);assert.equal((html.match(/class="kit143"/g)||[]).length,11);assert(html.includes((5-i)+' disponibles'));assert(!html.includes('NaN%'));
 E.ordenar(d,'subR51add',[xi[i].id,sub[i].id])
}
assert(render(5).includes('0 disponibles'));assert.throws(()=>E.ordenar(d,'subR51add',[xi[5].id,sub[5].id]));
const back=E.recuperar(E.guardar(s,d));assert.equal(back.day.focus.m.league.subQueueR51.length,4)
const next=E.simular(s,d);assert.equal(t.used,5);assert(sub.slice(0,5).every(p=>t.xi.includes(p.id)));
console.log('5 ejecutados, sexto rechazado, cola recargada, perfiles verificados',m.score,next.results.length);
const players=Object.fromEntries([...t.players,...m.teams.away.players].map(p=>[p.id,p]));
let n=0;for(const e of m.events){if(!e.before?.positions||!e.before.ball)continue;const snap=JSON.stringify(e.before);let f=A.coverVisual(e.before,e,.3,players);assert.equal(snap,JSON.stringify(e.before));assert.deepEqual(f.ball,e.before.ball);assert(Object.values(f.positions).every(p=>isFinite(p.x+p.y)));n++}
console.log(n,'eventos visuales sin modificar los datos oficiales');
const outputs=[];
const context=new Proxy({drawImage:(art,x,y,w,h)=>outputs.push(w),measureText:()=>({width:56}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})});
document.createElement=()=>({setAttribute(){},remove(){},isConnected:true,getContext:()=>context,getBoundingClientRect:()=>({width:864,height:497})});
global.devicePixelRatio=1;global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};
const host={dataset:{estHomeClub:id}},svg={dataset:{},after(){},closest:k=>k==='#host04'?host:null};
const view=EstadioCanvasR6.create(svg,m.teams,players,A.camera().map,()=>1);
let goals=0;
for(const e of m.events.filter(e=>e.type==='goal')){
 const input={frame:e.after,line:null,actors:[],progress:1};
 outputs.length=0;view.draw(input);view.celebrate({...e,type:'shot'});assert(!host.dataset.r7Crossed);assert(!outputs.includes(15));view.celebrate(e);assert(outputs.includes(15));assert.equal(host.dataset.r7Crossed,e.side);view.clear();goals++;
}
assert(goals>0);console.log(goals,'goles con balón dorado y sector correcto en Canvas simulado');
const spread={h2:{x:15,y:56},h7:{x:12,y:33},h9:{x:88,y:14},a2:{x:49,y:27},a3:{x:55,y:24},a4:{x:65,y:21},a1:{x:50,y:3}};
const roster=Object.fromEntries(Object.keys(spread).map(k=>[k,{role:k==='a1'?'GK':'CB'}]));
const wide={type:'long',actor:'h7',target:'h9',after:{positions:spread}};
let frame;const timer=global.performance;global.performance={now:()=>clock};let clock=0;
for(let i=0;i<=48;i++){
 const f=i/48;clock+=1000/60;
 frame=A.coverVisual({positions:spread,ball:{x:12+76*f,y:33-19*f}},wide,f,roster)
}
global.performance=timer;
for(let k of ['a2','a3','a4','h2'])assert(frame.positions[k].x>spread[k].x,k)
assert.deepEqual(frame.positions.a1,spread.a1);assert.deepEqual(frame.positions.h9,spread.h9);
console.log('Cambio de banda con tres defensas y apoyo en movimiento. Receptor y portero conservados.');
for(let k of [433,442,4231,352,343,532,541,424,451]){
 const pos=Array.from({length:11},(_,i)=>JSON.stringify(ctPoint143(k,'home',i)));assert.equal(new Set(pos).size,11);assert.equal(ctSlots143(k).length,11)
}
console.log('Nueve formaciones con once posiciones diferentes');
