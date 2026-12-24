const fs=require('fs'),assert=require('assert/strict');
const src=fs.readFileSync(__dirname+'/../integracion/motor-demo.js','utf8');
const fn=src.slice(src.indexOf('async function nextFixture143'),src.indexOf('async function startBatch64'));
const run=Function('assert','return async function(days,stop){let s={clubId:"S",i:0},disposed=false,r=null,host={},saved=0,draws=0;const startView=()=>draws++,put=()=>saved++,stableNext45=s=>s,timetable42=s=>({batch:days[s.i]?[{home:days[s.i][0],away:days[s.i][1]}]:[]}),simulateDays64=async(s,n,opts)=>{assert.equal(n,1);opts.commit({...s,i:s.i+1})};'+fn+';await nextFixture143();assert.equal(saved,stop);assert.equal(draws,1);assert.equal(host.inert,false)}')(assert);
(async()=>{await run(['AB','CS','DS'],1);await run(['SA'],0);await run(['AB','CD','SA'],2);await run(['AB'],1);await run([],0);console.log('Cinco casos de calendario simulado. Se detiene al encontrar al club o al acabar la temporada.')})();
