(function(){
const __mod_calendar77 = (()=>{
'use strict';
// Versioned civil calendar for newly founded Alfa 25 careers only.
const start77='2025-07-01';
const day77=86400000;
const iso77=(year,month,day)=>new Date(Date.UTC(year,month-1,day)).toISOString().slice(0,10);
const addDays77=(iso,n)=>new Date(Date.parse(iso+'T00:00:00Z')+n*day77).toISOString().slice(0,10);
function weekday77(year,month,minDay,dayOfWeek){
 const text=iso77(year,month,minDay);
 return addDays77(text,(dayOfWeek-new Date(text+'T00:00:00Z').getUTCDay()+7)%7);
}
function boundary77(state,year=state.year){
 return year+(state.calendar25?'-07-01':'-07-10');
}
function leagueGrid77(state){
 const {profile,year,calendar25}=state;
 if(!calendar25){const startDate=boundary77(state);return {startDate,secondDate:startDate};}
 if(profile==='mx'){
  const startDate=weekday77(year,7,8,5);
  return {startDate,secondDate:startDate,clausuraDate:weekday77(year+1,1,7,5)};
 }
 return {startDate:weekday77(year,8,15,6),secondDate:weekday77(year,7,15,6)};
}

return {start77,addDays77,boundary77,leagueGrid77};
})();
const __mod_continental52 = (()=>{
'use strict';
// Versioned foundation for future competitions. It does not schedule official matches.
const must52=(yes,msg)=>{if(!yes)throw new RangeError(msg);};
const hash52=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0;};
const unique52=a=>new Set(a).size===a.length;
const copySort52=(xs,s)=>[...xs].sort((a,b)=>hash52(s+'|'+a)-hash52(s+'|'+b)||(a<b?-1:a>b?1:0));
const countries52=[
 ['es','España','europe','Aranda,Lorca,Soria,Avilés,Écija,Requena,Irún',77],['de','Alemania','europe','Jena,Gera,Fulda,Passau,Coburg,Kassel,Goslar',74],['it','Italia','europe','Fermo,Asti,Arezzo,Pavia,Prato,Como,Narni',74],['fr','Francia','europe','Alès,Blois,Laval,Niort,Dole,Sens,Pau',70],['pt','Portugal','europe','Tomar,Lamego,Elvas,Barcelos,Beja,Pombal,Viseu',69],['nl','Países Bajos','europe','Assen,Gouda,Almelo,Ede,Hoorn,Sneek,Tiel',68],['us','Estados Unidos','north','Tulsa,Fresno,Tacoma,Reno,Lansing,Tempe,Spokane',70],['ca','Canadá','north','Lethbridge,Moncton,Nanaimo,Guelph,Sudbury,Barrie,Kelowna',63],['cr','Costa Rica','north','Turrialba,Orotina,Nicoya,Naranjo,Cañas,Sarchí,Atenas',64],['hn','Honduras','north','Tela,Trujillo,Catacamas,Talanga,Juticalpa,Yoro,El Progreso',62]
];
const names52={es:['Lago','Vega','Cerro','Puente'],de:['Nordfeld','Hain','Morgen','Auen'],it:['Aurora','Ponte','Riva','Collina'],fr:['Val','Rives','Aube','Bois'],pt:['Vale','Ponte','Serra','Luz'],nl:['Riet','Singel','Dijk','Haven'],us:['Rovers','United','Athletic','Town'],ca:['Rovers','United','Athletic','Town'],cr:['Río','Sierra','Brisa','Pueblo'],hn:['Río','Sierra','Brisa','Pueblo']};
const roles52=['GK','LB','CB','CB','RB','DM','CM','AM','LW','ST','RW','GK','LB','CB','RB','DM','CM','AM','LW','ST','RW','CB','GK'];
const given52='Ari Noel Miro Samir Teo André Leon Nico Eli Ivo Adam Oscar Luis Joel Leo Rui Ivan Nilo Marco Alex Basil Luca Remy'.split(' ');
const family52='Albor Linde Roca Vale Miral Brano Rivo Neri Alder Peral Verne Soler Aven Casta Sanz Noren Loen Teran Lorent Meun Tremel Klein Ortiz Ried Morel'.split(' ');
const clamp52=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
function createForeign52(seed,localIds=[]){
 must52(Number.isSafeInteger(seed)&&seed>=0&&seed<=0xffffffff&&Array.isArray(localIds)&&unique52(localIds),'Semilla o IDs locales inválidos');
 const clubs={};
 for(const [cc,country,region,cities,base] of countries52)for(const [i,city] of cities.split(',').entries()){
  const id='foreign52-'+cc+'-'+(i+1),name=city+' '+names52[cc][i%4],key=seed+'|'+id;
  const quality=base+hash52(key+'q')%9-4,style=['press','possession','wide','counter','direct','balanced','compact'][hash52(key+'s')%7];
  const players=roles52.map((role,j)=>{
   const pid=id+'-p'+(j+1),r=(k,n)=>hash52(key+'|'+pid+'|'+k)%n;
   const boosts={GK:['keeping'],CB:['defence'],LB:['pace','defence'],RB:['pace','defence'],DM:['vision','defence'],CM:['passing','vision'],AM:['passing','finishing'],LW:['pace','finishing'],RW:['pace','finishing'],ST:['finishing']}[role];
   const attrs=Object.fromEntries(['pace','passing','vision','defence','finishing','stamina','keeping'].map(k=>[k,k==='keeping'&&role!=='GK'?10:clamp52(quality+(boosts.includes(k)?5:-2)+r(k,19)-9,28,95)]));
   return {id:pid,name:given52[r('given',given52.length)]+' '+family52[r('surname',family52.length)],nationality:cc.toUpperCase(),number:j+1,age:18+r('age',17),role,attrs,contractHint:{remainingMonths:18+r('contract',25),wageBand:j<11?'first-team':'rotation'}};
  });
  clubs[id]={id,name,abbr:(cc+String(i+1)).toUpperCase(),country,countryCode:cc,region,city,style,quality,players};
 }
 const ids=Object.keys(clubs).concat(Object.values(clubs).flatMap(c=>c.players.map(p=>p.id)),localIds);
 must52(unique52(ids),'IDs en conflicto con la carrera');
 return {rev:1,seed,clubs,eligibility:[]};
}
function qualifyContinental52(sources,eligibleIds,required){
 must52(Array.isArray(sources)&&Array.isArray(eligibleIds)&&unique52(eligibleIds)&&Number.isInteger(required)&&required>0,'Cupos inválidos');
 const known=new Set(eligibleIds),seen=new Set(),out=[];
 for(const source of sources){
  must52(source?.final===true&&typeof source.edition==='string'&&source.edition.length>0&&!seen.has(source.edition),'Falta tabla final única certificada');seen.add(source.edition);
  const {table:rows,places}=source;must52(Array.isArray(rows)&&Number.isInteger(places)&&places>=0&&places<=rows.length,'Tabla incompleta');
  must52(unique52(rows.map(x=>x.id))&&rows.every((x,i)=>known.has(x.id)&&x.rank===i+1),'Tabla inválida o club desconocido');
  for(const row of rows.slice(0,places)){must52(!out.some(x=>x.id===row.id),'Cupo duplicado: se exige criterio explícito de sustitución');out.push({id:row.id,source:source.edition,rank:row.rank});}
 }
 must52(out.length===required,'No hay suficientes plazas confirmadas');return out;
}
function retainContinental52(s,t){
 const x=s.international52;if(!x)return null;
 const league=s.profile==='eng'?'league':'clausura',final=t.status.tournaments[league];
 if(!(final?.champion&&!t.day))return x;
 // A domestic seed list, not guaranteed final entry and not a UEFA/Concacaf selection.
 const candidates=qualifyContinental52([{edition:final.id+'-'+s.year,final:true,places:4,table:final.table}],Object.keys(s.foundation43),4);
 return {...x,eligibility:[...x.eligibility,{year:s.year,profile:s.profile,competition:s.profile==='eng'?'europe-a':'north-champions',status:'domestic-seed-only',candidates}]};
}
function assertForeign52(x,local,s){
 must52(x?.rev===1&&x.seed===s.seed&&Object.keys(x.clubs??{}).length===70&&Array.isArray(x.eligibility),'Registro internacional inválido');
 const ids=[...local],clubs=Object.values(x.clubs);
 for(const c of clubs){must52(x.clubs[c.id]===c&&c.id.startsWith('foreign52-')&&c.players?.length===23,'Plantel internacional incompleto');ids.push(c.id,...c.players.map(p=>p.id));}
 must52(unique52(ids),'IDs de clubes o jugadores en conflicto');
 for(const e of x.eligibility)must52(e?.profile===s.profile&&Number.isInteger(e.year)&&e.year<s.year&&e.candidates.length===4&&e.candidates.every(x=>Object.hasOwn(s.foundation43,x.id)),'Preselección no certificada');
}
function input52(edition,ids,n,seed,dates,w){
 must52(typeof edition==='string'&&/^[A-Za-z0-9_-]+$/.test(edition)&&Array.isArray(ids)&&ids.length===n&&unique52(ids)&&ids.every(x=>typeof x==='string'&&x.length>0)&&Number.isSafeInteger(seed)&&Array.isArray(dates)&&dates.length===w&&dates.every((d,i)=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d&&(!i||d>dates[i-1])),'Entrada/días de sorteo inválidos');
}
function europeLeagueDraw52(edition,ids,seed,dates){
 input52(edition,ids,36,seed,dates,8);const ring=copySort52(ids,edition+'|'+seed),games=[],edges={};
 for(let r=0;r<8;r++){
  for(let i=0;i<18;i++){
   const a=ring[i],b=ring[35-i],row={id:edition+':eu:r'+(r+1)+':s'+(i+1),date:dates[r],round:r+1,home:a,away:b};games.push(row);(edges[a]??=[]).push(row);(edges[b]??=[]).push(row);
  }
  ring.splice(1,0,ring.pop());
 }
 const used=new Set();
 for(const id of ring){const stack=[id];while(stack.length){const a=stack.at(-1),e=edges[a].pop();if(!e){stack.pop();continue;}if(used.has(e.id))continue;used.add(e.id);const b=e.home===a?e.away:e.home;e.home=a;e.away=b;stack.push(b);}}
 return games;
}
function northFirstDraw52(edition,ids,byeIds,seed,dates){
 input52(edition,ids,27,seed,dates,2);
 must52(Array.isArray(byeIds)&&byeIds.length===5&&unique52(byeIds)&&byeIds.every(x=>ids.includes(x)),'Cinco exentos explícitos requeridos');
 const entries=copySort52(ids.filter(id=>!byeIds.includes(id)),edition+'|'+seed),fixtures=[];
 for(let i=0;i<11;i++){const a=entries[2*i],b=entries[2*i+1];fixtures.push({id:edition+':north:t'+(i+1)+':l1',tie:i+1,leg:1,date:dates[0],home:a,away:b},{id:edition+':north:t'+(i+1)+':l2',tie:i+1,leg:2,date:dates[1],home:b,away:a});}
 return {byes:copySort52(byeIds,edition),fixtures};
}
function calendarWindows52({dates,teams,domestic,rest=3}){
 const protectedDays=new Map();
 for(const f of domestic)for(const id of [f.home,f.away]){if(!protectedDays.has(id))protectedDays.set(id,[]);protectedDays.get(id).push(Date.parse(f.date)/86400000);}
 return dates.filter(d=>teams.every(id=>(protectedDays.get(id)??[]).every(x=>Math.abs(Date.parse(d)/86400000-x)>=rest)));
}

return {createForeign52,qualifyContinental52,retainContinental52,assertForeign52,europeLeagueDraw52,northFirstDraw52,calendarWindows52};
})();
const __mod_continental54 = (()=>{
'use strict';
const {createForeign52} = __mod_continental52;
const extraContinentalIds54=['europe-b','europe-c','north-crossborder'];
const inauguralMerit54=Object.freeze({
 england:{season:'Liga Inglesa 2025/26',source:'https://www.premierleague.com/en/news/4668605/everything-thats-been-decided-in-202526-league'},
 mexico:{season:'Concacaf Champions Cup 2027',cutoff:'2026-12-07',source:'https://es.concacaf.com/competitions/champions-cup/news/copa-de-campeones-concacaf-2027-clubes-clasificados',
 routes:[
  ['mirlo','Toluca','Apertura 2025 campeón; Leagues Cup 2026 campeón, ocupa plaza de esta copa y libera una plaza de Liga Mexicana'],
  ['mx-cruz-53','Cruz Azul','Clausura 2026 campeón y campeón mejor clasificado'],
  ['mx-tigres-53','Tigres UANL','Apertura 2025 subcampeón'],
  ['mx-pumas-53','Pumas UNAM','Clausura 2026 subcampeón'],
  ['mx-aguila-53','Club América','Mejor no finalista por acumulada 2025/26'],
  ['cauce','CD Guadalajara','Siguiente no finalista por acumulada 2025/26'],
  ['mx-10','CF Pachuca','Siguiente elegible en acumulada, reemplazo por el doble cupo de Toluca'],
  ['lumbre','CF Monterrey','Leagues Cup 2026 subcampeón'],
  ['mx-leon-53','Club León','Leagues Cup 2026 tercer puesto']
 ]}
});
const engPrevious={ 'europe-a':['eng-01','eng-02','eng-03','eng-04','eng-05'],'europe-b':['eng-06','eng-07'],'europe-c':['eng-08'] };
const countries=[
 ['be','Belgium','Mechelen,Hasselt,Turnhout,Aalst,Genk,Leuven'],['at','Austria','Leoben,Steyr,Krems,Villach,Wels,Lienz'],['dk','Denmark','Ribe,Viborg,Holbæk,Køge,Skive,Vejle'],['se','Sweden','Arvika,Falun,Sala,Visby,Kalmar,Ystad'],['gr','Greece','Kilkis,Arta,Veroia,Kavala,Drama,Chios'],['cz','Czechia','Písek,Cheb,Tábor,Opava,Jihlava,Znojmo'],
 ['hr','Croatia','Sinj,Senj,Gospić,Čakovec,Kutina,Požega'],['no','Norway','Moss,Larvik,Hamar,Bodø,Alta,Voss'],['ch','Switzerland','Altdorf,Sion,Thun,Brugg,Morges,Bulle'],['pl','Poland','Sandomierz,Kłodzko,Żory,Zamość,Olkusz,Łomża'],['rs','Serbia','Pirot,Apatin,Vršac,Senta,Aleksinac,Jagodina'],['ro','Romania','Deva,Turda,Lugoj,Remetea,Buzău,Câmpina']
];
const north=[['us','United States','Richmond,Boise,Albany,Ogden,Spartanburg,Santa Fe,Fort Wayne,Asheville'],['ca','Canada','Kingston,Kamloops,Charlottetown,Whitehorse']];
const hash=(seed,x)=>Array.from(x).reduce((a,c)=>Math.imul(a^c.codePointAt(0),16777619)>>>0,(seed^2166136261)>>>0);
const order=(a,b)=>a<b?-1:a>b?1:0;
const choose=(ids,key)=>[...ids].sort((a,b)=>hash(key,a)-hash(key,b)||order(a,b));
const must=(v,m)=>{if(!v)throw new RangeError('Continental 54: '+m);};
function createExpansionForeign54(profile,seed,palettes){
 const source=Object.values(createForeign52((seed^0x917bc322)>>>0).clubs);
 const groups=profile==='eng'?countries:north;
 return Object.fromEntries(groups.flatMap(([code,country,cities],i)=>cities.split(',').map((city,j)=>{
  const id='foreign54-'+code+'-'+(j+1),base=source[(i*7+j)%source.length],route=(profile==='eng'?(j%2?'europe-c':'europe-b'):'north-crossborder');
  const suffix=({be:['Sporting','Union'],at:['Eintracht','Vorwärts'],dk:['IF','Boldklub'],se:['IF','FF'],gr:['Thyella','Enosi'],cz:['SK','Union'],hr:['NK','Sloga'],no:['IL','FK'],ch:['Sporting','Olympique'],pl:['Orzeł','Unia'],rs:['Radnik','Sloga'],ro:['Unirea','Viitorul'],us:['Athletic','Rovers'],ca:['United','Wanderers']})[code][j%2];
  return [id,{id,country,countryCode:code,region:profile==='eng'?'europe':'north',city,name:city+' '+suffix,abbr:(code+(j+1)).toUpperCase(),style:base.style,quality:base.quality,palette:palettes[(i+j)%palettes.length],route54:route,players:base.players.map((p,k)=>({...p,id:id+'-p'+(k+1),nationality:code.toUpperCase()}))}];
 })));
}
function initialBerths54(profile,foundation,{calendar25=false,seed=0}={}){
 const ids=calendar25?choose(Object.keys(foundation).filter(id=>foundation[id]?.initialDivision53===1),seed^0x25ab1):null;
 // Fictional prehistory at the 2025 starting line, not real-world 2026/27 outcomes.
 const c=ids?(profile==='eng'?{'europe-a':ids.slice(0,5),'europe-b':ids.slice(5,7),'europe-c':ids.slice(7,8)}:{'north-champions':ids.slice(0,9)}):profile==='eng'?engPrevious:{'north-champions':inauguralMerit54.mexico.routes.map(x=>x[0])};
 must(Object.values(c).flat().every(id=>foundation[id]?.initialDivision53===1),'cupo inicial sin identidad homologada');
 return structuredClone(c);
}
function retainBerths54(s,t){
 if(!s.continental54)return null;
 must(!t.day,'temporada sin concluir');
 const a=s.profile==='eng'?t.status.tournaments.league:t.annual52;
 const table=s.profile==='eng'?a.table:a;
 const ids=table.map(x=>x.id);
 must(ids.length>7,'tabla final incompleta');
 if(s.profile==='eng')return {'europe-a':ids.slice(0,5),'europe-b':ids.slice(5,7),'europe-c':ids.slice(7,8)};
 const champions=[t.status.tournaments.apertura.champion,t.status.tournaments.clausura.champion],cross=t.status.tournaments['north-crossborder']?.berths54??[],upper=new Set(t.upper);
 const local=[...new Set([...champions,...cross.filter(id=>upper.has(id)),...ids])].slice(0,6+cross.filter(id=>upper.has(id)).length);
 return {'north-champions':local,'north-crossborder':cross.filter(id=>!upper.has(id))};
}
function assertExpansion54(s){
 if(!s.continental54)return;
 const x=s.continental54,pool=x.foreign??{};
 must(s.continental53&&x.rev===1&&x.berthYear===s.year&&Object.keys(pool).length===(s.profile==='eng'?72:12),'catálogo o edición inválida');
 must(Object.keys(x.berths).every(id=>['europe-a','north-champions',...extraContinentalIds54].includes(id)),'competición inválida');
 const domestic=Object.entries(x.berths).filter(([id])=>id!=='north-crossborder').flatMap(([,ids])=>ids);
 must(new Set(domestic).size===domestic.length&&domestic.every(id=>Object.hasOwn(s.foundation43,id)),'cupo local inválido o repetido');
 if(s.year===(s.calendar25?2025:2026))must(JSON.stringify(x.berths)===JSON.stringify(initialBerths54(s.profile,s.foundation43,{calendar25:s.calendar25,seed:s.seed})),'cupo inaugural diferente a la referencia');
 for(const [id,c] of Object.entries(pool))must(id===c.id&&id.startsWith('foreign54-')&&c.players.length===23&&new Set(c.players.map(p=>p.id)).size===23,'club extranjero inválido');
}
function crossBorder54(s,by,dates){
 if(!s.continental54||s.profile!=='mx')return {};
 const id='north-crossborder',edition=s.profile+'-'+s.year+':'+id;
 const mx=choose(Object.keys(s.pyramid50.membership).filter(c=>s.pyramid50.membership[c]===1),s.seed^s.year);
 const foreignPool=[...Object.values(s.international52.clubs),...Object.values(s.continental54.foreign)].filter(c=>['us','ca'].includes(c.countryCode));
 const regularForeign=foreignPool.sort((a,b)=>b.quality-a.quality||order(a.id,b.id)).slice(0,18).map(c=>c.id);
 const north=choose(regularForeign,s.seed^Math.imul(s.year,179));
 must(mx.length===18&&north.length===18&&dates.length===6,'participantes o fechas insuficientes');
 const games=[],phases=[],knock=[],rows=new Map([...mx,...north].map(id=>[id,{id,played:0,points:0,gf:0,ga:0,gd:0,wins:0,draws:0,losses:0}]));
 const game=(stage,r,slot,home,away,neutral=false)=>({id:edition+':'+stage+':'+r+':'+slot,tournamentId:id,stage,round:r,leg:1,home,away,date:dates[r-1],decider50:true,directPenalties52:true,...(neutral?{neutral50:true}:{})});
 function score(f){const z=by.get(f.id);if(!z)return null;return {z,win:z.homeGoals===z.awayGoals?(z.homePenalties===undefined?null:z.homePenalties>z.awayPenalties?f.home:f.away):z.homeGoals>z.awayGoals?f.home:f.away};}
 for(let r=0;r<3;r++)for(let i=0;i<18;i++){
  const a=mx[i],b=north[(i+r)%18],f=game('regular',r+1,i,(i+Math.floor(r/2))%2?a:b,(i+Math.floor(r/2))%2?b:a);games.push(f);
  const info=score(f);if(!info)continue;const {z,win}=info;
  for(const [club,gf,ga] of [[f.home,z.homeGoals,z.awayGoals],[f.away,z.awayGoals,z.homeGoals]]){
   const row=rows.get(club);row.played++;row.gf+=gf;row.ga+=ga;row.gd+=gf-ga;row[gf>ga?'wins':gf===ga?'draws':'losses']++;row.points+=gf===ga?(win===null?1:win===club?2:1):gf>ga?3:0;
  }
 }
 const standings=ids=>ids.map(i=>rows.get(i)).sort((a,b)=>b.points-a.points||b.gd-a.gd||b.wins-a.wins||b.gf-a.gf||a.ga-b.ga||hash(s.seed^s.year,a.id)-hash(s.seed^s.year,b.id)||order(a.id,b.id)).map((r,i)=>({...r,rank:i+1}));
 const a=standings(mx),b=standings(north),complete=games.every(f=>by.has(f.id)&&score(f).win);
 let final=null,runner=null,third=null;
 function round(stage,n,pairs,neutral=false) {
  const ties=pairs.map(([x,y],i)=>{const f=game(stage,n,i,x,y,neutral);knock.push(f);return {fixtures:[f],winner:score(f)?.win??null};});phases.push({stage,ties});return ties;
 }
 if(complete){
  const q=round('continental-quarter',4,a.slice(0,4).map((r,i)=>[r.id,b[3-i].id]));
  if(q.every(x=>x.winner)){
   const semis=round('continental-semi',5,[[q[0].winner,q[1].winner],[q[2].winner,q[3].winner]]);
   if(semis.every(x=>x.winner)){
    const [one,two]=semis.map(x=>x.winner);
    const tied=round('continental-final',6,[[one,two]],true);
    const consolation=semis.map(x=>x.fixtures[0].home===x.winner?x.fixtures[0].away:x.fixtures[0].home);
    third=round('continental-third',6,[consolation],true)[0].winner;
    if(tied[0].winner&&third){final=tied[0].winner;runner=one===final?two:one;}
   }
  }
 }
 const finalists=final?[final,runner,third].map((id,i)=>({...rows.get(id),rank:i+1})):null;
 return {[id]:{id,table:finalists??a,standings53:a,standings54:{home:a,visitor:b},champion:final,berths54:final?[final,runner,third]:[],regularPlayed:games.filter(x=>by.has(x.id)).length,regularTotal:54,regularComplete:!!complete,regularFixtures53:games,playoffs:{fixtures:knock,phases,winner:final},domesticEntrants53:mx}};
}

return {extraContinentalIds54,inauguralMerit54,createExpansionForeign54,initialBerths54,retainBerths54,assertExpansion54,crossBorder54};
})();
const __mod_continental53 = (()=>{
'use strict';
const {leagueGrid77,addDays77} = __mod_calendar77;
const { europeLeagueDraw52, northFirstDraw52 } = __mod_continental52;
const must=(x,m)=>{if(!x)throw new RangeError('Continental 53: '+m);};
const compare=(a,b)=>a<b?-1:a>b?1:0;
const plus=(y,n)=>new Date(Date.UTC(y,6,10)+86400000*n).toISOString().slice(0,10);
const hash=(seed,text)=>{let h=(seed^2166136261)>>>0;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const draw=(ids,key)=>[...ids].sort((a,b)=>hash(key,a)-hash(key,b)||compare(a,b));
const continentalId53=p=>p==='eng'?'europe-a':'north-champions';
const isContinental53=id=>['europe-a','north-champions','europe-b','europe-c','north-crossborder'].includes(id);
function foreignFoundation53(profile,international,palettes){
 const region=profile==='eng'?'europe':'north';
 must(Array.isArray(palettes)&&palettes.length>1,'faltan equipaciones');
 return Object.fromEntries(Object.values(international.clubs).filter(c=>c.region===region).map((c,i)=>[c.id,{...c,palette:palettes[i%palettes.length],players:c.players.map(p=>({...p,nationality:c.countryCode.toUpperCase()}))}]));
}
function foundationWithForeign53(s){
 if(!s.continental53)return s.foundation43;
 return {...s.foundation43,...foreignFoundation53(s.profile,s.international52,s.continental53.palettes),...s.continental54?.foreign};
}
function continentalDates53(year,profile,extended=false,calendar25=false){
 // Both league grids and associated play-offs use offsets divisible by seven.
 // National Cup and League Cup offsets occupy specific midweek slots, including
 // future rounds. Two slots after the Super Cup are withheld conservatively.
 const reserved=new Set([3,10]);
 for(let i=0;i<8;i++){reserved.add(10+21*i);reserved.add(17+21*i);}
 reserved.add(10+21*4+14);
 return Array.from({length:45},(_,i)=>3+i*7).filter(n=>!reserved.has(n)).map(n=>calendar25?addDays77(leagueGrid77({year,profile,calendar25}).startDate,n):plus(year,n)).slice(0,profile==='mx'?(extended?16:10):18);
}
function assertContinental53(s){
 if(!s.continental53)return;
 const p=s.continental53;
 must(p.rev===1&&s.international52&&s.pyramid50?.domestic52&&Array.isArray(p.palettes)&&p.palettes.length>=2&&new Set(p.palettes).size===p.palettes.length,'revisión inválida');
 const foundation=foundationWithForeign53(s);
 must(Object.keys(foundation).length===Object.keys(s.world40.clubs).length&&Object.keys(foundation).every(id=>s.world40.clubs[id]),'faltan afiliaciones de clubes');
 for(const c of Object.values(foundation)) for(const p of c.players)must(s.world40.people[p.id]&&s.world40.people[p.id].origin===c.id&&s.condition[p.id]>=0&&s.condition[p.id]<=100&&s.care[p.id]?.id===p.id,'jugador extranjero sin estado');
}
function qualification(s,pool,id) {
 const row=s.international52.eligibility.find(e=>e.year===s.year-1&&e.profile===s.profile);
 const local=s.continental54?s.continental54.berths[id]??[]:(row?.candidates??[]).map(c=>c.id);
 must(new Set(local).size===local.length&&local.every(id=>Object.hasOwn(s.foundation43,id)),'cupo nacional inválido');
 // Association entrants are fictional. Ranking only determines byes into an authentic qualifier;
 // no champion, goal, table, or coefficient is derived from club strength.
 const desired=s.profile==='eng'?36:27,capacity=desired-local.length;
 const q=id=>s.international52.clubs[id]?.quality??s.continental54?.foreign[id]?.quality;
 const forced=id==='north-champions'?s.continental54?.berths['north-crossborder']??[]:[];
 const seeded=[...new Set([...forced,...pool])].sort((a,b)=>Number(forced.includes(b))-Number(forced.includes(a))||q(b)-q(a)||compare(a,b));
 const prelim=seeded.length-capacity;
 must(prelim>=0&&2*prelim<=seeded.length,'universo insuficiente para el cuadro');
 const direct=seeded.slice(0,seeded.length-2*prelim);
 const matches=draw(seeded.slice(direct.length),s.seed^s.year^0xe13);
 return {local,direct,matches};
}
function bracketTable(ids,games,by){
 const rows=new Map(ids.map(id=>[id,{id,played:0,wins:0,draws:0,losses:0,gf:0,ga:0,gd:0,points:0}]));
 for(const f of games){const r=by.get(f.id);if(!r)continue;
  for(const [id,g,a] of [[f.home,r.homeGoals,r.awayGoals],[f.away,r.awayGoals,r.homeGoals]]){
   const row=rows.get(id);row.played++;row[g>a?'wins':g===a?'draws':'losses']++;row.gf+=g;row.ga+=a;row.gd+=g-a;row.points+=g>a?3:g===a?1:0;
  }
 }
 return [...rows.values()].sort((a,b)=>b.points-a.points||b.gd-a.gd||b.gf-a.gf||b.wins-a.wins||compare(a.id,b.id)).map((r,i)=>({...r,rank:i+1}));
}
const draws53=new Map();
const stageNames=['continental-round16','continental-quarter','continental-semi','continental-final'];
function continentalSchedule53(s,by,domesticFixtures=[],alternate=null){
 if(!s.continental53)return {};
 const id=alternate??continentalId53(s.profile),leagueGames=id==='europe-c'?6:8,edition=s.profile+'-'+s.year,idPrefix=edition+':'+id,eu=s.profile==='eng';
 const dates=continentalDates53(s.year,s.profile,false,s.calendar25),all=[],phases=[],regular=[],known=new Set();let champion=null,ranked=[],finish=[];
 const pool=(alternate?Object.values(s.continental54.foreign).filter(c=>c.route54===alternate):Object.values(s.international52.clubs).filter(c=>c.region===(eu?'europe':'north'))).map(c=>c.id);
 const entrants=qualification(s,pool,id);
 const clash=new Map();
 for(const f of domesticFixtures)for(const team of [f.home,f.away]){if(!clash.has(team))clash.set(team,[]);clash.get(team).push(Date.parse(f.date)/86400000);}
 const rest=s.pyramid50.domestic52.minRest;
 const conflict=(date,team)=>!((clash.get(team)??[]).every(d=>Math.abs(d-Date.parse(date)/86400000)>=rest));
 function register(row){
  must(!known.has(row.id)&&row.home!==row.away&&row.date&&!conflict(row.date,row.home)&&!conflict(row.date,row.away),'fecha en conflicto: '+row.id);
  known.add(row.id);all.push(row);return row;
 }
 function game(phase,n,slot,a,b,date,options={}){
  return register({id:idPrefix+':'+phase+':'+slot+':'+(options.leg??1),tournamentId:id,stage:phase,round:n,home:a,away:b,date,leg:options.leg??1,...(options.decider?{decider50:true}:{}),...(options.first?{firstId50:options.first}:{}),...(options.neutral?{neutral50:true}:{})});
 }
 function winner(f,first){
  const z=by.get(f.id);if(!z)return null;
  must(!f.firstId50||first,'vuelta sin ida');
  const n=z.homeGoals-z.awayGoals+(first?first.awayGoals-first.homeGoals:0);
  must(n===0?Number.isInteger(z.homePenalties)&&Number.isInteger(z.awayPenalties)&&z.homePenalties!==z.awayPenalties:z.homePenalties===undefined,'tanda incompatible con global');
  return (n?n>0:z.homePenalties>z.awayPenalties)?f.home:f.away;
 }
 function round(stage,n,pairing,windows,single=false,neutral=false){
  const ties=pairing.map(([a,b],slot)=>{
   if(single){const f=game(stage,n,slot,a,b,windows[0],{decider:true,neutral});return {fixtures:[f],winner:winner(f)};}
   const l1=game(stage,n,slot,b,a,windows[0]),l2=game(stage,n,slot,a,b,windows[1],{leg:2,decider:true,first:l1.id});
   const first=by.get(l1.id);must(first?.homePenalties===undefined,'tanda en partido de ida');
   return {fixtures:[l1,l2],winner:winner(l2,first)};
  });
  if(ties.length)phases.push({stage,ties});
  return ties.every(t=>t.winner)?ties.map(t=>t.winner):null;
 }
 const pairs=ids=>Array.from({length:ids.length/2},(_,i)=>ids.slice(i*2,i*2+2));
 const quali=round('continental-qualifier',1,pairs(entrants.matches),dates.slice(0,1),true);
 if(quali){
  const ids=[...entrants.local,...entrants.direct,...quali];let next,at;
  if(eu){
   const key=[edition,id,s.seed,Boolean(s.calendar25),...ids].join('|');
   if(!draws53.has(key)){
    const draft=europeLeagueDraw52(alternate?edition+'-'+alternate:edition,ids,s.seed,dates.slice(1,9));
    const schedule=europeanRestrictions53(draft,who=>s.international52.clubs[who]?.countryCode??s.continental54?.foreign[who]?.countryCode??'eng',s.seed^s.year);
    if(draws53.size>=28)draws53.delete(draws53.keys().next().value);
    draws53.set(key,schedule);
   }
   for(const f of draws53.get(key).filter(f=>f.round<=leagueGames))regular.push(register({...f,tournamentId:id,stage:'regular',leg:1}));
   ranked=bracketTable(ids,regular,by);
   if(regular.every(f=>by.has(f.id))){
    const qualified=ranked.map(r=>r.id);
    // Seeded paths, not a fresh random draw. Top eight enter the last 16.
    const play=round('continental-playoff',leagueGames+1,Array.from({length:8},(_,i)=>[qualified[8+i],qualified[23-i]]),dates.slice(leagueGames+1,leagueGames+3));
    if(play)next=qualified.slice(0,8).flatMap((x,i)=>[x,play[7-i]]);
   }
   at=leagueGames+3;
  }else{
   const merit=s.continental54?(!s.calendar25&&s.year===2026?['mirlo','mx-cruz-53']:entrants.local.slice(0,2)):null;
   const byes=merit?[...new Set([...merit,...entrants.direct,...ids])].slice(0,5):ids.slice(0,5);
   const first=northFirstDraw52(edition,ids,byes,s.seed,dates.slice(1,3));
   const pairings=first.fixtures.filter(f=>f.leg===1).map(f=>[f.away,f.home]);
   const survivors=round('continental-first-round',2,pairings,dates.slice(1,3));
   if(survivors)next=draw([...first.byes,...survivors],s.seed^s.year^319);
   at=3;
  }
  for(let i=0;next&&i<stageNames.length;i++){
   const final=i===stageNames.length-1;
   const current=next;
   next=round(stageNames[i],eu?leagueGames+2+i:3+i,pairs(current),dates.slice(at+i*2,at+i*2+2),final,final);
   if(final&&next){champion=next[0];finish=[champion,current.find(x=>x!==champion)];}
  }
 }
 // Keep a league-phase table available after the final, while annual archives prioritize finalists.
 const standings=ranked;
 if(finish.length)ranked=[...finish,...standings.map(r=>r.id).filter(x=>!finish.includes(x))].map((club,i)=>({...standings.find(x=>x.id===club),id:club,rank:i+1,played:all.filter(f=>by.has(f.id)&&(f.home===club||f.away===club)).length,points:standings.find(x=>x.id===club)?.points??0,gf:standings.find(x=>x.id===club)?.gf??0,ga:standings.find(x=>x.id===club)?.ga??0,gd:standings.find(x=>x.id===club)?.gd??0}));
 const playoff=all.filter(f=>f.stage!=='regular');
 const regularPlayed=regular.filter(f=>by.has(f.id)).length;
 return {[id]:{id,table:ranked,standings53:standings,regularPlayed:eu?regularPlayed:all.filter(f=>by.has(f.id)).length,regularTotal:eu?leagueGames*18:entrants.matches.length/2+51,regularComplete:eu?regularPlayed===leagueGames*18:!!champion,playoffs:{phases,fixtures:playoff,winner:champion},regularFixtures53:regular,champion,domesticEntrants53:entrants.local}};
}
function continentalAward53(t){
 const a=({'europe-a':18000000,'europe-b':11000000,'europe-c':7000000,'north-champions':9000000,'north-crossborder':5500000})[t.id];
 return Object.fromEntries(t.table.map(x=>[x.id,x.rank===1?a:x.rank===2?Math.round(a*.55):Math.round(a*.07)]));
}

// Stable seed allocation. Keep eight round slots and four home games; a
// constrained matching for each round rules out same-association ties and
// a third opponent from an association. This is not UEFA's four-pot draw.
function europeanRestrictions53(games,association,seed){
 const clubs=[...new Set(games.flatMap(f=>[f.home,f.away]))],rounds=[...new Set(games.map(f=>f.round))];
 must(clubs.length===36&&rounds.length===8&&clubs.every(association),'sorteo incompleto');
 const groups=new Map();
 for(const c of clubs){const k=String(association(c));groups.set(k,[...(groups.get(k)??[]),c]);}
 for(let attempt=0;attempt<360;attempt++){
  const left=[],right=[];let side=0;const max=attempt<300?2:8;
  const key=(seed^Math.imul(attempt+1,0x9e3779b1))>>>0;
  for(const team of draw([...groups.keys()],key))
   for(const c of draw(groups.get(team),key^0xc711)){(side++%2?right:left).push(c);}
  const opponents=new Map(clubs.map(c=>[c,new Set()])),counts=new Map(clubs.map(c=>[c,{}])),out=[];
  for(const round of rounds){
   const chosen=new Map(),slots=games.filter(f=>f.round===round);
   const key2=(key^Math.imul(round,0x26719))>>>0;
   const roads=new Map(left.map(a=>[a,draw(right.filter(b=>association(a)!==association(b)&&!opponents.get(a).has(b)&&(counts.get(a)[association(b)]??0)<max&&(counts.get(b)[association(a)]??0)<max),key2^hash(round,a)).sort((b,c)=>{
    const pressure=d=>(counts.get(a)[association(d)]??0)+(counts.get(d)[association(a)]??0);return pressure(b)-pressure(c);
   })]));
   function find(a,used){
    for(const b of roads.get(a)){
     if(used.has(b))continue;used.add(b);
     if(!chosen.has(b)||find(chosen.get(b),used)){chosen.set(b,a);return true;}
    }
    return false;
   }
   if(![...left].sort((a,b)=>roads.get(a).length-roads.get(b).length||compare(a,b)).every(a=>find(a,new Set())))break;
   [...chosen].sort(([a],[b])=>compare(a,b)).forEach(([b,a],i)=>{
    for(const [p,q] of [[a,b],[b,a]]){opponents.get(p).add(q);const k=association(q),o=counts.get(p);o[k]=(o[k]??0)+1;}
    out.push({...slots[i],home:round%2?a:b,away:round%2?b:a});
   });
  }
  if(out.length===games.length)return out;
 }
 throw new RangeError('Continental 53: sorteo europeo no encontrado');
}

return {continentalId53,isContinental53,foreignFoundation53,foundationWithForeign53,continentalDates53,assertContinental53,continentalSchedule53,continentalAward53,europeanRestrictions53};
})();
const __mod_domestic52 = (()=>{
'use strict';
const {leagueGrid77} = __mod_calendar77;
const {continentalDates53,isContinental53} = __mod_continental53;
// Versioned domestic rules for new Alfa 2 careers. Alfa 1 calendars remain byte-recoverable.
const day=86400000;
const add=(date,n)=>new Date(Date.parse(date+'T00:00:00Z')+day*n).toISOString().slice(0,10);
const dt=d=>Date.parse(d+'T00:00:00Z')/day;
const validDate55=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(dt(d))&&new Date(dt(d)*day).toISOString().slice(0,10)===d;
const oldRule=['points','gd','gf','wins','id'];
const advancedRule=['points','gd','gf','headpoints','headaway','id'];
const defensiveRule=['points','gd','wins','gf','id'];
const domesticOptions52=Object.freeze({standard:oldRule,headToHead:advancedRule,wins:defensiveRule});
const check=(ok,msg)=>{if(!ok)throw RangeError('Calendario alfa 2: '+msg);};
function domesticRules52(tieRule='headToHead',minRest=3){
 check(Object.hasOwn(domesticOptions52,tieRule)&&Number.isInteger(minRest)&&minRest>=2&&minRest<=3,'regla no admitida');
 return {version:1,tieRule,minRest,changes:{},rewards:true};
}
function validateDomestic52(d){
 if(!d)return;
 check(d.version===1&&d.rewards===true&&Object.hasOwn(domesticOptions52,d.tieRule)&&Number.isInteger(d.minRest)&&d.minRest>=2&&d.minRest<=3&&d.changes&&typeof d.changes==='object'&&!Array.isArray(d.changes),'reglas inválidas');
 for(const [id,x] of Object.entries(d.changes))check(/^[A-Za-z0-9:_-]{5,98}$/.test(id)&&x&&Object.keys(x).length===2&&validDate55(x.from)&&validDate55(x.to)&&dt(x.to)>dt(x.from)&&dt(x.to)<=dt(x.from)+3,'aplazamiento inválido');
}
function rankDomestic52(rows,fixtures,by,order=oldRule){
 const attrs=(row,k)=>row[k]??0;
 const compare=(a,b)=>a.id<b.id?-1:a.id>b.id?1:0;
 function loop(group,i){
  if(group.length<=1||i>=order.length)return group;
  const k=order[i];
  if(k==='id')return [...group].sort(compare);
  const values=new Map(group.map(r=>[r.id,attrs(r,k)]));
  if(k==='headpoints'||k==='headaway'){
   for(const r of group)values.set(r.id,0);
   // Both head-to-head criteria use the same tied mini-table, rather
   // than changing the opponents counted after splitting by head points.
   const m=new Map(group.map(r=>[r.id,{headpoints:0,headaway:0}]));
   for(const f of fixtures){
    const a=by.get(f.id),home=m.get(f.home),away=m.get(f.away);if(!a||!home||!away)continue;
    home.headpoints+=a.homeGoals>a.awayGoals?3:a.homeGoals===a.awayGoals?1:0;
    away.headpoints+=a.awayGoals>a.homeGoals?3:a.homeGoals===a.awayGoals?1:0;
    away.headaway+=a.awayGoals;
   }
   for(const r of group)values.set(r.id,m.get(r.id)[k]);
   if(k==='headpoints'&&order[i+1]==='headaway')return [...group].sort((a,b)=>m.get(b.id).headpoints-m.get(a.id).headpoints||m.get(b.id).headaway-m.get(a.id).headaway||compare(a,b));
  }
  const bands=new Map();for(const r of group){const n=values.get(r.id);if(!bands.has(n))bands.set(n,[]);bands.get(n).push(r);}
  return [...bands.entries()].sort((a,b)=>b[0]-a[0]).flatMap(([,g])=>loop(g,i+1));
 }
 return loop(rows,0).map((r,i)=>({...r,rank:i+1}));
}
function postponed52(f,d){
 const x=d?.changes?.[f.id];
 if(!x)return f;
 check(x.from===f.date&&f.stage==='regular','tipo de fixture no aplazable');
 return {...f,date:x.to,originalDate52:x.from};
}
function reserveDays52(s){
 const start=leagueGrid77(s).startDate,set=new Set([add(start,3)]);
 for(let i=0;i<7;i++){set.add(add(start,17+21*i));set.add(add(start,10+21*i));}
 set.add(add(start,10+21*4+14)); // vuelta semifinal de Copa de Liga
 return set;
}
// Only reserve unknown international fixtures the club is eligible to play.
function continentalReserve55(s,id){
 if(!s.continental53)return [];
 const dates=continentalDates53(s.year,s.profile,!!s.continental54,s.calendar25);
 if(!s.edition55)return dates;
 if(s.continental54){
  const berths=s.continental54.berths,has=k=>berths[k]?.includes(id);
  if(s.profile==='mx')return [...(has('north-champions')?dates.slice(0,10):[]),...(s.pyramid50.membership[id]===1?dates.slice(10):[])];
  return has('europe-a')||has('europe-b')?dates:has('europe-c')?dates.slice(0,16):[];
 }
 const prior=s.international52?.eligibility?.find(e=>e.year===s.year-1&&e.profile===s.profile);
 return prior?.candidates.some(x=>x.id===id)?dates:[];
}
function findPostponement52(s,fixture,t){
 const cfg=s.pyramid50?.domestic52,played=new Set(s.results.map(z=>z.id));
 if(!cfg||fixture?.stage!=='regular'||isContinental53(fixture.tournamentId)||cfg.changes[fixture.id]||played.has(fixture.id)||fixture.date!==t.day||![fixture.home,fixture.away].includes(s.clubId))return null;
 const rest=cfg.minRest,all=[...t.season.fixtures,...Object.values(t.status.tournaments).flatMap(z=>z.playoffs.fixtures)],reserved=reserveDays52(s);
 // Keep even undrawn continental dates safe; a postponement may not invalidate a future bracket.
 for(const id of [fixture.home,fixture.away])for(const date of continentalReserve55(s,id))reserved.add(date);
 for(let d=2;d<=3;d++){
  const target=add(fixture.date,d);
  // Phases not yet drawn still block their national knockout windows.
  // Each moved game also needs verification against every known match for both clubs.
  if(reserved.has(target))continue;
  if([...reserved].some(x=>Math.abs(dt(x)-dt(target))<rest))continue;
  if(all.some(f=>f.id!==fixture.id&&[f.home,f.away].some(c=>c===fixture.home||c===fixture.away)&&Math.abs(dt(f.date)-dt(target))<rest))continue;
  return {from:fixture.date,to:target};
 }
 return null;
}
const byName=(a,b)=>a<b?-1:a>b?1:0;
function hashed(x,seed){
 let n=(seed^2166136261)>>>0;
 for(const c of x)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;
 return n;
}
function draw(ids,key){return [...ids].sort((a,b)=>hashed(a,key)-hashed(b,key)||byName(a,b));}
function match(s,t,stage,round,slot,a,b,d,{decider=false,neutral=false,firstId,direct=false,leg=1}={}){
 return {id:[s.profile+'-'+s.year,t,stage,round,slot,leg].join(':'),tournamentId:t,stage,round,home:a,away:b,date:add(leagueGrid77(s).startDate,d),leg,...(decider?{decider50:true}:{}),...(neutral?{neutral50:true}:{}),...(firstId?{firstId50:firstId}:{}),...(direct?{directPenalties52:true}:{})};
}
function resolveWinner(f,results,first=null){
 const z=results.get(f.id);if(!z)return null;
 if(f.firstId50)check(first,'falta acta de ida');
 const n=z.homeGoals-z.awayGoals+(first?first.awayGoals-first.homeGoals:0);
 check(n===0?Number.isInteger(z.homePenalties)&&Number.isInteger(z.awayPenalties)&&z.homePenalties!==z.awayPenalties:z.homePenalties===undefined,'desempate incoherente');
 return (n!==0?n>0:z.homePenalties>z.awayPenalties)?f.home:f.away;
}
const phase=(stage,ties)=>({stage,ties});
function report(id,phases,champion,runners,results,total){
 const fixtures=phases.flatMap(p=>p.ties.flatMap(t=>t.fixtures));
 const table=(runners??[]).map((club,i)=>({id:club,rank:i+1,played:fixtures.filter(f=>f.home===club||f.away===club).length,points:0,wins:0,gf:0,ga:0,gd:0}));
 return {id,table,regularComplete:!!champion,regularPlayed:fixtures.filter(f=>results.has(f.id)).length,regularTotal:total,playoffs:{phases,fixtures,winner:champion},champion};
}
function extraCups52(s,clubs,results){
 if(!s.pyramid50?.domestic52)return {};
 const id='league-cup',power=2**Math.floor(Math.log2(clubs.length)),entrants=draw(clubs,s.seed^s.year^0x28497),pre=entrants.length-power;
 let players=entrants.slice(0,2*pre),byes=entrants.slice(2*pre),champion=null,runners=null;
 const stages=[];
 for(let i=0;players.length>=2;i++){
  const final=players.length===2&&!byes.length,semi=players.length===4&&!byes.length;
  const stage=final?'league-final':semi?'league-semi':i===0?'league-preliminary':'league-knockout',r=i+1,when=10+21*i,ties=[];
  for(let j=0;j<players.length;j+=2){
   const [a,b]=players.slice(j,j+2),slot=j/2;
   if(semi){
    const ida=match(s,id,stage,r,slot,b,a,when),vuelta=match(s,id,stage,r,slot,a,b,when+14,{decider:true,firstId:ida.id,leg:2});
    check(results.get(ida.id)?.homePenalties===undefined,'la ida no tiene penaltis');
    ties.push({fixtures:[ida,vuelta],winner:resolveWinner(vuelta,results,results.get(ida.id))});
   }else{
    const f=match(s,id,stage,r,slot,a,b,when,{decider:true,neutral:final,direct:!final});
    ties.push({fixtures:[f],winner:resolveWinner(f,results)});
   }
  }
  stages.push(phase(stage,ties));
  if(ties.some(t=>!t.winner))break;
  if(final){champion=ties[0].winner;runners=[champion,players.find(x=>x!==champion)];break;}
  players=draw([...ties.map(t=>t.winner),...byes],s.seed^s.year^71537^Math.imul(i+1,1778243));byes=[];
 }
 const out={[id]:report(id,stages,champion,runners,results,clubs.length+1)};
 const previous=s.archive.findLast(a=>a.year===s.year-1);
 const top=previous?.champions[s.profile==='eng'?'league':'clausura'],cup=previous?.champions['national-cup'],runner=previous?.runner52;
 if(top&&cup){
  const other=top===cup?runner:cup;
  if(other&&other!==top&&clubs.includes(top)&&clubs.includes(other)){
   const n='super-cup',f=match(s,n,'super-final',1,0,top,other,3,{decider:true,neutral:true,direct:true}),w=resolveWinner(f,results);
   out[n]=report(n,[phase('super-final',[{fixtures:[f],winner:w}])],w,w?[w,w===top?other:top]:null,results,1);
  }
 }
 return out;
}
function cupRoundMoney52(t,round,phase,winner){
 const ladder=t==='national-cup'?360000:t==='league-cup'?225000:700000;
 return Math.round(ladder*(1+Math.min(round,8)*.4)*(winner?1:.35)*(phase.endsWith('final')&&!phase.endsWith('semi-final')?1.3:1));
}

return {domesticOptions52,domesticRules52,validateDomestic52,rankDomestic52,postponed52,continentalReserve55,findPostponement52,extraCups52,cupRoundMoney52};
})();
const __mod_competition42 = (()=>{
'use strict';
const {rankDomestic52} = __mod_domestic52;
const standard=Object.freeze(['points','gd','gf','wins','id']);
const competitionProfiles42=Object.freeze({
 mx:Object.freeze({id:'mx',revision:'mx-fiction-1',teams:18,legs:1,tournaments:Object.freeze(['apertura','clausura']),playoff:true}),
 eng:Object.freeze({id:'eng',revision:'eng-fiction-1',teams:20,legs:2,tournaments:Object.freeze(['league']),playoff:false})
});
const own=(o,k)=>Object.hasOwn(o,k);
const idOK=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x);
const ascii=(a,b)=>a<b?-1:a>b?1:0;
const dayMs=86400000;
function parseDate(s) {
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new RangeError('Usa fecha ISO AAAA-MM-DD');
 const t=Date.parse(s+'T00:00:00.000Z');
 if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==s) throw new RangeError('Fecha inválida');
 return t;
}
function plus(s,d) {
 const out=new Date(parseDate(s)+d*dayMs).toISOString().slice(0,10);
 parseDate(out);return out;
}
function rules(keys) {
 if(!Array.isArray(keys)||keys.length<2||keys[0]!=='points'||keys.at(-1)!=='id'||new Set(keys).size!==keys.length||keys.some(x=>![...standard,'headpoints','headaway'].includes(x)))throw new RangeError('Criterios: points inicial e id final, sin repeticiones');
 return Object.freeze([...keys]);
}
function roundRobin(ids) {
 const ring=[...ids],out=[];
 for(let r=0;r<ids.length-1;r++){
  for(let i=0;i<ids.length/2;i++){
   const a=ring[i],b=ring.at(-1-i);
   const flip=i===0?r%2===1:i%2===1;
   out.push({round:r+1,slot:i+1,home:flip?b:a,away:flip?a:b});
  }
  ring.splice(1,0,ring.pop());
 }
 return out;
}
function createSeason42({profile,seasonId,clubIds,startDate,clausuraDate,tieBreakers=standard}) {
 if(!own(competitionProfiles42,profile)||!idOK(seasonId))throw new RangeError('Perfil o temporada inválidos');
 const p=competitionProfiles42[profile];
 if(!Array.isArray(clubIds)||clubIds.length!==p.teams||new Set(clubIds).size!==p.teams||clubIds.some(k=>!idOK(k)))throw new RangeError('Clubes inválidos o duplicados');
 parseDate(startDate); const cut=profile==='mx'?(clausuraDate??plus(startDate,182)):null;
 // Last game of Apertura is day 16*7+42; disallow overlapping competitions by default.
 if(cut!==null&&parseDate(cut)<=parseDate(plus(startDate,154)))throw new RangeError('Clausura solapa la fase final de Apertura');
 if(profile!=='mx'&&clausuraDate!==undefined)throw new RangeError('Clausura sólo aplica a mx');
 const leg1=roundRobin(clubIds),rev=(x)=>({...x,home:x.away,away:x.home});
 const fixtures=p.tournaments.flatMap((t,k)=>{
  const first=k?leg1.map(rev):leg1;
  const full=p.legs===2?[...first,...first.map(x=>({...rev(x),round:x.round+p.teams-1}))]:first;
  return full.map(x=>Object.freeze({id:[seasonId,p.revision,t,'R'+x.round,'S'+x.slot].join(':'),round:x.round,home:x.home,away:x.away,date:plus(k?cut:startDate,(x.round-1)*7),tournamentId:t,stage:'regular',leg:x.round>=p.teams?2:1}));
 });
 return Object.freeze({profile,ruleRevision:p.revision,seasonId,clubIds:Object.freeze([...clubIds]),tournamentIds:p.tournaments,fixtures:Object.freeze(fixtures),tieBreakers:rules(tieBreakers)});
}
const score=x=>Number.isSafeInteger(x)&&x>=0&&x<=999;
function keyed(results) {
 if(!Array.isArray(results))throw new TypeError('Resultados: usa una lista');
 const data=new Map();
 for(const r of results){
  if(typeof r?.id!=='string'||data.has(r.id)||!score(r.homeGoals)||!score(r.awayGoals))throw new RangeError('Resultado inválido o duplicado');
  if((r.homePenalties!==undefined||r.awayPenalties!==undefined)&&(!score(r.homePenalties)||!score(r.awayPenalties)||r.homePenalties===r.awayPenalties))throw new RangeError('Tanda inválida o empatada');
  data.set(r.id,r);
 }
 return data;
}
const selectTournament=(season,id)=>{
 const t=id??season.tournamentIds[0];
 if(!season.tournamentIds.includes(t))throw new RangeError('Torneo desconocido');
 return t;
};
function makeTable(season,list,byId){
 const rows=new Map(season.clubIds.map(id=>[id,{id,played:0,points:0,wins:0,draws:0,losses:0,gf:0,ga:0,gd:0}]));
 for(const f of list){
  const v=byId.get(f.id); if(!v)continue;
  if(v.homePenalties!==undefined)throw new RangeError('Sin tanda en fase regular');
  for(const [id,gf,ga] of [[f.home,v.homeGoals,v.awayGoals],[f.away,v.awayGoals,v.homeGoals]]){
   const r=rows.get(id);r.played++;r.points+=gf>ga?3:gf===ga?1:0;r[gf>ga?'wins':gf===ga?'draws':'losses']++;r.gf+=gf;r.ga+=ga;r.gd+=gf-ga;
  }
 }
 if(season.tieBreakers.includes('headpoints')||season.tieBreakers.includes('headaway'))return rankDomestic52([...rows.values()],list,byId,season.tieBreakers);
 return [...rows.values()].sort((a,b)=>{
  for(const k of season.tieBreakers){const n=k==='id'?ascii(a.id,b.id):b[k]-a[k];if(n)return n;}
  return 0;
 }).map((r,i)=>({...r,rank:i+1}));
}
function phase(season,t,regularEnd,stage,stageIndex,pairs,byId){
 const ties=pairs.map(([top,bottom],i)=>{
  const id=[season.seasonId,season.ruleRevision,t,stage,'T'+(i+1)].join(':');
  const fixtures=[1,2].map(leg=>({id:id+':L'+leg,round:stageIndex+1,home:leg===1?bottom.id:top.id,away:leg===1?top.id:bottom.id,date:plus(regularEnd,7*(stageIndex*2+leg)),tournamentId:t,stage,leg}));
  const [first,second]=fixtures.map(f=>byId.get(f.id));
  if(first?.homePenalties!==undefined||second&&!first)throw new RangeError('Tanda en ida o vuelta sin ida');
  let aggregate=null,winner=null,pending='fixtures',decider=null;
  if(first&&second){
   aggregate={top:first.awayGoals+second.homeGoals,bottom:first.homeGoals+second.awayGoals};
   const diff=aggregate.top-aggregate.bottom;
   if(second.homePenalties!==undefined&&(diff!==0||stage!=='final')) throw new RangeError('Tanda sólo en final empatada en global');
   if(diff){winner=diff>0?top:bottom;decider='aggregate';}
   else if(stage!=='final'){winner=top;decider='seed';}
   else if(second.homePenalties!==undefined){winner=second.homePenalties>second.awayPenalties?top:bottom;decider='penalties';}
   pending=winner?null:'penalties';
  }
  return {id,top,bottom,fixtures,aggregate,winner,pending,decider};
 });
 return {stage,ties,complete:ties.every(x=>x.winner!==null)};
}
const bySeed=(a,b)=>a.rank-b.rank;
function makePlayoffs(season,t,list,table,byId){
 if(season.profile!=='mx')return {status:'not-applicable',phases:[],fixtures:[],winner:null};
 if(!list.every(f=>byId.has(f.id)))return {status:'waiting-regular',phases:[],fixtures:[],winner:null};
 const seeds=table.slice(0,8),end=list.at(-1).date;
 const q=phase(season,t,end,'quarterfinal',0,[0,1,2,3].map(i=>[seeds[i],seeds[7-i]]),byId);
 const phases=[q];
 if(q.complete){
  const w=q.ties.map(x=>x.winner).sort(bySeed);
  const s=phase(season,t,end,'semifinal',1,[[w[0],w[3]],[w[1],w[2]]],byId);phases.push(s);
  if(s.complete)phases.push(phase(season,t,end,'final',2,[s.ties.map(x=>x.winner).sort(bySeed)],byId));
 }
 const winner=phases[2]?.ties[0].winner?.id??null;
 return {status:winner?'complete':'playing',phases,fixtures:phases.flatMap(p=>p.ties.flatMap(tie=>tie.fixtures)),winner};
}
function competitionStatus42(season,results=[]){
 const byId=keyed(results),allowed=new Set(), tournaments={};
 for(const t of season.tournamentIds){
  const list=season.fixtures.filter(f=>f.tournamentId===t);
  const table=makeTable(season,list,byId);
  const playoffs=makePlayoffs(season,t,list,table,byId);
  for(const f of [...list,...playoffs.fixtures])allowed.add(f.id);
  const regularComplete=list.every(f=>byId.has(f.id));
  tournaments[t]={id:t,table,regularTotal:list.length,regularPlayed:list.filter(f=>byId.has(f.id)).length,regularComplete,playoffs,champion:season.profile==='mx'?playoffs.winner:(regularComplete?table[0].id:null)};
 }
 for(const id of byId.keys())if(!allowed.has(id))throw new RangeError('Resultado sin fixture habilitado: '+id);
 return {seasonId:season.seasonId,profile:season.profile,tournaments};
}
function standings42(season,results=[],{tournamentId}={}) {
 return competitionStatus42(season,results).tournaments[selectTournament(season,tournamentId)].table;
}
function playoffs42(season,results=[],{tournamentId}={}) {
 return competitionStatus42(season,results).tournaments[selectTournament(season,tournamentId)].playoffs;
}

return {competitionProfiles42,createSeason42,competitionStatus42,standings42,playoffs42};
})();
const __mod_competition50 = (()=>{
'use strict';
const {leagueGrid77} = __mod_calendar77;
const {crossBorder54} = __mod_continental54;
const {continentalSchedule53,continentalDates53} = __mod_continental53;
const {domesticRules52,domesticOptions52,validateDomestic52,postponed52,rankDomestic52,extraCups52} = __mod_domestic52;
// V0.5 alpha: shared calendar, two divisions and the first national knockout cup.
const {createSeason42,competitionStatus42} = __mod_competition42;
const cycle=86400000;
const pyramidRules50=Object.freeze({eng:Object.freeze({clubs1:20,clubs2:24,direct:2,relegation:3,playoff:[3,4,5,6]}),mx:Object.freeze({clubs1:18,clubs2:16,direct:1,relegation:2,playoff:[2,3,4,5]})});
const check=(ok,msg)=>{if(!ok)throw new RangeError('Competiciones 05: '+msg);};
const compare=(a,b)=>a<b?-1:a>b?1:0;
const plus=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*cycle).toISOString().slice(0,10);
const iso=y=>y+'-07-10';
const divPrefix=p=>p+'-d2-';
const lowIds=(p,n)=>Array.from({length:n},(_,i)=>divPrefix(p)+String(i+1).padStart(2,'0'));
const rounds=(ids)=>{
 const ring=[...ids],out=[];
 for(let week=1;week<ids.length;week++){
  for(let slot=0;slot<ring.length/2;slot++){
   let a=ring[slot],b=ring.at(-slot-1);
   if((slot===0?week%2===0:slot%2===1))[a,b]=[b,a];
   out.push({home:a,away:b,round:week,slot});
  }
  ring.splice(1,0,ring.pop());
 }
 return out;
};
function initPyramid50(profile,top,world,year,rules52=null,identity53=null){
 const r=pyramidRules50[profile];
 check(r&&Array.isArray(top)&&top.length===r.clubs1,'primera división');
 const bottom=identity53??lowIds(profile,r.clubs2);
 check(bottom.length===r.clubs2&&new Set([...top,...bottom]).size===r.clubs1+r.clubs2,'membresía inicial inválida');
 const membership=Object.fromEntries([...top.map(x=>[x,1]),...bottom.map(x=>[x,2])]);
 return {rev:1,reference:identity53?'2026/27':'2025/26',year,membership,...(rules52?{domestic52:domesticRules52(rules52.tieRule,rules52.minRest)}:{}),baseline:Object.fromEntries(Object.keys(membership).map(id=>{
  const c=world.clubs[id];check(c,'club no registrado en el mundo');return [id,{rights:c.rights,sponsor:c.sponsor,venue:c.venue}];
 })),movements:[]};
}
function listSecond50(profile){return lowIds(profile,pyramidRules50[profile].clubs2);}
function applyDivisionMoney50(pyramid,world,effectiveDay=world.day){
 for(const [id,d] of Object.entries(pyramid.membership)){
  const b=pyramid.baseline[id],c=world.clubs[id],f=d===1?1:.70;
  // Recurring rights, sponsorship and gate baseline; no artificial cash injection.
  c.rights=Math.round(b.rights*f);c.sponsor=Math.round(b.sponsor*(d===1?1:.85));c.venue=Math.round(b.venue*(d===1?1:.75));
 }
 // The world forecasts a year of fixtures-independent income. Re-price only
 // uncollected, regular receipts on or after the boundary; keep IDs, loans,
 // wage obligations, awards and completed entries untouched.
 for(const e of world.economy.events){
  if(e.status!=='pending'||e.day<effectiveDay||e.kind!=='income')continue;
  const c=world.clubs[e.clubId];
  if(e.id==='rights:'+e.clubId+':'+e.day)e.amount=c.rights;
  if(e.id==='patron:'+e.clubId+':'+e.day)e.amount=c.sponsor;
 }
}
function assertPyramid50(s){
 const p=s.pyramid50,r=pyramidRules50[s.profile];if(p?.domestic52)validateDomestic52(p.domestic52);
 check(p?.rev===1&&['2025/26','2026/27'].includes(p.reference)&&p.year===s.year&&r,'versión de pirámide');
 const known=Object.keys(s.foundation43??{}),ids=Object.keys(p.membership??{});
 check(ids.length===known.length&&Object.keys(p.baseline??{}).length===known.length&&Array.isArray(p.movements),'membresía incompleta');
 for(const id of ids){
  const b=p.baseline[id];check(Object.hasOwn(s.foundation43,id)&&s.world40.clubs[id]&&[1,2].includes(p.membership[id]),'afiliación inválida');
  check(b&&['rights','sponsor','venue'].every(k=>Number.isSafeInteger(b[k])&&b[k]>=0),'contabilidad base inválida');
 }
 check(ids.filter(id=>p.membership[id]===1).length===r.clubs1&&ids.filter(id=>p.membership[id]===2).length===r.clubs2,'tamaño de división');
 for(const m of p.movements)check(Number.isInteger(m.year)&&m.year>=(s.calendar25?2025:2026)&&m.year<s.year&&m.up?.length===r.relegation&&m.down?.length===r.relegation&&new Set([...m.up,...m.down]).size===2*r.relegation&&[...m.up,...m.down].every(id=>ids.includes(id)),'traspaso de división inválido');
}
function table(ids,fixtures,result,tieRule=null){
 const map=Object.fromEntries(ids.map(id=>[id,{id,played:0,points:0,wins:0,draws:0,losses:0,gf:0,ga:0,gd:0}]));
 for(const f of fixtures){
  const a=result.get(f.id);if(!a)continue;
  check(a.homePenalties===undefined,'tanda en liga');
  for(const [id,gf,ga] of [[f.home,a.homeGoals,a.awayGoals],[f.away,a.awayGoals,a.homeGoals]]){
   const r=map[id];r.played++;r.gf+=gf;r.ga+=ga;r.gd+=gf-ga;
   r.points+=gf>ga?3:gf===ga?1:0;r[gf>ga?'wins':gf===ga?'draws':'losses']++;
  }
 }
 if(tieRule)return rankDomestic52(Object.values(map),fixtures,result,domesticOptions52[tieRule]);
 return Object.values(map).sort((a,b)=>b.points-a.points||b.gd-a.gd||b.gf-a.gf||b.wins-a.wins||compare(a.id,b.id)).map((r,i)=>({...r,rank:i+1}));
}
function draw50(ids,seed){
 const hash=k=>{let h=seed>>>0;for(const x of k)h=Math.imul(h^x.charCodeAt(0),16777619)>>>0;return h;};
 return [...ids].sort((a,b)=>hash(a)-hash(b)||compare(a,b));
}
const cupId='national-cup',d2='second';
function fixture(edition,k,round,slot,home,away,date,opts={}){
 return {id:[edition,k,opts.stage??'regular','R'+round,'S'+slot].join(':')+(opts.legMark??''),tournamentId:k,stage:opts.stage??'regular',round,leg:opts.leg??1,home,away,date,...(opts.decider?{decider50:true}:{}),...(opts.neutral?{neutral50:true}:{}),...(opts.firstId?{firstId50:opts.firstId}:{})};
}
function winner(f,a,first){
 if(!a)return null;
 const diff=a.homeGoals-a.awayGoals+(first?first.awayGoals-first.homeGoals:0);
 if(diff){check(a.homePenalties===undefined,'tanda sin empate');return diff>0?f.home:f.away;}
 check(Number.isSafeInteger(a.homePenalties)&&Number.isSafeInteger(a.awayPenalties)&&a.homePenalties!==a.awayPenalties,'sin tanda en empate');
 return a.homePenalties>a.awayPenalties?f.home:f.away;
}
function promotion(s,base,ranking,ended,result){
 if(!ended)return {status:'waiting-regular',fixtures:[],phases:[],winner:null};
 const ids=pyramidRules50[s.profile].playoff.map(n=>ranking[n-1].id),end=base.map(x=>x.date).sort().at(-1),edition=s.profile+'-'+s.year;
 const phases=[],semi=[];
 for(const [i,[a,b]] of [[ids[0],ids[3]],[ids[1],ids[2]]].entries()){
  const first=fixture(edition,d2,1,i,b,a,plus(end,7),{stage:'promotion-semi',legMark:':L1'}),second=fixture(edition,d2,1,i,a,b,plus(end,14),{stage:'promotion-semi',leg:2,legMark:':L2',firstId:first.id,decider:true});
  const one=result.get(first.id),two=result.get(second.id);
  check(!two||one,'vuelta antes de ida');
  check(one?.homePenalties===undefined,'tanda en ida');
  semi.push({fixtures:[first,second],winner:winner(second,two,one)});
 }
 phases.push({stage:'promotion-semi',ties:semi});
 const ready=semi.map(t=>t.winner);
 if(ready.every(Boolean)){
  const f=fixture(edition,d2,2,0,ready[0],ready[1],plus(end,21),{stage:'promotion-final',neutral:true,decider:true});
  phases.push({stage:'promotion-final',ties:[{fixtures:[f],winner:winner(f,result.get(f.id))}]});
 }
 const final=phases[1]?.ties[0].winner??null;
 return {status:final?'complete':'playing',fixtures:phases.flatMap(p=>p.ties.flatMap(t=>t.fixtures)),phases,winner:final};
}
function cup(s,ids,result){
 const edition=s.profile+'-'+s.year,start=leagueGrid77(s).startDate,size=2**Math.floor(Math.log2(ids.length)),entrants=draw50(ids,s.seed^s.year),matches=entrants.length-size;
 let next=entrants.slice(0,matches*2),byes=entrants.slice(matches*2);
 const phases=[],all=[];let champion=null,finalists=null;
 for(let i=0;next.length>=2;i++){
  const stage=next.length===2&&!byes.length?'cup-final':i===0?'cup-preliminary':'cup-knockout';
  const pairs=[];
  for(let j=0;j<next.length;j+=2){
   const f=fixture(edition,cupId,i+1,j/2,next[j],next[j+1],plus(start,17+21*i),{stage,decider:true,neutral:stage==='cup-final'});
   const won=winner(f,result.get(f.id));
   pairs.push({fixtures:[f],winner:won});all.push(f);
  }
  phases.push({stage,ties:pairs});
  if(!pairs.every(t=>t.winner))break;
  if(stage==='cup-final'){champion=pairs[0].winner;finalists=[champion,next.find(id=>id!==champion)];break;}
  next=draw50([...pairs.map(t=>t.winner),...byes],s.seed^s.year^(i+1)*311);byes=[];
 }
 const ranks=finalists?.map((id,i)=>({id,rank:i+1,played:all.filter(f=>f.home===id||f.away===id).length,points:0,gf:0,ga:0,gd:0}))??[];
 return {id:cupId,table:ranks,regularComplete:!!champion,regularPlayed:all.filter(f=>result.has(f.id)).length,regularTotal:ids.length-1,playoffs:{phases,fixtures:all,winner:champion},champion};
}
const layouts=new Map();
function fixtures50(s){
 const p=s.pyramid50,ids=Object.keys(p.membership).sort(compare),upper=ids.filter(id=>p.membership[id]===1),lower=ids.filter(id=>p.membership[id]===2),k=[s.profile,s.year,Boolean(s.calendar25),...upper,...lower].join('|');
 if(!layouts.has(k)){
  const edition=s.profile+'-'+s.year,season=createSeason42({profile:s.profile,seasonId:edition,clubIds:upper,...leagueGrid77(s)});
  const rr=rounds(lower),second=[...rr,...rr.map(x=>({...x,home:x.away,away:x.home,round:x.round+lower.length-1}))].map(x=>fixture(edition,d2,x.round,x.slot,x.home,x.away,plus(leagueGrid77(s).secondDate,(x.round-1)*7)));
  if(layouts.size>40)layouts.delete(layouts.keys().next().value);
  layouts.set(k,{season,second,all:ids,lower,upper});
 }
 return layouts.get(k);
}
function schedulePyramid50(s,results=s.results){
 const cached=fixtures50(s),{all,lower,upper}=cached,d=s.pyramid50.domestic52;
 const season=d?{...cached.season,tieBreakers:domesticOptions52[d.tieRule],fixtures:cached.season.fixtures.map(f=>postponed52(f,d)).sort((a,b)=>compare(a.date,b.date)||compare(a.id,b.id))}:cached.season;
 const second=d?cached.second.map(f=>postponed52(f,d)):cached.second,edition=season.seasonId,by=new Map();
 for(const z of results){
  check(z&&typeof z.id==='string'&&!by.has(z.id)&&[z.homeGoals,z.awayGoals].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=999),'resultado inválido o repetido');
  check(z.homePenalties===undefined?z.awayPenalties===undefined:[z.homePenalties,z.awayPenalties].every(n=>Number.isInteger(n)&&n>=0&&n<=999)&&z.homePenalties!==z.awayPenalties,'tanda inválida');by.set(z.id,z);
 }
 const main=competitionStatus42(season,results.filter(z=>z.id.startsWith(edition+':'+season.ruleRevision+':')));
 const tbl=table(lower,second,by,d?.tieRule),played=second.filter(f=>by.has(f.id)).length,promo=promotion(s,second,tbl,played===second.length,by),c=cup(s,all,by);
 const lowerTable={id:d2,table:tbl,regularPlayed:played,regularTotal:second.length,regularComplete:played===second.length,playoffs:promo,champion:promo.winner?tbl[0].id:null};
 const domestic={...main.tournaments,[d2]:lowerTable,[cupId]:c,...extraCups52(s,all,by)},domesticBase=[...season.fixtures,...second];
 const blocked=[...domesticBase,...Object.values(domestic).flatMap(t=>t.playoffs.fixtures)];
 const international=continentalSchedule53(s,by,blocked);
 if(s.continental54){
  if(s.profile==='eng')for(const id of ['europe-b','europe-c'])Object.assign(international,continentalSchedule53(s,by,blocked,id));
  else Object.assign(international,crossBorder54(s,by,continentalDates53(s.year,s.profile,true,s.calendar25).slice(10)));
 }
 const tournaments={...domestic,...international},base=[...domesticBase,...Object.values(international).flatMap(t=>t.regularFixtures53)],fixtures=[...base,...Object.values(tournaments).flatMap(t=>t.playoffs.fixtures)];
 const legal=new Map(fixtures.map(f=>[f.id,f]));
 if(d){const movable=new Set(domesticBase.map(f=>f.id));for(const id of Object.keys(d.changes))check(movable.has(id),'aplazamiento sin jornada doméstica');}
 for(const row of results){
  const f=legal.get(row.id);check(f,'fixture inexistente');
  check((row.home===undefined||row.home===f.home)&&(row.away===undefined||row.away===f.away)&&(row.date===undefined||row.date===f.date),'fixture diferente');
 }
 const pending=fixtures.filter(f=>!by.has(f.id)).sort((a,b)=>compare(a.date,b.date)||compare(a.id,b.id));
 const day=pending[0]?.date??null,batch=pending.filter(f=>f.date===day);
 const on=new Set();for(const f of batch){check(!on.has(f.home)&&!on.has(f.away),'club con doble turno');on.add(f.home);on.add(f.away);}
 return {season:{...season,clubIds:all,tournamentIds:Object.keys(tournaments),fixtures:base},status:{...main,tournaments},day,batch,upper,...(d&&s.profile==='mx'?{annual52:table(upper,season.fixtures,by,d.tieRule)}:{})};
}
function rolloverPyramid50(s,t){
 check(!t.day,'temporada sin concluir');const p=s.pyramid50,rule=pyramidRules50[s.profile],ts=t.status.tournaments,low=ts[d2],down=s.profile==='eng'?ts.league.table.slice(-rule.relegation).map(x=>x.id):table(t.upper,t.season.fixtures.filter(f=>f.tournamentId==='apertura'||f.tournamentId==='clausura'),new Map(s.results.map(r=>[r.id,r])),p.domestic52?.tieRule).slice(-rule.relegation).map(x=>x.id);
 const up=[...low.table.slice(0,rule.direct).map(x=>x.id),low.playoffs.winner];
 check(up.length===down.length&&up.every(id=>p.membership[id]===2)&&down.every(id=>p.membership[id]===1),'ascensos incompletos');
 return {...p,year:s.year+1,...(p.domestic52?{domestic52:{...p.domestic52,changes:{}}}:{}),membership:{...p.membership,...Object.fromEntries(up.map(id=>[id,1])),...Object.fromEntries(down.map(id=>[id,2]))},movements:[...p.movements,{year:s.year,up,down}]};
}
function leagueTableFor50(s,t,clubId=s.clubId){
 const z=t.status.tournaments;
 return s.pyramid50.membership[clubId]===2?z.second:z.league??(z.clausura.regularPlayed>0?z.clausura:z.apertura);
}

// Versioned rule data for adapters not activated in the first playable alpha.
// Absence of a playable engine is explicit; no placeholder participants/results.
const futureRuleSets50=Object.freeze({
 'league-cup':Object.freeze({edition:'eng-2025/26',active:false,stages:['entry','knockout','two-leg-semi','single-final'],regularTies:'penalties-through-round-five',lateTies:'extra-time-then-penalties',seedDraw:true}),
 'super-cup':Object.freeze({edition:'eng-2025',active:false,eligible:['leagueWinner','cupWinner'],doubleWinner:'leagueRunnerUp',finalVenue:'neutral',tie:'penalties-direct'}),
 'europe-a':Object.freeze({edition:'uefa-2025/26',active:false,teams:36,leagueGames:8,pots:4,opponentsPerPot:2,bye:8,playoffCut:24,awayGoals:false,legs:2,finalVenue:'neutral'}),
 'europe-b':Object.freeze({edition:'uefa-2025/26',active:false,teams:36,leagueGames:8,pots:4,opponentsPerPot:2,bye:8,playoffCut:24,awayGoals:false,legs:2,finalVenue:'neutral'}),
 'europe-c':Object.freeze({edition:'uefa-2025/26',active:false,teams:36,leagueGames:6,pots:6,opponentsPerPot:1,bye:8,playoffCut:24,awayGoals:false,legs:2,finalVenue:'neutral'}),
 'north-champions':Object.freeze({edition:'concacaf-2026',active:false,teams:27,firstRound:22,bye:5,legs:2,awayGoals:'regular-time-in-away-leg',finalLegs:1,finalTie:'extra-time-then-penalties'}),
 'north-crossborder':Object.freeze({edition:'leagues-2026',active:false,associationSlots:[18,18],leagueGames:3,crossAssociationOnly:true,tables:2,perTableQualifiers:4,points:[3,2,1,0],penaltyShootout:'no-extra-time-in-phase',continentalPlaces:3})
});

return {pyramidRules50,initPyramid50,listSecond50,applyDivisionMoney50,assertPyramid50,schedulePyramid50,rolloverPyramid50,leagueTableFor50,futureRuleSets50};
})();
const __mod_procedural43 = (()=>{
'use strict';
/** Deterministic initial roster variant, independent from the live economy and calendar. */
const givenEs='Abel Adrián Agustín Alonso Amaro Andrés Ariel Bastián Benicio Bruno Camilo César Ciro Cristian Darío David Diego Elías Emiliano Esteban Fabio Felipe Gael Gonzalo Hugo Isaac Ismael Joel Julián Lautaro Leandro Leonel León Lorenzo Luis Marcos Mateo Mauro Miguel Nicolás Noel Omar Renato Rocío Saúl Silvio Teo Valentín Víctor'.split(' ');
const surnamesEs='Albor Almela Arenal Arista Aroca Barreal Barriales Beltrán Bermejo Bocardo Bordón Buenrostro Cajal Calera Cantal Cárdenas Casal Cervera Colmenar Cortel Delgado Durán Escobar Estepa Falcón Fierro Frías Galván Grimaldo Guadiana Laderna Linares Lomelí Lucero Mayoral Mier Miranda Monroy Montoro Naval Navas Nájera Ocampo Olmo Ontiveros Palomar Paredes Pedrera Pizarra Porres Prado Rasal Ríos Roa Roldán Saldaña Secano Tejada Tovar Valdón Vela Vilano Yáñez Zárate'.split(' ');
const givenEn='Aidan Alfie Archie Avery Basil Bennett Blake Callum Cedric Clark Cormac Dylan Ellis Emery Finley Flynn Francis Gavin Harvey Henry Ivor Jasper Kellan Kit Lachlan Lennox Lewis Miles Niall Nolan Oscar Patrick Perry Quinn Reeve Reid Rory Rowan Silas Stanley Toby Wesley'.split(' ');
const surnamesEn='Ainsley Alder Ashford Banks Beckett Bell Birch Blythe Bramble Brook Cinder Clark Clay Cresswell Dale Doveton Fallow Fell Fielding Forde Fletcher Gower Grain Grove Harrow Harwood Hearn Highmore Holloway Keane Kerr Lindale Lydall March Marlow Mason Merrick Moresby Nairn Oakley Parker Pierce Pike Pritchard Ridge Rowan Salt Sayer Shaw Slate Tate Thorne Turner Weller Wren'.split(' ');
const origins={mx:['MX','MX','MX','MX','MX','MX','CO','AR','UY','CL','CR'],eng:['GB-ENG','GB-ENG','GB-ENG','GB-ENG','GB-ENG','GB-ENG','GB-SCT','GB-WLS','IE','NL','FR']};
const roles=['GK','LB','CB','RB','DM','CM','AM','LW','ST','RW','LWB','RWB','LM','RM','CF','SS'];
const keys=['pace','passing','vision','defence','finishing','stamina','keeping'];
const traitPool={
 guardian:['command-area','quick-reflexes','safe-distribution'],
 defence:['aggressive-cover','reads-space','calm-under-pressure','overlap'],
 midfield:['quick-release','finds-space','dictates-tempo','stays-mobile'],
 offence:['attacks-space','checks-short','shoots-early','quick-turn']
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const group=role=>role==='GK'?'guardian':['LB','CB','RB','LWB','RWB'].includes(role)?'defence':['DM','CM','AM','LM','RM'].includes(role)?'midfield':'offence';
const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x);
function roll(seed,parts){
 let n=(2166136261^seed)>>>0;
 for(const ch of parts)n=Math.imul(n^ch.charCodeAt(0),16777619)>>>0;
 n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);
 return ((n^(n>>>16))>>>0)/4294967296;
}
/**
 * @param baseClubArray classic ordered templates; club identities and exact position slots retained.
 * @param profile 'mx' | 'eng'
 * @param seed uint32 persisted by caller. Only exact seed/profile/club template reconstructs output.
 */
function generateClubs43(baseClubArray,profile,seed){
 if(!Object.hasOwn(origins,profile)||!Number.isInteger(seed)||seed<0||seed>4294967295||!Array.isArray(baseClubArray)||baseClubArray.length<2)throw new RangeError('Invalid universe seed/profile/templates');
 const clubs=new Set(),nameSet=new Set(),idSet=new Set(),prefix='u43_'+profile+'_'+seed.toString(36)+'_';
 const first=profile==='mx'?givenEs:givenEn,last=profile==='mx'?surnamesEs:surnamesEn,capacity=first.length*last.length;
 return baseClubArray.map(template=>{
  if(!validId(template?.id)||clubs.has(template.id)||!Array.isArray(template.players)||!template.players.length)throw new RangeError('Invalid club template');
  clubs.add(template.id);
  const out=structuredClone(template);
  const boost=Math.floor(roll(seed,template.id+':club')*11)-5;
  out.players=out.players.map((p,i)=>{
   if(!roles.includes(p?.role)||!p.attrs||!keys.every(k=>Number.isFinite(p.attrs[k])&&p.attrs[k]>=0&&p.attrs[k]<=100))throw new RangeError('Invalid player template');
   const id=prefix+template.id+'_'+(i+1).toString(36);
   if(idSet.has(id)||nameSet.size>=capacity)throw new RangeError('Universe exceeds unique player capacity');
   idSet.add(id);
   const chance=(key)=>roll(seed,id+':'+key), pick=(pool,key)=>pool[Math.floor(chance(key)*pool.length)];
   let ordinal=Math.floor(chance('name')*capacity);
   let name;
   do {name=first[ordinal%first.length]+' '+last[Math.floor(ordinal/first.length)];ordinal=(ordinal+1)%capacity;}while(nameSet.has(name));
   nameSet.add(name);
   const age=18+Math.floor((chance('age-a')+chance('age-b'))*10), positionGroup=group(p.role), shift=Math.floor(chance('quality')*13)-6;
   const attrs=Object.fromEntries(Object.entries(p.attrs).map(([k,v])=>[k,Number.isFinite(v)?clamp(Math.round(v+boost+shift+Math.floor(chance(k)*13)-6),k==='keeping'&&p.role!=='GK'?5:28,k==='keeping'&&p.role!=='GK'?26:94):v]));
   const core=keys.filter(k=>k!=='keeping'||p.role==='GK'), mean=Math.round(core.reduce((sum,k)=>sum+attrs[k],0)/core.length);
   const potential=clamp(mean+Math.floor(chance('potential')*(age<24?17:8)),mean,96);
   const one=pick(traitPool[positionGroup],'trait-a'), second=pick(traitPool[positionGroup].filter(x=>x!==one),'trait-b');
   return {...p,id,name,age,attrs,nationality:pick(origins[profile],'origin'),potential,traits:[one,second],positionGroup,
    contractHint:{remainingMonths:12+Math.floor(chance('contract')*37),wageBand:mean<61?'development':mean<73?'rotation':'first-team'}};
  });
  return out;
 });
}

return {generateClubs43};
})();
const __mod_reference43 = (()=>{
'use strict';
/** Optional seasoned starter; entire roster footprint stays unchanged. */
const positions=Object.freeze({
 striker:{slots:['ST','CF','SS','LW','RW'],skill:['finishing','vision']},
 midfield:{slots:['CM','DM','AM','LM','RM'],skill:['passing','vision']},
 defence:{slots:['CB','LB','RB','LWB','RWB'],skill:['defence','vision']},
 keeper:{slots:['GK'],skill:['keeping','passing']}
});
const esFirst=['Abelardo','Efrén','Ernesto','Hernán','Isaac','Lisandro','Mauro','Néstor','Valerio','Vicente'];
const esLast=['Arcos','Bañales','Elizondo','Franco','Ledesma','Lobera','Madrigal','Ordiales','Rivas','Saucedo','Soledad'];
const enFirst=['Alistair','Benedict','Declan','Ewan','Gareth','Hugh','Iain','Keir','Malcolm','Seamus','Wilfred'];
const enLast=['Aldridge','Cairn','Eastley','Fairfax','Fellows','Hartwell','Millward','Nightingale','Ormond','Ravenscroft','Thornby'];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const valid=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x);
function hash(seed,x){
 let h=(0x811c9dc5^seed)>>>0;
 for(const ch of x)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;
 h=Math.imul(h^(h>>>16),0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);
 return (h^(h>>>16))>>>0;
}
function median(nums){
 const sorted=[...nums].sort((a,b)=>a-b);
 return Math.round((sorted[Math.floor((sorted.length-1)/2)]+sorted[Math.ceil((sorted.length-1)/2)])/2);
}
function nameFor(club,players,seed,key,english){
 const first=english?enFirst:esFirst,last=english?enLast:esLast;
 const used=new Set(players.map(x=>x.name)),count=first.length*last.length;
 let at=hash(seed,club+key)%count;
 for(let i=0;i<count;i++,at=(at+1)%count){
  const name=first[at%first.length]+' '+last[Math.floor(at/first.length)];
  if(!used.has(name))return name;
 }
 // The offset is deterministic even in expanded custom rosters.
 for(let i=2;i<=players.length+2;i++){
  const name=first[at%first.length]+' '+last[Math.floor(at/first.length)]+' '+i;
  if(!used.has(name))return name;
 }
 throw new RangeError('Exhausted veteran names');
}
function applyReference43(clubsArray,clubId,seed,choice='none'){
 if(!Array.isArray(clubsArray)||!valid(clubId)||!Number.isInteger(seed)||seed<0||seed>4294967295||
    !(choice==='none'||choice==='random'||Object.hasOwn(positions,choice)))throw new RangeError('Invalid veteran selection');
 const ci=clubsArray.findIndex(x=>x?.id===clubId);
 if(ci===-1||clubsArray.filter(x=>x?.id===clubId).length!==1)throw new RangeError('Missing or ambiguous veteran club');
 if(choice==='none')return clubsArray;
 const club=clubsArray[ci];
 if(!Array.isArray(club.players)||club.players.some(x=>x.isVeteranReference))throw new RangeError('Veteran already selected or invalid roster');
 const own=club.players;
 const find=type=>{const roles=positions[type].slots,xi=own.slice(0,11);for(const role of roles){const at=xi.findIndex(p=>p.role===role);if(at>=0)return at;}return -1;};
 const available=Object.keys(positions).filter(x=>find(x)>=0);
 const type=choice==='random'?available[hash(seed,clubId+':random')%available.length]:choice;
 if(type===undefined||find(type)<0)throw new RangeError('Starter role unavailable');
 const {skill,slots}=positions[type], at=find(type), replaced=own[at];
 if(!Number.isInteger(replaced.age)||replaced.age<16||replaced.age>65||!replaced.attrs||!['pace','stamina',...skill].every(k=>Number.isFinite(replaced.attrs[k])))throw new RangeError('Invalid starter skills');
 const players=clubsArray.flatMap(c=>c.players);
 let id='v43_'+seed.toString(36)+'_'+clubId+'_'+type;
 const ids=new Set(players.map(x=>x.id));
 for(let i=2;ids.has(id);i++)id='v43_'+seed.toString(36)+'_'+clubId+'_'+type+'_'+i;
 const clubEnglish=clubId.startsWith('eng-')||(/^u43_eng_/.test(replaced.id??''))||(/^GB-|^IE$/.test(replaced.nationality??''));
 const name=nameFor(clubId,players,seed,type,clubEnglish);
 const step=(key,max)=>hash(seed,id+':'+key)%max;
 const age=Math.max(replaced.age,Math.min(39,Math.max(replaced.age+1,33+step('age',5))));
 const peers=own.filter(x=>slots.includes(x.role));
 const attrs={...replaced.attrs};
 skill.forEach((key,i)=>{
  const local=median(peers.map(x=>x.attrs[key]).filter(Number.isFinite));
  // Keys never increase by more than six/three points over the replaced starter.
  attrs[key]=Math.max(attrs[key],Math.min(96,attrs[key]+(i===0?6:3),local+(i===0?3:1)+step(key,i===0?4:3)));
 });
 attrs.pace=clamp(attrs.pace-(4+step('pace',5)),0,100);
 attrs.stamina=clamp(attrs.stamina-(7+step('stamina',6)),0,100);
 const core=Object.entries(attrs).filter(([k,v])=>Number.isFinite(v)&&(k!=='keeping'||type==='keeper')).map(([,v])=>v);
 const potential=Math.round(core.reduce((acc,x)=>acc+x,0)/core.length);
 const veteran={...replaced,id,name,age,attrs,potential,nationality:replaced.nationality??(clubEnglish?'GB-ENG':'MX'),
  traits:[...new Set([...(Array.isArray(replaced.traits)?replaced.traits:[]),'experienced-leader'])],
  referenceType:type,isVeteranReference:true,
  contractHint:{remainingMonths:6+step('contract',7),wageBand:'first-team'}};
 const roster=[...own];roster[at]=veteran;
 const result=[...clubsArray];result[ci]={...club,players:roster};return result;
}

return {applyReference43};
})();
const __mod_physical36 = (()=>{
'use strict';
// Game kinetics, not a medical calculator. The durable state is independent of match/competition ID.
const clip=(n,a,b)=>Math.min(b,Math.max(a,n));
const two=n=>Math.round(n*100)/100;
function physicalEffect36(fatigue,key){
 const u=clip((Number(fatigue)||0)/100,0,1);
 return 1-u*({pace:.29,passing:.14,vision:.16,finishing:.09,defence:.15,keeping:.10,stamina:.11}[key]??0);
}
function afterFixture36(row,p,{day,days=0,minutes=0,measuredLoad=0,start=95,end=85,injury=null,concern=null,competition='domestic',support79=null,away79=false}){
 const stamina=clip(p.attrs.stamina,0,99),resilience=clip(row.traits.resilience,0,100),age=p.age??row.age??26;
 const m=clip(minutes,0,120),gap=clip(days,0,45),work=clip(measuredLoad,0,400);
 const actualEnergy=clip(end,0,100);
 const injuryLimited=!!(injury??row.injury),limited=injuryLimited||!!(concern??row.concern)||row.returnDays>0;
 const rest=row.plan==='rest',focus=row.plan==='focus';
 const ageFriction=clip((age-27)*.011,0,.16);
 const capacity=.76+stamina*.004+resilience*.002;
 const cost=(m*.16+work*.20+Math.max(0,start-actualEnergy)*.14)/capacity;
 const traction=(limited?.77:1)*(1-ageFriction)*(.79+stamina*.0025+resilience*.0019);
 const restFactor=rest?1.17:focus?.93:1;
 const travel=away79&&gap<=5?(support79?.travel??0)*.43:0;
 const support=(support79?.training??0)+(limited?(support79?.medical??0):0)+travel;
 const recovery=(.108+.037*capacity)*traction*restFactor*(1+support);
 const trainingPerDay=injuryLimited?0:rest?.07:focus?.84:.44;
 const accumulated=clip((Math.max(0,row.fatigue)+cost)*Math.exp(-recovery*gap)+trainingPerDay*(1-Math.exp(-recovery*gap))/recovery,0,100);
 const energeticTop=100-accumulated*.21-(limited?5:0);
 const energyAfter=clip(actualEnergy-m*.025*(1.22-stamina/150),0,100);
 const recoverySpeed=(.16+.072*capacity)*traction*(rest?1.24:focus?.84:1)*(1+support);
 const nextCondition=clip(energyAfter+(energeticTop-energyAfter)*(1-Math.exp(-recoverySpeed*gap)),0,100);
 const entry={day,minutes:m,effort:two(work),training:row.plan,daysToNext:gap,competition};
 const log=[...(row.recentLog36??[]),entry].filter(e=>e.day>=day+gap-16).slice(-16);
 const recent=log.reduce((a,e)=>a+(e.minutes*.19+e.effort*.33)*Math.exp(-.10*Math.max(0,day+gap-e.day)),0);
 return {fatigue:two(accumulated),nextCondition:two(nextCondition),energyAfter:two(energyAfter),recentLoad36:Math.round(clip(recent,0,100)),recentLog36:log};
}

return {physicalEffect36,afterFixture36};
})();
const __mod_playerCare = (()=>{
'use strict';
const cap=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const two=v=>Math.round(v*100)/100;
const plans=['normal','rest','focus'];
const keys=['pace','passing','vision','defence','finishing','stamina','keeping'];
const hash=id=>Array.from(id).reduce((a,k)=>Math.imul(a^k.charCodeAt(0),16777619)>>>0,2166136261);
const weights={GK:[.04,.09,.07,.10,0,.08,.62],CB:[.12,.13,.10,.47,.02,.16,0],LB:[.19,.18,.09,.32,.04,.18,0],RB:[.19,.18,.09,.32,.04,.18,0],DM:[.05,.25,.18,.30,.03,.19,0],CM:[.09,.29,.25,.14,.08,.15,0],AM:[.12,.26,.27,.05,.20,.10,0],LW:[.27,.19,.13,.035,.245,.13,0],RW:[.27,.19,.13,.035,.245,.13,0],ST:[.20,.10,.12,.02,.46,.10,0]};
function careInitial(players){return Object.fromEntries(players.map(p=>{const n=hash(p.id);const ovr=playerOVR(p);return [p.id,{id:p.id,age:p.age,traits:{temperament:['steady','driven','reserved'][n%3],resilience:42+(n>>>3)%47,ambition:40+(n>>>9)%49},potential:cap(ovr+3+(n>>>15)%12),plan:'normal',fatigue:0,rhythm:70,morale:65,confidence:60,injury:null,concern:null,returnDays:0,suspension:0,yellows:0,gains:{},history:[]}];}));}
function careSetPlan(row,plan){if(!plans.includes(plan))throw new RangeError('training plan');return {...row,plan};}
function careStatus(row){return row?.injury?.days>0?'injured':row?.suspension>0?'suspended':row?.returnDays>0?'returning':'fit';}
function careAvailable(row){return !(row?.injury?.days>0||row?.suspension>0);}
function careReadiness(row){return row?cap(1-.0018*row.fatigue-.0016*Math.max(0,70-row.rhythm)-(row.returnDays>0?.07:0),.76,1):1;}
function careRisk(row,attrs,{condition=100,exertion=0,contact=0,relief=false}={}){
 if(!row||!careAvailable(row)||(!exertion&&!contact))return 0;
 const load=cap(exertion,0,1)*(relief?.51:1),impact=cap(contact,0,1),strain=cap((77-condition)/65,0,1),wear=row.fatigue/100;
 return cap((.00045*load+.006*load*strain+.002*load*wear+.015*impact+.011*impact*strain)*(1+(75-attrs.stamina)/180+(66-row.traits.resilience)/170)*(row.returnDays>0?2.25:1)*(row.concern?relief?1.05:1.72:1),0,.09);
}
function careInjury(row,attrs,ctx,draw){
 const risk=careRisk(row,attrs,ctx);if(!risk||draw()>=risk)return null;
 const origin=ctx.contact>=.45?'contact':'exertion',relapse=row.returnDays>0;
 const severityScore=draw()+(.20*(ctx.contact??0))+(relapse?.13:0);
 const [severity,days]=severityScore>.98?['major',17+Math.floor(draw()*11)]:severityScore>.60?['moderate',7+Math.floor(draw()*7)]:['minor',2+Math.floor(draw()*5)];
 return {severity,days,totalDays:days,origin,relapse,...(row.concern?{site:row.concern.site}:{})};
}
function careAttrs(p,row){return Object.fromEntries(keys.map(k=>[k,cap(two((p.attrs[k]??0)+(row?.gains?.[k]??0)),0,99)]));}
function playerOVR(p,row){const a=careAttrs(p,row),w=weights[p.role]??weights.CM;return Math.round(keys.reduce((sum,k,i)=>sum+a[k]*w[i],0));}
function clubOVR(players,care={}){const mean=arr=>arr.length?two(arr.reduce((sum,p)=>sum+playerOVR(p,care[p.id]),0)/arr.length):0;
 const starters=mean(players.slice(0,11)),bench=mean(players.slice(11)),ovr=two(starters*.82+(players.length>11?bench:starters)*.18);
 return {ovr,starters,bench,attack:mean(players.filter(p=>['LW','RW','ST'].includes(p.role))),midfield:mean(players.filter(p=>['DM','CM','AM'].includes(p.role))),defence:mean(players.filter(p=>['CB','LB','RB'].includes(p.role))),keeping:mean(players.filter(p=>p.role==='GK'))};}
function careStep(row,p,ctx={}){
 const {days=7,minutes=0,goals=0,saves=0,interceptions=0,condition=85,injury=null,yellows=0,red=false,round=null}=ctx;
 const played=cap(minutes,0,90)/90, daysRest=cap(days,0,45);
 let heal=injury??row.injury, returnDays=Math.max(0,row.returnDays-daysRest), notes=[];
 if(injury)notes.push(injury.relapse?'relapse':'injury');
 if(ctx.concern)notes.push(ctx.relief?'managedConcern':'concern');
 if(heal){const recovered=daysRest*(1+(ctx.medicalSupport79??0)*.45);heal={...heal,days:two(Math.max(0,heal.days-recovered))};if(!heal.days){returnDays=Math.max(returnDays,8-(daysRest-(injury??row.injury).days));heal=null;notes.push('return');}}
 let yellow=row.yellows+cap(yellows,0,2), suspension=Math.max(0,row.suspension-1);
 if(red){suspension=Math.max(suspension,ctx.red==='straight'?2:1);notes.push('red');}
 if(yellow>=4){suspension=Math.max(1,suspension);yellow%=4;notes.push('yellowBan');}
 const training=row.plan,rest=training==='rest',focus=training==='focus',healthy=!row.injury&&!injury;
 const fatigue=ctx.physical36?.fatigue??two(cap(row.fatigue*.68+played*(24+Math.max(0,70-condition)*.22)+(healthy?(rest?0:focus?12:6):0)-daysRest*(rest?3.5:2.2)));
 const rhythm=two(cap(row.rhythm+(played>.1?played*12:-(daysRest*.8+(heal?4:0)))));
 const achievements=Math.min(4,goals*1.8+saves*.34+interceptions*.27),resident=cap((row.traits.ambition-60)/28,-.5,1);
 const morale=two(cap(row.morale+(played>.45?1.35+resident:healthy&&!suspension?-.9-resident:0)+(injury?-4:0)+achievements*.58+(notes.includes('return')?2:0)+(65-row.morale)*.08));
 const feedback=Number.isFinite(ctx.rating)&&minutes>=20?cap((ctx.rating-6)*.7,-1.4,1.7):0;
 const confidence=two(cap(row.confidence+feedback+(60-row.confidence)*.07+achievements*.84+(played>.6?.8:0)-(injury?2:0)));
 const gains={...row.gains},age=p.age??row.age??26;
 if(healthy&&daysRest>0&&!rest){
  const ageFactor=age<23?1:age<28?.62:age<31?.26:.09;
  const margin=Math.max(0,(row.potential-playerOVR(p,row))/15);
  const amount=(.07+played*.13+achievements*.027)*(focus?1.35:1)*ageFactor*margin*(1-fatigue/120)*Math.min(1,daysRest/4)*(row.traits.resilience/100+.42)*(.8+row.confidence/300)*(1+(ctx.trainingSupport79??0));
  const group=p.role==='GK'?['keeping','vision']:['CB','LB','RB','DM'].includes(p.role)?['defence','passing']:['CM','AM'].includes(p.role)?['passing','vision']:['finishing','pace'];
  for(const [i,k] of group.entries())gains[k]=two(Math.max(0,(gains[k]??0)+amount/(1+i)));
 }
 if(age>=32&&healthy&&played>.88&&fatigue>25)gains.pace=two(Math.max(-2,(gains.pace??0)-.03));
 const concernIn=injury||heal?null:ctx.concern??row.concern;
 const concern=concernIn&&concernIn.days>daysRest?{...concernIn,days:concernIn.days-daysRest}:null;
 const result={...row,...(ctx.physical36?{recentLog36:ctx.physical36.recentLog36,recentLoad36:ctx.physical36.recentLoad36}:{}),concern,fatigue,rhythm,morale,confidence,injury:heal,returnDays,suspension,yellows:yellow,gains};
 const previous=row.history.at(-1);
 if(played>0&&!row.history.some(h=>h.minutes>0)&&!ctx.alreadyPlayed)notes.push('debut');
 if(ctx.decisive&&goals>0)notes.push('decisive');
 if(achievements>=2.5)notes.push('standout');
 const ovr=playerOVR(p,result);
 if(ovr>(previous?.ovr??playerOVR(p,row)))notes.push('growth');
 result.history=[...row.history,{round,minutes,ovr,fatigue,rhythm,morale,confidence,availability:careStatus(result),notes}].slice(-28);
 return result;
}

return {careInitial,careSetPlan,careStatus,careAvailable,careReadiness,careRisk,careInjury,careAttrs,playerOVR,clubOVR,careStep};
})();
const __mod_leagueQuality = (()=>{
'use strict';
const {clubOVR} = __mod_playerCare;
// Roster baseline only: engine sees actual skills, not star labels.
const identity={cauce:{first:3,reserve:1,accent:'stamina'},estero:{first:-3,reserve:-6,accent:'pace'},lumbre:{first:11,reserve:9,accent:'passing'},caliza:{first:-9,reserve:-9,accent:'defence'},viento:{first:6,reserve:3,accent:'pace'},aljibe:{first:-5,reserve:-9,accent:'defence'},salina:{first:8,reserve:7,accent:'vision'},mirlo:{first:0,reserve:-4,accent:'finishing'}};
const bound=(v,a,b)=>Math.min(b,Math.max(a,v));
const keys={GK:['keeping','vision','passing','stamina'],LB:['defence','pace','passing','stamina'],RB:['defence','pace','passing','stamina'],CB:['defence','vision','pace','stamina'],DM:['defence','passing','vision','stamina'],CM:['passing','vision','stamina','defence'],AM:['vision','passing','finishing','pace'],ST:['finishing','pace','vision','stamina'],LW:['pace','finishing','passing','vision'],RW:['pace','finishing','passing','vision']};
function qualityPlayer34(clubId,p){
 const c=identity[clubId];if(!c)return p;
 const shift=p.number<=11?c.first:c.reserve;
 const relevant=keys[p.role]??keys.CM;
 const attrs=Object.fromEntries(Object.entries(p.attrs).map(([key,v])=>{
  // Preserve individual variation and club style, not rating-only corrections.
  const delta=shift*(relevant.includes(key)?1:.72)+(key===c.accent?2:0);
  return [key,key==='keeping'&&p.role!=='GK'?v:Math.round(bound(v+delta,30,96))];
 }));
 return {...p,attrs};
}
function starsFor34(ovr){return bound(Math.round((1+(ovr-60)/4.5)*2)/2,1,5);}
function qualityClub34(club,care={}){
 const ratings=clubOVR(club.players.map(p=>qualityPlayer34(club.id,p)),care);
 return {...ratings,stars:starsFor34(ratings.ovr)};
}
function starLabel34(stars){return '★'.repeat(Math.floor(stars))+(stars%1?'◐':'')+'☆'.repeat(5-Math.ceil(stars));}

return {qualityPlayer34,starsFor34,qualityClub34,starLabel34};
})();
const __mod_reference60 = (()=>{
'use strict';
const {qualityPlayer34} = __mod_leagueQuality;
const {applyReference43} = __mod_reference43;
const {playerOVR} = __mod_playerCare;
const fit60={striker:['ST','CF','SS','LW','RW'],midfield:['CM','DM','AM','LM','RM'],defence:['CB','LB','RB','LWB','RWB'],keeper:['GK']};
const main60={striker:'finishing',midfield:'passing',defence:'defence',keeper:'keeping'};
const cap60=(x,a,b)=>Math.min(b,Math.max(a,x));
/** A procedural veteran offer, never modifies the incumbent or applies match buffs. Amounts in cents. */
function veteranOffer60(clubs,id,seed,choice,ctx){
 if(choice==='none')return {status:'declined',clubs};
 const {stars,budget,reputation,division=1,need='rotation'}=ctx??{};
 if(!Object.hasOwn(fit60,choice)||!Number.isFinite(stars)||stars<1||stars>5||!Number.isSafeInteger(budget)||budget<0||
 !Number.isFinite(reputation)||reputation<0||reputation>100||![1,2].includes(division)||!['rotation','mentor','specialist'].includes(need))throw RangeError('Veteran offer context');
 const at=clubs.findIndex(c=>c.id===id);const club=clubs[at];
 if(!club||club.players.some(p=>p.isVeteranReference))throw RangeError('Unknown club or existing veteran');
 const peers=club.players.filter(p=>fit60[choice].includes(p.role));
 if(!peers.length)return {status:'no-role',clubs};
 const generated=applyReference43(clubs,id,seed,choice)[at].players.find(p=>p.isVeteranReference);
 const incumbent=club.players.find(p=>p.number===generated.number)??club.players.find(p=>p.role===generated.role);
 const opportunities=peers.filter(p=>p.role===generated.role).length;
 const depth=need==='mentor'?2:need==='specialist'?2:1;
 if(opportunities>depth+1 || (stars>=4.5&&need==='rotation'&&opportunities>1))return {status:'depth-sufficient',clubs,opportunities};
 const ease=cap60((5-stars)/4+.11*(division-1)+.08*(50-reputation)/50,0,1);
 const skill=main60[choice],baseline=incumbent.attrs[skill];
 const a={...generated.attrs,[skill]:Math.max(baseline,Math.min(96,baseline+Math.round(1+4*ease)))};
 const shirt=Array.from({length:99},(_,i)=>i+1).find(n=>!club.players.some(p=>p.number===n));
 if(!shirt||club.players.length>=28)return {status:'roster-full',clubs};
 const veteran={...generated,number:shirt,attrs:a,contractHint:{remainingMonths:need==='mentor'?10:8,wageBand:'rotation'}};
 const rated=playerOVR(qualityPlayer34(id,veteran)),monthly=Math.floor((816000+Math.max(0,rated-54)*27800+Math.max(reputation,86)*3280)*1.045);
 const reserve=monthly*veteran.contractHint.remainingMonths;
 if(reserve>budget)return {status:'unaffordable',clubs,monthly,reserve};
 const result=[...clubs]; result[at]={...club,players:[...club.players,veteran]};
 const youth=peers.filter(p=>p.age<=22&&p.role===veteran.role).map(p=>p.id);
 return {status:'offered',clubs:result,monthly,reserve,skill,gain:a[skill]-baseline,mentorshipCandidates:youth,opportunities,veteran};
}

return {veteranOffer60};
})();
const __mod_competitionProfile = (()=>{
'use strict';
// V034 contract. No policy here changes V033 results or player ratings.
const difficultyModes=Object.freeze(['easy','normal','hard','expert','extreme']);
const opponentDesign=Object.freeze({
 easy:{observe:'current-shape',review:'half',bench:'standard',hints:'guided'},
 normal:{observe:'current-shape',review:'recent-routes',bench:'standard',hints:'contextual'},
 hard:{observe:'zone-and-load',review:'recent-routes',bench:'roles',hints:'contextual'},
 expert:{observe:'zone-and-load',review:'score-and-space',bench:'roles-and-schedule',hints:'requested'},
 extreme:{observe:'zone-ball-score',review:'countertradeoffs',bench:'roles-and-schedule',hints:'requested'}
});
function starsFromOVR(ovr){return Math.min(5,Math.max(1,Math.round((1+(ovr-50)/8)*2)/2));}

return {difficultyModes,opponentDesign,starsFromOVR};
})();
const __mod_formation = (()=>{
'use strict';
const layout=(group,lines,slots)=>Object.freeze({group,lines:Object.freeze(lines),slots:Object.freeze(slots.map(a=>Object.freeze(a)))});
const formationPresets=Object.freeze({
 433:layout('attack',[4,3,3],[[1,2,3,4],[5,6,7],[8,9,10]]),
 343:layout('attack',[3,4,3],[[2,3,4],[1,5,6,7],[8,9,10]]),
 424:layout('attack',[4,2,4],[[1,2,3,4],[5,6],[8,7,9,10]]),
 442:layout('balanced',[4,4,2],[[1,2,3,4],[8,5,6,10],[7,9]]),
 4231:layout('balanced',[4,2,3,1],[[1,2,3,4],[5,6],[8,7,10],[9]]),
 352:layout('balanced',[3,5,2],[[1,2,3],[8,5,6,10,4],[7,9]]),
 532:layout('defence',[5,3,2],[[1,2,3,4,8],[5,6,7],[9,10]]),
 451:layout('defence',[4,5,1],[[1,2,3,4],[8,5,6,7,10],[9]]),
 541:layout('defence',[5,4,1],[[1,2,3,4,8],[5,6,7,10],[9]])
});
const mentalities=Object.freeze(['contain','defensive','balanced','attacking','allout']);
const mentalityStep=Object.freeze({contain:-2,defensive:-1,balanced:0,attacking:1,allout:2});
function formationLines(k){return [...(formationPresets[k]??formationPresets['433']).slots].reverse().concat([[0]]);}
function shapePoint(k,side,i){
 const rows=(formationPresets[k]??formationPresets['433']).slots;
 if(i===0)return {x:50,y:side==='home'?94:6};
 const ri=rows.findIndex(r=>r.includes(i)),line=rows[ri],slot=line.indexOf(i),n=line.length;
 const x=n===1?50:50+(slot-(n-1)/2)*Math.min(71/(n-1),n===2?32:31);
 const y=75-(rows.length===4?14:19)*ri;
 return {x:side==='home'?x:100-x,y:side==='home'?y:100-y};
}

return {formationPresets,mentalities,mentalityStep,formationLines,shapePoint};
})();
const __mod_mentality44 = (()=>{
'use strict';
const {mentalityStep} = __mod_formation;
const clip=(n,a,b)=>Math.max(a,Math.min(b,n));

// Rank existing, reachable football options. Does not change execution odds.
function passMind44(mind,lanes,fallback,preferWide=false){
 const step=mentalityStep[mind]??0;
 if(!step&&!preferWide)return fallback;
 const viable=lanes.filter(l=>!l.blocked&&l.modern?.arrival?.reachable!==false);
 if(!viable.length)return fallback;
 const value=l=>{
  const progress=clip(l.advance,-18,28),space=clip(l.space,0,20),length=l.path;
  const modest=step<0;
  const depth=modest?(step===-2?.42:.68):(step===2?1.13:.94);
  return progress*depth+space*(modest?.78:.46)+clip(l.edge,-2,2)*1.6
   -Math.max(0,length-(modest?13:26))*(modest?(step===-2?.72:.52):.29)
   +(l.route===fallback?1.6:0)+(preferWide&&l.route==='wide'?4:0);
 };
 return viable.reduce((a,b)=>value(b)>value(a)?b:a).route;
}
function replyMentality44({minute,margin,opponentBoxWidth,previous='balanced'}){
 const mind=minute<58?previous:margin<0?(minute>=79?'allout':'attacking'):margin>0&&minute>=76?'defensive':'balanced';
 return {mind,wide:minute>=58&&margin<0&&opponentBoxWidth<=42};
}
function teamMind44(s,side){
 return s.league?.mentalSystem44===true?(side==='home'?s.league.mentality:s.league.awayMentality):null;
}

return {passMind44,replyMentality44,teamMind44};
})();
const __mod_editorTactics = (()=>{
'use strict';
const {formationPresets,mentalities,shapePoint} = __mod_formation;
const tacticalRoles34=Object.freeze(['standard','cover','support','runner','wide','press']);
const names=['id','name','base','mentality','coords','roles','order'];
const canonical=x=>typeof x==='string'&&/^[a-z0-9]{1,12}$/.test(x);
const label=x=>typeof x==='string'&&/^[\p{L}\p{N} ._-]{1,26}$/u.test(x)&&x.trim()===x;
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const dense=(a,n)=>Array.isArray(a)&&a.length===n&&Object.keys(a).length===n&&a.every((_,i)=>own(a,i));
function validPlan34(v){
 if(!v||Object.getPrototypeOf(v)!==Object.prototype||Object.keys(v).length!==names.length||names.some(k=>!own(v,k)))return false;
 if(!canonical(v.id)||v.id==='none'||!label(v.name)||!own(formationPresets,v.base)||!mentalities.includes(v.mentality))return false;
 if(!dense(v.coords,11)||!dense(v.roles,11)||!dense(v.order,11)||v.order[0]!==0||new Set(v.order).size!==11||!v.order.every(n=>Number.isInteger(n)&&n>=0&&n<=10))return false;
 if(v.roles[0]!=='standard'||!v.roles.every(r=>tacticalRoles34.includes(r)))return false;
 for(const [i,p] of v.coords.entries()){
  if(!dense(p,2)||!p.every(n=>Number.isInteger(n)))return false;
  const [x,y]=p;
  if(i===0?(x<34||x>66||y<85||y>96):(x<7||x>93||y<13||y>88))return false;
  for(let j=0;j<i;j++)if(Math.hypot(x-v.coords[j][0],y-v.coords[j][1])<7)return false;
 }
 return true;
}
function copyPlan34(p){return {...p,coords:p.coords.map(x=>[...x]),roles:[...p.roles],order:[...p.order]};}
function checked(p){if(!validPlan34(p))throw new RangeError('invalid tactical plan');return p;}
function newPlan34(id,name,base='433',mentality='balanced'){
 const indices=Array.from({length:11},(_,i)=>i);
 return checked({id,name,base,mentality,coords:indices.map(i=>{const p=shapePoint(base,'home',i);return [Math.round(p.x),Math.round(p.y)];}),roles:indices.map(()=> 'standard'),order:indices});
}
function editPoint34(p,slot,x,y){
 if(!Number.isInteger(slot)||slot<0||slot>10)throw new RangeError('slot');
 const v=copyPlan34(p);v.coords[slot]=[Math.round(x),Math.round(y)];return checked(v);
}
function swapPlan34(p,a,b){
 if(![a,b].every(i=>Number.isInteger(i)&&i>=1&&i<=10))throw new RangeError('field slots');
 const v=copyPlan34(p);[v.order[a],v.order[b]]=[v.order[b],v.order[a]];return checked(v);
}
function planPoint34(p,index){const v=p.coords[p.order.indexOf(index)];return v?{x:v[0],y:v[1]}:null;}
function planRole34(p,index){return p.roles[p.order.indexOf(index)]??'standard';}

return {tacticalRoles34,validPlan34,copyPlan34,newPlan34,editPoint34,swapPlan34,planPoint34,planRole34};
})();
const __mod_shotPhysics = (()=>{
'use strict';
const clip=(n,a,b)=>Math.max(a,Math.min(b,n));
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const box=(p)=>({x:clip(p.x,4,96),y:clip(p.y,4,96)});
const mouth=[41.6,58.4];
function boundaryOf33(a,b){
 const edges=[];
 for(const [axis,values] of [['x',[0,100]],['y',[0,100]]]){
  if(a[axis]===b[axis])continue;
  for(const value of values){
   const t=(value-a[axis])/(b[axis]-a[axis]);if(t<=0||t>1)continue;
   const p=lerp(a,b,t);p[axis]=value;
   if(p.x>=-1e-6&&p.x<=100.000001&&p.y>=-1e-6&&p.y<=100.000001)edges.push({t,point:p,line:axis==='x'?'touch':'goal'});
  }
 }
 if(!edges.length)return null;
 const {point,line}=edges.sort((x,y)=>x.t-y.t)[0];return {point,line};
}
function resolveShot33({side,actor,from,attack,condition,vision=60,facing=0,keeper,defenders,header=false},draw){
 const goalY=side==='home'?0:100,sgn=side==='home'?-1:1;
 const range=Math.hypot((from.x-50)*.68,(from.y-goalY)*1.05);
 const angle=Math.atan2(Math.abs(from.x-50)*.68,Math.max(1,Math.abs(from.y-goalY)*1.05))/(Math.PI/2);
 const nearest=defenders.reduce((best,p)=>Math.min(best,d(from,p.at)),99),pressure=clip((9-nearest)/9,0,1);
 const fatigue=clip((80-condition)/65,0,.9),low=clip((86-attack)/65,0,1);
 const difficulty=4.9+range*.075+angle*5.1+pressure*4.0+fatigue*3.6+low*4.8+facing*2.6+(header?2.2:0);
 const reasons=[];if(range>27)reasons.push('distance');if(angle>.50)reasons.push('angle');if(pressure>.25)reasons.push('pressure');if(fatigue>.28)reasons.push('fatigue');if(facing>.42)reasons.push('turn');if(low>.42)reasons.push('precision');if(header)reasons.push('header');
 const aim={x:50+(draw()-.5)*(7+vision*.028),y:goalY};
 const noise=(draw()+draw()+draw()-1.5)*1.02*difficulty;
 const extreme=draw()<(.0025+.005*angle+.009*pressure+.007*fatigue+.006*low);
 const actualX=clip(aim.x+noise+(extreme?Math.sign(noise||1)*(6+draw()*7):0),22,78);
 const intended={x:actualX,y:goalY}, seconds=clip(.65+range*.022,.9,1.75);
 const shot={actor,side,aim,intended,from,seconds,difficulty,reasons,contact:null,exit:null,lastTouch:actor,path:[from],verdict:null,end:null};
 const finish=(verdict,end,contact=null,exit=null,miss=null)=>{
  const path=[from,...(contact?[contact.at]:[]),...(contact&&d(contact.at,end)<.01?[]:[end])];
  return {...shot,verdict,end,contact,exit,miss,path,lastTouch:contact?.id??actor};
 };
 const covering=[];
 for(const p of defenders){
  for(const t of [.24,.39,.54,.68]){
   const at=lerp(from,intended,t);if(at.y<4||at.y>96)continue;
   const reach=p.speed*seconds*t*.76, gap=d(at,p.at);
   if(gap<=reach)covering.push({p,at,t,reach,gap});
  }
 }
 covering.sort((a,b)=>a.t-b.t||a.gap-b.gap);
 const block=covering.find(o=>o.gap/(o.reach||1)<.8);
 if(block&&draw()<.43+block.p.defence*.003){
  const contact={id:block.p.id,at:block.at,kind:'block',t:block.t};
  const projected={x:block.at.x+(draw()-.5)*30,y:block.at.y-sgn*(4+draw()*10)};
  const exit=boundaryOf33(contact.at,projected);
  return finish(exit?.line==='touch'?'throwIn':'block',exit?.point??box(projected),contact,exit);
 }
 const post=mouth.some(x=>Math.abs(actualX-x)<=.64);
 const on=actualX>mouth[0]&&actualX<mouth[1];
 if(!post&&!on)return finish('out',intended,null,{point:intended,line:'goal'},Math.abs(actualX-50)>21?'severe':'wide');
 if(keeper){
  const reachT=clip((keeper.at.y-from.y)/(goalY-from.y||1),.54,.93);
  const point=box(lerp(from,intended,reachT));
  const gap=d(point,keeper.at),reach=keeper.speed*seconds*reachT;
  if(gap<=reach&&draw()<clip(.27+keeper.keeping*.006+keeper.condition*.0015-.34*gap/Math.max(1,reach)-.11*angle,.14,.89)){
   const difficultyCatch=clip(.81-.16*gap/Math.max(1,reach)-.18*range/45-.12*angle+.0023*(keeper.keeping-70),.42,.81);
   if(draw()<difficultyCatch)return finish('save',point,{id:keeper.id,at:point,t:reachT,kind:'catch'});
   if(draw()<.36){
    const direction=point.x<50?-1:1;
    const projected={x:49+direction*(16+draw()*14),y:goalY+sgn*9};
    const exit=boundaryOf33(point,projected);
    if(exit&&exit.line==='goal'&&(exit.point.x<mouth[0]||exit.point.x>mouth[1]))return finish('corner',exit.point,{id:keeper.id,at:point,t:reachT,kind:'tip'},exit);
   }
   return finish('parry',box({x:point.x+(draw()-.5)*24,y:point.y-sgn*(5+draw()*9)}),{id:keeper.id,at:point,t:reachT,kind:'parry'});
  }
 }
 if(post){
  const projected=box({x:intended.x+(draw()-.5)*15,y:goalY-sgn*(7+draw()*13)});
  const path=[from,intended,projected];return {...finish('post',projected),path,strike:intended,miss:'post'};
 }
 return finish('goal',intended,null,{point:intended,line:'goal'});
}

return {boundaryOf33,resolveShot33};
})();
const __mod_shotPhysics34 = (()=>{
'use strict';
const clip=(n,a,b)=>Math.max(a,Math.min(b,n));
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const box=(p)=>({x:clip(p.x,4,96),y:clip(p.y,4,96)});
const mouth=[41.6,58.4];
function boundaryOf33(a,b){
 const edges=[];
 for(const [axis,values] of [['x',[0,100]],['y',[0,100]]]){
  if(a[axis]===b[axis])continue;
  for(const value of values){
   const t=(value-a[axis])/(b[axis]-a[axis]);if(t<=0||t>1)continue;
   const p=lerp(a,b,t);p[axis]=value;
   if(p.x>=-1e-6&&p.x<=100.000001&&p.y>=-1e-6&&p.y<=100.000001)edges.push({t,point:p,line:axis==='x'?'touch':'goal'});
  }
 }
 if(!edges.length)return null;
 const {point,line}=edges.sort((x,y)=>x.t-y.t)[0];return {point,line};
}
function resolveShot34({side,actor,from,attack,condition,vision=60,facing=0,keeper,defenders,header=false},draw){
 const goalY=side==='home'?0:100,sgn=side==='home'?-1:1;
 const range=Math.hypot((from.x-50)*.68,(from.y-goalY)*1.05);
 const angle=Math.atan2(Math.abs(from.x-50)*.68,Math.max(1,Math.abs(from.y-goalY)*1.05))/(Math.PI/2);
 const nearest=defenders.reduce((best,p)=>Math.min(best,d(from,p.at)),99),pressure=clip((9-nearest)/9,0,1);
 const fatigue=clip((80-condition)/65,0,.9),low=clip((86-attack)/65,0,1);
 const difficulty=4.9+range*.075+angle*5.1+pressure*4.0+fatigue*3.6+low*4.8+facing*2.6+(header?2.2:0);
 const reasons=[];if(range>27)reasons.push('distance');if(angle>.50)reasons.push('angle');if(pressure>.25)reasons.push('pressure');if(fatigue>.28)reasons.push('fatigue');if(facing>.42)reasons.push('turn');if(low>.42)reasons.push('precision');if(header)reasons.push('header');
 const aim={x:50+(draw()-.5)*(7+vision*.028),y:goalY};
 const noise=(draw()+draw()+draw()-1.5)*1.02*difficulty;
 const extreme=draw()<(.0025+.005*angle+.009*pressure+.007*fatigue+.006*low);
 const actualX=clip(aim.x+noise+(extreme?Math.sign(noise||1)*(6+draw()*7):0),22,78);
 const intended={x:actualX,y:goalY}, seconds=clip(.65+range*.022,.9,1.75);
 const shot={actor,side,aim,intended,from,seconds,difficulty,reasons,contact:null,exit:null,lastTouch:actor,path:[from],verdict:null,end:null};
 const finish=(verdict,end,contact=null,exit=null,miss=null)=>{
  const path=[from,...(contact?[contact.at]:[]),...(contact&&d(contact.at,end)<.01?[]:[end])];
  return {...shot,verdict,end,contact,exit,miss,path,lastTouch:contact?.id??actor};
 };
 const covering=[];
 // Two components: attainable body movement after a reaction window and a short leg reach.
 // Evaluate the continuous shot segment at close intervals rather than four fixed gates.
 for(const p of defenders){
  for(let j=3;j<=19;j++){
   const t=j/22,at=lerp(from,intended,t);if(at.y<4||at.y>96)continue;
   const stride=p.speed*Math.max(0,seconds*t-.16)*.86;
   const limb=.78+clip((p.defence??60)/100,0,1)*.86;
   const gap=d(at,p.at);
   if(gap<=stride+limb){
    const bodyAt=gap>0?lerp(p.at,at,Math.min(1,stride/gap)):at;
    covering.push({p,at,t,bodyAt,limb,margin:stride+limb-gap});
   }
  }
 }
 covering.sort((a,b)=>a.t-b.t||b.margin-a.margin||a.p.id.localeCompare(b.p.id));
 // At most one reaction roll per defender, not one roll per sample point.
 const candidates=new Map();
 for(const x of covering)if(!candidates.has(x.p.id)||candidates.get(x.p.id).margin<x.margin)candidates.set(x.p.id,x);
 const block=[...candidates.values()].sort((a,b)=>a.t-b.t).find(x=>draw()<clip(.18+.0045*x.p.defence+.12*x.margin,.25,.84));
 if(block){
  const contact={id:block.p.id,at:block.at,bodyAt:block.bodyAt,reach:block.limb,kind:'block',t:block.t};
  const projected={x:block.at.x+(draw()-.5)*30,y:block.at.y-sgn*(4+draw()*10)};
  const exit=boundaryOf33(contact.at,projected);
  return finish(exit?.line==='touch'?'throwIn':'block',exit?.point??box(projected),contact,exit);
 }
 const post=mouth.some(x=>Math.abs(actualX-x)<=.64);
 const on=actualX>mouth[0]&&actualX<mouth[1];
 if(!post&&!on)return finish('out',intended,null,{point:intended,line:'goal'},Math.abs(actualX-50)>21?'severe':'wide');
 if(keeper){
  // A keeper can push toward the shooter then extend a glove. Search the last
  // metres of flight, but never permit moving the body through the goal line.
  const options=[];
  for(let j=5;j<=19;j++){
   const t=j/20,at=lerp(from,intended,t);
   if(Math.abs(at.y-goalY)<4||Math.abs(at.y-goalY)>15)continue;
   const stride=keeper.speed*Math.max(0,seconds*t-.14)*1.06;
   const reach=1.5+keeper.keeping*.018;
   const gap=d(at,keeper.at);
   if(gap<=stride+reach){
    const bodyAt=gap>0?lerp(keeper.at,at,Math.min(1,stride/gap)):at;
    options.push({t,at,bodyAt,reach,extension:d(bodyAt,at)/reach});
   }
  }
  options.sort((a,b)=>a.extension-b.extension||a.t-b.t);
  const dive=options[0];
  if(dive&&draw()<clip(.29+keeper.keeping*.006+keeper.condition*.0014-.32*dive.extension-.10*angle,.12,.91)){
   const {at:point,bodyAt,reach,t:reachT}=dive;
   const difficultyCatch=clip(.82-.28*dive.extension-.15*range/45-.11*angle+.0019*(keeper.keeping-70),.32,.87);
   if(draw()<difficultyCatch)return finish('save',point,{id:keeper.id,at:point,bodyAt,reach,t:reachT,kind:'catch'});
   if(draw()<.36){
    const direction=point.x<50?-1:1;
    const projected={x:49+direction*(16+draw()*14),y:goalY+sgn*9};
    const exit=boundaryOf33(point,projected);
    if(exit&&exit.line==='goal'&&(exit.point.x<mouth[0]||exit.point.x>mouth[1]))return finish('corner',exit.point,{id:keeper.id,at:point,bodyAt,reach,t:reachT,kind:'tip'},exit);
   }
   return finish('parry',box({x:point.x+(draw()-.5)*24,y:point.y-sgn*(5+draw()*9)}),{id:keeper.id,at:point,bodyAt,reach,t:reachT,kind:'parry'});
  }
 }
 if(post){
  const projected=box({x:intended.x+(draw()-.5)*15,y:goalY-sgn*(7+draw()*13)});
  const path=[from,intended,projected];return {...finish('post',projected),path,strike:intended,miss:'post'};
 }
 return finish('goal',intended,null,{point:intended,line:'goal'});
}

return {boundaryOf33,resolveShot34};
})();
const __mod_penalty36 = (()=>{
'use strict';
// Coordinates: x/y normalized width/length. Distances for the goal and flight in metres.
const goalMouth36=Object.freeze([50-3.66/.68,50+3.66/.68]);
const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
const jit=r=>r()+r()+r()+r()-2;
const lerp=(a,b,t)=>a+(b-a)*t;
const height=2.44,half=3.66;
function resolvePenalty36({actor,side,from,attack,condition,vision=60,keeper,profile={},confidence=60},draw){
 const gy=side==='home'?0:100,sgn=side==='home'?1:-1;
 const skill=limit(attack/100,0,1),composure=limit((profile.composure??.5)*.84+confidence/100*.16,0,1),risk=profile.risk??.5;
 const tired=limit((83-condition)/67,0,1);
 const gk=keeper?limit(keeper.keeping/100,0,1):0,gkFit=keeper?limit(keeper.condition/100,0,1):0;
 const style=draw(),preferred=draw()<.5?-1:1;
 const strategy=style<.13+.29*(profile.creativity??.5)?'observe':'preselect';
 const centre=draw()<.11+.12*(1-risk);
 const driving=draw()<.34+.22*risk;
 const anticipation=draw()<(.49-.12*gk+.10*(1-gkFit));
 // The keeper may read the approach, not the chosen target or the final ball coordinate.
 const cueReliable=.51+.13*gk-(strategy==='observe'?.105:0);
 const cue=draw()<cueReliable?preferred:-preferred;
 const stays=draw()<.09+.09*gk;
 const firstSide=stays?0:cue;
 const commitment=anticipation?-.085+draw()*.032:.13+(.075*(1-gk))+.035*(1-gkFit);
 const adjusts=strategy==='observe'&&anticipation&&firstSide!==0&&draw()<.45+.28*vision/100;
 const sign=adjusts?-firstSide:preferred;
 const power=(driving?25.9:21.6)+2.5*skill-2.0*tired+jit(draw)*2.35;
 const aimM=centre?(.19+jit(draw)*.27)*preferred:(2.46+.41*risk+.26*skill+jit(draw)*.22)*sign;
 const aimZ=centre?.60:driving?.57:.89+.30*risk;
 const error=.30+.72*(1-skill)+.22*(1-composure)+.28*tired+(driving?.09:0)+(adjusts?.23:0);
 const actualM=aimM+jit(draw)*error,actualZ=(limit(aimZ+jit(draw)*error*.61,.06,4));
 const intended={x:50+actualM/.68,y:gy,z:actualZ},aim={x:50+aimM/.68,y:gy,z:aimZ};
 const radius=.11;
 const metres=Math.hypot((from.x-50)*.68-actualM,(from.y-gy)*1.05);
 const seconds=limit(metres/Math.max(12,power),.30,1.05);
 const arc=driving?.17:.28,origin={...from,z:.11};
 const at=t=>({x:lerp(origin.x,intended.x,t),y:lerp(origin.y,gy,t),z:lerp(origin.z,intended.z,t)+4*arc*t*(1-t)});
 const penalty={strategy,power,side:sign,cue,anticipated:anticipation,keeperSide:firstSide,commitAt:commitment,adjusted:adjusts,keeperSet:{x:50,y:gy},distance:metres};
 const finish=(verdict,end,c=null,strike=null,miss=null,exit=null)=>{
  const t=c?.t??1,contactPoint=c?.at??strike??end,count=Math.max(2,Math.ceil(t*16)+1);
  const path3d=Array.from({length:count},(_,i)=>i===count-1?{...contactPoint}:at(t*i/(count-1)));
  const segments=[{kind:'flight',from:origin,to:contactPoint,start:0,end:t,arc}];
  const moves=Math.hypot(contactPoint.x-end.x,contactPoint.y-end.y)>1e-9;
  if(moves){
   for(let i=1;i<=8;i++){const u=i/8;path3d.push({x:lerp(contactPoint.x,end.x,u),y:lerp(contactPoint.y,end.y,u),z:lerp(contactPoint.z??0,end.z??0,u)+.17*4*u*(1-u)});}
   segments.push({kind:c?.kind??'frame',from:contactPoint,to:end,start:t,end:1.23});
  }
  return {actor,side,from,aim,intended,seconds,technique:driving?'penaltyDriven':'penaltyPlaced',penalty,
   difficulty:error,reasons:tired>.35?['fatigue']:adjusts?['turn']:[],
   context:{range:metres,offset:0,pressure:0,fatigue:tired,keeperDepth:0},contact:c,strike,exit,miss,lastTouch:c?.id??actor,
   path:[origin,...(moves?[contactPoint]:[]),end],path3d,segments,verdict,end};
 };
 if(keeper){
  // Sweep near the line through the plane the keeper can physically defend.
  // A delayed dive uses observed flight direction but loses reaction time.
  for(let i=48;i<=60;i++){
   const t=i/60,b=at(t),since=seconds*t-commitment;
   if(since<=0)continue;
   const lateral=(b.x-50)*.68;
   const observed=Math.sign(lateral);
   const direction=anticipation?firstSide:stays?0:observed;
   const acceleration=3.3+3.8*gk+1.25*gkFit;
   const travel=Math.min(1.57,acceleration*Math.pow(since,1.23));
   const body=direction*travel;
   const high=1.70+.39*gk+.21*gkFit+Math.min(.18,since*.35);
   const comfortable=limit(1-(b.z-.92)**2/4,.39,1);
   const savingReach=(.74+.33*gk)*comfortable*(direction===0?.70:1);
   const maxGap=savingReach*limit(1+since*.34,1,1.12);
   const lateralGap=Math.abs(lateral-body),depthGap=b.y===gy?0:Math.abs(b.y-gy)*1.05;
   if(b.z>high||depthGap>.74||lateralGap>maxGap)continue;
   const bodyAt={x:50+body/.68,y:gy+sgn*Math.min(.65,depthGap)/1.05};
   const catchable=lateralGap<maxGap*.57&&b.z<1.43&&!driving;
   const c={id:keeper.id,at:b,bodyAt,t,reach:maxGap/.68,zReach:high,kind:catchable?'catch':'parry'};
   if(catchable)return finish('save',b,c);
   // Parry travels back onto the pitch; no phantom last touch or corner.
   const end={x:limit(b.x+(draw()-.5)*22,3,97),y:gy+sgn*(4+draw()*10),z:.07};
   return finish('parry',end,c);
  }
 }
 const bar=Math.abs(actualZ-height)<radius&&Math.abs(actualM)<=half+radius*.4;
 const post=Math.abs(Math.abs(actualM)-half)<radius&&actualZ<=height+radius;
 if(bar||post){
  const end={x:limit(intended.x+(draw()-.5)*14,3,97),y:gy+sgn*(4+draw()*8),z:.07};
  return finish('post',end,null,intended,bar?'crossbar':'post');
 }
 const exit={line:'goal',point:intended};
 if(Math.abs(actualM)<half&&actualZ<height)return finish('goal',intended,null,null,null,exit);
 return finish('out',intended,null,null,actualZ>height?'high':'wide',exit);
}

return {goalMouth36,resolvePenalty36};
})();
const __mod_rebound70 = (()=>{
'use strict';
// Coordinate convention: x/y are percent of the 68 × 105 m pitch. sgn is direction toward goal.
const clip=(v,a,b)=>Math.min(b,Math.max(a,v));
function redirectKeeper70({from,at,bodyAt,sgn,extension,jitter,energy}){
 const dx=(at.x-from.x)*.68, y=(at.y-from.y)*1.05;
 const speed=Math.max(.001,Math.hypot(dx,y));
 const incident=dx/speed, reach=clip((at.x-bodyAt.x)*.68/2.8,-1,1);
 // Incoming angle and extension influence the lateral impulse; frontal parries remain possible.
 const lateral=clip(incident*(2+3*energy)+reach*(4+5*extension)+(jitter-.5)*5,-13,13);
 const outward=clip(3+energy*7-extension*1.8,1.2,10);
 const end={x:clip(at.x+lateral/.68,.01,99.99),y:clip(at.y-sgn*outward/1.05,.01,99.99)};
 return {end,kind:Math.abs(lateral)>outward*.68?'lateral':'frontal',incident,lateral,outward};
}

return {redirectKeeper70};
})();
const __mod_shotPhysics35 = (()=>{
'use strict';
const {goalMouth36} = __mod_penalty36;
const {boundaryOf33} = __mod_shotPhysics34;
const clip=(v,a,b)=>Math.min(b,Math.max(a,v));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const legacyMouth=[41.6,58.4],height=2.44;
const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const inField=p=>({x:clip(p.x,3.5,96.5),y:clip(p.y,3.5,96.5)});
const jitter=r=>r()+r()+r()+r()-2;

// The legacy 2-D pitch coordinate system is normalized (0–100). z is in
// metres. The legacy screen goal mouth is preserved; do not infer xG from it.
const {redirectKeeper70} = __mod_rebound70;
function resolveShot35({side,actor,from,attack,condition,vision=60,facing=0,keeper,defenders=[],header=false,penalty=false,profile={},rules36=false,confidence=60,manualFreedom=false,firstBlock56=false,finish57=false,specialty57={},volley57=false,blockedExit60=false,keeperResponse70=false,openNet74=false},draw){
 const mouth=rules36?goalMouth36:legacyMouth;
 const goalY=side==='home'?0:100, sgn=side==='home'?-1:1;
 const range=Math.hypot((from.x-50)*.68,(from.y-goalY)*1.05);
 const offset=Math.atan2(Math.abs(from.x-50)*.68,Math.max(.3,Math.abs(from.y-goalY)*1.05))/(Math.PI/2);
 const nearest=defenders.reduce((a,p)=>Math.min(a,dist(from,p.at)),99);
 const pressure=clip((9-nearest)/9,0,1),fatigue=clip((83-condition)/65,0,1),skill=clip(attack/100,0,1);
 const composure=clip(rules36?(.86*(profile.composure??skill)+.14*confidence/100):(profile.composure??skill),0,1),creative=clip(profile.creativity??.5,0,1),risk=clip(profile.risk??.5,0,1);
 const specialty=(v,f)=>Number.isFinite(v)?clip(v/100,0,1):f;
 const active57=finish57===true&&rules36&&!penalty;
 const calm57=specialty(specialty57.composure,composure), aimSkill57=specialty(specialty57.placement,.6), power57=specialty(specialty57.power,.6), reflex57=specialty(specialty57.reflexes,.6), handling57=specialty(specialty57.handling,.6);
 const footBias=(profile.foot==='L'?-1:1)*-sgn;
 const unfavoured=clip(((from.x-50)*footBias-9)/35,0,1)*offset;
 const precision=(1-skill)*.7+(1-composure)*.3;
 const keeperDepth=keeper?Math.abs(keeper.at.y-goalY):0;
 const awayFromKeeper=keeper&&Math.abs(keeper.at.x-50)>2?Math.sign(50-keeper.at.x):from.x!==50?Math.sign(50-from.x):(draw()<.5?-1:1);
 const canChip=!header&&!penalty&&keeperDepth>(rules36?8.2:10)&&Math.abs(from.y-goalY)-keeperDepth>2.5&&range<31;
 const roll=draw();
 const technique=header?'header':canChip&&roll<.11+.28*creative+.13*risk?'chip':penalty?'placed':offset>.28&&roll<.64?'cross':
  roll<.23+.16*risk?'driven':roll>.82+.08*fatigue?'high':'placed';
 const ambition=clip(3.9+skill*1.8+composure*.8-pressure*.8+(.35+creative*.35)*jitter(draw),2.6,7.1);
 const targetSide=draw()<(.65+.11*vision/100)?awayFromKeeper:-awayFromKeeper;
 const aim={x:50+targetSide*(technique==='chip'?ambition*.7:ambition)*(rules36?.69:1),y:goalY,
  z:technique==='chip'?1.55:technique==='header'?1.10:technique==='high'?1.91:technique==='driven'?.37:technique==='cross'?.57:.78};
 if(active57){
  let lines=[-3.05,-1.95,0,1.95,3.05].map(dx=>{
   const x=50+dx/.68, z=aim.z, edge=Math.abs(dx)/3.66, tx=x-from.x, ty=goalY-from.y;
   const cover=defenders.reduce((a,d)=>{const t=(d.at.y-from.y)/ty;return t>.06&&t<.98?Math.max(a,clip((2.6-Math.abs(d.at.x-(from.x+tx*t)))/2.6,0,1)):a;},0);
   const t=keeper?clip((keeper.at.y-from.y)/ty,.15,1):1;
   const k=keeper?clip(Math.abs(keeper.at.x-(from.x+tx*t))/6,0,1):.5;
   return {x,z,rank:k*(.65+.40*aimSkill57)-cover*.88-edge*(.44-.32*aimSkill57)-Math.abs(dx)*offset*.045};
  }).sort((a,b)=>b.rank-a.rank||Math.abs(a.x-50)-Math.abs(b.x-50)||awayFromKeeper*(b.x-a.x));
  const selected=draw()<(.21*(1-aimSkill57)+pressure*.14)?lines[1]:lines[0];aim.x=selected.x;
 }
 // An uncontested square finish favours the centre of the open target.
 // The shot still travels and must cross the line; existing contact solver applies.
 const clearance74=openNet74&&!header&&!penalty ? clip((12.8-range)/7.8,0,1)*(1-pressure)*(1-.7*fatigue) : 0;
 if(clearance74>0){aim.x=50+(aim.x-50)*(1-.90*clearance74);aim.z=.45+(aim.z-.45)*(1-.72*clearance74);}
 const stress=range*.062+offset*2.7+pressure*2.3+fatigue*2.2+facing*1.55+unfavoured*1.15+(header?1.2:0);
 const horizontal=(active57 ? 1.8+4.9*(1-skill)+stress*(1-.29*calm57*pressure)+(volley57?1.6:0) : 2.1+4.0*precision+stress)*(1-.78*clearance74);
 const vertical=(active57 ? .20+.65*(1-skill)+stress*.071+(volley57?.28:0)+(technique==='chip'?.18:0) : .23+.63*precision+stress*.075+(technique==='chip'?.18:0))*(1-.67*clearance74);
 const extreme=draw()<(.002+pressure*.012+fatigue*.015+precision*.009+facing*.006)*(1-.97*clearance74);
 const error=jitter(draw)*horizontal;
 const actualX=clip(aim.x+error+(extreme?Math.sign(error||1)*(5+draw()*12):0),10,90);
 const actualZ=clip(aim.z+jitter(draw)*vertical+(extreme?draw()*.95:0),.055,5);
 const intended={x:actualX,y:goalY,z:actualZ};
 const reasons=[];
 if(range>24)reasons.push('distance');if(offset>.48)reasons.push('angle');if(pressure>.25)reasons.push('pressure');
 if(fatigue>.27)reasons.push('fatigue');if(facing>.42)reasons.push('turn');if(precision>.3||extreme)reasons.push('precision');if(header)reasons.push('header');
 const arcing={chip:3.4,header:.34,high:.50,cross:.33,driven:.18,placed:.26}[technique];
 const z0=header?1.72:active57&&volley57?.86:.085, origin={...from,z:z0};
 const legacySeconds=clip(.41+range*(technique==='chip'?.036:.023)+(technique==='chip'?.21:0),.49,1.86);
 const actualRange=Math.hypot((from.x-actualX)*.68,(from.y-goalY)*1.05);
 const originalSeconds=manualFreedom?Math.max(legacySeconds,actualRange/(25+10*skill)):legacySeconds;
 const seconds=active57&&!header&&technique!=='chip'?originalSeconds*(1.11-.19*power57):originalSeconds;
 const at=t=>({...lerp(from,intended,t),z:z0+(actualZ-z0)*t+4*arcing*t*(1-t)});
 const finish=(verdict,end,contact=null,exit=null,miss=null,strike=null)=>{
  const turn=contact?.at??strike??end;
  const t=contact?.t??1,n=Math.max(2,Math.ceil(t*16)+1);
  const path3d=Array.from({length:n},(_,j)=>j===n-1?{...turn,z:turn.z??0}:at(t*j/(n-1)));
  const hasRebound=dist(turn,end)>1e-8;
  const path=[from,...(contact||strike?[turn]:[]),...(contact||strike?hasRebound?[end]:[]:[end])];
  const segments=[{kind:'flight',from:origin,to:path3d.at(-1),start:0,end:t,arc:arcing}];
  if(hasRebound){
   for(let i=1;i<=8;i++){const u=i/8;path3d.push({...lerp(turn,end,u),z:(turn.z??0)*(1-u)+(end.z??0)*u+.18*4*u*(1-u)});}
   segments.push({kind:contact?.kind??'frame',from:turn,to:{...end,z:end.z??0},start:t,end:1.25});
  }
  return {actor,side,from,aim,intended,seconds,difficulty:horizontal,reasons,technique,context:{range,offset,pressure,fatigue,keeperDepth},
   contact,exit,miss,strike,lastTouch:contact?.id??actor,path,path3d,segments,verdict,end};
 };
 const blockers=[];
 for(const p of defenders){
  let best=null;
  for(let j=3;j<=44;j++){
   const t=j/48,b=at(t),elapsed=seconds*t;
   if(Math.abs(b.y-goalY)<2.5||b.z>1.84)continue;
   const stride=p.speed*Math.max(0,elapsed-.135)*.96;
   const reach=1.05+clip((p.defence??60)/100,0,1)*.91-.28*Math.max(0,b.z-.8);
   const gap=dist(b,p.at),margin=stride+reach-gap;
   if(margin>=0&&(!best||margin>best.margin)){
    best={p,t,b,reach,margin,bodyAt:gap?lerp(p.at,b,Math.min(1,stride/gap)):b};
    if(firstBlock56)break;
   }
  }
  if(best)blockers.push(best);
 }
 // Only one reaction roll per field player and contacts resolved by flight time.
 blockers.sort((a,b)=>a.t-b.t||b.margin-a.margin||a.p.id.localeCompare(b.p.id));
 const block=blockers.find(o=>draw()<clip(.22+.0042*(o.p.defence??60)+.125*o.margin-.15*Math.max(0,o.b.z-.75),.22,.89));

 // A ball outside the posts can still be saved; the keeper must actually
 // reach the flight in time. Reaching over a striker's chip is not automatic.
 const dives=[];
 if(keeper){
  for(let j=2;j<=56;j++){
   const t=j/58,b=at(t),elapsed=seconds*t,depth=Math.abs(b.y-goalY);
   if(depth<.60||depth>keeperDepth+7||elapsed<.075)continue;
   const stride=keeper.speed*Math.max(0,elapsed-(active57?.145-.080*reflex57:.105))*.95;
   const keeping=clip(keeper.keeping/100,0,1),fit=clip(keeper.condition/100,0,1);
   const zReach=1.74+.50*keeping+.23*fit+.19*clip(elapsed/.6,0,1);
   if(b.z>zReach)continue;
   if(rules36&&depth>keeperDepth+4.3&&b.z>.85)continue;
   const reach=(1.47+keeping*1.55)*Math.sqrt(clip(1-Math.pow((b.z-1.06)/1.7,2),.20,1));
   const gap=dist(b,keeper.at);
   if(gap>stride+reach)continue;
   const bodyAt=gap?lerp(keeper.at,b,Math.min(1,stride/gap)):b;
   const extension=dist(bodyAt,b)/reach;
   const high=clip((b.z-1.6)/.9,0,1);
   dives.push({t,b,bodyAt,reach,extension,high,score:extension+.22*high+.07*t});
  }
 }
 const dive=dives.sort((a,b)=>a.score-b.score||a.t-b.t)[0];
 const keeperActs=!!dive&&draw()<clip(.56+keeper.keeping*.0032+keeper.condition*.0013-.42*dive.extension-.20*dive.high-.13*pressure,.14,.965);
 if(block&&(!keeperActs||block.t<=dive.t)){
  const c={id:block.p.id,at:block.b,bodyAt:block.bodyAt,reach:block.reach,kind:'block',t:block.t};
  const horizontalBlock=draw(), impulse=draw();
  const projected={x:c.at.x+(horizontalBlock-.5)*31,y:c.at.y-sgn*(3+impulse*12)};
  // Isolated test: retain some forward momentum when the ball clips the edge
  // of a defender's reach instead of always reflecting away from the goal.
  if(blockedExit60&&c.reach>0&&dist(c.at,c.bodyAt)/c.reach>.69){
   const glancing={x:projected.x,y:c.at.y+sgn*(2+impulse*11)};
   const line=boundaryOf33(c.at,glancing);
   if(line?.line==='goal'&&(line.point.x<=mouth[0]||line.point.x>=mouth[1]))return finish('corner',line.point,c,line);
  }
  const exit=boundaryOf33(c.at,projected);
  return finish(exit?.line==='touch'?'throwIn':'block',exit?.point??inField(projected),c,exit);
 }
 if(keeperActs){
  const {b,bodyAt,reach,t,extension,high}=dive;
  const contact={id:keeper.id,at:b,bodyAt,reach,t};
  const catchChance=clip(.82-.42*extension-.29*high-.17*Math.max(0,1-seconds)+(active57?.34*(handling57-.60):.0015*(keeper.keeping-70)),.17,.90);
  if(draw()<catchChance)return finish('save',b,{...contact,kind:'catch'});
  if(draw()<.37){
   const direction=Math.sign(b.x-50)||targetSide;
   const projected={x:b.x+direction*(18+draw()*20),y:goalY+sgn*(.65+draw()*7)};
   const exit=boundaryOf33(b,projected);
   if(exit&&(exit.line==='touch'||exit.point.x<=mouth[0]||exit.point.x>=mouth[1]))
    return finish(exit.line==='touch'?'throwIn':'corner',exit.point,{...contact,kind:'tip'},exit);
  }
  if(keeperResponse70){
   const out=redirectKeeper70({from,at:b,bodyAt,sgn,extension,jitter:draw(),energy:draw()});
   return finish('parry',out.end,{...contact,kind:'parry',response70:out});
  }
  return finish('parry',inField({x:b.x+(draw()-.5)*21,y:b.y-sgn*(3+draw()*10)}),{...contact,kind:'parry'});
 }
 const post=mouth.some(x=>Math.abs(actualX-x)<(rules36?.162:.30))&&actualZ<=height+.10;
 const bar=actualX>=mouth[0]-.07&&actualX<=mouth[1]+.07&&Math.abs(actualZ-height)<.105;
 if(post||bar){
  const struck=bar?'crossbar':'post';
  // Rebound to the pitch, reflecting the incoming goal-line direction.
  const projected=inField({x:actualX+(draw()-.5)*(bar?9:17),y:goalY-sgn*(3+draw()*15)});
  return finish('post',projected,null,null,struck,intended);
 }
 const exit={point:intended,line:'goal'};
 if(actualX>mouth[0]&&actualX<mouth[1]&&actualZ<height)return finish('goal',intended,null,exit);
 return finish('out',intended,null,exit,Math.abs(actualX-50)>21?'severe':actualZ>height?'high':'wide');
}


return {resolveShot35};
})();
const __mod_autonomy35 = (()=>{
'use strict';
const modes35=Object.freeze(['auto','key','tactical','advanced']);
function stopFor35(mode,event,s,last=0){
 if(!s.league&&!Object.hasOwn(s,'ball'))return false;
 if(s.done)return false;
 if(mode==='auto')return false;
 if(mode==='key')return !!event.injury||event.discipline==='red'||['goal','half','penalty','directFree'].includes(event.type)||(event.type==='foul'&&event.restartKind==='penalty');
 if(mode==='tactical')return !!event.gate;
 return !!event.gate||s.sequence-last>=4&&!!s.ball.owner?.startsWith('h')&&!s.pendingShot&&!s.pendingDuel&&!s.restart;
}
const clip=(v,a,b)=>Math.max(a,Math.min(b,v));
const meters=(a,b)=>Math.hypot((a.x-b.x)*.68,(a.y-b.y)*1.05);
function profile35(id){
 let d=2166136261;
 for(const ch of String(id))d=Math.imul(d^ch.charCodeAt(0),16777619)>>>0;
 const v=i=>.22+((d>>>i)&63)/112;
 return {composure:v(4),creativity:v(11),risk:v(18),generosity:v(25),foot:(d&7)>2?'R':'L'};
}
function lineGap(a,b,p){
 const x=(b.x-a.x)*.68,y=(b.y-a.y)*1.05,dx=(p.x-a.x)*.68,dy=(p.y-a.y)*1.05,t=clip((dx*x+dy*y)/Math.max(.0001,x*x+y*y),0,1);
 return Math.hypot(dx-x*t,dy-y*t);
}
function chooseAction35(view,traits){
 if(view.analysis42===true&&view.manual!==true)return evaluateActions42(view,traits);
 const {role,side,from,keeper,defenders,finishing,agility=55,condition,pass=[],allowCarry=false}=view;
 const goal={x:50,y:side==='home'?0:100},depthMeters=Math.abs(from.y-goal.y)*1.05;
 const range=meters(from,goal),angle=Math.atan2(Math.abs(from.x-50)*.68,Math.max(1,depthMeters));
 const pressure=Math.min(40,...defenders.map(p=>meters(from,p)));
 const lines=[44,50,56].map(x=>Math.min(40,...defenders.map(p=>lineGap(from,{x,y:goal.y},p))));
 const window=Math.max(...lines);
 const keeperDisplaced=Math.abs(keeper.x-50)*.68,keeperAdvanced=Math.abs(keeper.y-goal.y)*1.05;
 const openness=clip((window-1.2)/6,0,1),comfort=clip((pressure-2)/10,0,1);
 const endQuality=clip(finishing/100,0,1),load=clip((76-condition)/58,0,.95);
 const shotScore=.46+.25*endQuality+.18*openness+.13*comfort+.087*traits.composure+.09*traits.risk+.055*clip(keeperDisplaced/12,0,1)
   -.011*Math.max(0,range-10)-.19*angle-.12*load;
 const best=pass.filter(p=>!p.blocked&&p.advance>=1).map(p=>{
  const near=meters(p.to,goal),cover=Math.min(24,...defenders.map(q=>meters(p.to,q)));
  const routeScore=.33+.013*Math.min(23,p.advance)+.007*Math.min(20,p.space)+.06*traits.creativity+.11*traits.generosity+
   .19*clip((range-near)/16,0,1)+.038*clip(cover/11,0,1);
  return {...p,value:routeScore,near,cover};
 }).sort((a,b)=>b.value-a.value)[0];
 const obvious=role!=='GK'&&range<20&&angle<.55&&openness>.38&&pressure>6;
 const teammatesBetter=best&&best.near+7<range&&best.cover>=6&&traits.generosity>.53;
 const info={range,pressure,window,obvious,keeperAdvanced,keeperDisplaced};
 if(role!=='GK'&&depthMeters<=33&&angle<1.14&&((obvious&&!teammatesBetter)||shotScore>Math.max(.54,best?.value??0)))return {kind:'shoot',...info};
 if(best&&range<=41&&best.value>.58)return {kind:'route',route:best.route,...info};
 if(allowCarry&&role!=='GK'&&range>=19&&range<=33&&pressure>=3&&pressure<7&&(!best||best.value<.67)&&agility>=71&&traits.creativity>=.43)return {kind:'dribble',...info};
 if(allowCarry&&role!=='GK'&&range>=19&&range<=37&&pressure>8&&!best&&traits.risk+.45*traits.creativity>.55)return {kind:'carry',...info};
 return {kind:'keepStyle',...info};
}

// Geometry-only model trained in the isolated V041 lab (341 real open-play shots).
// The score below is a tactical heuristic, never a replacement for the shot resolver.
const geo42=Object.freeze([-2.0582573508854463,-1.3178594698455464,0.7286930596513991]);
const validPoint42=p=>!!p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100;
const goal42=side=>({x:50,y:side==='home'?0:100});
function xgGeometry42(from,side){
 if(!validPoint42(from)||(side!=='home'&&side!=='away'))return null;
 const dx=Math.abs(from.y-goal42(side).y)*1.05,dy=(from.x-50)*.68;
 const angle=Math.abs(Math.atan2(3.66-dy,Math.max(.1,dx))-Math.atan2(-3.66-dy,Math.max(.1,dx)));
 const z=geo42[0]+geo42[1]*Math.hypot(dx,dy)/25+geo42[2]*angle;
 return 1/(1+Math.exp(-z));
}
function evaluateActions42(view,traits={}){
 const {role,side,from,keeper,defenders=[],finishing=65,agility=55,condition=90,pass=[],allowCarry=false}=view;
 const preShotXg=xgGeometry42(from,side);
 if(role==='GK'||preShotXg===null)return {kind:'keepStyle',preShotXg,options:[],reason:'noEligibleShot'};
 const goal=goal42(side),up=side==='home'?-1:1,depthMeters=Math.abs(from.y-goal.y)*1.05,range=meters(from,goal);
 const filter=defenders.filter(validPoint42),space=p=>Math.min(40,...filter.map(d=>meters(p,d)));
 const pressure=space(from),risk=clip(traits.risk??.5,0,1),vision=clip(traits.creativity??.5,0,1);
 const angle=Math.atan2(Math.abs(from.x-50)*.68,Math.max(1,depthMeters));
 const open=x=>Math.min(40,...filter.map(p=>lineGap(from,{x,y:goal.y},p)));
 const keeperDisplaced=validPoint42(keeper)?Math.abs(keeper.x-50)*.68:null;
 const keeperAdvanced=validPoint42(keeper)?Math.abs(keeper.y-goal.y)*1.05:null;
 // Probe only the actual aperture (±3.66 m) and metres, not normalized width margins.
 const window=Math.max(...[46,50,54].map(open));
 const shotScore=preShotXg*clip(.76+.004*finishing+.15*(risk-.5),.65,1.28)*
   clip(.58+.085*window,.58,1)*clip(.80+.045*pressure,.80,1)*clip(.78+.003*condition,.72,1.05);
 const options=[];
 if(depthMeters<=33&&angle<1.14)options.push({kind:'shoot',score:shotScore,reason:'geometryAndWindow'});
 if(range<=41)for(const p of pass){
  if(!p||p.blocked||(Number.isFinite(p.edge)&&p.edge<=0)||!validPoint42(p.to)||p.advance<3)continue;
  const progress=range-meters(p.to,goal),s=space(p.to);
  const destinationXg=xgGeometry42(p.to,side);
  if(progress<4||s<3.5||destinationXg<=preShotXg)continue;
  const reliability=clip(.48+.032*s+(Number.isFinite(p.edge)?.065*p.edge:0),.48,.91);
  const score=destinationXg*reliability*(.79+.07*clip(traits.generosity??.5,0,1))-.009;
  options.push({kind:'route',route:p.route,score,destinationXg,progress,space:s,reliability,reason:'reachableImprovedReception'});
 }
 if(allowCarry&&range>=19&&range<=35&&condition>=62&&pressure>=6&&agility>=62){
  const dest={x:from.x,y:clip(from.y+up*5.2,0,100)},destSpace=space(dest),destinationXg=xgGeometry42(dest,side);
  const corridor=Math.min(40,...filter.map(p=>lineGap(from,dest,p)));
  if(destSpace>=4&&corridor>=3&&destinationXg>preShotXg){
   const score=destinationXg*clip(.67+.08*vision+.0025*Math.min(94,condition)+.004*destSpace,.68,.94)-.004;
   options.push({kind:'carry',score,destinationXg,progress:range-meters(dest,goal),space:destSpace,reason:'openGroundProgression'});
  }
 }
 options.sort((a,b)=>b.score-a.score);
 const winner=options[0]&&options[0].score>=.022?options[0]:{kind:'keepStyle',reason:'noAdvantage'};
 return {kind:winner.kind,...(winner.route?{route:winner.route}:{}),reason:winner.reason,preShotXg,options,range,pressure,window,keeperDisplaced,keeperAdvanced,obvious:range<14&&window>3&&pressure>6};
}

return {modes35,stopFor35,profile35,chooseAction35,xgGeometry42,evaluateActions42};
})();
const __mod_visualPolicy67 = (()=>{
'use strict';
const visualModes67=Object.freeze(['full','highlights','key','quick']);
const scoreboard67=(score)=>Array.isArray(score)?score:[score?.home,score?.away];
const fixed67=new Set(['goal','half','finish','penalty','redCard','shootout','shootout43','extraStart43','extraHalf43','abandoned','abandoned42']);
const chances67=new Set(['shot','save','post','shotBlock','header','rebound','directFree']);
const extra67=new Set(['corner','freeKick','substitution','foul','duel']);
const borders67=new Set(['goal','half','finish','restart','throwIn','corner','freeKick','penalty','shootout','shootout43','extraStart43','extraHalf43','abandoned','abandoned42','substitution']);
const distance67=(p,side)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&['home','away'].includes(side)?Math.hypot((p.x-50)*.68,(p.y-(side==='home'?0:100))*1.05):Infinity;
function visualDecision67(event,{mode='full',fromScore=null,minute,manualPending=false}={}){
 if(!event)return {show:false,reason:'missing'};
 if(!visualModes67.includes(mode)||mode==='full')return {show:true,reason:'full'};
 if(manualPending)return {show:true,reason:'intervention'};
 if(fixed67.has(event.type)||['red','secondYellow','redCard','second-yellow'].includes(typeof event.discipline==='string'?event.discipline:event.discipline?.kind??event.discipline?.card))return {show:true,reason:'mandatory'};
 if(mode==='quick')return {show:false,reason:'quick'};
 const [home,away]=scoreboard67(fromScore??event.before?.score);
 const at=minute??event.minute;
 const tense=Number.isFinite(at)&&at>=76&&Number.isFinite(home)&&Number.isFinite(away)&&Math.abs(home-away)<=1;
 const close=distance67(event.shotTrace?.from??event.before?.ball,event.side)<=24;
 if(chances67.has(event.type)&&(mode==='highlights'||tense||close||event.type==='post'||event.type==='save'))return {show:true,reason:'chance'};
 if(mode==='highlights'&&extra67.has(event.type))return {show:true,reason:'match-event'};
 if(tense&&['corner','freeKick'].includes(event.type)&&close)return {show:true,reason:'late-set-piece'};
 if(tense&&event.type==='recovery'&&close)return {show:true,reason:'late-recovery'};
 return {show:false,reason:'routine'};
}

function replayBuffer67(limit=6){
 if(!Number.isInteger(limit)||limit<2||limit>12)throw new RangeError('visual history length');
 let rows=[];
 function push(event,{shown=false,seq}={}){
  if(!event||!Number.isInteger(seq)||seq<0)return;
  if(rows.some(r=>r.seq===seq))return;
  if(rows.length&&rows.at(-1).seq+1!==seq)rows=[];
  rows.push({seq,shown:shown===true,event});
  if(rows.length>limit)rows.shift();
 }
 function goalLeadup(goalSeq){
  if(!Number.isInteger(goalSeq))return [];
  const goal=rows.find(row=>row.seq===goalSeq);
  if(goal&&goal.event.type!=='goal')return [];
  const seq=[];let cursor=goalSeq-1;
  for(let i=rows.length-1;i>=0;i--){
   const row=rows[i];
   if(row.seq>=goalSeq)continue;
   if(row.seq!==cursor||row.shown||borders67.has(row.event.type))break;
   seq.unshift(row.event);cursor--;
  }
  return seq;
 }
 return {push,goalLeadup,reset(){rows=[];}};
}
/* Added for match direction: selection from the current action only, and source
   reference for continuation after a skipped broadcast interval. */
function coverage67(e,{mode='full',fromScore,manualPending=false,consecutiveShown=false,ordinal=0}={}){
 if(!e)return {show:false,reason:'missing'};
 if(e.injury||e.orderStatus||manualPending)return {show:true,reason:'medical-or-manual'};
 if(mode==='full')return visualDecision67(e,{mode});
 if(e.ballLeg==='redirect'&&consecutiveShown)return {show:true,reason:'visible-contact'};
 if(e.ballLeg==='settle'&&consecutiveShown)return {show:true,reason:'visible-settlement'};
 const travel=e.before?.ball&&e.after?.ball?(e.before.ball.y-e.after.ball.y)*(e.side==='home'?1:-1):0;
 const beforeOwner=e.before?.ball?.owner,afterOwner=e.after?.ball?.owner;
 const retained=!!afterOwner&&(e.side==='home'?afterOwner.startsWith('h'):afterOwner.startsWith('a'));
 if(mode!=='quick'&&e.type==='pass'&&(e.phase==='área'&&retained&&travel>3||
    mode==='highlights'&&retained&&travel>16&&beforeOwner!==afterOwner))return {show:true,reason:'progression'};
 if(mode==='highlights'&&['loss','recovery','duel'].includes(e.type)&&retained&&afterOwner!==beforeOwner&&distance67(e.after?.ball,e.side)<29)return {show:true,reason:'close-recovery'};
 if(['corner','freeKick','foul','duel','substitution'].includes(e.type)&&!e.abandoned42&&e.discipline!=='red'){
  // Local state and a monotonic ordinal allow occasional context without
  // using a hidden result, choosing a favorite, or changing the simulation.
  const danger=distance67(e.after?.ball??e.before?.ball,e.side);
  if(e.type==='corner'&&mode==='highlights'&&(ordinal%4===1||consecutiveShown))return {show:true,reason:'set-piece'};
  if(e.type==='freeKick'&&mode==='highlights'&&danger<32)return {show:true,reason:'set-piece'};
  if(e.type==='duel'&&mode==='highlights'&&danger<24)return {show:true,reason:'duel-near-goal'};
  if(e.type==='foul'&&e.restartKind==='penalty')return {show:true,reason:'penalty-decision'};