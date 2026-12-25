globalThis.DT146=(()=>{
const cap=(x,a=0,b=100)=>Math.min(b,Math.max(a,x)),hash=x=>[...String(x)].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,157),esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const data=w=>w.dt146??={levels:{},aches:{},youth:{},relations:{},press:{},academy:{},minutes:{},records:[]};
const pairs=[['club-america','guadalajara','Clásico Nacional'],['atlas','guadalajara','Clásico Tapatío'],['monterrey','tigres-uanl','Clásico Regio'],['club-america','pumas-unam','Clásico Capitalino'],['club-america','cruz-azul','Clásico Joven'],['santos-laguna','monterrey','Duelo del Norte']];
const derby=(a,b)=>pairs.find(([x,y])=>[a,b].includes('ligamx-'+x)&&[a,b].includes('ligamx-'+y))?.[2];
const club=(w,id)=>Object.values(w.people).filter(p=>p.affiliations?.some(a=>a.clubId===id&&a.from<=w.day&&(a.until==null||a.until>w.day)));
const nfm=p=>{const code=p?.registrationStatus05?.verified?p.registrationStatus05.code:p?.registration05?.training;if(code==='NFM'||code==='FM')return code==='NFM';const nation=p?.biography?.country??p?.nationality;return !!nation&&!/^(México|Mexico|MEX|MX)$/i.test(nation)};
const age=(s,p)=>s.care[p.id]?.age??p.age;
const junior=(s,p)=>!nfm(p)&&(p.registrationBirth05?Number(p.registrationBirth05.slice(0,4))>=2004+Math.max(0,s.world40.season-1):age(s,p)<=22);
const prospects=s=>club(s.world40,s.clubId).filter(p=>age(s,p)<=19&&!s.world40.dt146?.youth[p.id]?.promoted);
const load=(s,id)=>Math.min(4,(s.world40.dt146?.aches[id]||0)+(s.care[id]?.concern?1:0));
const key=(s,t)=>s.world40.season+'-'+t;
function rate(w,a,b,p){
 if(!w.dt146&&!derby(a,b))return 1;
 return 1+(derby(a,b)?(w.listings?.[p.id]?.ask?.10:p.loyalty>70?.38:.26):0)+cap(-(w.dt146?.relations[a+'|'+b]||0)*.025,-.08,.18);
}
function configure(s,copy,f,cpu){
 const w=s.world40;if(!s.community05)return;
 const me=s.clubId,d=w.dt146,level=d?.levels[me]??'normal';
 copy.difficulty=level;
 copy.dt146={mx:s.profile==='mx'&&f.home.startsWith('ligamx-')&&f.away.startsWith('ligamx-'),derby:derby(f.home,f.away),me,level};
 copy.condition={...s.condition};
 for(const id of [f.home,f.away]){
  const team=copy.competitionRoster42[id];
  if(!team)continue;
  if(copy.dt146.mx&&f.stage==='regular'&&(d?.minutes?.[key(s,f.tournamentId)]?.[id]?.total||0)<1170){
   (copy.dt146.minors??={})[id]=team.players.filter(p=>w.people[p.id]&&junior(s,w.people[p.id])).map(p=>p.id)
  }
  for(const p of team.players){
   const a=load(s,p.id);
   if(a)copy.condition[p.id]=Math.max(24,copy.condition[p.id]-a*5);
  }
 }
}
function prepare(s,t,xi,all,id){
 if(!s.dt146?.mx)return;
 const info=s.dt146;
 if(id!==info.me&&info.minors?.[id]){
  const young=all.filter(p=>info.minors[id].includes(p.id)&&!xi.includes(p.id)&&!s.care[p.id]?.injury&&!s.care[p.id]?.suspension).sort((a,b)=>s.condition[b.id]-s.condition[a.id]);
  if(!xi.some(k=>info.minors[id].includes(k)))for(const y of young){
   const at=xi.findIndex(k=>all.find(q=>q.id===k)?.role===y.role);
   if(at>0&&s.condition[y.id]>67){xi[at]=y.id;break}
  }
 }
 const by=new Map(all.map(p=>[p.id,p]));
 let count=xi.filter(k=>nfm(by.get(k))).length;
 for(let i=xi.length-1;i>0&&count>7;i--){
  const old=by.get(xi[i]);if(!nfm(old))continue;
  const q=all.filter(p=>p.role!=='GK'&&!xi.includes(p.id)&&!nfm(p)&&p.registration05?.eligible!==false&&!s.care[p.id]?.injury&&!s.care[p.id]?.suspension).sort((a,b)=>Number(b.role===old.role)-Number(a.role===old.role))[0];
  if(q){xi[i]=q.id;count--}
 }
}
function apply(s,m,f,cpu){
 if(!s.community05)return;
 const w=s.world40,D=w.dt146;
 m.league.mx146=s.profile==='mx'&&f.home.startsWith('ligamx-')&&f.away.startsWith('ligamx-');
 m.league.derby146=derby(f.home,f.away)||null;
 for(const team of Object.values(m.teams))for(const p of team.players){
  const id=p.globalId,ache=load(s,id),y=D?.youth[id],boost=Math.min(5,Math.floor((y?.xp||0)/3)),morale=(s.care[id]?.morale??65)-65;
  p.nfm146=nfm(w.people[id]??p);
  for(const k of Object.keys(p.attrs))if(typeof p.attrs[k]==='number')p.attrs[k]=cap(p.attrs[k]-ache*(k==='stamina'?5:2)+boost+Math.round(morale/9),1,99);
 }
}
function legal(m,t,out,next,queue=[]){
 if(!m.league?.mx146)return true;
 const nf=id=>!!t.players.find(p=>p.id===id)?.nfm146;
 return !nf(next)||nf(out)||t.xi.filter(nf).length+queue.filter(Boolean).reduce((a,q)=>a+Number(nf(q.inId))-Number(nf(q.outId)),0)<7-(m.events||[]).filter(e=>e.discipline==='red'&&nf(e.offender??e.actor)).length;
}
function finish(s,r,results,recs){
 if(!s.community05)return;
 const w=s.world40,d=data(w),me=s.clubId;
 for(const [i,g] of r.games.entries()){
  const f=g.f,rec=recs[i],res=results[i],league=f.stage==='regular'&&g.m.league.mx146&&['apertura','clausura'].includes(f.tournamentId);
  for(const c of [f.home,f.away]){
   const rows=rec.players.filter(p=>p.clubId===c&&p.minutes>0);
   for(const p of rows){
    const id=p.id,a=s.care[id],end=rec.condition?.[id]??95;
    d.aches[id]=cap((d.aches[id]||0)+(a?.concern||rec.incidents?.[id]||rec.concerns?.[id]?2:p.minutes>=80&&(end<72||s.history43?.[id]?.at(-1)?.minutes>=80)?1:-1),0,4);
   }
   for(const p of Object.values(g.m.teams).find(t=>t.clubId===c)?.players??[])if(!rows.some(q=>q.id===p.globalId)&&d.aches[p.globalId])d.aches[p.globalId]--;
   if(league){
    if(c!==me)for(const p of rows)if(age(s,w.people[p.id])<=19&&p.minutes>=30){
     const kid=d.youth[p.id]??={xp:0,games:0};kid.games++;kid.xp++;
    }
    const bucket=d.minutes[key(s,f.tournamentId)]??={},v=bucket[c]??={total:0,n:0};
    const got=Math.min(225,rows.reduce((n,p)=>n+(w.people[p.id]&&junior(s,w.people[p.id])?Math.min(90,p.minutes):0),0));
    v.total+=got;v.n++;v.last=got;
    if(f.round===17&&v.n===17&&v.total<1170){(res.penalty146??=[]).push(c);v.penalty=3}
   }
  }
  if(g.m.league.derby146)for(const id of [f.home,f.away]){
    const margin=(res.homeGoals-res.awayGoals)*(id===f.home?1:-1),fans=w.finance78?.clubs[id];
    if(fans)fans.fans=cap(fans.fans+Math.sign(margin)*3);
  }
  if(![f.home,f.away].includes(me)||f.stage!=='regular')continue;
  const opp=f.home===me?f.away:f.home,ac=d.academy[me]??={},plan=ac.manual?ac.plan||'balance':'balance',u=prospects(s).filter(p=>!s.care[p.id]?.injury&&!s.care[p.id]?.suspension&&!rec.players.some(q=>q.id===p.id&&q.minutes>0));
  const seed=hash(f.id+'-'+s.seed),risk=hash(opp+seed)%10,atk=plan==='press'?1:0,def=plan==='low'?1:0;
  const gf=cap(seed%4+atk*Number(risk<7)-def*Number(risk<4)+(u.length>=2?1:0)-1,0,5),ga=cap(hash(opp+seed)%4+atk*Number(risk>=5)-def*Number(risk>2),0,5);
  for(const p of u){let v=d.youth[p.id]??={xp:0,games:0};v.games++;v.xp+=1+Number(ac.manual&&ac.focus===p.id)+Number(gf>ga)}
  d.records.unshift({id:me,opp,gf,ga,date:f.date,plan,played:u.map(p=>p.id)});d.records.length=Math.min(34,d.records.length);
 }
}
function talk(s,q,choice){
 if(!s?.community05)return;
 const w=s.world40,d=data(w),me=s.clubId,match=s.results.map(x=>({...s.actas43?.find(a=>a.id===x.id),...x})).find(x=>x.id===q.matchId)??s.results.filter(x=>[x.home,x.away].includes(me)).at(-1);
 if(d.press[q.id])return;
 const rival=q.rival146??(match?.home===me?match.away:match?.home),win=match?(match.homeGoals-match.awayGoals)*(match.home===me?1:-1):0;
 const factor=derby(me,rival)?2:1;
 const effect=choice==='protect'?[win<0?-2:1,3,-1,0,1]:choice==='direct'?[2,-2,2,win<0?-3:-1,-3]:[win<0?2:1,0,1,2,0];
 const [fan,mood,media,trust,rel]=effect.map(n=>n*factor),finance=w.finance78?.clubs[me],board=w.club79?.clubs[me]?.board;
 if(finance)finance.fans=cap(finance.fans+fan);
 if(board)board.trusted=cap(board.trusted+trust);
 for(const p of club(w,me))if(s.care[p.id])s.care[p.id].morale=cap(s.care[p.id].morale+mood);
 const k=me+'|'+rival;if(rival)d.relations[k]=cap((d.relations[k]??0)+rel,-10,10);
 d.media=cap((d.media??50)+media);
 d.press[q.id]={effects:[fan,mood,media,trust,rival?rel:0],matchId:q.matchId,quote:q.choices.find(x=>x.id===choice)?.quote,rival:w.clubs[rival]?.name};
}
function feedback(v){
 return v?'<blockquote>“'+esc(v.quote)+'”</blockquote><div class="signals146">'+v.effects.map((n,i)=>'<b class="'+(n>0?'positive':n<0?'negative':'even')+'">'+esc(['Afición','Plantel','Prensa','Directiva',v.rival||'Rival'][i])+' '+(n>0?'+':'')+n+'</b>').join('')+'</div>':'';
}
function hub(host,belt,s,f){
 if(!s.community05||!s.world40||!host.dtWrite)return;
 const w=s.world40,me=s.clubId,opp=f?.home===me?f.away:f?.home,d=w.dt146??{},ac=d.academy?.[me]??{},mx=s.profile==='mx',lvl=d.levels?.[me]||'normal',box=document.createElement('section'),foe=w.clubs[opp],duel=derby(me,opp),tier=foe?foe.reputation-w.clubs[me].reputation:0;
 box.className='dug146';belt.after(box);
 const button=(k,x,on=false)=>'<button type="button" data-dt146="'+esc(k)+'" aria-pressed="'+on+'">'+x+'</button>',title=esc(duel||foe?.name||'Fin de campaña'),nm=id=>esc(w.clubs[id]?.name||id);
 const own=club(w,me),team=club(w,opp),recent=p=>(s.history43[p.id]||[]).slice(-3).map(a=>a.rating).filter(Number.isFinite),form=p=>{const a=recent(p);return a.length?a.reduce((v,b)=>v+b,0)/a.length:null};
 function info(p){
  const a=s.care[p.id],stress=load(s,p.id),note=form(p);
  return [a?.injury?'Lesión · '+(a.injury.days??'?')+' d':'',a?.suspension?'Sanción':'',stress?'Molestias '+stress+'/4 · −'+stress*5+' físico':'',note!=null&&note<6.4?'En baja · '+note.toFixed(1):''].filter(Boolean).join(' · ');
 }
 function line(p){return '<div class="player146"><b>'+esc(p.name)+'</b><small>'+esc(p.role)+' · '+Math.round(s.condition[p.id]??100)+'%'+(form(p)!=null?' · Nota '+form(p).toFixed(1):'')+'</small><em>'+esc(info(p))+'</em></div>'}
 function render(tab){
  host.dtTab=tab;
  const label=['Fácil','Medio','Difícil'],keys=['easy','normal','hard'],people=prospects(s),k=key(s,['apertura','clausura'].includes(f?.tournamentId)?f.tournamentId:s.results.some(x=>x.id.includes('clausura'))?'clausura':'apertura'),v=d.minutes?.[k]?.[me],last=Object.values(d.press??{}).at(-1);
  let body='';
  if(tab==='r'){
   const flags=team.filter(info),side=flags.find(p=>/LB|RB|LI|LD/.test(p.role)),bad=flags.find(p=>p.role==='CB');
   const recentGames=s.results.filter(x=>x.home===opp||x.away===opp).slice(-5).map(x=>{const m=(x.homeGoals-x.awayGoals)*(x.home===opp?1:-1);return '<b class="'+(m>0?'positive':m<0?'negative':'even')+'">'+(m>0?'V':m<0?'D':'E')+' '+x.homeGoals+'–'+x.awayGoals+'</b>'}).join('');
   body='<div class="signals146">'+recentGames+'</div><h3>'+nm(opp||me)+' · '+(tier>6?'Favorito':tier< -6?'A tu alcance':'Fuerzas parejas')+'</h3><p>'+(side?'Busca la '+(/RB|LD/.test(side.role)?'izquierda':'derecha')+' y prueba el relevo de '+esc(side.name)+'.':bad?'Prueba rupturas entre centrales. '+esc(bad.name)+' llega condicionado.':'Sin una debilidad clara en defensa. Alterna las bandas y observa quién pierde el duelo.')+'</p><div class="roster146">'+(flags.length?flags:team.slice().sort((a,b)=>s.condition[a.id]-s.condition[b.id]).slice(0,3)).map(line).join('')+'</div><h4>Tu vestuario · carga acumulada</h4><div class="roster146">'+(own.filter(info).map(line).join('')||'Sin alertas')+'</div><p>Notas de las últimas tres apariciones. Cada nivel de molestia resta 2 puntos de habilidad y 5 de resistencia. El descanso reduce la carga.</p>';
  }else if(tab==='u'){
   body='<h3>Sub-19 · '+(ac.manual?'Tú al mando':'Cuerpo técnico')+'</h3><p>Juega en paralelo a la liga con los juveniles que no sumen minutos en el primer equipo. Cada 3 puntos de desarrollo ganan un punto de habilidad, hasta 5.</p>'+button('manual',ac.manual?'Delegar':'Dirigir Sub-19')+(ac.manual?['balance','press','low'].map((x,i)=>button('plan:'+x,['Equilibrio','Presión · más goles en ambas áreas','Bloque bajo · menos riesgo'][i],(ac.plan||'balance')===x)).join(''):'')+'<div class="roster146">'+(people.map(p=>'<article>'+line(p)+'<strong>'+age(s,p)+' años · '+(d.youth?.[p.id]?.games||0)+' PJ · '+(d.youth?.[p.id]?.xp||0)+' pts</strong><br>'+(ac.manual?button('focus:'+p.id,'Priorizar +1',ac.focus===p.id):'')+button('rise:'+p.id,'Promover al once')+'</article>').join('')||'Sin menores de 20 disponibles. Revisa Cantera y Mercado.')+'</div>'+(d.records||[]).filter(x=>x.id===me).slice(0,5).map(x=>'<p>'+esc(x.date)+' · Sub-19 <b>'+x.gf+' – '+x.ga+'</b> '+nm(x.opp)+' · '+x.played.map(y=>esc(w.people[y]?.name)).join(', ')+'</p>').join('');
  }else if(tab==='m'){
   body='<h3>Objetivo de menores · '+esc(k.split('-').pop())+'</h3><strong>'+(v?.total||0)+' / 1,170 minutos</strong> <progress max="1170" value="'+(v?.total||0)+'"></progress><p>Última jornada +'+(v?.last||0)+' · Máximo 225 por fecha · −3 puntos al cerrar por debajo del mínimo. '+(v?.penalty?'Sanción aplicada.':'')+'</p><p>Máximo 9 no formados en México registrados y 7 en cancha. Simulación 2026/27. Cuando falta evidencia se estima formación por país y generación por edad.</p><div class="roster146">'+own.filter(p=>junior(s,p)).map(line).join('')+'</div>';
  }else if(tab==='p'){
   body='<h3>Relación con la prensa · '+(d.media??50)+'/100</h3>'+(last?feedback(last):'<p>Elige una declaración al cerrar el partido. La repercusión se duplica en los clásicos. Ganar o perder uno también mueve la afición en 3 puntos.</p>')+'<h4>Mercado · negociar con rivales</h4>'+Object.keys(w.clubs).filter(id=>derby(me,id)||d.relations?.[me+'|'+id]).map(id=>'<p>'+nm(id)+' · '+esc(derby(me,id)||'Negociación')+' · Relación '+(d.relations?.[me+'|'+id]||0)+(derby(me,id)?' · Recargo base 26%, 38% por lealtad alta, 10% si está en venta.':'')+'</p>').join('')+'<p>Una relación positiva reduce la exigencia del vendedor. Busca jugadores transferibles antes de pujar.</p>';
  }
  box.innerHTML='<div class="tabs146">'+button('r','◎ '+title,tab==='r')+button('u','⚽ Sub-19',tab==='u')+(mx?button('m','◷ '+(v?.total||0)+' / 1170′',tab==='m'):'')+button('p','◉ Prensa y rivales',tab==='p')+'<div><small>IA rival</small>'+keys.map((x,i)=>button('level:'+x,label[i],lvl===x)).join('')+'</div></div>'+(body?'<div class="inside146">'+body+'</div>':'');
 }
 box.onclick=e=>{
  const b=e.target.closest('[data-dt146]');if(!b)return;
  const [action,arg]=b.dataset.dt146.split(':');
  if(action.length===1){render(host.dtTab===action?'':action);return}
  host.dtWrite((state,desk)=>{
   const D=data(state.world40),a=D.academy[me]??={};
   if(action==='level'){D.levels[me]=arg;state.difficulty44=arg}
   if(action==='manual')a.manual=!a.manual;
   if(action==='plan')a.plan=arg;
   if(action==='focus')a.focus=arg;
   if(action==='rise'){
    const p=desk.players.find(q=>q.id===arg),xi=desk.lineup.slice();
    if(!p?.available)return alert('Revisa la inscripción y el parte médico antes de promoverlo.');
    if(!xi.includes(arg)){
     const i=p.role==='GK'?0:xi.findIndex((id,j)=>j>0&&w.people[id]?.role===p.role),idx=i<0?10:i;
     if(!confirm('¿Promover a '+p.name+' por '+w.people[xi[idx]].name+' en el once?'))return;
     xi[idx]=arg;
     if(mx&&xi.filter(id=>nfm(w.people[id])).length>7)return alert('El once superaría siete NFM.');
     state.xi44=xi;
    }
    (D.youth[arg]??={xp:0,games:0}).promoted=true;
   }
  })
 };
 render(host.dtTab??'');
}
return {data,rate,prepare,configure,apply,finish,legal,talk,feedback,derby,prospects,nfm,hub}
})();
