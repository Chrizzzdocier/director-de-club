const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
function load(dir){
 const w={window:null,document:{addEventListener(){}}};w.window=w;
 Function('globalThis',fs.readFileSync(dir+'/datos/catalogo05.js','utf8'))(w);
 let s=fs.readFileSync(dir+'/integracion/motor-demo.js','utf8'),end=s.lastIndexOf('})();');
 Function('globalThis','window','document',s.slice(0,end)+'\nglobalThis.audit={state:__mod_resolve,shots:__mod_shotPhysics35,autonomy:__mod_autonomy35,attack:__mod_attack75'+(s.includes('__mod_identityR11')?',identity:__mod_identityR11':'')+'};\n'+s.slice(end))(w,w,w.document);
 Function('globalThis','window','document',fs.readFileSync(dir+'/estadio.js','utf8'))(w,w,w.document);return w;
}
function rng(seed){let n=seed>>>0;return()=>{n^=n<<13;n^=n>>>17;n^=n<<5;return(n>>>0)/4294967296;};}
for(const dir of [root,...process.argv.slice(2)]){
const app=load(dir)
for(const attack of [50,70,90]){
const out={}
  const input={actor:'h9',side:'home',from:{x:50,y:12/1.05},attack,vision:70,condition:95,keeper:{id:'a1',at:{x:50,y:2},speed:3.6,keeping:70,condition:95},defenders:[],rules36:true,profile:{composure:.6,creativity:.5,risk:.5},confidence:60,qualityR8:true,finish57:true,specialty57:{placement:65,composure:65,power:65,reflexes:70,handling:70},personalityR9:true,specializationR10:true,clearR6:true,clearR7:true};
for(let i=0;i<2000;i++){
const shot=app.audit.shots.resolveShot35(input,rng(900002+i*743))
out.body=(out.body||0)+Number(shot.contact?.id==='a1'&&Math.abs(shot.contact.at.x-50)*.68<.75);out[shot.verdict]=(out[shot.verdict]||0)+1
}
console.log(path.basename(dir),attack,out)
}
for(const [type,m] of [['pass',15],['shot',12],['shot',20]]){
console.log(type,m,app.EstadioDemo.timing({type,ballLeg:type==='shot'?'strike':null,before:{ball:{x:50,y:m/1.05}},after:{ball:{x:50,y:0}}},true,false))
}}
