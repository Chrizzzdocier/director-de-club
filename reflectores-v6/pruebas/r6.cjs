const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
function load(dir){
 const scope={window:null,document:{addEventListener(){}}};scope.window=scope;
 Function('globalThis',fs.readFileSync(dir+'/datos/catalogo05.js','utf8'))(scope);
 const s=fs.readFileSync(dir+'/integracion/motor-demo.js','utf8'),end=s.lastIndexOf('})();');
 Function('globalThis','window','document',s.slice(0,end)+'\nglobalThis.audit={state:__mod_resolve};\n'+s.slice(end))(scope,scope,scope.document);
 Function('globalThis','window','document',fs.readFileSync(dir+'/estadio.js','utf8'))(scope,scope,scope.document);return scope;
}
const v6=load(root), old=load(root+'/../r5_1');
const choice=v6.EstadioDemo.choice;
const base={before:{ball:{owner:'h9',x:50,y:24}},after:{ball:{owner:'h9',x:50,y:18}},actor:'h9',side:'home'};
let x=choice({...base,type:'pass',action:'through',passFlight:{}},0);assert(x.detail&&x.next);
for(let i=0;i<5;i++){x=choice({...base,type:'carry'},x.next);assert(x.detail&&x.next);}
x=choice({...base,type:'shot',ballLeg:'strike'},x.next);assert(x.detail&&x.next);
x=choice({...base,type:'goal',after:{ball:{owner:null,x:50,y:0}}},x.next);assert(x.detail&&!x.next);
assert(!choice({...base,type:'carry'},0).detail);
let results={};
for(const [tag,app] of [['R5.1',old],['R6',v6]]){
 let shots=0,goals=0,close=0,clear=0,clearGoals=0,rangeSum=0,goalsShown=0,finished=0,labels=new Set();
 for(let i=0;i<10;i++){
  const club=['ligamx-santos-laguna','ligamx-toluca','ligamx-fc-juarez','ligamx-tigres-uanl'][i%4];
  const {state}=app.Comunidad05.crear(app.CTCatalog05,club,{seed:2703+i,identity:'documentada'}),m=app.Comunidad05.abrir(state).focus.m;
  if(tag==='R6')assert(m.league.rulesR6);else assert(!m.league.rulesR6);
  let span=0;
  for(let n=0;n<1000&&!m.done;n++){
   const e=app.audit.state.nextEvent(m);if(!e)continue;
   const w=app.EstadioDemo.choice(e,span,m.events.slice(-7,-1));span=w.next;if(w.family)labels.add(w.family);
   if(e.type==='goal'){goals++;assert(w.detail);goalsShown++;}
   if(e.ballLeg==='strike'&&e.shotTrace){
    const t=e.shotTrace;shots++;rangeSum+=t.context.range;
    if(t.context.range<10)close++;
    if(w.family==='mano'){clear++;if(t.verdict==='goal')clearGoals++;}
   }
  }
  assert(m.done);finished++;
 }
 results[tag]={finished,shots,goals,close,clear,clearGoals,avgRange:Math.round(rangeSum/shots*100)/100,goalsShown,labels:[...labels]};
}
console.log(JSON.stringify(results,null,2));
