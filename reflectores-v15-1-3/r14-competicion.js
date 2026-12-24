(function(g){
'use strict';
const cupId='national-cup';
const isCup=id=>typeof id==='string'&&/^(mx|eng)-\d{4}:national-cup14:/.test(id);
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const add=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
const hash=(x,seed)=>Array.from(x).reduce((a,c)=>Math.imul(a^c.codePointAt(0),16777619)>>>0,(seed^2166136261)>>>0);
const draw=(xs,k)=>[...xs].sort((a,b)=>hash(a,k)-hash(b,k)||cmp(a,b));
const own=(f,id)=>f.home===id||f.away===id;
const stages={
 'cup-preliminary':['Ronda preliminar','Preliminary round'],'cup-knockout':['Eliminatoria','Knockout round'],'cup-final':['Final','Final'],
};
const labels={
 apertura:['Apertura','Apertura'],clausura:['Clausura','Clausura'],league:['Liga','League'],second:['Segunda división','Second Division'],
 'national-cup':['Copa Nacional de Cancha de Tinta','Cancha de Tinta National Cup'],'league-cup':['Copa de Liga','League Cup'],'super-cup':['Supercopa','Super Cup'],
 invitational141:['Invitacional de Clubes','Club Invitational'],
 'europe-a':['Copa de Campeones de Europa','European Champions Cup'],'europe-b':['Copa de Europa','European Cup'],'europe-c':['Copa de Conferencias','Conference Cup'],'north-champions':['Copa de Campeones de Norteamérica','North American Champions Cup'],'north-crossborder':['Copa de Fronteras','Cross-border Cup']
};
const en=l=>l==='en'?1:0;
const tr=(l,a,b)=>en(l)?b:a;
const label=(l,k)=>labels[k]?.[en(l)]??k;
const stageLabel=(l,stage,r,n)=>stage==='cup-knockout'?(n===4?tr(l,'Semifinales','Semi-finals'):n===8?tr(l,'Cuartos de final','Quarter-finals'):tr(l,'Octavos de final','Round of 16')):stages[stage]?.[en(l)]??tr(l,'Fase ','Stage ')+r;
const safe=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const dayLabel=(l,d)=>new Intl.DateTimeFormat(en(l)?'en-GB':'es-MX',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
const resultWinner=(f,r)=>{
 if(!r)return null;
 if(!Number.isInteger(r.homeGoals)||!Number.isInteger(r.awayGoals)||r.homeGoals<0||r.awayGoals<0)throw new RangeError('Acta de copa no válida');
 if(r.homeGoals!==r.awayGoals){
  if(r.homePenalties!==undefined||r.awayPenalties!==undefined)throw new RangeError('Tanda sin empate en copa');
  return r.homeGoals>r.awayGoals?f.home:f.away;
 }
 if(!Number.isInteger(r.homePenalties)||!Number.isInteger(r.awayPenalties)||r.homePenalties<0||r.awayPenalties<0||r.homePenalties===r.awayPenalties)throw new RangeError('Acta empatada de copa sin desempate');
 return r.homePenalties>r.awayPenalties?f.home:f.away;
};
// Las jornadas oficiales de liga y sus actas conservan IDs, fechas y reglas.
// La copa ficticia ocupa exclusivamente el día +3 de determinadas semanas.
function buildCup(s,season){
 const base=season.fixtures[0]?.date,ids=season.clubIds;
 if(!base||!Array.isArray(ids)||ids.length<16||ids.length>32)throw new RangeError('Copa R14: calendario no compatible');
 const cupResults=s.results.filter(r=>isCup(r.id)),results=new Map(cupResults.map(r=>[r.id,r])),used=new Set(),phases=[],fixtures=[];
 if(results.size!==cupResults.length)throw new RangeError('Acta de copa duplicada');
 const power=2**Math.floor(Math.log2(ids.length)),pre=(ids.length-power)*2,key=s.seed^Math.imul(s.year,0x28645);
 const ordered=draw(ids,key),pass=ordered.slice(pre);
 let entrants=pre?ordered.slice(0,pre):ordered,byes=pre?pass:[],winner=null,finalist=null;
 for(let i=0;i<6&&entrants.length>1;i++){
  const stage=byes.length?'cup-preliminary':entrants.length===2?'cup-final':'cup-knockout',round=i+1,date=add(base,3+i*28),ties=[];
  for(let j=0;j<entrants.length;j+=2){
   const home=entrants[j],away=entrants[j+1];
   const f={id:[s.profile+'-'+s.year,'national-cup14',stage,'R'+round,'S'+(j/2+1)].join(':'),tournamentId:cupId,stage,round,leg:1,home,away,date,decider50:true,...(stage==='cup-final'?{neutral50:true}:{})};
   const r=results.get(f.id);
   if(r&&(r.home!==undefined&&r.home!==home||r.away!==undefined&&r.away!==away||r.date!==undefined&&r.date!==date))throw new RangeError('El acta no coincide con el sorteo de copa');
   if(r)used.add(f.id);
   ties.push({fixtures:[f],winner:resultWinner(f,r)});fixtures.push(f);
  }
  phases.push({stage,ties,round,byes:[...byes]});
  if(ties.some(t=>!t.winner))break;
  if(entrants.length===2&&!byes.length){winner=ties[0].winner;finalist=entrants.find(id=>id!==winner);break;}
  entrants=draw([...ties.map(t=>t.winner),...byes],key^Math.imul(i+1,131071));byes=[];
 }
 if(used.size!==results.size)throw new RangeError('Acta de copa sin cruce habilitado');
 const table=[winner,finalist].filter(Boolean).map((id,i)=>({id,rank:i+1,played:fixtures.filter(f=>own(f,id)).length,points:0,gf:0,ga:0,gd:0,wins:0}));
 return {id:cupId,table,regularComplete:!!winner,regularPlayed:used.size,regularTotal:ids.length-1,playoffs:{phases,fixtures,winner},champion:winner};
}
function schedule(s,season,status){
 const cup=buildCup(s,season),tournaments={...status.tournaments,[cupId]:cup};
 const done=new Set(s.results.map(r=>r.id));
 const fixtures=[...season.fixtures,...Object.values(tournaments).flatMap(x=>x.playoffs?.fixtures??[])];
 const pending=fixtures.filter(f=>!done.has(f.id)).sort((a,b)=>cmp(a.date,b.date)||Number(own(b,s.clubId))-Number(own(a,s.clubId))||cmp(a.id,b.id));
 const day=pending[0]?.date??null;
 return {season:{...season,tournamentIds:[...season.tournamentIds,cupId]},status:{...status,tournaments},day,batch:pending.filter(f=>f.date===day)};
}
function titles(s,tt){
 const list=(s.archive??[]).flatMap(y=>Object.entries(y.champions??{}).map(([competition,club])=>({year:y.year,competition,club})));
 list.push(...Object.values(tt.status?.tournaments??{}).map(t=>({year:s.year,competition:t.id,club:t.champion})));
 list.push(...(s.invitationalArchive141??[]).filter(t=>t.finished).map(t=>({year:t.edition,competition:'invitational141',club:t.table?.[0]?.id})));
 return list.filter(x=>x.club===s.clubId&&x.competition!=='second').sort((a,b)=>b.year-a.year||cmp(a.competition,b.competition));
}
function played(s){return [...(s.archive??[]).flatMap(y=>(y.results??[]).map(r=>({...r,edition:y.year}))),...(s.results??[]).map(r=>({...r,edition:s.year}))].filter(r=>r.home&&r.away&&Number.isInteger(r.homeGoals)&&Number.isInteger(r.awayGoals));}
function rank(s,years=3){
 const map=new Map();
 for(const r of played(s)){
  if(r.edition<s.year-years+1)continue;
  for(const [id,gf,ga] of [[r.home,r.homeGoals,r.awayGoals],[r.away,r.awayGoals,r.homeGoals]]){
   if(!map.has(id))map.set(id,{id,p:0,w:0,d:0,gf:0,gd:0,points:0});
   const row=map.get(id);row.p++;row.w+=+(gf>ga);row.d+=+(gf===ga);row.gf+=gf;row.gd+=gf-ga;row.points+=gf>ga?3:gf===ga?1:0;
  }
 }
 for(const row of map.values())row.ppg=row.points/row.p;
 return [...map.values()].sort((a,b)=>b.ppg-a.ppg||b.gd/b.p-a.gd/a.p||b.gf/b.p-a.gf/a.p||b.p-a.p||cmp(a.id,b.id));
}
const area=(type,tag,title,deck,body)=>'<section class="ct14-season" data-ct-season14="'+safe(type)+'"><header class="ct14-season-hero"><span>'+safe(tag)+'</span><h2>'+safe(title)+'</h2><p>'+safe(deck)+'</p></header>'+body+'</section>';
const badge=(n,t)=>'<span class="ct14-season-chip">'+safe(n)+' · '+safe(t)+'</span>';
const identity=opts=>opts.name??(id=>opts.s.foundation43?.[id]?.name??id);
function cupPanels(opts,archive=false,restricted=null){
 const {s,tt,locale:l='es'}=opts,N=identity(opts);
 const list=Object.values(tt.status?.tournaments??{}).filter(t=>t.playoffs?.phases?.length&&t.id!=='second'&&(!restricted||restricted.includes(t.id)));
 if(!list.length)return '<p class="ct14-season-empty">'+safe(tr(l,'No hay cruces programados en esta campaña. La liguilla aparece cuando termina la fase regular.','No brackets scheduled in this career yet. Playoffs appear after the regular season.'))+'</p>';
 const rs=new Map((s.results??[]).map(r=>[r.id,r]));
 return list.map(t=>{
  const phases=t.playoffs.phases,fixtures=t.playoffs.fixtures,bye=phases.at(-1)?.byes?.includes(s.clubId),hasOwn=fixtures.some(f=>own(f,s.clubId)),futureOwn=fixtures.find(f=>own(f,s.clubId)&&!rs.has(f.id));
  return '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(label(l,t.id))+'</h3>'+badge(t.regularPlayed??0,tr(l,'partidos registrados','fixtures recorded'))+'</div><p>'+safe(t.champion?tr(l,'Campeón: ','Champion: ')+N(t.champion):futureOwn?tr(l,'Tu siguiente cruce · ','Your next tie · ')+dayLabel(l,futureOwn.date):bye?tr(l,'Tu club ya está en la siguiente ronda: no juega la preliminar.','Your club is already through and does not play in the preliminary round.'):hasOwn?tr(l,'Consulta tu recorrido en el cuadro.','See your progress in the bracket.'):tr(l,'Sin cruce asignado a tu club en la ronda actual.','Your club has no tie in the current round.'))+'</p>'+phases.map((p,i)=>'<details '+(i===phases.length-1?'open ':'')+'class="ct14-season-round"><summary>'+safe(stageLabel(l,p.stage,p.round??i+1,p.ties.length*2))+' <small>'+safe(p.ties.every(q=>q.winner)?tr(l,'Cerrada','Complete'):tr(l,'Cruces confirmados','Confirmed ties'))+'</small></summary>'+p.ties.map(tie=>'<div class="ct14-season-tie">'+tie.fixtures.map(f=>{
   const r=rs.get(f.id);return '<article '+(own(f,s.clubId)?'class="mine" ':'')+'data-ct-fixture14="'+safe(f.id)+'"><time datetime="'+safe(f.date)+'">'+safe(dayLabel(l,f.date))+'</time><div><span>'+safe(N(f.home))+'</span><b>'+safe(r?r.homeGoals+'–'+r.awayGoals:'vs')+'</b><span>'+safe(N(f.away))+'</span></div>'+(r?.homePenalties!==undefined?'<small>'+safe(tr(l,'Penales ','Penalties ')+r.homePenalties+'–'+r.awayPenalties)+'</small>':'')+'</article>';
  }).join('')+(tie.winner?'<span class="ct14-season-advance">'+safe(tr(l,'Avanzó: ','Advanced: ')+N(tie.winner.id??tie.winner))+'</span>':'')+'</div>').join('')+(p.byes?.length?'<small>'+safe(tr(l,'Pasan sin jugar la preliminar: ','Through without a preliminary tie: ')+p.byes.map(N).join(', '))+'</small>':'')+'</details>').join('')+'</article>';
 }).join('');
}
const countryTable={
 MX:['México','Mexico','MEX','Mexican'],ENG:['Inglaterra','England','GB-ENG','English'],
 AR:['Argentina','Argentina','ARG','Argentine'],CO:['Colombia','Colombia','COL','Colombian'],
 UY:['Uruguay','Uruguay','URU','Uruguayan'],FR:['Francia','France','FRA','French'],
 NL:['Países Bajos','Netherlands','NED','Dutch','Holland'],BR:['Brasil','Brazil','BRA','Brazilian'],
 ES:['España','Spain','ESP','Spanish'],US:['Estados Unidos','United States','USA','American'],
 PT:['Portugal','Portugal','POR','Portuguese'],DE:['Alemania','Germany','GER','German'],
};
const normalize=v=>String(v??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').trim().toUpperCase();
const countries=Object.fromEntries(Object.entries(countryTable).flatMap(([id,names])=>[id,...names].map(n=>[normalize(n),id])));
const nationalName=(id,l)=>countryTable[id]?.[en(l)]??id;
const position={GK:'POR',CB:'DFC',LB:'LI',RB:'LD',DM:'MCD',CM:'MC',AM:'MCO',LM:'MI',RM:'MD',LW:'EI',RW:'ED',ST:'DC',CF:'SD',SS:'SD',LWB:'CAI',RWB:'CAD'};
function pool(s,id){
 const w=s.world40??{},ppl=w.people??{},clubs=w.clubs??{};
 return Object.values(ppl).filter(p=>countries[normalize(p.biography?.country)]===id)
  .map(p=>({p,club:p.affiliations?.find(a=>a.from<=w.day&&(a.until===null||a.until>w.day))?.clubId,health:s.care?.[p.id],condition:s.condition?.[p.id]}))
  .filter(x=>clubs[x.club]&&!x.health?.injury&&!(x.health?.returnDays>0))
  .sort((a,b)=>b.p.ovr-a.p.ovr||(b.condition??0)-(a.condition??0)||cmp(a.p.id,b.p.id));
}
function selection(s){
 const nation=s.profile==='mx'?'MX':'ENG',candidates=pool(s,nation);
 const columns=[
  candidates.filter(x=>x.p.role==='GK'),candidates.filter(x=>['LB','CB','RB','LWB','RWB'].includes(x.p.role)),
  candidates.filter(x=>['DM','CM','AM','LM','RM'].includes(x.p.role)),candidates.filter(x=>['LW','RW','ST','CF','SS'].includes(x.p.role))
 ];
 const targets=[2,6,5,5],mature=columns.every((rows,i)=>rows.length>=Math.max(2,targets[i]-2));
 const picks=columns.flatMap((rows,i)=>rows.slice(0,targets[i]).map(x=>x.p.id)),known=new Set(picks);
 for(const x of candidates){if(picks.length>=23)break;if(!known.has(x.p.id)){picks.push(x.p.id);known.add(x.p.id);}}
 const appointment=s.selection14??null,eligible=s.season14===true&&mature&&picks.length>=18&&s.world40?.club79?.manager?.dismissed!==true;
 return {nation,candidates,appointment,eligible,picks,year:s.year};
}
function manage(s,op,id,tt){
 if(typeof op==='string'&&op.startsWith('club-'))return clubCommand141(s,op,id,tt??g.Comunidad05?.calendario(s));
 if(['tournament','play','formation','mentality'].includes(op))return nationalCommand(s,op,id,tt??g.Comunidad05?.calendario(s));
 if(!['appoint','resign','auto','toggle'].includes(op))throw new RangeError('Operación de selección desconocida');
 const d=selection(s),p=d.appointment;
 if(op==='resign'){if(p?.tournament?.edition===s.year&&p.tournament.active)throw new RangeError('Termina el partido de selección antes de dejar el cargo');if(!p)throw new RangeError('No hay un cargo que dejar');const next=p.tournament?rememberNational(s,p.tournament):{...s};delete next.selection14;return next;}
 if(op==='appoint'){
  if(!d.eligible||p)throw new RangeError('No hay un nombramiento elegible');
  return {...s,selection14:{nation:d.nation,since:s.date??s.year+'-07-01',edition:s.year,callups:d.picks}};
 }
 if(p?.tournament?.edition===s.year&&p.tournament.round<3)throw new RangeError('Convocatoria cerrada para esta Copa de Selecciones');
 if(!p||p.nation!==d.nation||!d.eligible)throw new RangeError('Necesitas un cargo de selección elegible');
 let callups=p.callups.filter(x=>d.candidates.some(c=>c.p.id===x));
 if(op==='auto')callups=d.picks;
 else{
  if(!d.candidates.some(x=>x.p.id===id))throw new RangeError('Futbolista no elegible hoy');
  if(callups.includes(id))callups=callups.filter(x=>x!==id);
  else if(callups.length<23)callups=[...callups,id];
  else throw new RangeError('La lista admite hasta 23 futbolistas');
 }
 return {...s,selection14:{...p,edition:s.year,callups}};
}
function validSelection(s){
 const p=s.selection14;
 if(!validExtra(s))return false;
 if(p===undefined)return true;
 return !!(s.season14===true&&p&&typeof p==='object'&&p.nation===(s.profile==='mx'?'MX':'ENG')&&/^\d{4}-\d\d-\d\d$/.test(p.since)&&Number.isInteger(p.edition)&&p.edition>=2025&&p.edition<=s.year&&Array.isArray(p.callups)&&p.callups.length<=23&&new Set(p.callups).size===p.callups.length&&p.callups.every(id=>typeof id==='string'&&ownPerson(s,id))&&(!p.tournament||validNational(p.tournament,p.nation,s.year)));
}
const ownPerson=(s,id)=>Object.hasOwn(s.world40?.people??{},id);
const formations=['433','442','4231','352','541'];
const mentalities=['contain','defensive','balanced','attacking','allout'];
const groupSlots=[[[0,3],[1,2]],[[3,2],[0,1]],[[2,0],[1,3]]];
function validNational(t,nation,year){
 if(!t||!Number.isInteger(t.edition)||t.edition<2025||t.edition>year||!Array.isArray(t.countries)||t.countries.length!==4||t.countries[0]!==nation||new Set(t.countries).size!==4||!t.countries.every(id=>Object.hasOwn(countryTable,id)))return false;
 if(!Array.isArray(t.dates)||t.dates.length!==3||t.dates.some((d,i)=>typeof d!=='string'||!d.startsWith(String(t.edition+1)+'-06-')||i&&d!==add(t.dates[0],i*4)))return false;
 if(!Number.isInteger(t.round)||t.round<0||t.round>3||!formations.includes(t.formation)||!mentalities.includes(t.mentality)||!Array.isArray(t.results)||t.results.length!==t.round*2)return false;
 if(!t.countries.every(id=>Array.isArray(t.teams?.[id]?.players)&&t.teams[id].players.length>=13&&t.teams[id].players.length<=23))return false;
 if(t.results.some((r,i)=>{const f=fixturesNational(t,Math.floor(i/2)).find(f=>f.id===r.id);return !f||r.home!==f.home||r.away!==f.away||!Number.isInteger(r.homeGoals)||r.homeGoals<0||!Number.isInteger(r.awayGoals)||r.awayGoals<0||!Array.isArray(r.events)||r.events.length>600;}))return false;
 if(new Set(t.results.map(r=>r.id)).size!==t.results.length)return false;
 const m=t.active;if(m&&(!m.teams?.home||!m.teams?.away||!Array.isArray(m.events)||m.events.length>600||m.league?.fixtureId!==fixturesNational(t).find(f=>f.coach)?.id||m.done||!(m.minute>=29&&m.minute<=70)))return false;
 return true;
}
const nationalColors={MX:'#3b9d65',ENG:'#eef0f7',AR:'#70bded',CO:'#ffca47',UY:'#779dec',FR:'#427dd9',NL:'#e87c41',BR:'#e9cd42',ES:'#e25058',US:'#1b476a',PT:'#be4258',DE:'#ededeb'};
function natWindow(s,tt){
 if(tt?.day)return {error:'club'};
 const after=s.date?add(s.date,3):String(s.year+1)+'-06-13';
 const june=String(s.year+1)+'-06-13',start=cmp(after,june)>0?after:june;
 const dates=[start,add(start,4),add(start,8)];
 return dates.at(-1)<String(s.year+1)+'-07-01'?{dates}:{error:'calendar'};
}
function nationalRoster(s,d,tt){
 if(seasonWindow(s)!=='nations')return {error:'cycle'};
 const window=natWindow(s,tt);
 if(window.error)return window;
 const p=d.appointment,day=calendarDay(s,window.dates[0]),active=x=>clubIdAt(x.p,day)===x.club,byId=new Map(d.candidates.filter(active).map(x=>[x.p.id,x]));
 const called=p.callups.map(id=>byId.get(id)).filter(Boolean);
 const buildable=xs=>xs.filter(x=>x.p.role==='GK').length>=1&&xs.filter(x=>x.p.role!=='GK').length>=12;
 if(!buildable(called))return {error:'callups'};
 const order=Object.keys(countryTable).filter(id=>id!==d.nation).map(id=>[id,pool(s,id).filter(active)]).filter(([,xs])=>buildable(xs)).sort((a,b)=>b[1].length-a[1].length||cmp(a[0],b[0])).slice(0,3);
 if(order.length<3)return {error:'roster'};
 const registry={...Object.fromEntries(Object.values(s.foundation43??{}).flatMap(club=>club.players.map(q=>[q.id,q]))),...(s.world40?.generation41?.registry??{})};
 const countryRows=[[d.nation,called],...order],countries=countryRows.map(([id])=>id);
 const teams={},condition={},care={};
 const slots=['GK','LB','CB','CB','RB','DM','CM','AM','LW','ST','RW'];
 for(const [country,source] of countryRows){
  const good=source.filter(x=>registry[x.p.id]?.attrs),players=[...good.filter(x=>x.p.role==='GK').slice(0,3),...good.filter(x=>x.p.role!=='GK')].slice(0,23).map((x,i)=>{
   const id=x.p.id;condition[id]=x.condition??100;care[id]={...x.health,suspension:0,yellows:0};
   return {...registry[id],id,name:x.p.name,number:i+1,age:x.p.age??registry[id].age};
  });
  if(players.filter(x=>x.role!=='GK').length<12||!players.some(x=>x.role==='GK'))return {error:'roster'};
  teams[country]={id:country,name:nationalName(country,'es'),abbr:country,palette:'cauce',style:'balanced',color:nationalColors[country],awayColor:'#8a3055',communitySlots05:slots,slots43:slots.map(role=>({role})),players};
 }
 return {edition:s.year,dates:window.dates,countries,teams,care,condition,results:[],round:0,formation:'433',mentality:'balanced',active:null};
}
function fixturesNational(t,round=t.round){
 return (groupSlots[round]??[]).map(([a,b],i)=>{
  const home=t.countries[a],away=t.countries[b],coach=t.kind==='qualifier141'?null:(t.coach??t.countries[0]);
  return {id:(t.kind??'nations14')+':'+t.edition+':'+(round+1)+':'+i,round:round+1,date:t.dates[round],home,away,...(coach&&[home,away].includes(coach)?{coach}:{})};
 });
}
function recapNational(f,m){
 const home=m.teams.home.clubId===f.home?'home':'away',away=home==='home'?'away':'home';
 return {...f,homeGoals:m.score[home],awayGoals:m.score[away],finalMinute:m.minute,events:m.events.filter(e=>['goal','save','yellow','red','injury','half','final'].includes(e.type)||e.discipline||e.injury).map(e=>nationalEvent(m,e))};
}
function nationalEvent(m,e){
 const t=e.side&&m.teams[e.side],p=Object.values(m.teams).flatMap(z=>z.players).find(x=>x.id===e.actor);
 return {minute:e.minute,added:e.added??0,type:e.type,club:t?.clubId??null,player:p?.name??null,card:e.discipline??null};
}
function nationalTable(t){
 const rows=Object.fromEntries(t.countries.map(id=>[id,{id,p:0,gf:0,ga:0,points:0}]));
 for(const r of t.results)for(const [id,gf,ga]of [[r.home,r.homeGoals,r.awayGoals],[r.away,r.awayGoals,r.homeGoals]]){
  const row=rows[id];row.p++;row.gf+=gf;row.ga+=ga;row.points+=gf>ga?3:gf===ga?1:0;
 }
 return Object.values(rows).sort((a,b)=>b.points-a.points||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||cmp(a.id,b.id));
}
function rememberNational(s,t){
 if(!t.results?.length)return {...s};
 const edition={edition:t.edition,table:nationalTable(t),results:t.results,finished:t.round===3};
 return {...s,nationsArchive14:[...(s.nationsArchive14??[]).filter(x=>x.edition!==t.edition),edition].sort((a,b)=>a.edition-b.edition).slice(-20)};
}
function nationalCommand(s,op,value,tt){
 const d=selection(s),p=d.appointment;
 if(!p)throw new RangeError('No tienes un cargo de selección');
 const save=t=>({...s,selection14:{...p,tournament:t}});
 const engine=g.CT14NationalEngine;
 let t=p.tournament?.edition===s.year?structuredClone(p.tournament):null;
 if(op==='tournament'){
  if(t||!engine||s.nationsArchive14?.some(x=>x.edition===s.year))throw new RangeError('La copa de selecciones ya fue abierta o el motor no está disponible');
  const next=nationalRoster(s,d,tt);if(next.error)throw new RangeError('No puede abrirse la copa: '+next.error);
  const nextState=save(next);return p.tournament?rememberNational(nextState,p.tournament):nextState;
 }
 const next=advanceSummer(s,t,op,value);
 return next.round===3?rememberNational(save(next),next):save(next);
}
function settleSummer(t,m){
 for(const team of Object.values(m.teams))for(const player of team.players){
  const id=player.globalId;if(!Number.isFinite(m.condition[player.id]))continue;
  t.condition[id]=Math.min(100,Math.round(m.condition[player.id]+Math.max(2,player.attrs.stamina*.085)*4));
  const previous=t.care[id].injury,injury=m.league.occurrences?.[player.id]??previous;
  t.care[id]={...t.care[id],injury:injury?.days>4?{...injury,days:injury.days-4}:null};
 }
}
function advanceSummer(s,t,op,value){
 const engine=g.CT14NationalEngine;
 if(!t||t.round>=3)throw new RangeError('No hay un encuentro pendiente de esta edición');
 if(op==='formation'||op==='mentality'){
  if(!(op==='formation'?formations:mentalities).includes(value))throw new RangeError('Orden no reconocida');
  t[op]=value;return t;
 }
 if(op!=='play'||!engine)throw new RangeError('Motor de selección no disponible');
 const [user,cpu]=fixturesNational(t).sort((a,b)=>Number(!!b.coach)-Number(!!a.coach));
 const fixtureDay=Math.round((Date.parse(user.date)-Date.parse(String(s.year)+'-07-01'))/86400000);
 const setup=f=>({seed:hash(f.id,s.seed),fixture:{...f,day:fixtureDay},teams:t.teams,condition:t.condition,care:t.care,formation:t.formation,mentality:t.mentality});
 const m=t.active??engine.start(setup(user)),end=m.minute<30?30:m.minute<60?60:110;
 for(let i=0;i<600&&!m.done&&m.minute<end;i++)engine.step(m,{formation:t.formation,mentality:t.mentality});
 if(!m.done&&m.minute<end)throw new RangeError('El motor no alcanzó el final del tramo');
 if(m.done){
  const side=engine.start(setup(cpu));
  for(let i=0;i<600&&!side.done;i++)engine.step(side,{});
  if(!side.done)throw new RangeError('Encuentro simultáneo de selecciones sin acta final');
  settleSummer(t,m);settleSummer(t,side);
  t.results.push(recapNational(user,m),recapNational(cpu,side));t.active=null;t.round++;
 }else t.active=m;
 return t;
}
function tournamentHtml(opts,d,button){
 const {s,tt,locale:l='es'}=opts,p=d.appointment;
 if(!p)return '';
 const t=p.tournament?.edition===s.year?p.tournament:null;
 if(!t){
  const window=natWindow(s,tt);
  const reason=seasonWindow(s)!=='nations'?tr(l,'Este verano corresponde al Invitacional de clubes. La Copa de Selecciones alterna cada dos años.','This summer belongs to the Club Invitational. The Nations Cup runs every other year.'):s.nationsArchive14?.some(x=>x.edition===s.year)?tr(l,'Esta edición ya quedó registrada. Consulta el historial.','This edition is already on record. Check the history.'):window.error==='club'?tr(l,'La Copa de Selecciones se abre después del cierre oficial de la temporada de clubes.','The Nations Cup opens after the club season has officially concluded.'):window.error==='calendar'?tr(l,'Esta edición no tiene días suficientes antes del inicio de la nueva temporada.','There are not enough days before the next club season.'):!g.CT14NationalEngine?tr(l,'Los partidos de selecciones no están disponibles en este ejecutable.','National-team matches are unavailable in this executable.'):null;
  const setup=reason?null:nationalRoster(s,d,tt),error=setup?.error;
  return '<article class="ct14-season-card"><h3>'+tr(l,'Copa de Selecciones · Torneo ficticio de verano','Nations Cup · Fictional summer competition')+'</h3><p>'+safe(reason??(error?tr(l,'La lista o el universo no permite reunir cuatro plantillas con portero y suficientes jugadores de campo.','There are not four eligible squads with a goalkeeper and enough outfield players.'):tr(l,'Cuatro selecciones, tres jornadas de puntos. Desempate por diferencia, goles a favor y código de selección. Los participantes salen de tu universo, no de un calendario federativo real.','Four teams and three matchdays. Goal difference, goals scored, then team codes break ties. Participants come from your universe, not an official association schedule.')))+'</p>'+(!reason&&!error?button('tournament',tr(l,'Inscribir la convocatoria y abrir el sorteo','Lock the squad and open the draw')):'')+'</article>';
 }
 return summerHtml(t,l,button,{title:tr(l,'Copa de Selecciones','Nations Cup'),fmt:id=>nationalName(id,l),prefix:''});
}
function summerHtml(t,l,button,{title,fmt,prefix}){
 const table=nationalTable(t),chip=(s)=>'<span class="ct14-season-chip">'+safe(s)+'</span>',m=t.active;
 const events=m?.events.filter(e=>['goal','save','injury'].includes(e.type)||e.discipline).slice(-7).map(e=>nationalEvent(m,e))??t.results.filter(r=>r.coach).at(-1)?.events.filter(e=>e.type!=='half'&&e.type!=='final').slice(-7)??[];
 const types={goal:['Gol','Goal'],save:['Atajada','Save'],injury:['Lesión','Injury'],shot:['Remate','Shot']};
 const cur=fixturesNational(t).find(f=>f.coach);
 const hist='<details class="ct14-season-round"><summary>'+tr(l,'Calendario, actas y sorteo','Schedule, results and draw')+'</summary>'+[0,1,2].map(i=>'<div class="ct14-season-tie">'+fixturesNational(t,i).map(f=>{
  const r=t.results.find(a=>a.id===f.id);return '<article'+(f.coach?' class="mine"':'')+'><time datetime="'+safe(f.date)+'">'+safe(dayLabel(l,f.date))+'</time><div><span>'+safe(fmt(f.home))+'</span><b>'+safe(r?r.homeGoals+'–'+r.awayGoals:'vs')+'</b><span>'+safe(fmt(f.away))+'</span></div></article>';
 }).join('')+'</div>').join('')+'</details>';
 return '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(title)+'</h3>'+chip(t.round>=3?tr(l,'Ganador: ','Winner: ')+fmt(table[0].id):tr(l,'Jornada ','Matchday ')+(t.round+1)+'/3')+'</div>'+
 (cur?'<p>'+safe(dayLabel(l,cur.date))+' · <b>'+safe(fmt(cur.home))+' '+safe(m?(m.teams.home.clubId===cur.home?m.score.home+'–'+m.score.away:m.score.away+'–'+m.score.home):'vs')+' '+safe(fmt(cur.away))+'</b> · '+(Math.floor(m?.minute??0))+'′</p><p>'+tr(l,'Elige táctica entre tramos; cada fase se disputa con el motor.','Choose tactics between segments; each phase is played on the match engine.')+'</p><div class="ct14-season-actions">'+formations.map(f=>button(prefix+'formation',f===t.formation?'✓ '+f:f,f)).join('')+'</div><div class="ct14-season-actions">'+[mentalities[1],mentalities[2],mentalities[3]].map((v,i)=>button(prefix+'mentality',(v===t.mentality?'✓ ':'')+(en(l)?['Defensive','Balanced','Attacking']:['Defensiva','Equilibrada','Ofensiva'])[i],v)).join('')+'</div>'+
 button(prefix+'play',m?tr(l,'Jugar el siguiente tramo','Play the next segment'):tr(l,'Comenzar partido','Start match')):'')+
 (events.length?'<ul class="ct14-season-roster">'+events.map(e=>'<li><time>'+e.minute+(e.added?'+'+e.added:'')+'′</time><div>'+safe(types[e.type]?.[en(l)]??(e.card?tr(l,'Tarjeta','Card'):e.type))+': '+safe(e.player??(e.club?fmt(e.club):''))+'</div></li>').join('')+'</ul>':'')+
 '<ol class="ct14-season-roster rank">'+table.map(r=>'<li><div><b>'+safe(fmt(r.id))+'</b><small>'+r.p+' PJ · '+r.gf+':'+r.ga+'</small></div><b>'+r.points+' pts</b></li>').join('')+'</ol>'+hist+'</article>';
}

function seasonWindow(s,year=s.year){
 const oldNation=s.selection14?.tournament?.edition===year||s.nationsArchive14?.some(x=>x.edition===year);
 const oldClub=s.invitational141?.edition===year||s.invitationalArchive141?.some(x=>x.edition===year);
 return oldNation?'nations':oldClub?'clubs':(year+1)%2===0?'nations':'clubs';
}
function windowLabel(l,type){
 return type==='clubs'?tr(l,'Invitacional de clubes','Club Invitational'):tr(l,'Copa de Selecciones','Nations Cup');
}
function futureWindows(s,l){
 return [s.year,s.year+1,s.year+2].map(y=>'<li><time datetime="'+(y+1)+'-06">'+tr(l,'Junio de ','June ')+(y+1)+'</time><div><b>'+safe(windowLabel(l,seasonWindow(s,y)))+'</b><small>'+safe(y===s.year?tr(l,'Después del cierre oficial de clubes','After the official club season closes'):tr(l,'Ventana prevista; sujeta al calendario','Planned window; subject to the calendar'))+'</small></div></li>').join('');
}
function closedEdition(s,tt){
 return tt?.day===null&&typeof s.date==='string'&&Object.values(tt.status?.tournaments??{}).some(t=>['league','clausura'].includes(t.id)&&t.champion);
}
function inviteDecision(s,tt){
 const archived=s.invitationalArchive141?.find(x=>x.edition===s.year);
 if(s.season14!==true)return {error:'legacy'};
 if(s.invitational141?.edition===s.year)return {live:s.invitational141};
 if(archived)return {archived};
 if(seasonWindow(s)!=='clubs')return {error:'cycle'};
 const prior=(s.archive??[]).filter(a=>a.year===s.year-1&&a.champions?.[s.profile==='eng'?'league':'clausura']);
 if(!prior.length)return {error:'two'};
 if(!closedEdition(s,tt))return {error:'club'};
 const w=natWindow(s,tt);
 if(w.error)return w;
 // Reserve all 3 matchdays. Eligibility uses closed, signed club
 // result rows only, never guide stars, market value or friendly actas.
 const eligibleIds=new Set(Object.keys(s.foundation43??{}));
 const previous=s.archive.filter(a=>a.year>=s.year-2&&a.year<s.year&&a.champions?.[s.profile==='eng'?'league':'clausura']);
 const base={...s,archive:previous};
 const rankRows=rank(base).filter(r=>eligibleIds.has(r.id)&&r.p>=2*(s.profile==='mx'?34:38));
 const participants=rankRows.slice(0,2).map(x=>x.id);
 if(participants.length!==2)return {error:'sample',rankRows};
 if(!participants.includes(s.clubId))return {error:'rank',participants,rankRows,dates:w.dates};
 return {participants,rankRows,dates:w.dates};
}
function calendarDay(s,date){
 const start=s.world40?.civil43?.startDate;
 return start&&/^\d{4}-\d{2}-\d{2}$/.test(date)?Math.round((Date.parse(date)-Date.parse(start))/86400000):s.world40?.day??0;
}
function clubIdAt(p,day){
 return p.affiliations?.findLast(a=>a.from<=day&&(a.until==null||a.until>day))?.clubId;
}
const cupSlots=['GK','LB','CB','CB','RB','DM','CM','AM','LW','ST','RW'];
function clubSnapshot(s,ids,date){
 const registry={...Object.fromEntries(Object.values(s.foundation43??{}).flatMap(club=>club.players.map(p=>[p.id,p]))),...(s.world40?.generation41?.registry??{})};
 const day=calendarDay(s,date),teams={},condition={},care={};
 for(const club of ids){
  const source=s.foundation43[club], use=Object.values(s.world40?.people??{}).filter(p=>clubIdAt(p,day)===club&&registry[p.id]?.attrs&&!(s.care[p.id]?.injury?.days>0));
  const sorted=use.sort((a,b)=>b.ovr-a.ovr||(s.condition[b.id]??0)-(s.condition[a.id]??0)||cmp(a.id,b.id));
  const keepers=sorted.filter(p=>p.role==='GK').slice(0,3), field=sorted.filter(p=>p.role!=='GK'),players=[...keepers,...field].slice(0,23);
  if(!keepers.length||field.length<12)throw new RangeError('Plantilla no disponible para '+source.name);
  const color=source.communityKits05?.kits?.[0]?.shirt??'#336e8b';
  const awayColor=source.communityKits05?.kits?.[1]?.shirt??'#e2e8f0';
  teams[club]={id:club,name:source.name,abbr:source.abbr,style:source.style??'balanced',color,awayColor,communitySlots05:cupSlots,slots43:cupSlots.map(role=>({role})),
   players:players.map((p,i)=>{condition[p.id]=s.condition[p.id]??90;care[p.id]={...s.care[p.id],suspension:0,yellows:0};return {...registry[p.id],id:p.id,name:p.name,role:p.role,number:i+1,age:p.age??registry[p.id].age};})};
 }
 return {teams,care,condition};
}
function inviteRoster(s,d,guest){
 const {teams,care,condition}=clubSnapshot(s,d.participants,d.dates[0]);
 const guests=nationalTable(guest).slice(0,2).map(q=>q.id);
 for(const id of guests)for(const p of guest.teams[id].players){care[p.id]=guest.care[p.id];condition[p.id]=guest.condition[p.id];}
 const entrants=[s.clubId,...d.participants.filter(id=>id!==s.clubId),...guests];
 const ids=entrants.flatMap(id=>(teams[id]??guest.teams[id]).players.map(p=>p.id));
 if(new Set(entrants).size!==4||new Set(ids).size!==ids.length)throw new RangeError('Cruce de identidades entre federaciones');
 return {kind:'invitational141',edition:s.year,coach:s.clubId,dates:d.dates,countries:entrants,qualification:d.rankRows.slice(0,2),teams:{...teams,...Object.fromEntries(guests.map(id=>[id,guest.teams[id]]))},care,condition,results:[],round:0,formation:formations.includes(s.shape44)?s.shape44:'433',mentality:'balanced',active:null,visitorReport:guest};
}
function clubCommand141(s,op,id,tt){
 if(!g.CT14NationalEngine)throw new RangeError('No está disponible el motor de verano');
 if(op==='club-open'){
  const d=inviteDecision(s,tt);
  if(d.error||d.live||d.archived)throw new RangeError('Invitacional no habilitado: '+(d.error??'registrado'));
  if(s.visitorQualifier141?.edition===s.year)throw new RangeError('La clasificación visitante ya está abierta');
  return {...s,visitorQualifier141:visitingSquads(s,d.dates[0])};
 }
 if(op==='club-qualify'){
  const d=inviteDecision(s,tt),q=s.visitorQualifier141?.edition===s.year?structuredClone(s.visitorQualifier141):null;
  if(!q||d.error||d.live||d.archived||q.round>=3)throw new RangeError('No hay clasificación visitante pendiente');
  const done=guestDate(s,q,g.CT14NationalEngine);
  if(done.round<3)return {...s,visitorQualifier141:done};
  const post={...s,invitational141:inviteRoster(s,d,done)};delete post.visitorQualifier141;return post;
 }
 const t=s.invitational141?.edition===s.year?structuredClone(s.invitational141):null;
 if(!t||!closedEdition(s,tt)||t.round>=3)throw new RangeError('No hay un encuentro pendiente');
 const next=advanceSummer(s,t,op.slice(5),id);
 const post={...s,invitational141:next};
 if(next.round!==3)return post;
 const edition={edition:s.year,dates:next.dates,qualification:next.qualification,table:nationalTable(next),results:next.results,visitorReport:next.visitorReport,finished:true};
 return {...post,invitationalArchive141:[...(s.invitationalArchive141??[]).filter(x=>x.edition!==edition.edition),edition].slice(-20)};
}
function invitationalHtml(opts){
 const {s,tt,locale:l='es'}=opts,N=identity(opts),d=inviteDecision(s,tt);
 const notes={
  legacy:tr(l,'Esta partida conserva el calendario heredado.','This save keeps its legacy calendar.'),
  cycle:tr(l,'Este verano corresponde a selecciones. El Invitacional alterna cada dos años.','This is a national-teams summer. The Invitational runs every other year.'),
  two:tr(l,'La clasificación requiere cerrar esta temporada y tener al menos una edición anterior completa.','Entry requires completing this season and at least one previous season.'),
  club:tr(l,'Las plazas no se confirman hasta el cierre oficial de la temporada de clubes.','Places are not confirmed until the club season officially closes.'),
  calendar:tr(l,'No hay tres fechas libres de junio antes del inicio de la nueva temporada.','There are not three free June dates before the next season.'),
  sample:tr(l,'No hay dos clubes con suficientes actas oficiales para determinar plazas.','Two clubs with sufficient official records are not available.'),
  rank:tr(l,'Tu club no clasificó a esta edición. Solo acceden los dos primeros elegibles de tu federación.','Your club did not qualify. Only the top two eligible clubs from your federation are invited.'),
 };
 const button=(op,content,val)=>'<button type="button" data-nation14="'+safe(op)+'"'+(val?' data-player14="'+safe(val)+'"':'')+'>'+safe(content)+'</button>';
 const desc='<p class="ct14-season-muted">'+safe(tr(l,'Copa ficticia por invitación dentro de esta Carrera, no Mundial de Clubes ni torneo federativo. Dos plazas de tu ranking y dos plazas visitantes por clasificación de la otra federación. Tres jornadas de puntos; desempates por diferencia, goles a favor y código del club. Los clasificados locales deben tener al menos dos temporadas de partidos oficiales en el ranking.','Fictional in-career invitational, not the Club World Cup or an association tournament. Two places from your ranking and two visiting places via the other federation’s qualification. Three matchdays. Goal difference, goals scored and club code break ties. Local entry requires at least two seasons of official matches in the ranking.'))+'</p>';
 const names=id=>d.live?.teams?.[id]?.name??N(id);
 if(d.live)return summerHtml(d.live,l,button,{title:windowLabel(l,'clubs'),fmt:names,prefix:'club-'})+guestsHtml(d.live.visitorReport,l)+outcomeHistory(s.invitationalArchive141,l,names);
 if(s.visitorQualifier141?.edition===s.year&&!d.error)return guestsHtml(s.visitorQualifier141,l);
 const start=(!d.error&&!d.archived)?button('club-open',tr(l,'Confirmar participación y abrir clasificación','Confirm entry and open qualification')):'';
 const ordered=d.participants?'<ol class="ct14-season-roster rank">'+d.participants.map(id=>'<li><b>'+safe(N(id))+'</b><small>'+safe(id===s.clubId?tr(l,'Tu club','Your club'):tr(l,'Clasificado','Qualified'))+'</small></li>').join('')+'</ol>':'';
 return '<article class="ct14-season-card" data-ct141-invitational><h3>'+safe(windowLabel(l,'clubs'))+'</h3>'+desc+'<p>'+safe(d.archived?tr(l,'Edición registrada. Las actas están disponibles en el historial.','Edition on record; match reports are in the history.'):d.error?notes[d.error]:tr(l,'Tu club consiguió una plaza. Puedes gestionar sus tres encuentros sin avanzar la fecha administrativa del club.','Your club qualified. Manage the three fixtures without advancing the normal club date.'))+'</p>'+ordered+start+'</article>'+outcomeHistory(s.invitationalArchive141,l,N);
}
function outcomeHistory(editions,l,fmt,title=tr(l,'Historial del Invitacional','Invitational history')){
 if(!editions?.length)return '';
 return '<details class="ct14-season-round"><summary>'+safe(title)+'</summary>'+[...editions].reverse().map(a=>'<details class="ct14-season-round"><summary>'+safe(a.edition+'/'+String(a.edition+1).slice(-2))+' · '+safe(a.finished?tr(l,'Campeón: ','Winner: ')+(a.visitorReport?.teams?.[a.table[0].id]?.name??fmt(a.table[0].id)):tr(l,'Participación registrada','Participation recorded'))+'</summary><div class="ct14-season-tie">'+a.results.map(r=>'<article><time datetime="'+safe(r.date)+'">'+safe(dayLabel(l,r.date))+'</time><div><span>'+safe(a.visitorReport?.teams?.[r.home]?.name??fmt(r.home))+'</span><b>'+r.homeGoals+'–'+r.awayGoals+'</b><span>'+safe(a.visitorReport?.teams?.[r.away]?.name??fmt(r.away))+'</span></div></article>').join('')+'</div></details>').join('')+'</details>';
}

function prepareRollover(s){
 const n=s.selection14?.tournament,i=s.invitational141,q=s.visitorQualifier141;
 if([n,i].some(x=>x?.edition===s.year&&x.active))throw new RangeError('Termina el partido de verano antes de iniciar otra temporada.');
 if(n?.edition===s.year&&n.round<3&&n.results.length)s=rememberNational(s,n);
 if(i?.edition===s.year&&i.round<3){
  const end={edition:s.year,dates:i.dates,qualification:i.qualification,table:nationalTable(i),results:i.results,visitorReport:i.visitorReport,finished:false};
  s={...s,invitationalArchive141:[...(s.invitationalArchive141??[]).filter(a=>a.edition!==s.year),end].slice(-20)};
 }
 if(q?.edition===s.year&&q.results.length){
  s={...s,qualifyingArchive141:[...(s.qualifyingArchive141??[]).filter(x=>x.edition!==s.year),q].slice(-20)};
 }
 return s;
}
function visitingSquads(s,firstDate){
 const C=g.Comunidad05,profile=s.profile==='mx'?'eng':'mx';
 const options=s.original14?C.originales(profile):g.CTCatalog05.clubs.filter(c=>c.leagueId===(profile==='eng'?'premier':'ligamx'));
 const id=options[0]?.id,seed=hash('visiting:'+s.year,s.seed);
 const origin=s.original14?C.crearOriginal(profile,id,seed).state:C.crear(g.CTCatalog05,id,{seed,identity:s.community05?.identity??'alias'}).state;
 const possible=Object.keys(origin.foundation43).filter(k=>{
  const p=origin.foundation43[k].players;
  return p.filter(q=>q.role!=='GK').length>=12&&p.some(q=>q.role==='GK')&&!Object.hasOwn(s.foundation43,k);
 });
 const visiting=draw(possible,seed).slice(0,4);
 if(visiting.length!==4)throw new RangeError('No se encontraron cuatro invitados distintos con plantilla suficiente');
 const {teams,care,condition}=clubSnapshot(origin,visiting,origin.world40.civil43.startDate);
 for(const t of Object.values(teams))for(const p of t.players)p.age+=Math.max(0,s.year-origin.year+1);
 return {kind:'qualifier141',edition:s.year,profile,dates:[add(firstDate,-12),add(firstDate,-8),add(firstDate,-4)],countries:visiting,teams,care,condition,results:[],round:0,formation:'433',mentality:'balanced',active:null};
}
function guestDate(s,t,engine){
 for(const f of fixturesNational(t)){
  const attrs={seed:hash(f.id,s.seed),fixture:{...f,day:calendarDay(s,f.date)},teams:t.teams,condition:t.condition,care:t.care,formation:t.formation,mentality:t.mentality};
  const m=engine.start(attrs);
  for(let i=0;i<600&&!m.done;i++)engine.step(m,{});
  if(!m.done)throw new RangeError('Encuentro visitante sin acta final');
  settleSummer(t,m);t.results.push(recapNational(f,m));
 }
 t.round++;return t;
}
function validExtra(s){
 const c=s.visitorQualifier141,t=s.invitational141,a=s.invitationalArchive141;
 if(!c&&!t&&!a)return true;
 if(s.season14!==true)return false;
 const validRecord=(record,n,max)=>record.every(r=>r&&typeof r.id==='string'&&Number.isInteger(r.homeGoals)&&r.homeGoals>=0&&Number.isInteger(r.awayGoals)&&r.awayGoals>=0&&Array.isArray(r.events)&&r.events.length<=max)&&record.length===n&&new Set(record.map(x=>x.id)).size===n;
 function basic(z,maxRound){
  return z&&Number.isInteger(z.edition)&&z.edition>=2025&&z.edition<=s.year&&[0,1,2,3].includes(z.round)&&z.round<=maxRound&&Array.isArray(z.countries)&&z.countries.length===4&&new Set(z.countries).size===4&&Array.isArray(z.dates)&&z.dates.length===3&&z.dates.every((d,i)=>/^\d{4}-06-\d\d$/.test(d)&&(!i||d===add(z.dates[0],i*4)))&&Array.isArray(z.results)&&validRecord(z.results,2*z.round,600)&&z.results.every((r,i)=>fixturesNational(z,Math.floor(i/2)).some(f=>f.id===r.id&&f.home===r.home&&f.away===r.away&&f.date===r.date))&&
   z.countries.every(id=>z.teams?.[id]?.players?.length>=13&&z.teams[id].players.length<=23&&z.teams[id].players.some(p=>p.role==='GK'))&&
   new Set(z.countries.flatMap(id=>z.teams[id].players.map(p=>p.id))).size===z.countries.reduce((n,id)=>n+z.teams[id].players.length,0)&&(!z.active||z.active.league?.fixtureId===fixturesNational(z).find(f=>f.coach)?.id);
 }
 if(c&&(!basic(c,2)||c.kind!=='qualifier141'||c.profile===(s.profile==='mx'?'mx':'eng')||!c.countries.every(id=>!(id in s.foundation43))))return false;
 if(t&&(!basic(t,3)||t.kind!=='invitational141'||t.coach!==t.countries[0]||!t.visitorReport?.results||!validRecord(t.visitorReport.results,6,600)||t.countries.filter(id=>id in s.foundation43).length!==2))return false;
 return !a||Array.isArray(a)&&a.length<=20&&a.every(x=>typeof x.finished==='boolean'&&Array.isArray(x.results)&&(x.finished?[6]:[0,2,4]).includes(x.results.length)&&validRecord(x.results,x.results.length,600)&&x.visitorReport?.results&&validRecord(x.visitorReport.results,6,600));
}
function guestsHtml(t,l){
 if(!t)return '';
 const table=nationalTable(t),N=id=>t.teams[id]?.name??id;
 const label=tr(l,t.profile==='eng'?'Federación inglesa':'Federación mexicana',t.profile==='eng'?'English federation':'Mexican federation');
 return '<article class="ct14-season-card" data-ct141-guests><h3>'+safe(tr(l,'Clasificación de invitados','Guest qualification'))+'</h3><p>'+safe(label+' · '+tr(l,'cuatro clubes de un grupo invitado congelado. Dos consiguen plaza tras tres jornadas con el motor. No es una segunda Carrera.','four clubs from a frozen guest pool. Two qualify after three real matchdays. It is not a second career.'))+'</p>'+
 '<ol class="ct14-season-roster rank">'+table.map((r,i)=>'<li><b>'+(i+1)+'</b><div><strong>'+safe(N(r.id))+'</strong><small>'+r.p+' PJ · '+r.gf+':'+r.ga+'</small></div><b>'+r.points+' pts</b>'+(t.round===3&&i<2?badge(tr(l,'Plaza','Qualified'),'✓'):'')+'</li>').join('')+'</ol>'+
 '<details class="ct14-season-round"><summary>'+safe(tr(l,'Fechas y actas de clasificación','Qualifying dates and results'))+'</summary>'+[0,1,2].map(i=>'<div class="ct14-season-tie">'+fixturesNational(t,i).map(f=>{
  const r=t.results.find(x=>x.id===f.id);return '<article><time datetime="'+safe(f.date)+'">'+safe(dayLabel(l,f.date))+'</time><div><span>'+safe(N(f.home))+'</span><b>'+safe(r?r.homeGoals+'–'+r.awayGoals:'vs')+'</b><span>'+safe(N(f.away))+'</span></div></article>';
 }).join('')+'</div>').join('')+'</details>'+
 (t.round<3?'<button type="button" data-nation14="club-qualify">'+safe(tr(l,'Disputar fecha de clasificación','Run qualifying matchday')+' · '+dayLabel(l,t.dates[t.round]))+'</button>':'')+'</article>';
}

const internationalIds=['europe-a','europe-b','europe-c','north-champions','north-crossborder'];
function nationalPanel(opts){
 const {s,tt,locale:l='es'}=opts,N=identity(opts),d=selection(s),p=d.appointment;
 const contests=internationalIds.filter(id=>tt.status?.tournaments?.[id]);const national=nationalName(d.nation,l),byId=new Map(d.candidates.map(x=>[x.p.id,x]));
 const button=(op,text,id=null)=>'<button type="button" data-nation14="'+safe(op)+'"'+(id?' data-player14="'+safe(id)+'"':'')+'>'+safe(text)+'</button>';
 const called=new Set(p?.callups??[]);
 const locked=p?.tournament?.edition===s.year&&p.tournament.round<3;
 const row=x=>'<li><div><b>'+safe(x.p.name)+'</b><small>'+safe(N(x.club))+' · '+safe(en(l)?x.p.role:position[x.p.role]??x.p.role)+'</small></div><strong>'+safe(x.p.ovr)+' <small>OVR</small></strong>'+(p&&d.eligible&&!locked?button('toggle',called.has(x.p.id)?tr(l,'Retirar','Drop'):tr(l,'Convocar','Call up'),x.p.id):'')+'</li>';
 const control=p?'<div class="ct14-season-actions">'+(!locked?button('auto',tr(l,'Convocatoria recomendada','Recommend squad')):'')+(!(p.tournament?.edition===s.year&&p.tournament?.active)?button('resign',tr(l,'Dejar el cargo','Resign')):'')+'</div>':d.eligible?'<div class="ct14-season-actions">'+button('appoint',tr(l,'Aceptar el cargo de selección','Accept national appointment'))+'</div>':'';
 const editions=s.nationsArchive14??p?.history??[];
 const history=outcomeHistory(editions,l,id=>nationalName(id,l),tr(l,'Historial de selecciones y actas','National-team history and reports'));
 const desc=p?tr(l,'Diriges al club y elaboras la convocatoria de ','You manage the club and select the squad for ')+national+'.':d.eligible?tr(l,'Puedes asumir la planificación de la selección sin abandonar tu club.','You can accept the national planning post without leaving your club.'):s.season14!==true?tr(l,'Esta partida anterior conserva su calendario y reglas.','This older save retains its calendar and rules.'):tr(l,'No existe un grupo de jugadores elegibles y disponibles suficiente para el cargo ahora.','There is not a large enough pool of eligible and available players for the appointment.');
 const cup=tournamentHtml(opts,d,button);
 return area('international',tr(l,'Temporada','Season'),tr(l,'Fútbol internacional','International football'),tr(l,'Clubes clasificados y convocatorias de selección.','Qualified clubs and national call-ups.'),
  '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(national)+'</h3>'+badge(d.candidates.length,tr(l,'elegibles en tu universo','eligible in this universe'))+'</div><p aria-live="polite">'+safe(desc)+'</p><p class="ct14-season-muted">'+safe(tr(l,'La nacionalidad registrada en la partida define el grupo convocable; no equivale a una validación federativa real. El cargo, las convocatorias y las actas de la Copa de Selecciones se guardan junto a tu Carrera.','Recorded nationality defines the selection pool; this is not an official eligibility check. Appointment, squad lists and Nations Cup records persist in your career.'))+'</p>'+control+
  (p?'<h4>'+safe(tr(l,'Convocatoria','Squad'))+' · '+p.callups.length+'/23</h4><ul class="ct14-season-roster">'+p.callups.map(id=>byId.has(id)?row(byId.get(id)):'<li>'+safe(s.world40?.people?.[id]?.name??'')+' · '+safe(tr(l,'No disponible hoy','Unavailable today'))+'</li>').join('')+'</ul>':'')+
  '<details class="ct14-season-round"><summary>'+safe(tr(l,'Consultar jugadores elegibles','Browse eligible players'))+'</summary><ul class="ct14-season-roster">'+d.candidates.filter(x=>!called.has(x.p.id)).slice(0,44).map(row).join('')+'</ul></details></article>'+
  '<article class="ct14-season-card"><h3>'+safe(tr(l,'Ventanas de verano','Summer windows'))+'</h3><ul class="ct14-season-roster">'+futureWindows(s,l)+'</ul></article>'+cup+history+invitationalHtml(opts)+'<h3>'+safe(tr(l,'Torneos internacionales de clubes','International club tournaments'))+'</h3>'+intlCardsHtml151(opts)+(contests.length?cupPanels(opts,false,contests):''));
}

// === R15.1 · Competiciones internacionales (Comunidad 0.5+) y Vitrina del club ===
const intlCatalog151={
 'north-champions':{es:'Copa de Campeones de Norteamérica',en:'North America Champions Cup',region:'mx',slots:[1,4],prizeBase:.040,roundBase:.018,champBase:.060,rep:4,fans:5,trust:6,color:'#ffd35b'},
 'north-crossborder':{es:'Copa de Fronteras',en:'Cross-Border Cup',region:'mx',slots:[1,8],prizeBase:.025,roundBase:.012,champBase:.040,rep:3,fans:4,trust:4,color:'#5effb9'},
 'europe-a':{es:'Copa de Campeones de Europa',en:'European Champions Cup',region:'eng',slots:[1,4],prizeBase:.050,roundBase:.020,champBase:.070,rep:5,fans:5,trust:7,color:'#ffd35b'},
 'europe-b':{es:'Copa de Europa',en:'European Cup',region:'eng',slots:[5,6],prizeBase:.030,roundBase:.014,champBase:.045,rep:3,fans:4,trust:5,color:'#53caff'},
 'europe-c':{es:'Copa de Conferencias',en:'Conference Cup',region:'eng',slots:[7,7],prizeBase:.020,roundBase:.010,champBase:.030,rep:2,fans:3,trust:4,color:'#7ef0b8'}
};
function intlTable151(s,tt){
 const ts=tt?.status?.tournaments??{};
 const main=s.profile==='mx'?(ts.clausura?.table?.length?ts.clausura:ts.apertura):ts.league;
 const table=main?.table??[];
 const pos=table.findIndex(r=>r.id===s.clubId);
 return {table,pos:pos>=0?pos+1:null,played:table.reduce((a,r)=>a+(r.played??0),0)};
}
function intlZones151(s,tt){
 const region=s.profile==='mx'?'mx':'eng';
 const comps=Object.entries(intlCatalog151).filter(([,v])=>v.region===region).map(([id,v])=>({id,...v}));
 const {table,pos,played}=intlTable151(s,tt);
 const qualified=comps.filter(c=>pos!==null&&pos>=c.slots[0]&&pos<=c.slots[1]);
 return {region,comps,table,pos,played,qualified};
}
function intlForeignPool151(region,excludeIds){
 const cat=g.CTCatalog05;
 const worlds=cat?.worldLeagues??[];
 const want=region==='mx'?['mls']:['greece','bundesliga','ligue1','eredivisie','portugal'];
 const picked=[];
 for(const lid of want){
  const wl=worlds.find(w=>w.id===lid);
  if(wl?.clubs)for(const c of wl.clubs)if(!excludeIds.has(c.id))picked.push({id:c.id,name:c.name,league:wl.name,rating:Math.round((c.players??[]).reduce((a,p)=>a+(p.rating??74),0)/Math.max(1,(c.players??[]).length))});
 }
 return picked;
}
function ensureIntl151(s,tt,compId,N){
 s.intl151??={};
 const key=compId+':'+s.year;
 if(s.intl151[key])return s.intl151[key];
 const cfg=intlCatalog151[compId];if(!cfg)return null;
 const {table}=intlTable151(s,tt);
 const domestic=table.slice(0,8).map(r=>({id:r.id,name:N(r.id),league:s.profile==='mx'?'Liga Mexicana':'Liga local',rating:s.world40?.clubs?.[r.id]?.reputation??72}));
 const seen=new Set([s.clubId]);
 const entrants=[{id:s.clubId,name:N(s.clubId),league:s.profile==='mx'?'Liga Mexicana':'Tu liga',rating:s.world40?.clubs?.[s.clubId]?.reputation??74}];
 for(const d of domestic){if(entrants.length>=3)break;if(!seen.has(d.id)){seen.add(d.id);entrants.push(d);}}
 const foreign=intlForeignPool151(cfg.region,seen);
 const mixed=draw(foreign,hash('intl151:'+key,s.seed));
 for(const f of mixed){if(entrants.length>=8)break;seen.add(f.id);entrants.push(f);}
 while(entrants.length<8){const idx=entrants.length+1;entrants.push({id:'inv151-'+compId+'-'+idx,name:'Club Continental '+idx,league:'Invitado',rating:72});}
 const qf=[[0,7],[1,6],[2,5],[3,4]].map(([a,b],i)=>({id:key+':qf:'+i,home:entrants[a],away:entrants[b],score:null,winner:null}));
 const ed={key,compId,year:s.year,round:0,rounds:['Cuartos de final','Semifinales','Final'],matches:{0:qf,1:[],2:[]},champion:null,eliminated:false,prizesPaid:[]};
 s.intl151[key]=ed;
 return ed;
}
function simIntlMatch151(seed,match){
 const h=hash(match.id+':'+match.home.id+':'+match.away.id,seed);
 const diff=(match.home.rating-match.away.rating)*.035;
 const hg=Math.max(0,Math.min(5,Math.floor(((h%1000)/1000)*3.2+diff+.5)));
 const ag=Math.max(0,Math.min(5,Math.floor((((h>>8)%1000)/1000)*2.8-diff+.35)));
 const winner=hg>ag?match.home:ag>hg?match.away:((h&1)?match.home:match.away);
 const pen=hg===ag?((h&1)?' (4–3 pen.)':' (3–4 pen.)'):'';
 match.score=hg+'–'+ag+pen;match.winner=winner;
 return match;
}
function playIntlRound151(s,tt,compId,N,commandFn){
 const cfg=intlCatalog151[compId];if(!cfg)return {ok:false,msg:'Competición no disponible.'};
 const ed=ensureIntl151(s,tt,compId,N);
 if(!ed||ed.champion)return {ok:false,msg:'Esta edición ya concluyó.'};
 const r=ed.round, list=ed.matches[r]??[];
 if(!list.length)return {ok:false,msg:'No hay cruces pendientes.'};
 for(const m of list)simIntlMatch151(s.seed+r*97,m);
 const myMatch=list.find(m=>m.home.id===s.clubId||m.away.id===s.clubId);
 const wonRound=myMatch&&myMatch.winner?.id===s.clubId;
 const base=s.world40?.club79?.clubs?.[s.clubId]?.base??250000000;
 if(r===0&&!ed.prizesPaid.includes('qual')){
  ed.prizesPaid.push('qual');
  commandFn?.({kind:'worldIntl151',id:ed.key+':qual',amount:Math.round(base*cfg.prizeBase),rep:1,fans:2,trust:2,note:'Clasificación a '+cfg.es});
 }
 if(wonRound){
  const pTag='r'+r;
  if(!ed.prizesPaid.includes(pTag)){
   ed.prizesPaid.push(pTag);
   const isFinal=r===2;
   commandFn?.({kind:'worldIntl151',id:ed.key+':'+pTag,amount:Math.round(base*(isFinal?cfg.champBase:cfg.roundBase)),rep:isFinal?cfg.rep:1,fans:isFinal?cfg.fans:1.5,trust:isFinal?cfg.trust:2,note:(isFinal?'Campeón de ':'Avance en ')+cfg.es});
  }
 }else if(myMatch){ed.eliminated=true;}
 if(r<2){
  const next=[];
  for(let i=0;i<list.length;i+=2)next.push({id:ed.key+':r'+(r+1)+':'+(i/2),home:list[i].winner,away:list[i+1].winner,score:null,winner:null});
  ed.matches[r+1]=next;ed.round=r+1;
 }else{
  ed.champion=list[0].winner;
  s.intlArchive151??=[];
  if(!s.intlArchive151.some(x=>x.key===ed.key))s.intlArchive151.push({key:ed.key,competition:compId,year:s.year,champion:ed.champion.id,championName:ed.champion.name});
 }
 return {ok:true,ed,wonRound};
}
function intlCardsHtml151(opts){
 const {s,tt,locale:l='es'}=opts, N=identity(opts);
 const z=intlZones151(s,tt);
 const proj=z.qualified.length
  ? tr(l,'Si termina hoy: clasificas a ','If it ended today: qualified for ')+z.qualified.map(c=>tr(l,c.es,c.en)).join(' + ')
  : (z.pos?tr(l,'Posición actual #'+z.pos+' · Sube al top '+Math.max(...z.comps.map(c=>c.slots[1]))+' para entrar a copas internacionales.','Current rank #'+z.pos+' · Climb into top '+Math.max(...z.comps.map(c=>c.slots[1]))+' for continental spots.'):tr(l,'Disputa jornadas de liga para abrir tu proyección internacional.','Play league matches to open continental projection.'));
 const zonePills=z.comps.map(c=>'<span class="ct151-zone-pill" style="--zc:'+c.color+'"><b>'+c.slots[0]+(c.slots[1]>c.slots[0]?'–'+c.slots[1]:'')+'°</b> '+safe(tr(l,c.es,c.en))+'</span>').join('');
 const cards=z.comps.map(c=>{
  const key=c.id+':'+s.year, ed=s.intl151?.[key];
  const inZone=z.qualified.some(q=>q.id===c.id)||Boolean(ed);
  const base=s.world40?.club79?.clubs?.[s.clubId]?.base??250000000;
  const curr=s.world40?.finance78?.clubs?.[s.clubId]?.currency??(s.profile==='eng'?'GBP':'MXN');
  const fmtM=v=>new Intl.NumberFormat('es-MX',{style:'currency',currency:curr,notation:'compact',maximumFractionDigits:1}).format(v/100);
  const roundsHtml=ed?[0,1,2].filter(r=>ed.matches[r]?.length).map(r=>'<div class="ct151-round"><h5>'+safe(ed.rounds[r])+'</h5><ul>'+ed.matches[r].map(m=>'<li class="'+((m.home.id===s.clubId||m.away.id===s.clubId)?'mine':'')+'"><span>'+safe(m.home.name)+' <small>('+safe(m.home.league)+')</small></span><b>'+safe(m.score??'vs')+'</b><span>'+safe(m.away.name)+' <small>('+safe(m.away.league)+')</small></span></li>').join('')+'</ul></div>').join(''):'';
  const btn=ed?.champion
   ?'<span class="ct151-champ-tag">🏆 '+safe(tr(l,'Campeón: ','Champion: ')+ed.champion.name)+'</span>'
   :(inZone?'<button type="button" class="ct151-intl-btn" data-intl151-play="'+safe(c.id)+'">'+safe(ed?tr(l,'Disputar '+ed.rounds[ed.round],'Play '+ed.rounds[ed.round]):tr(l,'Abrir cuadro internacional','Open continental draw'))+'</button>'
   :'<span class="ct151-locked-tag">'+safe(tr(l,'Requiere terminar '+c.slots[0]+'°–'+c.slots[1]+'° en liga','Requires finishing '+c.slots[0]+'–'+c.slots[1]+' in league'))+'</span>');
  return '<article class="ct14-season-card ct151-intl-card" style="--zc:'+c.color+'"><div class="ct14-season-cardtitle"><h3>'+safe(tr(l,c.es,c.en))+'</h3>'+badge(c.slots[0]+(c.slots[1]>c.slots[0]?'–'+c.slots[1]:'')+'°',tr(l,'Plaza liga','League berth'))+'</div><p class="ct14-season-muted">'+safe(tr(l,'Recompensa real en caja: ','Real prize money: ')+fmtM(base*c.prizeBase)+tr(l,' por clasificar · ',' to qualify · ')+fmtM(base*c.champBase)+tr(l,' al campeón + reputación y directiva.',' for winner + rep & board trust.'))+'</p>'+roundsHtml+'<div class="ct151-intl-foot">'+btn+'</div></article>';
 }).join('');
 return '<section class="ct151-intl-wrap"><header class="ct151-intl-banner"><div><small>'+safe(tr(l,'RECOMPENSA INTERNACIONAL','CONTINENTAL REWARD'))+'</small><h4>'+safe(proj)+'</h4></div><div class="ct151-zone-row">'+zonePills+'</div></header><div class="ct14-season-grid">'+cards+'</div></section>';
}
function trophySvg151(kind){
 const paths={
  league:'M16 8h24v14a12 12 0 0 1-24 0zm0 5H7v6a10 10 0 0 0 10 10m23-16h9v6a10 10 0 0 1-10 10M28 34v11m-11 4h22',
  liguilla:'M14 9h28l-4 17a10 10 0 0 1-20 0ZM14 14H6v6a8 8 0 0 0 8 8m28-14h8v6a8 8 0 0 1-8 8M28 35v10m-12 4h24M28 14l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8Z',
  cup:'M18 7h20v15a10 10 0 0 1-20 0Zm0 5h-7v5a7 7 0 0 0 7 7m20-12h7v5a7 7 0 0 1-7 7M28 32v13m-10 4h20',
  intl:'M28 6l6 10 11 2-8 8 2 11-11-5-11 5 2-11-8-8 11-2ZM28 37v10m-12 4h24'
 };
 return '<svg viewBox="0 0 56 56" aria-hidden="true"><path d="'+(paths[kind]??paths.league)+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function clubRecords151(s,tt,N){
 const ownRes=played(s).filter(r=>own(r,s.clubId));
 const intlWon=(s.intlArchive151??[]).filter(x=>x.champion===s.clubId).map(x=>({competition:x.competition,year:x.year}));
 const won=[...titles(s,tt),...intlWon];
 let bestUnbeaten=0,curUnbeaten=0,bestCS=0,curCS=0,biggestWin=null,comeback=false;
 for(const r of ownRes){
  const isHome=r.home===s.clubId, gf=isHome?r.homeGoals:r.awayGoals, ga=isHome?r.awayGoals:r.homeGoals;
  if(gf>=ga){curUnbeaten++;bestUnbeaten=Math.max(bestUnbeaten,curUnbeaten);}else curUnbeaten=0;
  if(ga===0){curCS++;bestCS=Math.max(bestCS,curCS);}else curCS=0;
  if(gf>ga&&(!biggestWin||(gf-ga)>(biggestWin.diff)||(gf-ga)===biggestWin.diff&&gf>biggestWin.gf)){
   biggestWin={diff:gf-ga,gf,ga,opp:N(isHome?r.away:r.home),date:r.date??''};
  }
  if(gf>ga&&ga>=2&&gf>=3)comeback=true;
 }
 const pStats=new Map();
 const actas=[...(s.actas43??[]),...(s.archive??[]).flatMap(a=>a.actas43??[])];
 for(const a of actas){
  const isH=a.home===s.clubId, isA=a.away===s.clubId;if(!isH&&!isA)continue;
  const ga=isH?a.awayGoals:a.homeGoals;
  for(const p of (a.players??[])){
   if(p.clubId!==s.clubId||!(p.minutes>0))continue;
   const cur=pStats.get(p.id)??{id:p.id,name:s.world40?.people?.[p.id]?.name??p.name??p.id,role:s.world40?.people?.[p.id]?.role??p.role??'',goals:0,assists:0,apps:0,mins:0,ratingSum:0,ratingN:0,cs:0};
   cur.goals+=p.goals??0;cur.assists+=p.assists??0;cur.apps++;cur.mins+=p.minutes??0;
   if(Number.isFinite(p.performance?.rating)){cur.ratingSum+=p.performance.rating;cur.ratingN++;}
   if(ga===0&&cur.role==='GK')cur.cs++;
   pStats.set(p.id,cur);
  }
 }
 const list=[...pStats.values()];
 const topScorer=list.filter(p=>p.goals>0).sort((a,b)=>b.goals-a.goals||a.apps-b.apps)[0]??null;
 const topAssist=list.filter(p=>p.assists>0).sort((a,b)=>b.assists-a.assists||a.apps-b.apps)[0]??null;
 const bestPlayer=list.filter(p=>p.ratingN>=1).sort((a,b)=>(b.ratingSum/b.ratingN)-(a.ratingSum/a.ratingN)||b.apps-a.apps)[0]??null;
 const bestGK=list.filter(p=>p.role==='GK').sort((a,b)=>b.cs-a.cs||((b.ratingSum/Math.max(1,b.ratingN))-(a.ratingSum/Math.max(1,a.ratingN))))[0]??null;
 const mostApps=list.sort((a,b)=>b.apps-a.apps||b.mins-a.mins)[0]??null;
 const myRow=intlTable151(s,tt).table.find(r=>r.id===s.clubId);
 const bestPts=Math.max(myRow?.points??0,...(s.archive??[]).map(a=>0));
 const youthMins=s.world40?.club79?.clubs?.[s.clubId]?.board?.youthMinutes??0;
 const precBuilt=Object.values(s.world40?.club79?.clubs?.[s.clubId]?.precinct151?.levels??{}).reduce((a,b)=>a+b,0);
 const intlDone=Object.keys(s.intl151??{}).length>0||intlWon.length>0||intlZones151(s,tt).qualified.length>0;
 const achievements=[
  {id:'champ',name:'Campeón',desc:'Conquistar un título oficial con el club.',done:won.length>0,prog:won.length+'/1'},
  {id:'unbeaten',name:'Invicto 5+',desc:'Encadenar 5 o más partidos oficiales sin derrota.',done:bestUnbeaten>=5,prog:Math.min(5,bestUnbeaten)+'/5'},
  {id:'rout',name:'Goleada 4+',desc:'Ganar un partido oficial por 4 o más goles de diferencia.',done:Boolean(biggestWin&&biggestWin.diff>=4),prog:biggestWin?'+'+biggestWin.diff:'0'},
  {id:'wall',name:'Muro defensivo',desc:'Sumar 3 porterías a cero consecutivas.',done:bestCS>=3,prog:Math.min(3,bestCS)+'/3'},
  {id:'intl',name:'Pasaporte internacional',desc:'Clasificar o disputar una copa continental.',done:intlDone,prog:intlDone?'En zona':'Pendiente'},
  {id:'comeback',name:'Remontada épica',desc:'Ganar un partido vibrante con 3+ goles tras encajar 2+.',done:comeback,prog:comeback?'Logrado':'0/1'},
  {id:'youth',name:'Cantera en cancha',desc:'Acumular 300+ minutos con futbolistas Sub-22.',done:youthMins>=300,prog:Math.min(300,Math.round(youthMins))+'/300 min'},
  {id:'precinct',name:'Fortaleza comercial',desc:'Construir 3 o más niveles en el entorno del estadio.',done:precBuilt>=3,prog:Math.min(3,precBuilt)+'/3'}
 ];
 return {won,ownRes,topScorer,topAssist,bestPlayer,bestGK,mostApps,biggestWin,bestUnbeaten,bestPts,achievements};
}
function renderVitrina151(opts){
 const {s,tt,locale:l='es'}=opts, N=identity(opts);
 const rec=clubRecords151(s,tt,N);
 const pending=tr(l,'Por registrarse esta temporada','To be recorded this season');
 const shelfSpecs=s.profile==='mx'?[
  ['apertura','Liguilla Apertura','liguilla'],
  ['clausura','Liguilla Clausura','liguilla'],
  ['cup','Copa Nacional','cup'],
  ['north-champions','Copa de Campeones de Norteamérica','intl'],
  ['north-crossborder','Copa de Fronteras','intl'],
  ['nations141','Copa de Selecciones','intl']
 ]:[
  ['league','Título de Liga','league'],
  ['cup','Copa Nacional','cup'],
  ['europe-a','Copa de Campeones de Europa','intl'],
  ['europe-b','Copa de Europa','intl'],
  ['europe-c','Copa de Conferencias','intl'],
  ['nations141','Copa de Selecciones','intl']
 ];
 const shelves=shelfSpecs.map(([cid,cname,kind])=>{
  const hits=rec.won.filter(w=>w.competition===cid);
  const owned=hits.length>0;
  return '<article class="ct151-trophy-slot '+(owned?'owned':'locked')+'">'+trophySvg151(kind)+'<strong>'+safe(cname)+'</strong><small>'+(owned?hits.length+'× · '+hits.map(h=>h.year+'/'+String(h.year+1).slice(-2)).join(', '):tr(l,'Por conquistar','Yet to win'))+'</small></article>';
 }).join('');
 const awards=[
  ['Máximo goleador',rec.topScorer?rec.topScorer.name+' · '+rec.topScorer.goals+' goles ('+rec.topScorer.apps+' PJ)':pending],
  ['Mejor jugador',rec.bestPlayer?rec.bestPlayer.name+' · '+(rec.bestPlayer.ratingSum/rec.bestPlayer.ratingN).toFixed(2)+' media':pending],
  ['Mejor portero',rec.bestGK?rec.bestGK.name+' · '+rec.bestGK.cs+' vallas invictas':pending],
  ['Máximo asistente',rec.topAssist?rec.topAssist.name+' · '+rec.topAssist.assists+' asist.':pending],
  ['Más partidos',rec.mostApps?rec.mostApps.name+' · '+rec.mostApps.apps+' PJ ('+rec.mostApps.mins+' min)':pending],
  ['Mayor goleada',rec.biggestWin?rec.biggestWin.gf+'–'+rec.biggestWin.ga+' vs '+rec.biggestWin.opp:pending],
  ['Mejor racha invicta',rec.bestUnbeaten?rec.bestUnbeaten+' partidos seguidos':pending],
  ['Récord de puntos',rec.bestPts?rec.bestPts+' pts en torneo actual':pending]
 ].map(([k,v])=>'<div class="ct151-award-row"><small>'+safe(k)+'</small><b>'+safe(v)+'</b></div>').join('');
 const achs=rec.achievements.map(a=>'<article class="ct151-ach '+(a.done?'done':'')+'"><div><strong>'+(a.done?'★ ':'○ ')+safe(a.name)+'</strong><p>'+safe(a.desc)+'</p></div><span class="ct151-ach-prog">'+safe(a.prog)+'</span></article>').join('');
 const ligasCount=rec.won.filter(w=>['league','apertura','clausura'].includes(w.competition)).length;
 const copasCount=rec.won.filter(w=>w.competition==='cup').length;
 const intlCount=rec.won.filter(w=>['north-champions','north-crossborder','europe-a','europe-b','europe-c','nations141'].includes(w.competition)).length;
 return area('trophies',tr(l,'Club','Club'),tr(l,'Vitrina e historial del club','Club trophy cabinet & records'),N(s.clubId)+' · '+safe(tr(l,'Palmarés, logros y premios de temporada','Honours, milestones and season awards')),
  '<div class="ct151-palmares-bar"><div><small>Títulos totales</small><b>'+rec.won.length+'</b></div><div><small>Ligas / Liguillas</small><b>'+ligasCount+'</b></div><div><small>Copas nacionales</small><b>'+copasCount+'</b></div><div><small>Internacionales</small><b>'+intlCount+'</b></div><div><small>Partidos jugados</small><b>'+rec.ownRes.length+'</b></div></div>'+
  '<section class="ct151-cabinet"><h3>'+safe(tr(l,'Vitrina de trofeos','Trophy cabinet'))+'</h3><div class="ct151-shelf">'+shelves+'</div></section>'+
  '<section class="ct14-season-card"><h3>'+safe(tr(l,'Premios de temporada y récords históricos','Season awards & club records'))+'</h3><div class="ct151-awards-grid">'+awards+'</div></section>'+
  '<section class="ct14-season-card"><h3>'+safe(tr(l,'Logros e hitos del club','Club achievements'))+'</h3><div class="ct151-ach-grid">'+achs+'</div></section>');
}

function render(section,opts){
 const {s,tt,locale:l='es'}=opts,N=identity(opts),type={rank:'ranking',rivals:'rivalries'}[section]??section;
 if(type==='cups')return area(type,tr(l,'Temporada','Season'),tr(l,'Copas e internacionales','Cups & continental'),tr(l,'Cruces nacionales y copas internacionales con premios reales en caja.','Domestic ties and continental cups with real prize money.'),intlCardsHtml151(opts)+cupPanels(opts));
 if(type==='trophies')return renderVitrina151(opts);
 if(type==='ranking'){
  const rows=rank(s),invite=inviteDecision(s,tt),qualified=new Set(invite.live?.qualification?.map(q=>q.id)??invite.archived?.qualification?.map(q=>q.id)??invite.participants??[]),ix=rows.findIndex(x=>x.id===s.clubId);
  return area(type,tr(l,'Temporada','Season'),tr(l,'Ranking interclubes','Interclub ranking'),tr(l,'Rendimiento oficial de las últimas tres ediciones. 3/1/0 puntos por victoria/empate/derrota, divididos entre partidos. Desempate por diferencia y goles por partido. Sus resultados cerrados determinan plazas locales al Invitacional.','Official results across the last three seasons. 3/1/0 per win/draw/loss, divided by games. Goal difference and goals per match break ties. Closed results determine local Club Invitational places.'),
   invitationalHtml(opts)+(rows.length?'<div class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(tr(l,'Clubes con resultados','Clubs with results'))+'</h3>'+(ix>=0?badge('#'+(ix+1),N(s.clubId)):'')+'</div><ol class="ct14-season-roster rank">'+rows.map((x,i)=>'<li '+(x.id===s.clubId?'class="mine"':'')+'><b>'+(i+1)+'</b><div><strong>'+safe(N(x.id))+'</strong><small>'+(qualified.has(x.id)?safe(tr(l,'Plaza confirmada · ','Confirmed place · ')):'')+x.p+' '+tr(l,'PJ','P')+' · '+x.points+' '+tr(l,'puntos','points')+'</small></div><b>'+x.ppg.toLocaleString(en(l)?'en-GB':'es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})+' <small>'+tr(l,'pts/partido','pts/match')+'</small></b></li>').join('')+'</ol></div>':'<p class="ct14-season-empty">'+safe(tr(l,'El ranking se abre cuando se registra el primer resultado oficial.','The ranking opens once the first official result is recorded.'))+'</p>'));
 }
 if(type==='rivalries'){
  const list=played(s).filter(r=>own(r,s.clubId)),club=s.foundation43?.[s.clubId],known=(club?.communityRivals05??[]).filter(id=>id in (s.foundation43??{})),fixture=(tt.batch??[]).find(f=>own(f,s.clubId));
  const ownNext=fixture??[...tt.season.fixtures,...Object.values(tt.status.tournaments).flatMap(t=>t.playoffs?.fixtures??[])].filter(f=>own(f,s.clubId)&&!list.some(r=>r.id===f.id)).sort((a,b)=>cmp(a.date,b.date))[0],rivalNext=ownNext&&(ownNext.home===s.clubId?ownNext.away:ownNext.home);
  const rivalIds=[...new Set([...known,...(rivalNext?[rivalNext]:[]),...list.slice(-5).map(r=>r.home===s.clubId?r.away:r.home)])];
  return area(type,tr(l,'Medios','Media'),tr(l,'Rivales y rivalidades','Opponents and rivalries'),tr(l,'Historial y contexto del próximo duelo; los resultados vienen de las actas de tu Carrera.','History and next opponent context from your career’s official results.'),
   rivalIds.length?'<div class="ct14-season-grid">'+rivalIds.map(id=>{
    const games=list.filter(r=>own(r,id)).slice(-5).reverse();
    return '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(N(id))+'</h3>'+(id===rivalNext?badge(tr(l,'Próximo rival','Next opponent'),dayLabel(l,ownNext.date)):known.includes(id)?badge(tr(l,'Rivalidad','Rivalry'),tr(l,'del club','club identity')):'')+'</div>'+
      (games.length?'<ul class="ct14-season-roster">'+games.map(r=>'<li><time datetime="'+safe(r.date)+'">'+safe(r.date?dayLabel(l,r.date):r.edition)+'</time><div>'+safe(N(r.home))+' <b>'+r.homeGoals+'–'+r.awayGoals+'</b> '+safe(N(r.away))+'</div></li>').join('')+'</ul>':'<p>'+tr(l,'Sin enfrentamientos registrados en esta partida.','No recorded meetings in this career.')+'</p>')+'</article>';
   }).join('')+'</div>':'<p class="ct14-season-empty">'+safe(tr(l,'Las rivalidades aparecen conforme avanza el historial de tu club.','Opponent records appear as your club’s history develops.'))+'</p>');
 }
 if(type==='international')return nationalPanel(opts);
 return '';
}
const api=Object.freeze({buildCup,schedule,isCup,titles,rank,selection,manage,validSelection,inviteDecision,seasonWindow,prepareRollover,render,intlZones151,playIntlRound151,clubRecords151});
g.CTSeason14=api;
// Interfaz para el hub exterior; el motor proporciona la misma vista cuando
// las rutas se montan dentro de Carrera.
g.CT14Comp=Object.freeze({render:(id,ctx,el)=>{
 const {state,tt,name,locale='es'}=ctx;
 const paint=()=>{const html=render(id,{s:state,tt,name,locale});if(typeof html!=='string'||!html)return false;el.innerHTML=html;return true;};
 if(!paint())return false;
 el.onclick=e=>{
  const b=e.target.closest('[data-intl151-play]');if(!b||!el.contains(b))return;
  e.preventDefault();
  const host=el.closest('#host04')??el.closest('[data-screen63]');
  const cmdFn=ctx.command??host?.r14Command;
  playIntlRound151(state,tt,b.dataset.intl151Play,identity({s:state,name}),cmdFn);
  paint();
 };
 return true;
}});
})(globalThis);
