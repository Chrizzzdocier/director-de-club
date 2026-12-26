/* R15.3.1 · orderNames145 no estaba definido: con una orden activa (Instrucciones) saltaba ReferenceError y cortaba la actualización de controles */
const orderNames145={press:'Presión alta',defend:'Repliegue',left:'Atacar por izquierda',right:'Atacar por derecha',cancel:'Plan previo'};
globalThis.Banda147=(()=>{
const esc=t=>String(t??'').replace(/[&<>"]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[k])),cap=x=>Math.max(0,Math.min(100,x)),hash=v=>[...String(v)].reduce((a,b)=>(a*31+b.charCodeAt(0))>>>0,19);
const group=p=>p.role==='GK'?0:/^(RB|LB|CB|RWB|LWB)$/.test(p.role)?1:/^(DM|CM|AM|RM|LM)$/.test(p.role)?2:3;
const position=p=>({GK:'POR',CB:'DFC',RB:'LD',LB:'LI',DM:'MCD',CM:'MC',AM:'MCO',RW:'ED',LW:'EI',ST:'DC',LM:'MI',RM:'MD'})[p.role]||esc(p.role);
const colors=['#ffbe39','#53caff','#51efad','#ff7397'];
function portrait(p){
 const h=hash(p.globalId||p.id),skin=['#f8be86','#b46c42','#78412f','#d59363'][h%4],hair=['#29182b','#371f17','#161735','#784322'][h%7%4],tone=colors[group(p)],shape=['M14 21Q11 3 26 5Q39 6 36 21L30 13L17 16Z','M13 20Q8 5 17 7Q24 -1 30 5Q40 4 36 20L31 14H17Z','M14 19Q15 3 24 6Q37 6 35 19L30 12H19Z'][h%3];
 return '<svg class="face147" viewBox="0 0 50 54" aria-hidden="true"><circle cx="25" cy="25" r="24" fill="'+tone+'" opacity=".2"/><path fill="'+tone+'" d="M3 50Q5 35 20 34H30Q45 35 47 50Z"/><path fill="'+skin+'" d="M20 30V36L25 41L30 36V30Z"/><rect x="14" y="8" width="22" height="26" rx="10" fill="'+skin+'"/><path d="'+shape+'" fill="'+hair+'"/><path stroke="#251624" stroke-width="2" d="M20 20v2m10-2v2M22 28q3 2 6 0"/><path stroke="white" stroke-width="2" d="M15 36l10 8 10-8" fill="none"/></svg>';
}
const members=(s,id=s.clubId)=>Object.values(s.world40.people).filter(p=>p.affiliations?.some(a=>a.clubId===id&&a.from<=s.world40.day&&(a.until==null||a.until>s.world40.day)));
const native=s=>[...s.world40.inbox,...(s.world40.life41?.inbox||[])].filter(m=>!m.read&&(m.clubId===s.clubId||m.clubId===null)).length;
const staff=[{id:'pres',name:'Presidencia',icon:'♛'},{id:'sport',name:'Dirección deportiva',icon:'◆'},{id:'staff',name:'Auxiliar técnico',icon:'◉'},{id:'med',name:'Servicios médicos',icon:'✚'},{id:'academy',name:'Dirección de cantera',icon:'★'}];
const stories=[
 ['Mi familia viajó para verme. ¿Podré entrar aunque sea al final?','Ya me mandaron el video desde la grada. ¡Gracias, profe!','Se regresaron sin verme jugar. Me dolió.'],
 ['En el barrio juntaron para el viaje. Me haría ilusión debutar frente a ellos.','Me escuché hasta el último rincón del estadio. Qué noche.','Nos faltó el debut que soñaba mi gente.'],
 ['Llevo semanas quedándome a practicar. Dame una oportunidad.','Valió la pena quedarme después de entrenar.','Empiezo a pensar que entrenar extra da igual.'],
 ['Mi agente insiste en buscarme salida. Quiero convencerlo aquí.','Le dije que aquí cuento para el equipo.','Mi agente vuelve a preguntar por mi futuro.'],
 ['Hoy sería el cumpleaños de mi abuelo. Quisiera dedicarle unos minutos.','Le dediqué cada balón. Gracias por confiar.','Era un día importante para mí, míster.'],
 ['El capitán me pidió paciencia. ¿Ya es mi turno?','El capitán tenía razón. Gracias por darme cancha.','Esperaré, pero necesito que me hables claro.'],
 ['Me siento listo para pelear por el puesto. ¿Puedo empezar el partido?','Salir en el once me dio aire. Voy por más.','Creí que iba a arrancar. Necesito saber qué me falta.']
];
function request(s,a){
 const players=members(s).filter(p=>s.care[p.id]&&!s.care[p.id].injury&&!s.care[p.id].suspension&&p.role!=='GK'&&p.id!==a.last&&p.registrationOrder05<24).sort((p,q)=>minutes(s,p)-minutes(s,q)||(q.registrationOrder05-p.registrationOrder05));
 const p=players.find(p=>minutes(s,p)<100);if(!p)return;
 let i=(a.counter++*3)%stories.length;
 const alreadyPlayed154=(s.history43[p.id]?.length>0)||((s.minutes?.[p.id]||0)>0)||((s.world40?.people?.[p.id]?.minutes||0)>0)||((s.care?.[p.id]?.age??p.age??24)>22);
 if(i===1&&alreadyPlayed154)i=2;
 a.req={id:p.id,i,pledge:false};a.last=p.id;push(a,p.id,stories[i][0],s.date);
}
function minutes(s,p){return (s.history43[p.id]||[]).slice(-3).reduce((n,r)=>n+(r.minutes||0),0)}
function push(a,id,text,date,me=false){a.logs.push({id,text,date,me,read:me});if(a.logs.length>250)a.logs.shift()}
function splitImpact1515(text){
 const raw=String(text??'');
 const m=raw.match(/^(.*?)\s*·\s*(Ánimo medio|Ánimo|Directiva|Moral|Confianza|Paciencia|Relación|Forma|Afición|Vestuario)\s*([+\-−]?\d+)\s*\.?\s*$/);
 if(!m)return {text:raw,impact:null};
 const n=Number(String(m[3]).replace('−','-'));
 if(!Number.isFinite(n))return {text:raw,impact:null};
 return {text:m[1].trim(),impact:{label:m[2],n}};
}
function impactBadge1515(imp,compact){
 if(!imp)return '';
 const tone=imp.n>0?'up':imp.n<0?'down':'flat';
 const arrow=imp.n>0?'▲':imp.n<0?'▼':'•';
 const num=(imp.n>0?'+':'')+imp.n;
 return '<span class="ct1515-impact'+(compact?' is-compact':'')+'" data-tone="'+tone+'"><i aria-hidden="true">'+arrow+'</i><span>'+esc(imp.label)+'</span><b>'+num+'</b></span>';
}
function book(s){
 const w=s.world40;w.phone147??={};let a=w.phone147[s.clubId];
 if(a){
  if(a.req?.id){
   const rp=w.people?.[a.req.id];
   const stillHere=rp&&rp.retiredAt===undefined&&rp.affiliations?.some(af=>af.clubId===s.clubId&&af.from<=w.day&&(af.until==null||af.until>w.day));
   if(!stillHere){delete a.req;request(s,a);}
  }
  return a;
 }
 a=w.phone147[s.clubId]={logs:[],counter:0,used:{},turn:0};request(s,a);return a;
}
function mood(s,p){return Math.round(s.care[p.id]?.morale??65)}
function role(s,p,xi){
 const age=s.care[p.id]?.age??p.age,n=minutes(s,p);
 return age>=36?'Próximo al retiro':age>=31&&p.loyalty>=75&&p.ovr>=s.world40.clubs[s.clubId].foundationSquadRating?'Leyenda':age<=20?'Promesa':xi.includes(p.id)?n>=225?'Indiscutible':'Titular':n>=90?'Rotación':n>0?'Revulsivo':'Reserva';
}
function finish(s,r,recs){
 if(!s.community05)return;
 const i=r.games.findIndex(g=>[g.f.home,g.f.away].includes(s.clubId));if(i<0)return;
 const w=s.world40,me=s.clubId;
 w.phone147=structuredClone(w.phone147||{});
 const known=w.phone147[me],a=known||book(s),q=known?.req,game=r.games[i],rec=recs[i];if(a.lastFixtureId154===game.f.id)return;a.lastFixtureId154=game.f.id;
 const alter=(id,n)=>{const p=s.care[id];if(p)s.care[id]={...p,morale:cap(p.morale+n)}};
 if(q){
  const rp=w.people?.[q.id];
  const stillHere=rp&&rp.retiredAt===undefined&&rp.affiliations?.some(af=>af.clubId===me&&af.from<=w.day&&(af.until==null||af.until>w.day));
  if(!stillHere){delete a.req;}else{
  const row=rec.players.find(x=>x.id===q.id&&x.clubId===me),t=Object.values(game.m.teams).find(x=>x.clubId===me);
  const ok=q.i===6?t.initialXI.some(k=>t.players.find(p=>p.id===k)?.globalId===q.id):row?.minutes>0;
  const unavailable=!t.players.some(p=>p.globalId===q.id&&!game.m.league.unavailable?.[p.id]);
  const delta=unavailable&&!ok?0:ok?(q.pledge?7:4):q.pledge?-8:q.honest?-1:-4;
  alter(q.id,delta);push(a,q.id,(delta===0?'Sé que no estaba habilitado. Lo volvemos a hablar.':stories[q.i][ok?1:2])+' · Ánimo '+(delta>0?'+':'')+delta,s.date);delete a.req;
  }
 }
 const talkEntries=Object.entries(game.m.league.talk147||{});
 for(const [k,v] of talkEntries){alter(k,v);}
 if(talkEntries.length===1){
  const [k,v]=talkEntries[0];
  push(a,k,v>0?'Me ayudó la charla del descanso. Gracias.':'La charla me dejó tocado. Tenemos que hablar.',s.date);
 }else if(talkEntries.length>1){
  const pos=talkEntries.filter(([,v])=>v>0).length, neg=talkEntries.filter(([,v])=>v<0).length, neu=talkEntries.length-pos-neg;
  const avg=Math.round(talkEntries.reduce((n,[,v])=>n+v,0)/talkEntries.length);
  const parts=[];
  if(pos)parts.push(pos===talkEntries.length?'todo el once ('+pos+') respondió bien':pos+' respondieron bien');
  if(neu)parts.push(neu+' sin cambio');
  if(neg)parts.push(neg+' quedaron tensos');
  push(a,'staff','Resumen de la charla del descanso ('+talkEntries.length+' jugadores): '+parts.join(', ')+' · Ánimo medio '+(avg>0?'+':'')+avg+'.',s.date);
 }
 const ownT=Object.values(game.m.teams).find(x=>x.clubId===me), oppT=Object.values(game.m.teams).find(x=>x.clubId!==me);
 if(ownT&&oppT){
  const gf=game.m.score[ownT.side]??0, ga=game.m.score[oppT.side]??0, diff=gf-ga;
  const fin=w.finance78?.clubs?.[me], brd=w.club79?.clubs?.[me]?.board;
  const dFan=diff>=3?4:diff>0?2:diff<=-3?-4:diff<0?-2:0;
  const dBrd=diff>=3?3:diff>0?1:diff<=-3?-3:diff<0?-2:0;
  if(fin&&Number.isFinite(fin.fans))fin.fans=cap(fin.fans+dFan);
  if(brd&&Number.isFinite(brd.trusted))brd.trusted=cap(brd.trusted+dBrd);
 }
 a.turn++;if(!a.req)request(s,a)
}
function speak(s,id,k,xi){
 const a=book(s),p=s.world40.people[id],row=s.care[id],q=a.req?.id===id?a.req:null,board=s.world40.club79?.clubs[s.clubId]?.board;
 if(a.used[id]===a.turn)return;
 const good=(s.history43[id]?.at(-1)?.rating??6)>=7;
 const opts=p?[
 ['Confío en ti. Sigue trabajando.',good?4:2,'Gracias por respaldarme.'],
 ['Puedes dar más. Exijo otra intensidad.',good||mood(s,p)<52?-4:1,good?'¿Después del partido que hice?':'Entiendo la exigencia.'],
 ['Cuéntame cómo te encuentras.',1,row?.concern?'Sigo con molestias.':'Me siento '+(mood(s,p)>=65?'con ganas.':'algo frustrado.')],
 ['No puedo prometerte minutos.',-1,'Gracias por hablarme claro.'],
 ['Cuenta conmigo para el próximo partido.',1,'Te tomo la palabra, profe.']
 ]:[
 ['Dame tu lectura del equipo.',0,({pres:'Confianza actual · '+(board?.trusted??'—'),sport:'Tenemos '+members(s).length+' jugadores. Revisa los que están sin minutos.',staff:'Tengo '+members(s).filter(p=>minutes(s,p)<45).length+' jugadores con menos de 45 minutos recientes.',med:'Tenemos '+members(s).filter(p=>s.care[p.id]?.injury||s.care[p.id]?.concern).length+' casos médicos.',academy:'Hay '+DT146.prospects(s).length+' juveniles disponibles.'})[id]],
 ['Respaldo el trabajo del cuerpo técnico.',1,'Se lo transmitiremos al grupo.'],
 ['Necesito explicaciones. Esto debe mejorar.',-2,'La directiva ha tomado nota de tu exigencia.']
 ];
 if(k==null)return opts;
 if(!opts[k]||k===4&&!q)return;
 const [msg,n,ans]=opts[k];a.used[id]=a.turn;
 if(q){q.pledge=k===4;q.honest=k===3}
 if(row)row.morale=cap(row.morale+n);else if(board)board.trusted=cap(board.trusted+n);
 push(a,id,msg,s.date,true);push(a,id,ans+' · '+(row?'Ánimo ':'Directiva ')+(n>0?'+':'')+n,s.date);a.logs.at(-1).read=true;
}
function phone(host,s,xi,who){
 const modal=document.createElement('dialog');modal.className='mobile147';document.body.append(modal);
 const a=book(s),list=[...staff,...members(s)],avatar=p=>p.icon?'<i>'+p.icon+'</i>':portrait(p);
 const statusLabel154=p=>{
  const cRow=s.care?.[p.id];
  if(cRow?.injury?.days>0)return 'Lesionado';
  if((s.condition?.[p.id]??100)<58)return 'Agotado';
  if(xi.includes(p.id))return 'Titular';
  if(p.registration05?.eligible===false||p.registrationOrder05>=24)return 'No convocado';
  return minutes(s,p)===0?'Suplente (0 min)':'Suplente';
 };
 const tag=p=>p.icon?'Club':position(p)+' · '+role(s,p,xi)+' · '+statusLabel154(p)+' · '+(mood(s,p)>72?'😄':mood(s,p)<53?'😟':'🙂')+' '+mood(s,p);
 const draw=id=>{
  const p=list.find(p=>p.id===id);
  if(p)for(const x of a.logs)if(x.id===id)x.read=true;
  const rows=a.logs.filter(x=>x.id===id),last=k=>a.logs.findLastIndex(x=>x.id===k);
  modal.innerHTML='<header><button data-back>‹</button><strong>'+(p?'Conversación':'Mi teléfono')+'</strong><button data-close>×</button></header>'+(p?
   '<div class="person147">'+avatar(p)+'<b>'+esc(p.name)+'<small>'+tag(p)+(()=>{const lastRow=rows.at(-1),imp=lastRow?splitImpact1515(lastRow.text).impact:null;return imp?' '+impactBadge1515(imp,true):'';})()+'</small></b></div><div class="chat147">'+rows.slice(-8).map(x=>{const p1515=splitImpact1515(x.text);return '<p class="'+(x.me?'mine':'')+'">'+esc(p1515.text)+(p1515.impact?'<span class="ct1515-impact-row">'+impactBadge1515(p1515.impact)+'</span>':'')+'<small>'+esc(x.date||'Pretemporada')+'</small></p>';}).join('')+'</div><section>'+(()=>{const req152=CT152.evalPlayer(s,id).request; const reqHtml=(req152&&!req152.resolved)?'<div class="ct152-req-box"><small>PETICIÓN DEL JUGADOR</small><p>'+esc(req152.text)+'</p><div class="ct152-req-btns"><button type="button" data-req152="play">Prometer titularidad</button><button type="button" data-req152="calm">Calmar y explicar</button><button type="button" data-req152="renegotiate">Ajustar a Rotación</button><button type="button" data-req152="deny">Mantener postura</button></div></div>':''; return reqHtml+(speak(s,id,null,xi)?.map(([label],k)=>k===4&&a.req?.id!==id?'':'<button data-say="'+k+'">'+esc(label)+'</button>').join('')||'<small>Volvemos a hablar después del partido.</small>');})()+'</section>':
   '<button data-mail>✉ Buzón institucional · '+native(s)+' sin leer ↗</button>'+(globalThis.CT1542Core&&globalThis.CT1542UI&&s.world40?.ct1542?.[s.clubId]?.events?.active?globalThis.CT1542UI.renderEventCard(s.world40.ct1542[s.clubId].events.active):'')+list.sort((p,q)=>last(q.id)-last(p.id)).map(p=>{const n=a.logs.filter(x=>x.id===p.id&&!x.read).length;return '<button class="person147" data-contact="'+esc(p.id)+'">'+avatar(p)+'<b>'+esc(p.name)+'<small>'+tag(p)+'</small><span>'+(()=>{const q1515=splitImpact1515(a.logs[last(p.id)]?.text);return esc(q1515.text)+(q1515.impact?' '+impactBadge1515(q1515.impact,true):'');})()+'</span></b>'+(n?'<u>'+n+'</u>':'')+'</button>'}).join(''));
  modal.scrollTop=0;const chat=modal.querySelector('.chat147');if(chat)chat.scrollTop=chat.scrollHeight;
  modal.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset;
   if('mail'in t){modal.onclose=()=>modal.remove();modal.close();host.r14Go('inbox');return}
   if('close'in t||'back'in t&&!p){modal.close();return}
   if('back'in t)return draw();
   if(t.contact)return draw(t.contact);
   if(t.ct1542&&t.ct1542.startsWith('event-choice:')&&globalThis.CT1542Core?.EVENTS_1542){const cid=t.ct1542.slice('event-choice:'.length);const er=globalThis.CT1542Core.EVENTS_1542.resolve(s.world40,s.clubId,cid);if(er?.ok)pushPhoneMsg(s,'assistant',er.msg,isoOf(s));draw();return}
   if(t.req152){CT152.resolveRequest(s,id,t.req152);draw(id);return}
   if(t.say!=null){speak(s,id,+t.say,xi);draw(id)}
  }
 };
 modal.onclose=()=>{modal.remove();host.store147()};draw(who);modal.showModal()
}
const styles={press:'Presión alta',compact:'Bloque bajo',wide:'Juego exterior',counter:'Contrataque',possession:'Posesión',direct:'Directo',balanced:'Equilibrio',adaptive:'Adaptativo'};
const profiles=new WeakMap();
function style(s,id){
 const base=s.foundation43?.[id]?.style;
 if(base&&base!=='balanced')return base;
 const db=s.foundation43;if(!db)return 'balanced';
 if(!profiles.has(db)){
 const types=['wide','press','compact','possession','counter','direct'];
 const vectors=Object.entries(db).map(([club,team])=>{
 const stat=(a,g)=>{const r=team.players.filter(x=>group(x)===g);return r.reduce((n,x)=>n+(x.attrs?.[a]??60),0)/(r.length||1)};
 return [club,[stat('pace',3),stat('stamina',2),stat('defence',1),stat('passing',2),stat('pace',2),stat('finishing',3)]]});
 const means=types.map((_,i)=>vectors.reduce((n,x)=>n+x[1][i],0)/vectors.length);
 profiles.set(db,Object.fromEntries(vectors.map(([club,v])=>{const diff=v.map((x,i)=>x-means[i]);return [club,types[diff.indexOf(Math.max(...diff))]]})))
 }
 return profiles.get(db)[id]||'balanced'
}
function tier(c){
 const clubs=CTCatalog05.clubs.filter(x=>x.leagueId===c.leagueId);
 const value=x=>x.players.map(p=>p.rating).sort((a,b)=>b-a).slice(0,16).reduce((a,b)=>a+b,0);
 const i=clubs.filter(x=>value(x)>value(c)).length/clubs.length;
 return i<.28?'🟢 Fácil':i<.55?'🟡 Media':'🔴 Difícil'
}
function evaluate(s,f,desk,plan){
 if(!f||!desk)return null;
 const me=s.clubId,id=f.home===me?f.away:f.home,op=style(s,id),p=plan||CT14Team.active(s)||{formation:desk.formation||'433',attack:'balanced',defense:'balanced'};
 const own=(desk.lineup||[]).map(k=>desk.players.find(q=>q.id===k)).filter(Boolean);
 const val=q=>(q.ovr||65)-Math.max(0,95-(s.condition[q.id]??95))*.12-(s.world40.dt146?.aches?.[q.id]||0)*2;
 const avg=t=>t.reduce((n,x)=>n+val(x),0)/Math.max(1,t.length);
 const other=members(s,id).filter(q=>!s.care[q.id]?.injury&&!s.care[q.id]?.suspension).sort((a,b)=>val(b)-val(a)).slice(0,11);
 const [fav,pit,form,weak,desc]=({press:['direct','possession','4231','343','Salta la primera línea con envíos directos.'],compact:['wings','direct','433','541','Abre el bloque con extremos.'],wide:['counter','direct','541','352','Protege las dos bandas y sal a la contra.'],counter:['possession','direct','4231','343','Conserva un mediocentro por detrás del balón.'],possession:['counter','possession','352','424','Dales la pelota y ataca los espacios.'],direct:['possession','counter','532','343','Asegura el segundo balón.']})[op]||['wings','direct','442','541','Alterna el lado del ataque.'];
 const tactic=(p.attack===fav?-13:p.attack===pit?13:0)+(p.formation===form?-8:p.formation===weak?9:0)+(op==='counter'&&p.defense==='highpress'?12:op==='possession'&&p.defense==='highpress'?-9:0);
 const risk=Math.round(cap(50+(other.length?avg(other)-avg(own):0)*3+(me===f.home?-4:4)+tactic));
 const level=risk<40?'green':risk<63?'amber':'red', tone=level==='green'?'#5effb9':level==='amber'?'#ffd35b':'#ff698a';
 const label=level==='green'?'Favorable':level==='amber'?'Parejo':'Difícil';
 const star=other[0];return {risk,tactic,level,tone,label,desc,op,opName:s.world40.clubs[id]?.name||id,opStyle:styles[op]||op,threat:star?(star.name+' ('+Math.round(star.ovr||65)+')'):'',formation:String(p.formation||'433')};
}
function report(s,f,desk,plan){
 const ev=evaluate(s,f,desk,plan);if(!ev)return '';
 return '<div class="risk147" data-level="'+ev.level+'" style="--risk:'+ev.tone+'"><small>RIESGO ESTIMADO · '+esc(ev.formation.split('').join('–'))+'</small><strong><span class="r149-dot" aria-hidden="true"></span>'+ev.risk+' / 100 · '+ev.label+'</strong><div>'+Array.from({length:10},(_,i)=>'<i style="opacity:'+(i<Math.round(ev.risk/10)?1:.15)+'"></i>').join('')+'</div><b>'+esc(ev.opName)+' · '+esc(ev.opStyle)+(ev.threat?' · Amenaza: '+esc(ev.threat):'')+'</b><p>'+ev.desc+'</p><small>Once, físico, localía y ajuste táctico '+(ev.tactic>0?'+':'')+ev.tactic+' pts</small></div>'
}
function home(host,s,f,belt){
 if(!s.community05||!host.desk147)return;
 const a=book(s),desk=host.desk147(),el=document.createElement('div'),n=native(s)+a.logs.filter(x=>!x.read).length,p=s.world40.people[a.req?.id];
 el.className='central147';
 el.innerHTML='<button class="phone147"><svg width="36" height="42" viewBox="0 0 32 42" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="24" height="38" rx="6"/><path d="M12 6h8M13 35h6M9 15h14v9h-8l-4 4v-4H9Z"/></svg><b>Mi teléfono<small>'+n+' sin leer</small></b>'+(n?'<u>'+n+'</u>':'')+'</button><button class="ask147">'+(p?portrait(p)+'<b>'+esc(p.name)+'<small>'+esc(stories[a.req.i][0])+'</small></b>':'Mensajes del vestuario')+'</button>'+report(s,f,desk)+'</div>';
 belt.before(el);el.querySelector('.phone147').onclick=()=>phone(host,s,desk.lineup);el.querySelector('.ask147').onclick=()=>phone(host,s,desk.lineup,p?.id);
}
function prep(host,s,f,desk){
 if(!s.community05||!f||!desk)return;
 const node=host.querySelector('.prep63-layout'),c=host.r14Desk(),plansList=c.plans(),slot=s.r14Team?.activePlan??0,plan=CT14Team.active(s)||{...plansList[slot],attack:'balanced',formation:desk.formation},pane=document.createElement('aside');
 const baseEv=evaluate(s,f,desk,plan);
 const planStrip='<div class="r149-prep-plans" role="group" aria-label="Planes guardados">'+plansList.map((pl,i)=>{
  const ev=evaluate(s,f,desk,pl), mods=globalThis.EstadioDemo?.plan143?.(pl);
  const fat=mods?Math.round((mods.fatigue-1)*100):0;
  return '<button type="button" class="r149-prep-plan" data-plan-slot="'+i+'" aria-pressed="'+(i===slot)+'" data-level="'+(ev?.level||'amber')+'"><b>'+esc(pl.name||'Plan '+(i+1))+'</b><small>'+esc(String(pl.formation||'433').split('').join('–'))+'</small><span class="r149-semaphore" data-level="'+(ev?.level||'amber')+'"><i aria-hidden="true"></i>'+(ev?ev.label+' · '+ev.risk:'—')+'</span>'+(mods?'<small class="r149-plan-fat">Desgaste '+(fat>0?'+':'')+fat+'%</small>':'')+'</button>';
 }).join('')+'</div>';
 const opt=(k,map)=>Object.entries(map).map(([id,v])=>{
  const cand={...plan,[k]:id};
  if(cand.attack==='counter'&&cand.defense==='highpress'){if(k==='attack')cand.defense='lowblock';else cand.attack='balanced'}
  const ev=evaluate(s,f,desk,cand), delta=ev&&baseEv?ev.risk-baseEv.risk:0;
  const tag=ev?'<span class="r149-opt-dot" data-level="'+ev.level+'" title="Riesgo '+ev.risk+'/100 ('+ev.label+')"></span>':'';
  const dTxt=delta<=-5?' −'+Math.abs(delta):delta>=5?' +'+delta:'';
  return '<button type="button" data-choice147="'+k+'" data-v="'+id+'" aria-pressed="'+(plan[k]===id)+'">'+tag+v+(dTxt?'<em>'+dTxt+'</em>':'')+'</button>';
 }).join('');
 pane.className='strategy147';pane.innerHTML=report(s,f,desk,plan)+'<h3>Planes guardados</h3>'+planStrip+'<h3>Dibujo</h3><div class="r149-opt-grid">'+opt('formation',Object.fromEntries(['433','442','4231','352','343','532','541'].map(x=>[x,x.split('').join('–')])))+'</div><h3>Con balón</h3><div class="r149-opt-grid">'+opt('attack',{balanced:'Equilibrio',wings:'↗ Bandas',direct:'↑ Directo',counter:'⚡ Contra',possession:'◉ Posesión'})+'</div><h3>Sin balón</h3><div class="r149-opt-grid">'+opt('defense',{balanced:'Equilibrio',lowblock:'▰ Bloque bajo',highpress:'▲ Presión'})+'</div><p role="status">Plan activo: '+esc(plansList[slot]?.name||('Plan '+(slot+1)))+'</p><button type="button" class="call147">☏ Hablar con el equipo</button>';
 node.querySelector('.plan63')?.remove();node.append(pane);
 const vs=host.querySelector('.fixture44-versus');if(vs){vs.querySelector('span')?.insertAdjacentHTML('afterbegin',EstadioDemo.crest(s.clubId));vs.querySelector('strong')?.insertAdjacentHTML('afterbegin',EstadioDemo.crest(f.home===s.clubId?f.away:f.home))}
 pane.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.className==='call147')return phone(host,s,desk.lineup);
  const scroll=window.scrollY;
  if(b.dataset.planSlot!=null){
   const ans=c.changeTeam({kind:'activatePlan',slot:+b.dataset.planSlot});
   if(ans!==true)pane.querySelector('p[role]').textContent=ans;else requestAnimationFrame(()=>window.scrollTo(0,scroll));
   return;
  }
  const q={...plan,[b.dataset.choice147]:b.dataset.v};
  if(q.attack==='counter'&&q.defense==='highpress'){if(b.dataset.choice147==='attack')q.defense='lowblock';else q.attack='balanced'}
  const ans=c.changeTeam({kind:'savePlan',slot,plan:q,activate:true});
  if(ans!==true)pane.querySelector('p[role]').textContent=ans;else requestAnimationFrame(()=>window.scrollTo(0,scroll))
 }
}
function half(panel,m,controls,details,host){
 if(!host.chat147)return;
 if(details){const box=document.createElement('section');box.className='ratings147';box.innerHTML='<h3>Tu once · energía y nota</h3>';const list=details.querySelector('ul');if(list){box.append(list);[...list.children].forEach((li,i)=>{const p=m.teams.home.players.find(q=>q.id===m.teams.home.xi[i]);if(!p)return;li.insertAdjacentHTML('afterbegin',portrait(p)+'<i style="color:'+colors[group(p)]+'">'+position(p)+'</i>');li.lastElementChild.style.color=+li.lastElementChild.textContent>=7?'#56ffc1':+li.lastElementChild.textContent<6?'#ff758d':'#ffda78'})}details.replaceWith(box)}
 const b=document.createElement('button');b.textContent='◖ Charla';controls.prepend(b);
 b.onclick=()=>{
 const modal=document.createElement('dialog');modal.className='mobile147';document.body.append(modal);modal.onclose=()=>modal.remove();
 let who='all';
 const paint=()=>{const done=m.league.talk147;
 modal.innerHTML='<header><strong>Charla del descanso</strong><button data-exit>×</button></header>'+(done?(()=>{const es=Object.entries(done),pos=es.filter(([,n])=>n>0).length,neg=es.filter(([,n])=>n<0).length,avg=es.length?Math.round(es.reduce((a,[,n])=>a+n,0)/es.length):0;return '<div class="r149-talk-summary"><strong>Vestuario en el descanso</strong><p>'+(es.length>1?(pos+' respondieron bien'+(neg?' · '+neg+' tensos':'')+' · Ánimo medio '+(avg>0?'+':'')+avg):'Reacción registrada para el segundo tiempo')+'</p><div class="r149-talk-pills">'+es.map(([id,n])=>'<span class="'+(n>0?'pos':n<0?'neg':'neu')+'">'+esc(m.teams.home.players.find(q=>q.globalId===id)?.name)+' <b>'+(n>0?'+':'')+n+'</b></span>').join('')+'</div></div>'})():'<section>'+['Elogiar el esfuerzo','Exigir más intensidad','Transmitir calma','Pedir concentración'].map((txt,i)=>'<button data-tone="'+i+'">'+txt+'</button>').join('')+'</section><button data-who="all" aria-pressed="'+(who==='all')+'">Todo el equipo</button>'+m.teams.home.xi.map(id=>{const p=m.teams.home.players.find(q=>q.id===id);return '<button class="person147" data-who="'+id+'" aria-pressed="'+(who===id)+'">'+portrait(p)+position(p)+' · '+esc(p.name)+'</button>'}).join(''))};
 modal.onclick=e=>{const k=e.target.closest('button')?.dataset;if(!k)return;if('exit'in k)return modal.close();if(k.who)who=k.who;if(k.tone!=null)host.chat147([who,+k.tone]);paint()};paint();modal.showModal()
 }
}
function pep(m,v){
 const [who,t]=v;if(m.league.talk147||!['all',...m.teams.home.xi].includes(who)||![0,1,2,3].includes(t)||!m.events.some(e=>e.type==='half'))throw Error('Charla no disponible');
 const out=m.league.talk147={},diff=m.score.home-m.score.away;
 for(const p of m.teams.home.players)if(m.teams.home.xi.includes(p.id)&&(who==='all'||who===p.id)){
 const n=[diff>=0?3:-1,m.condition[p.id]<82||diff>0?-3:3,diff<0?4:1,diff===0?3:2][t];
 out[p.globalId]=n;for(const k of ['vision','passing','finishing','defence'])p.attrs[k]=Math.max(1,Math.min(99,p.attrs[k]+Math.sign(n)*Math.ceil(Math.abs(n)/2)))
 }
}
return {home,phone,book,prep,style,finish,half,pep,portrait,position,tier,request,speak,evaluate};
})();

globalThis.DT146=(()=>{
const cap=(x,a=0,b=100)=>Math.min(b,Math.max(a,x)),hash=x=>[...String(x)].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,157),esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const data=w=>w.dt146??={levels:{},aches:{},youth:{},relations:{},press:{},academy:{},minutes:{},records:[]};
const derby=(a,b)=>{const ca=globalThis.CTCatalog05?.clubs?.find(x=>x.id===a);const hit=ca?.rivalries?.find(r=>r&&(r.clubId===b||r.id===b));return hit?.name||undefined;};
const club=(w,id)=>Object.values(w.people).filter(p=>p.affiliations?.some(a=>a.clubId===id&&a.from<=w.day&&(a.until==null||a.until>w.day)));
const nfm=p=>{const code=p?.registrationStatus05?.verified?p.registrationStatus05.code:p?.registration05?.training;if(code==='NFM'||code==='FM')return code==='NFM';const nation=p?.biography?.country??p?.nationality;return !!nation&&!/^(México|Mexico|MEX|MX)$/i.test(nation)};
const age=(s,p)=>s.care[p.id]?.age??p.age;
const isSub23=(s,p)=>!nfm(p)&&(p.registrationBirth05?Number(p.registrationBirth05.slice(0,4))>=2004+Math.max(0,s.world40.season-1):age(s,p)<=22);
const prospects=s=>club(s.world40,s.clubId).filter(p=>age(s,p)<=19&&!s.world40.dt146?.youth[p.id]?.promoted);
const load=(s,id)=>Math.min(3,(s.world40.dt146?.aches[id]||0)+(s.care[id]?.concern?1:0));
const key=(s,t)=>s.world40.season+'-'+t;
function rate(w,a,b,p){
 if(!w.dt146&&!derby(a,b))return 1;
 return 1+(derby(a,b)?(w.listings?.[p.id]?.ask?.10:p.loyalty>70?.38:.26):0)+cap(-(w.dt146?.relations[a+'|'+b]||0)*.025,-.08,.18);
}
function configure(s,copy,f,cpu){
 const w=s.world40;if(!s.community05)return;
 const me=s.clubId,d=w.dt146,level='hard';
 copy.difficulty=level;
 copy.dt146={mx:s.profile==='mx'&&f.home.startsWith('ligamx-')&&f.away.startsWith('ligamx-'),derby:derby(f.home,f.away),me,level};
 copy.condition={...s.condition};copy.competitionRoster42={...copy.competitionRoster42};
 for(const id of [f.home,f.away]){
  const team=copy.competitionRoster42[id];
  if(!team)continue;copy.competitionRoster42[id]={...team,style:Banda147.style(s,id)};
  if(copy.dt146.mx&&f.stage==='regular'&&(d?.minutes?.[key(s,f.tournamentId)]?.[id]?.total||0)<1000){
   (copy.dt146.minors??={})[id]=team.players.filter(p=>w.people[p.id]&&isSub23(s,w.people[p.id])).map(p=>p.id)
  }
  for(const p of team.players){
   const a=load(s,p.id);
   if(a)copy.condition[p.id]=Math.max(35,copy.condition[p.id]-a*3);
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
  for(const k of Object.keys(p.attrs))if(typeof p.attrs[k]==='number')p.attrs[k]=cap(p.attrs[k]-ache*(k==='stamina'?3:1)+boost+Math.round(morale/9),1,99);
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
    d.aches[id]=cap((d.aches[id]||0)+(a?.concern||rec.incidents?.[id]||rec.concerns?.[id]?1:p.minutes>=80&&(end<70||s.history43?.[id]?.at(-1)?.minutes>=80)?1:-1),0,3);
   }
   for(const p of Object.values(g.m.teams).find(t=>t.clubId===c)?.players??[])if(!rows.some(q=>q.id===p.globalId)&&d.aches[p.globalId])d.aches[p.globalId]--;
   if(league){
    if(c!==me)for(const p of rows)if(age(s,w.people[p.id])<=19&&p.minutes>=30){
     const kid=d.youth[p.id]??={xp:0,games:0};kid.games++;kid.xp++;
    }
    const bucket=d.minutes[key(s,f.tournamentId)]??={},v=bucket[c]??={total:0,n:0};
    const got=Math.min(225,rows.reduce((n,p)=>n+(w.people[p.id]&&isSub23(s,w.people[p.id])?Math.min(90,p.minutes):0),0));
    v.total+=got;v.n++;v.last=got;
    if(f.round===17&&v.n===17&&v.total<1000){(res.penalty146??=[]).push(c);v.penalty=3}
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
  return [a?.injury?'Lesión · '+(a.injury.days??'?')+' d':'',a?.suspension?'Sanción':'',stress?'Molestias '+stress+'/4 · −'+stress*5+' físico':'',recent(p).length>=2&&note!=null&&note<6.4?'En baja · '+note.toFixed(1):''].filter(Boolean).join(' · ');
 }
 function line(p){return '<div class="player146">'+Banda147.portrait(p)+'<b>'+esc(p.name)+'</b><small>'+Banda147.position(p)+' · '+Math.round(s.condition[p.id]??100)+'%'+(form(p)!=null?' · Nota '+form(p).toFixed(1):'')+'</small><em>'+esc(info(p))+'</em></div>'}
 function render(tab){
  host.dtTab=tab;
  const label=['Fácil','Medio','Difícil'],keys=['easy','normal','hard'],people=prospects(s),k=key(s,['apertura','clausura'].includes(f?.tournamentId)?f.tournamentId:s.results.some(x=>x.id.includes('clausura'))?'clausura':'apertura'),v=d.minutes?.[k]?.[me],last=Object.values(d.press??{}).at(-1);
  let body='';
  if(tab==='r'){
   const flags=team.filter(info),side=flags.find(p=>/LB|RB|LI|LD/.test(p.role)),bad=flags.find(p=>p.role==='CB');
   const recentGames=s.results.filter(x=>x.home===opp||x.away===opp).slice(-5).map(x=>{const m=(x.homeGoals-x.awayGoals)*(x.home===opp?1:-1);return '<b class="'+(m>0?'positive':m<0?'negative':'even')+'">'+(m>0?'V':m<0?'D':'E')+' '+x.homeGoals+'–'+x.awayGoals+'</b>'}).join('');
   body='<div class="signals146">'+recentGames+'</div><h3>'+nm(opp||me)+' · '+(tier>6?'Favorito':tier< -6?'A tu alcance':'Fuerzas parejas')+'</h3><p>'+(side?'Busca la '+(/RB|LD/.test(side.role)?'izquierda':'derecha')+' y prueba el relevo de '+esc(side.name)+'.':bad?'Prueba rupturas entre centrales. '+esc(bad.name)+' llega condicionado.':'Sin una debilidad clara en defensa. Alterna las bandas y observa quién pierde el duelo.')+'</p><div class="roster146">'+(flags.length?flags:team.slice().sort((a,b)=>s.condition[a.id]-s.condition[b.id]).slice(0,3)).map(line).join('')+'</div><h4>Tu vestuario · carga acumulada</h4><div class="roster146">'+(own.filter(info).map(line).join('')||'Sin alertas')+'</div><p>Notas de las últimas tres apariciones. Cada nivel de molestia resta 2 puntos de habilidad y 5 de resistencia. El descanso reduce la carga.</p>';
  }else if(tab==='u'){
   body='<h3>Sub-19 · '+(ac.manual?'Tú al mando':'Sub-19 automática: Activada')+'</h3><p>Juega en paralelo a la liga con los juveniles que no sumen minutos en el primer equipo. Por defecto la dirige el cuerpo técnico y el resultado queda registrado. Cada 3 puntos de desarrollo ganan un punto de habilidad, hasta 5.</p>'+button('manual',ac.manual?'Sub-19 automática: Activada':'Dirigir Sub-19')+(ac.manual?['balance','press','low'].map((x,i)=>button('plan:'+x,['Equilibrio','Presión · más goles en ambas áreas','Bloque bajo · menos riesgo'][i],(ac.plan||'balance')===x)).join(''):'')+'<div class="roster146">'+(people.map(p=>'<article>'+line(p)+'<strong>'+age(s,p)+' años · '+(d.youth?.[p.id]?.games||0)+' PJ · '+(d.youth?.[p.id]?.xp||0)+' pts</strong><br>'+(ac.manual?button('focus:'+p.id,'Priorizar +1',ac.focus===p.id):'')+button('rise:'+p.id,'Promover al once')+'</article>').join('')||'Sin menores de 20 disponibles. Revisa Cantera y Mercado.')+'</div>'+(d.records||[]).filter(x=>x.id===me).slice(0,5).map(x=>'<p>'+esc(x.date)+' · Sub-19 <b>'+x.gf+' – '+x.ga+'</b> '+nm(x.opp)+' · '+x.played.map(y=>esc(w.people[y]?.name)).join(', ')+'</p>').join('');
  }else if(tab==='m'){
   body='<h3>Objetivo de menores · '+esc(k.split('-').pop())+'</h3><strong>'+(v?.total||0)+' / 1,000 minutos</strong> <progress max="1000" value="'+(v?.total||0)+'"></progress><p>Última jornada +'+(v?.last||0)+' · Máximo 225 por fecha · −3 puntos al cerrar por debajo del mínimo. '+(v?.penalty?'Sanción aplicada.':'')+'</p><p>Máximo 9 no formados en México registrados y 7 en cancha. Simulación 2026/27. Cuando falta evidencia se estima formación por país y generación por edad.</p><div class="roster146">'+own.filter(p=>isSub23(s,p)).map(line).join('')+'</div>';
  }else if(tab==='p'){
   body='<h3>Relación con la prensa · '+(d.media??50)+'/100</h3>'+(last?feedback(last):'<p>Elige una declaración al cerrar el partido. La repercusión se duplica en los clásicos. Ganar o perder uno también mueve la afición en 3 puntos.</p>')+'<h4>Mercado · negociar con rivales</h4>'+Object.keys(w.clubs).filter(id=>derby(me,id)||d.relations?.[me+'|'+id]).map(id=>'<p>'+nm(id)+' · '+esc(derby(me,id)||'Negociación')+' · Relación '+(d.relations?.[me+'|'+id]||0)+(derby(me,id)?' · Recargo base 26%, 38% por lealtad alta, 10% si está en venta.':'')+'</p>').join('')+'<p>Una relación positiva reduce la exigencia del vendedor. Busca jugadores transferibles antes de pujar.</p>';
  }
  box.innerHTML='<div class="tabs146">'+button('r','◎ '+title,tab==='r')+button('u','⚽ Sub-19',tab==='u')+(mx?button('m','◷ '+(v?.total||0)+' / 1000′',tab==='m'):'')+button('p','◉ Prensa y rivales',tab==='p')+'</div>'+(body?'<div class="inside146">'+body+'</div>':'');
 }
 box.onclick=e=>{
  const b=e.target.closest('[data-dt146]');if(!b)return;
  const [action,arg]=b.dataset.dt146.split(':');
  if(action.length===1){render(host.dtTab===action?'':action);return}
  host.dtWrite((state,desk)=>{
   const D=data(state.world40),a=D.academy[me]??={};
   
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
/* Bajo los reflectores: vector geometry and presentation only. */
(() => {
'use strict';
const n=(v)=>Number(v.toFixed(1));
const proj=(x,z,h=0)=>{const k=1+.29*(z/68-.5);return [n(600+(x-52.5)*8.7*k),n(130+z*6.18-h*6.3*k)];};
const camera=()=>{const scale=globalThis.matchMedia?.("(max-width: 520px)")?.matches?1.22:.9;return {wide:true,width:1200,height:690,scale:p=>scale+.19*(p.x/100-.5),map:p=>proj(p.y*1.05,p.x*.68)}};
const xy=(p)=>p.join(',');
const stadiumColor=(v,d='#7c8ca2')=>/^#[0-9a-f]{6}$/i.test(v||'')?v:d;
const stadiumMix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
function standPaint(color){
 color=stadiumColor(color);return {
  concrete:stadiumMix('#313b40',color,.38),seat:stadiumMix('#243034',color,.65),shadow:stadiumMix('#141b20',color,.46),
  edge:stadiumMix('#516068',color,.52),aisle:stadiumMix('#a6b0ab',color,.41),
  crowd:[color,'#eeeae0',stadiumMix(color,'#ffffff',.44),stadiumMix(color,'#ded5c5',.29),stadiumMix(color,'#ffffff',.20),stadiumMix('#172027',color,.34)]
 };
}
function crowdLevel(v){const n=Number(v);return (v==null||v===''||!Number.isFinite(n)) ? .9 : Math.round(Math.min(1,Math.max(0,n))*20)/20;}
function scene(pref='stadium',colors={home:'#5bb67d',away:'#69a6ff'},nets=true,crowd){
 const hc=stadiumColor(colors.home,'#65ba81'), ac=stadiumColor(colors.away,'#62a9ed'), parts={home:standPaint(hc),away:standPaint(ac)};
 const P=(points,fill,more='')=>'<polygon points="'+points.map(x=>xy(proj(...x))).join(' ')+'" fill="'+fill+'" '+more+'/>';
 const line=(points,more='')=>'<polyline points="'+points.map(x=>xy(proj(...x))).join(' ')+'" fill="none" '+more+'/>';
 const rect=(x,z,w,d,fill,more='')=>P([[x,z],[x+w,z],[x+w,z+d],[x,z+d]],fill,more);
 const arc=(x,y,r,from=0,to=360)=>Array.from({length:37},(_,i)=>{const a=(from+(to-from)*i/36)*Math.PI/180;return [x+Math.cos(a)*r,y+Math.sin(a)*r]});
 let h='<defs><linearGradient id="'+pref+'sky" x2="0" y2="1"><stop stop-color="#070a10"/><stop offset=".55" stop-color="#0d121b"/><stop offset="1" stop-color="#090d14"/></linearGradient><radialGradient id="'+pref+'light"><stop stop-color="#fffdf0" stop-opacity=".11"/><stop offset="1" stop-color="#fffdf0" stop-opacity="0"/></radialGradient><pattern id="'+pref+'grass" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 2v1M4 5l1-1" stroke="#c8e6cf" opacity=".09" stroke-width=".45"/></pattern><radialGradient id="'+pref+'token" cx=".32" cy=".23" r=".83"><stop stop-color="#fff" stop-opacity=".52"/><stop offset=".48" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".48"/></radialGradient><linearGradient id="'+pref+'shot" gradientUnits="userSpaceOnUse"><stop stop-color="#f3d77c" stop-opacity="0"/><stop offset=".55" stop-color="#f3d77c" stop-opacity=".42"/><stop offset="1" stop-color="#fff6dc" stop-opacity=".92"/></linearGradient></defs><rect width="1200" height="690" fill="url(#'+pref+'sky)"/>';
 h+='<rect x="-20" y="-20" width="1240" height="730" rx="88" fill="'+parts.home.shadow+'" stroke="#242c38" stroke-width="5"/>';
 // Closed 4-corner stadium bowl backing so zero sky or gap is ever visible
 h+='<path d="M0 0 H1200 V690 H0 Z" fill="'+parts.home.concrete+'" opacity=".72"/>';
 const density=.42+.58*crowdLevel(crowd);
 const hash=(a,b)=>((Math.imul(a+995,1103515245)^Math.imul(b+465,19435127))>>>8)%1000;
 // Continuous closed corner stands (NW, NE, SW, SE) with crowd texture
 const cornerCrowd=(cx,cy,rx,ry,side)=>{
  const pt=parts[side];let cq='<g class="est-sector '+side+' corner" data-sector="'+side+'" style="--sector:'+(side==='away'?ac:hc)+'">';
  cq+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+pt.seat+'" stroke="'+pt.edge+'" stroke-width="1.5"/>';
  let g0=Array.from({length:6},()=>[]);
  for(let r=0;r<10;r++){
   const f=.32+r*.068;
   for(let a=0;a<28;a++){
    const ang=(a/28)*Math.PI*2;
    const x=cx+Math.cos(ang)*rx*f, z=cy+Math.sin(ang)*ry*f;
    if(x<2||x>1198||z<2||z>688)continue;
    if(hash(a+cx,r+cy)%1000>=Math.ceil(1000*density*(side==='home'?.95:.82)))continue;
    const k=hash(a*3+r,cx+cy)%6;
    g0[k].push('M'+n(x)+' '+n(z-1)+'v2.1');
   }
  }
  cq+=g0.map((ls,i)=>ls.length?'<path class="ct-fans" d="'+ls.join('')+'" fill="none" stroke="'+pt.crowd[i]+'" stroke-width="3.2" stroke-linecap="round"/>':'').join('');
  return cq+'</g>';
 };
 h+=cornerCrowd(88,78,195,125,'home')+cornerCrowd(1112,78,195,125,'away')+cornerCrowd(72,610,195,120,'home')+cornerCrowd(1128,610,195,120,'away');

 function stand(base,kind,side='home'){
  const paint=parts[side];
  const end=kind==='end', rev=base==='south'||base==='left', s=rev?-1:1;
  const u0=end?-16:-22,u1=end?85:127;
  const edge=(end?(base==='left'?-6:111):(base==='south'?74:-6));
  const world=(u,d,y)=>end?[edge+s*d,u,y]:[u,edge-s*d,y];
  let q='<g class="est-sector '+side+' '+base+'" data-sector="'+side+'" style="--sector:'+ (side==='away'?ac:hc) +'">';
  const C=(a,b,c,d,y,fill,more)=>P([world(a,c,y),world(b,c,y),world(b,d,y),world(a,d,y)],fill,more);
  const rail=(u,d,hh,r)=>proj(...world(u,d,hh+r));
  q+=C(u0,u1,0,16,0,paint.concrete,'stroke="'+paint.edge+'" stroke-width="1"');
  for(let row=11;row>=0;row--){
   const y=row*(base==='south'?.23:.60)+.1,d=row*(base==='south'?1.43:1.19);
   q+=P([world(u0,d,y),world(u1,d,y),world(u1,d+1.22,y),world(u0,d+1.22,y)],row%2?paint.seat:paint.shadow,'stroke="'+paint.edge+'" stroke-width=".65"');
   let grouped=Array.from({length:6},()=>[]);
   for(let u=u0+1,i=0;u<u1-1;u+=end?.52:.59,i++){
    if(i%41<2||hash(i,row+base.length*11)%1000>=Math.ceil(1000*density*(side==='home'?1:.83)))continue;
    const [x,z]=rail(u+hash(i,row)%20/65,d+.45+hash(row,i)%11/29,y,.11);
    if(z<0||z>690||x<2||x>1198)continue;
    const k=hash(i,row+base.length*20)%6;
    grouped[k].push('M'+n(x)+' '+n(z-1.1)+'v'+(1.5+hash(i,row)%13/10).toFixed(1));
   }
   q+=grouped.map((ls,i)=>'<path class="ct-fans" d="'+ls.join('')+'" fill="none" stroke="'+paint.crowd[i]+'" stroke-width="'+(base==='south'?3.7:3.4)+'" stroke-linecap="round"/>').join('');
  }
  for(let i=u0+3;i<u1-4;i+=end?22:24){
   const h=base==='south'?2.5:6.2;
   q+=P([world(i,11,h-1),world(i+5,11,h-1),world(i+5,11,h+1),world(i,11,h+1)],'#111d24','stroke="#778990" stroke-width="1.3"');
   q+=C(i+1,i+4,2,12,h*.32,paint.aisle,'opacity=".56"');
  }
  if(base==='south'||base==='right'||base==='north')for(let i=u0+11;i<u1-6;i+=end?20:28){const a=rail(i,5,base==='south'?1.5:3,0);q+='<g class="est-banner" transform="translate('+xy(a)+')"><path d="M0 6V-18" stroke="#d5e2d9" stroke-width="1.2"/><path class="est-flag" d="M0 -18q9 -5 18 -1v10q-11 -4 -18 1Z" fill="'+(side==='away'?ac:hc)+'" stroke="#e9f3df" stroke-opacity=".55" stroke-width=".7"/></g>';}
  return q+'</g>';
 }
 h+=stand('north','side')+stand('left','end')+stand('right','end','away');
 h+=rect(-6.5,-4.8,118,77.6,'#0c1614','stroke="#243531" stroke-width="2.4"');
 h+=rect(-4.2,-3.1,113.4,74.2,'#173a27','stroke="#2e5940" stroke-width="1.2"');
 for(let i=0;i<14;i++)h+=rect(i*7.5,0,7.51,68,i%2?'#328249':'#2b7340');
 h+=rect(0,0,105,68,'url(#'+pref+'grass)');
 h+='<ellipse cx="600" cy="331" rx="497" ry="275" fill="url(#'+pref+'light)"/>';
 const ml='stroke="#fffddf" stroke-width="2.1" stroke-opacity=".96"';
 h+=line([[0,0],[105,0],[105,68],[0,68],[0,0]],ml)+line([[52.5,0],[52.5,68]],ml)+line(arc(52.5,34,9.15),ml);
 for(const x of [0,105]){
  const d=x? -1:1;
  for(const [w,a] of [[16.5,20.16],[5.5,9.16]])h+=line([[x,34-a],[x+d*w,34-a],[x+d*w,34+a],[x,34+a]],ml);
  h+=line(arc(x+d*11,34,9.15,x?126:-53,x?233:53),ml);
  if(nets)h+=netMarkup(x);
  for(const y of [0,68]){const p=proj(x,y,1.55);h+='<g transform="translate('+xy(p)+')"><path d="M0 9V0" stroke="#f9e4b5" stroke-width="1.4"/><path d="M0 0l9 2-9 4" fill="#edbb68"/></g>';}
  h+='<circle cx="'+proj(x+d*11,34)[0]+'" cy="'+proj(x+d*11,34)[1]+'" r="2.7" fill="#fffddf"/>';
 }
 h+='<circle cx="'+proj(52.5,34)[0]+'" cy="'+proj(52.5,34)[1]+'" r="3" fill="#fffddf"/>';
 h+=stand('south','side');
 h+='<g class="est-infra" fill="none" stroke="'+parts.home.edge+'" stroke-width="2"><path d="M22 89v355M1177 83v359M178 81h845M110 627q461 67 961 3" stroke-opacity=".48"/><path d="M54 599v-25h64m1011 17v-22h-42m-677 92h363" stroke="#526773"/></g>';
 h+='<g opacity=".94"><path d="M120 648h962l-24 20H145Z" fill="#14272b" stroke="#48615f"/><text x="600" y="663" fill="#c5d4ba" letter-spacing="10" text-anchor="middle" style="font:700 10px sans-serif">CANCHA DE TINTA • BAJO LOS REFLECTORES</text></g>';
 return h;
}
function netMarkup(x){
 const d=x?-1:1,back=x-d*3.0,lo=30.34,hi=37.66;
 const poly=(points)=>points.map(p=>xy(proj(...p))).join(' ');
 const line=(points,style='')=>'<polyline points="'+poly(points)+'" fill="none" '+(style||'stroke="#eef5f0" stroke-opacity=".82" stroke-width="1.05"')+'/>';
 let g='<g class="est-net" data-end="'+(x?'right':'left')+'"><g class="est-mesh">';
 g+='<polygon points="'+poly([[back,lo,0],[x,lo,0],[x,hi,0],[back,hi,0]])+'" fill="#e8f2ec" opacity=".22"/>';
 g+='<polygon points="'+poly([[back,lo,0],[back,lo,2.15],[x,lo,2.44],[x,lo,0]])+'" fill="#dce9e2" opacity=".16"/>';
 g+='<polygon points="'+poly([[back,hi,0],[back,hi,2.15],[x,hi,2.44],[x,hi,0]])+'" fill="#dce9e2" opacity=".16"/>';
 for(let i=0;i<=10;i++){const t=lo+i*(hi-lo)/10;g+=line([[back,t,0],[back,t,2.15],[x,t,2.44]]);}
 for(let i=0;i<=6;i++){g+=line([[back,lo,i*.35],[back,hi,i*.35]]);g+=line([[back+d*i*.5,lo,2.15+i*.048],[back+d*i*.5,hi,2.15+i*.048]]);}
 g+=line([[back,lo,0],[back,hi,0]],'stroke="#cbd8d0" stroke-opacity=".75" stroke-width="1.4"');
 g+=line([[back,lo,0],[back,lo,2.15],[back,hi,2.15],[back,hi,0]],'stroke="#dce8e1" stroke-opacity=".78" stroke-width="1.4"');
 return g+'</g>'
  +line([[x,lo,0],[x,lo,2.44],[x,hi,2.44],[x,hi,0]],'stroke="#09130f" stroke-opacity=".72" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"')
  +line([[x,lo,0],[x,lo,2.44],[x,hi,2.44],[x,hi,0]],'stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"')
  +'</g>';
}
const stadiumScenes=new Map();
function liveScene(pref,colors,crowd){
 colors={home:stadiumColor(colors?.home),away:stadiumColor(colors?.away)};
 const density=crowdLevel(crowd), key=pref+':'+colors.home+':'+colors.away+':'+density;
 if(stadiumScenes.has(key))return stadiumScenes.get(key);
 const art=scene(pref,colors,false,density),defs=art.slice(0,art.indexOf('</defs>')+7);
 const src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="690" viewBox="0 0 1200 690">'+art+'</svg>');
 const neon=(side,path)=>'<g class="ct-neon-rail '+side+'" style="--neon:'+colors[side]+'"><path d="'+path+'" stroke="'+colors[side]+'" stroke-width="15" opacity=".7"/><path d="'+path+'" stroke="#f9ffff" stroke-width="3.8" opacity=".94"/></g>';
 const rails=neon('home','M140 91H1053 M80 145L12 542 M116 610H1082')+neon('away','M1093 142L1182 545 M1115 130L1192 496');
 const fans=(side,areas)=>'<g class="ct-fan-surge '+side+'" style="--fan:'+colors[side]+'">'+areas.map(([x,y,w,h],g)=>[0,1,2].map(band=>'<g class="ct-fan-row" style="--band-delay:'+(band*53+g*34)+'ms">'+Array.from({length:54},(_,j)=>{const i=j*3+band,a=x+(i*73%997)/997*w,b=y+(i*137%991)/991*h;return '<rect x="'+a.toFixed(1)+'" y="'+b.toFixed(1)+'" width="5" height="4" rx="1" fill="'+(i%3===0?'#faffff':colors[side])+'"/>';}).join('')+'</g>').join('')).join('')+'</g>';
 const surges=fans('home',[[180,85,830,24],[15,160,58,340],[140,578,900,26]])+fans('away',[[1125,130,58,380]]);
 const spots='<g class="ct-neon-spots home">'
  +'<path class="spot s1" d="M195 28L335 28 310 106 185 106Z" fill="#d9b24c"/>'
  +'<path class="spot s2" d="M510 28L675 28 662 106 522 106Z" fill="#e5c565"/>'
  +'<path class="spot s3" d="M840 28L985 28 962 106 828 106Z" fill="#b88a28"/>'
  +'<path class="spot s4" d="M14 210L82 225 56 365 4 352Z" fill="#e5c565"/>'
  +'<path class="spot s5" d="M180 578L380 578 395 668 148 668Z" fill="#d9b24c"/>'
  +'<path class="spot s6" d="M670 578L880 578 905 668 655 668Z" fill="#b88a28"/>'
  +'</g><g class="ct-neon-spots away">'
  +'<path class="spot s1" d="M1055 48L1175 95 1142 220 1042 155Z" fill="#e5c565"/>'
  +'<path class="spot s2" d="M1098 250L1192 270 1196 410 1116 392Z" fill="#d9b24c"/>'
  +'<path class="spot s3" d="M1118 430L1198 446 1198 560 1126 544Z" fill="#b88a28"/>'
  +'</g>';
 const markup=defs+'<image width="1200" height="690" href="'+src+'"/><g class="night144"><path class="night144-dim" fill="#030618" fill-rule="evenodd" d="M0 0H1200V690H0ZM173 110H1027L1134 566H66Z"/></g>'+spots+rails+surges+netMarkup(0)+netMarkup(105);
 if(stadiumScenes.size>=12)stadiumScenes.delete(stadiumScenes.keys().next().value);
 stadiumScenes.set(key,markup);return markup;
}
const stadiumBitmapCache=new Map();
function rasterBackground(svg,layer){
 const image=layer.querySelector('image'),src=image?.getAttribute('href');if(!src)return;
 const place=url=>{if(!layer.isConnected||!image.isConnected)return;svg.style.backgroundImage='url("'+url+'")';svg.style.backgroundSize='100% 100%';svg.style.backgroundRepeat='no-repeat';image.remove();};
 if(stadiumBitmapCache.has(src)){stadiumBitmapCache.get(src).then(place).catch(()=>{});return;}
 const promise=new Promise((resolve,reject)=>{const art=new Image();art.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=690;canvas.getContext('2d').drawImage(art,0,0);canvas.toBlob(blob=>blob?resolve(URL.createObjectURL(blob)):reject(new Error('bitmap')), 'image/png');}catch(e){reject(e);}};art.onerror=reject;art.src=src;});
 stadiumBitmapCache.set(src,promise);promise.then(place).catch(()=>stadiumBitmapCache.delete(src));
}
function tokenMarkup(c,ink,num,accent='#f4fff8',stripe=null){
 return '<ellipse rx="17" ry="7" cy="11" fill="#102b25" opacity=".58"/><ellipse rx="14.5" ry="12.6" cy="4" fill="#12332e" stroke="#0e2326" stroke-width="1.5"/><ellipse rx="14.1" ry="12.3" cy="1.8" fill="'+c+'" stroke="#102b36" stroke-width="2"/><ellipse rx="13.4" ry="12.3" cy="-1.7" fill="'+c+'" stroke="'+accent+'" stroke-width="1.6"/><ellipse rx="11.3" ry="10.6" cy="-1.7" fill="url(#vivotoken)" opacity=".93"/>'+(stripe?'<path d="M-12.6 -4.2 -4.2 -12.6 12.6 4.2 4.2 12.6Z" fill="'+stripe+'" opacity=".92"/>':'')+'<path d="M-10 2Q0 10 10 2" fill="none" stroke="'+accent+'" stroke-opacity=".7" stroke-width="1.5"/><path d="M-10 -5Q-7 -13 2 -12" stroke="#fff" fill="none" stroke-width="2.1" stroke-linecap="round" opacity=".92"/><text y="3" text-anchor="middle" fill="'+ink+'" font-family="system-ui,sans-serif" font-size="14.2" font-weight="900" style="paint-order:stroke;stroke:'+ (ink==='#ffffff'?'#132b38':'#f0fff8')+';stroke-width:1px">'+num+'</text>';
}
// Recover a bounded chain of actual events, never a synthetic action.
function leadup(buffer,last){
 if(!last||last.restartReason||last.setPiece)return [];
 const side=last.before?.ball?.owner?.[0]??last.actor?.[0];if(!side)return [];
 const picked=[], seenPairs=new Set();let next=last;
 const normal=new Set(['pass','long','carry','dribble','recovery','duel','interception','tackle','loss','mispass','adjust','hold']);
 const restart=new Set(['freeKick','restart','throwIn']);
 const continuous=(a,b)=>a&&b&&a.owner===b.owner&&Math.hypot(a.x-b.x,a.y-b.y)<=.25;
 for(const e of buffer.slice(-8).reverse()){
  if(!e||e.shotTrace||!continuous(e.after?.ball,next.before?.ball)||!e.after.ball.owner?.startsWith(side))break;
  if(Number.isFinite(last.minute)&&Number.isFinite(e.minute)&&last.minute-e.minute>4)break;
  const set=restart.has(e.type);
  if(!normal.has(e.type)&&!set||e.restartReason&&!set)break;
  if(e.type==='adjust'&&e.before?.ball?.owner!==e.after.ball.owner)break;
  if(e.actor&&e.target&&['pass','long'].includes(e.type)){const pair=[e.actor,e.target].sort().join(':');if(seenPairs.has(pair))break;seenPairs.add(pair);}
  picked.unshift(e);next=e;
  // End at the actual recovery or restart; don't rewind the opposition's earlier possession.
  if(e.type==='hold'||e.type==='adjust')continue;
  if(set||!e.before?.ball?.owner?.startsWith(side)||picked.length===2)break;
 }return picked;
}
// A visible approach is selected from the executed movement, not the next outcome.
function defensiveCue(e,roster={}){
 const actor=e?.actor??e?.before?.ball?.owner,from=e?.before?.positions,to=e?.after?.positions;
 if(!actor||!from?.[actor]||!to?.[actor])return null;
 const d=(a,b)=>Math.hypot((a.x-b.x)*.68,(a.y-b.y)*1.05);
 const target=to[actor],candidates=[];
 for(const [id,p] of Object.entries(from)){
  if(id[0]===actor[0]||!to[id]||['GK','POR'].includes(roster[id]?.role))continue;
  // Measure the defender's own approach to the final attacker position; do not infer an interception.
  const q=to[id],gain=d(p,target)-d(q,target),movement=d(p,q),near=d(q,target);
  if(movement>=1.5&&gain>=1.2&&near<=13&&d(p,from[actor])<=24)candidates.push({id,from:p,to:q,gain,near});
 }
 return candidates.sort((a,b)=>b.gain-a.gain||a.near-b.near)[0]??null;
}
function celebrate(host,e,teams=[]){
 const svg=host.querySelector('#cmp42-pitch');if(!svg)return;
 if(svg.__ctCanvasR6){svg.__ctCanvasR6.celebrate(e);host.dataset.scoredEnd=e.after.ball.y<50?'left':'right';return}
 const actor=svg.querySelector('[data-player="'+e.actor+'"]');if(!actor)return;
 const side=e.actor[0],p=e.after?.positions[e.actor];if(!p)return;
 actor.dataset.celebrate='scorer';
 const mates=Object.entries(e.after.positions).filter(([id])=>id!==e.actor&&id[0]===side).sort(([,a],[,b])=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,3);
 for(const [id,pos] of mates){const el=svg.querySelector('[data-player="'+id+'"]');if(!el)continue;const [x,y]=camera().map(pos),[a,b]=camera().map(p),d=Math.hypot(a-x,b-y)||1;el.style.setProperty('--cx',((a-x)*Math.min(1,19/d))+'px');el.style.setProperty('--cy',((b-y)*Math.min(1,19/d))+'px');el.dataset.celebrate='mate';}
 const rival=teams.find(t=>!t.xi.includes(e.actor));
 const keeper=rival?.players.find(p=>rival.xi.includes(p.id)&&['GK','POR'].includes(p.role))?.id;
 if(keeper){const el=svg.querySelector('[data-player="'+keeper+'"]');if(el)el.dataset.celebrate='keeper';}
 host.dataset.scoredEnd=e.after.ball.y<50?'left':'right';
}
function clearCelebration(host,preserve=false){if(preserve)return;host.querySelector('#cmp42-pitch')?.__ctCanvasR6?.clear();delete host.dataset.scoredEnd;for(const e of host.querySelectorAll('[data-celebrate]'))delete e.dataset.celebrate;}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cat=id=>globalThis.CTCatalog05?.clubs.find(c=>c.id===id);
globalThis.CTCrest=(()=>{
 const presets={};
 const shapes=['M7 6H41V24Q41 38 24 45Q7 38 7 24Z','M6 9Q24 3 42 9V25Q40 39 24 45Q8 39 6 25Z','M8 6H40L42 24Q39 39 24 45Q9 39 6 24Z'];
 const hsh=s=>Array.from(String(s||'')).reduce((a,c)=>((a*31)+c.charCodeAt(0))>>>0,17);
 const mono=(name)=>{const w=String(name||'CT').replace(/^(FC|CF|CD|CA|UD|RC|RCD|AC|AS|SS|US|SC|SL|SE|CR|AFC|OGC|LOSC|VfB|RB|Club|Atlético|Atletico|Real|Deportivo)\s+/i,'').trim().split(/\s+/);return (w.length>1?(w[0][0]+w[1][0]):w[0].slice(0,3)).toUpperCase().replace(/[^A-Z0-9ÁÉÍÓÚÑ]/g,'').slice(0,3)||'CT';};
 const ink=hex=>{const v=String(hex||'').match(/[a-f0-9]{2}/gi)?.map(x=>parseInt(x,16));return v&&(.2126*v[0]+.7152*v[1]+.0722*v[2]>152)?'#101828':'#ffffff';};
 function findClub(ref){if(ref&&typeof ref==='object')return ref;const C=globalThis.CTCatalog05;if(!C||!ref)return null;return C.clubs?.find(c=>c.id===ref)||C.worldClubs?.find(c=>c.id===ref)||Object.values(C.secondDivisions||{}).flatMap(d=>d.clubs).find(c=>c.id===ref)||null;}
 function svg(ref,cls='est-crest'){
  const c=findClub(ref), id=typeof ref==='string'?ref:(c?.id||c?.name||'ct');
  const pre=presets[id], h=hsh(id);
  const home=pre?.[0]??c?.identity?.colors?.home??c?.colors?.home??'#2c4d8a';
  const away=pre?.[1]??c?.identity?.colors?.away??c?.colors?.away??'#f2cc24';
  const pat=pre?.[2]??c?.identity?.pattern??['stripes','sash','halves','hoops','chevron','solid'][h%6];
  const txt=pre?.[3]??mono(c?.name||id);
  const frame=shapes[h%shapes.length], cid='cr'+h.toString(36);
  let motif='';
  if(pat==='stripes')motif='<path d="M13 4h6v42h-6zM25 4h6v42h-6zM37 4h6v42h-6z" fill="'+away+'" opacity=".92"/>';
  else if(pat==='hoops')motif='<path d="M4 13h40v6H4zM4 25h40v6H4zM4 36h40v6H4z" fill="'+away+'" opacity=".92"/>';
  else if(pat==='sash')motif='<path d="M3 36L35 4h10L13 46z" fill="'+away+'" opacity=".94"/>';
  else if(pat==='halves')motif='<rect x="24" y="4" width="22" height="42" fill="'+away+'" opacity=".94"/>';
  else if(pat==='chevron')motif='<path d="M4 15L24 30L44 15v8L24 38L4 23z" fill="'+away+'" opacity=".94"/>';
  else if(pat==='cross')motif='<path d="M20 4h8v42h-8zM4 18h40v8H4z" fill="'+away+'" opacity=".94"/>';
  else motif='<circle cx="24" cy="24" r="11" fill="none" stroke="'+away+'" stroke-width="3" opacity=".88"/>';
  const badgeBg=ink(home)==='#ffffff'?'rgba(9,15,32,.78)':'rgba(255,255,255,.86)';
  const badgeInk=ink(home)==='#ffffff'?'#ffffff':'#0f172a';
  return '<svg class="'+esc(cls)+'" aria-hidden="true" viewBox="0 0 48 48"><defs><clipPath id="'+cid+'"><path d="'+frame+'"/></clipPath></defs><path d="'+frame+'" fill="'+home+'"/><g clip-path="url(#'+cid+')">'+motif+'</g><path d="'+frame+'" fill="none" stroke="'+away+'" stroke-width="2.4"/><rect x="11" y="18" width="26" height="13" rx="4" fill="'+badgeBg+'" stroke="'+away+'" stroke-width="1"/><text x="24" y="27.2" text-anchor="middle" fill="'+badgeInk+'" font-family="system-ui,sans-serif" font-weight="900" font-size="8.6" letter-spacing=".4">'+esc(txt)+'</text></svg>';
 }
 return {svg};
})();
function crest(id){return globalThis.CTCrest.svg(id,'est-crest');}
const CLUB_PALETTES_1544=[
 ['#d62839','#f8fafc'],['#1d63dc','#facc15'],['#169873','#f5f3e7'],['#7c3aed','#fde047'],
 ['#e85d04','#111827'],['#0ea5e9','#0f172a'],['#b91c1c','#dbeafe'],['#15803d','#fef08a'],
 ['#ca8a04','#1e293b'],['#db2777','#f8fafc'],['#0f766e','#fde68a'],['#4f46e5','#f1f5f9'],
 ['#dc2626','#111827'],['#2563eb','#ffffff'],['#059669','#ecfdf5'],['#9333ea','#f5f3ff'],
 ['#ea580c','#fff7ed'],['#0284c7','#e0f2fe'],['#9f1239','#fef3c7'],['#65a30d','#111827'],
 ['#d97706','#1e1b4b'],['#e11d48','#fff1f2'],['#0891b2','#ecfeff'],['#4338ca','#fef08a']
];
function hashClubId1544(id){let h=2166136261;const str=String(id||'club');for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function hexToRgb1544(hex){const m=String(hex||'').match(/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);return m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:null;}
function rgbToHex1544(r,g,b){return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function hexLum1544(hex){const v=hexToRgb1544(hex);return v?(.2126*v[0]+.7152*v[1]+.0722*v[2]):128;}
function hexSat1544(hex){const v=hexToRgb1544(hex);if(!v)return 0;const mx=Math.max(...v),mn=Math.min(...v);return mx?((mx-mn)/mx):0;}
function clubPalette1544(id){
 const c=cat(id);
 if(c?.identity?.colors?.home){
  const home=c.identity.colors.home, away=c.identity.colors.away||c.colors?.away||'#f1f5f9';
  return {home,away};
 }
 if(c?.colors?.home){return {home:c.colors.home,away:c.colors.away||'#f1f5f9'};}
 const pair=CLUB_PALETTES_1544[hashClubId1544(id)%CLUB_PALETTES_1544.length];
 return {home:pair[0],away:pair[1]};
}
function colorUI1544(hex,altHex){
 const rgb=hexToRgb1544(hex);if(!rgb)return '#4ea8de';
 const lum=hexLum1544(hex),sat=hexSat1544(hex);
 if(lum<42&&sat<0.22&&altHex&&hexLum1544(altHex)>=68)return colorUI1544(altHex);
 if(lum<92){
  const [r,g,b]=rgb;
  const boost=Math.min(2.7, Math.max(1.38, 146/Math.max(lum,34)));
  let nr=r*boost, ng=g*boost, nb=b*boost;
  const top=Math.max(nr,ng,nb);
  if(top>245){const k=245/top;nr*=k;ng*=k;nb*=k;}
  if(hexLum1544(rgbToHex1544(nr,ng,nb))<88){nr=nr*0.84+40;ng=ng*0.84+40;nb=nb*0.84+40;}
  return rgbToHex1544(nr,ng,nb);
 }
 return rgbToHex1544(rgb[0],rgb[1],rgb[2]);
}
const colorFor=id=>clubPalette1544(id).home;
const colorUIFor=id=>{const p=clubPalette1544(id);return colorUI1544(p.home,p.away);};
const colorInk=c=>{const v=hexToRgb1544(c);return v&&(.2126*v[0]+.7152*v[1]+.0722*v[2]>155)?'#101920':'#ffffff';};
function sectorColors(teams,homeId){const a=Object.values(teams),home=a.find(t=>t.clubId===homeId)??a[0],away=a.find(t=>t!==home);return {home:colorFor(home?.clubId),away:colorFor(away?.clubId)};}
function matchKits(teams){
 const entries=Object.entries(teams);
 if(entries.length<2)return teams;
 const dist=(a,b)=>{const va=hexToRgb1544(a)||[120,120,120],vb=hexToRgb1544(b)||[120,120,120];return Math.hypot(va[0]-vb[0],va[1]-vb[1],va[2]-vb[2]);};
 const pals=entries.map(([,t])=>clubPalette1544(t.clubId));
 const colors=[pals[0].home,pals[1].home];
 if(dist(colors[0],colors[1])<115)colors[1]=pals[1].away;
 if(dist(colors[0],colors[1])<115)colors[1]=colorInk(colors[0])==='#ffffff'?'#f1f5f9':'#1e293b';
 return Object.fromEntries(entries.map(([key,t],i)=>[key,{...t,color:colors[i],kitInk41:colorInk(colors[i]),keeperColor41:i===0?'#f2cb54':'#ba75d6',keeperInk41:'#18202b'}]));
}
const attempts=['shot','header','directFree','penalty'];
const finish=['goal','save','post','shotBlock','out','corner','loss','recovery','touchline','half','finish','foul'];
const familyLabels=Object.freeze({
 mano:'Mano a mano',porteria:'Portería expuesta','centro-cabeza':'Centro al área',
 'pase-atras':'Pase atrás',distancia:'Remate exterior',contra:'Contragolpe',filtrado:'Pase filtrado',pared:'Pared',vaselina:'Vaselina',cruzado:'Remate cruzado',potencia:'Remate potente',colocado:'Remate colocado',volea:'Volea',banda:'Ataque por banda',rebote:'Rebote',frontal:'Remate frontal',
 desborde:'Jugada individual',segunda:'Segunda oportunidad','tiro-libre':'Balón parado',corner:'Tiro de esquina'
});
const sideOf=e=>e?.actor?.[0]==='h'?'home':e?.actor?.[0]==='a'?'away':e?.side;
function chance(e,previous=[],teams=null){
 const f=(id,variant='')=>({id,label:variant||familyLabels[id]});
 if(!e)return f(null);
 const side=sideOf(e), prefer=e.before?.ball?.owner?.[0], origin=e.before?.ball??e.shotTrace?.from,
  range=e.shotTrace?.context?.range??(origin&&side?Math.hypot((origin.x-50)*.68,(side==='home'?origin.y:100-origin.y)*1.05):Infinity);
 const history=[];
 for(const p of previous.slice(-6).reverse()){
  if(!p||Number.isFinite(p.minute)&&Number.isFinite(e.minute)&&e.minute-p.minute>3.2||['goal','half','finish','foul','touchline'].includes(p.type))break;
  if(side&&sideOf(p)&&sideOf(p)!==side&&!p.ballLeg&&p.type!=='rebound')break;
  history.push(p);
 }
 const acts=[e,...history];const has=k=>acts.some(x=>x.action===k||x.setPiece===k||x.type===k);
 if(e.type==='penalty')return f('tiro-libre','Penal');
 if(e.type==='directFree'||e.type==='freeKick')return f('tiro-libre','Tiro libre');
 if(e.type==='corner'||has('corner')||['short','cross'].includes(e.setPiece)&&e.restartReason==='corner')return f('corner',e.setPiece==='short'?'Córner en corto':'Córner al área');
 if(has('rebound')||e.action==='betterWindowAfterRebound71'||e.build44?.motive==='betterWindowAfterRebound71')return f('segunda','Segunda jugada');
 if(has('cutback')||e.build44?.motive==='cutback75')return f('pase-atras');
 if(e.type==='header'||has('cross'))return f('centro-cabeza',e.type==='header'?'Remate de cabeza':'Centro al área');
 if(!origin)return f(null);
 const defenders=Object.entries(e.before?.positions??{}).filter(([id])=>prefer&&id[0]!==prefer);
 const dir=side==='home'?0:100, distance=(p,q)=>Math.hypot((p.x-q.x)*.68,(p.y-q.y)*1.05);
 const active=Object.values(teams??{}).flatMap(t=>t.players??[]);
 const keeperIds=new Set(active.filter(p=>['GK','POR'].includes(p.role)).map(p=>p.id));
 const keepers=defenders.filter(([id])=>keeperIds.has(id));
 const across=defenders.filter(([id,p])=>!keepers.some(x=>x[0]===id)&&distance(origin,p)<13&&(side==='home'?p.y<origin.y+2:p.y>origin.y-2));
 if(keepers.length===1&&range<14&&defenders.length>0&&!keepers.some(([,p])=>Math.abs(p.x-50)<10&&Math.abs(p.y-dir)<10)&&!across.length)return f('porteria');
 if(range<=20&&keepers.length===1&&across.length===0&&Math.abs(keepers[0][1].x-50)<19&&Math.abs(keepers[0][1].y-dir)<20)return f('mano');
 if(range>=25&&attempts.includes(e.type))return f('distancia',range>=34?'Remate desde muy lejos':'Remate exterior');
 if(acts.some(x=>['recovery','interception','tackle'].includes(x.type))||e.build44?.motive==='counter')return f('contra');
 if(has('through'))return f('filtrado');
 if(history.length>=2&&history[0].target===history[1].actor&&history[0].actor===history[1].target)return f('pared');
 if(attempts.includes(e.type)){const t=e.shotTrace?.technique;if(t==='chip')return f('vaselina');if(t==='cross')return f('cruzado');if(t==='driven')return f('potencia');if(t==='placed')return f('colocado');if(t==='high')return f('frontal');}
 if(has('dribble')||(e.type==='carry'&&e.carry55?.contact))return f('desborde');
 return f(null);
}
function choice(e,span,history=[],teams=null){
 if(!e||e.type==='half'||e.type==='finish')return {detail:false,next:0};
 const side=e.before?.ball?.owner?.[0],after=e.after?.ball, y=e.before?.ball?.y;
 const enters=side&&after?.owner?.startsWith(side)&&(side==='h'?after.y<22&&y>=24:after.y>78&&y<=76)&&Math.abs(after.y-y)>6;
 const builds=!!(e.passFlight&&['cross','cutback','through'].includes(e.action)&&(side==='h'?after?.y<25:after?.y>75));
 const setPiece=e.type==='restart'&&['cross','short'].includes(e.setPiece??e.action);
 const individual=e.type==='carry'&&e.action==='dribble'&&e.carry55?.kind==='dribblePressured';
 const opening=builds||setPiece||enters;
 // Decide from geometry, actual action and prior public play. Never consult the shot verdict.
 const strike=['strike','redirect'].includes(e.ballLeg)||attempts.includes(e.type)||['goal','post','shotBlock','save'].includes(e.type);
 // One uninterrupted highlight: no countdown in the middle of a possession.
 const turnover=!!(side&&after?.owner&&after.owner[0]!==side);
 const closed=finish.includes(e.type)||turnover||e.type==='restart';
 const detail=!!(strike||opening||span>0||e.discipline==='red'||e.injury||e.type==='injuryExit');
 const pattern=detail?chance(e,history,teams):null;
 return {detail,next:closed&&!opening?0:detail?1:0,strike,family:detail?pattern.id:null,label:detail?pattern.label:''};
}
const visualRate=()=>1;
function timing(e,detail,reduced=false){
 if(!e)return {duration:0,hold:18};
 if(!detail){if(e.type==='half'||e.type==='finish')return {duration:0,hold:120};const a=e.before?.ball,b=e.after?.ball,m=a&&b?Math.hypot((a.x-b.x)*.68,(a.y-b.y)*1.05):8;if(m<.4&&['hold','adjust','scoutShift','coachShift'].includes(e.type))return {duration:70,hold:0};return {duration:Math.round(Math.max(170,Math.min(340,(145+m*6.2)*(reduced?.78:1)))),hold:0};}
 if(e.type==='goal')return {duration:320,hold:120}; // R14.8
 if(e.discipline==='red'||e.injury||e.type==='injuryExit')return {duration:1580,hold:200};
 const a=e.before?.ball,b=e.after?.ball;
 if(!a||!b)return {duration:640,hold:0};
 const m=Math.hypot((a.x-b.x)*.68,(a.y-b.y)*1.05);
 if(m<.4&&['hold','adjust','scoutShift','coachShift'].includes(e.type))return {duration:90,hold:0};
 const sec=e.ballLeg==='redirect'?.46:e.type==='header'&&e.auditPhase60?.run?1:e.ballLeg==='strike'?Math.max(.32,Math.min(.99,.15+m/(e.shotTrace?.technique==='chip'?23:36))):['carry','dribble','duel'].includes(e.type)?Math.max(.49,Math.min(1.04,m/12+.24)):['pass','long','cross','through'].includes(e.type)?Math.max(.32,Math.min(1.23,.16+m/30)):Math.max(.53,Math.min(1.25,.25+m/23));
 return {duration:Math.round(sec*(reduced?740:920)),hold:0};
}
const performanceSamples=[];const timingEnabled=typeof location!=='undefined'&&new URLSearchParams(location.search).has('rendimiento');
function perfFrame(dt,type,action,minute,leg){if(timingEnabled&&Number.isFinite(dt)&&dt>0&&dt<2000&&performanceSamples.length<20000)performanceSamples.push({dt,type,action:action??null,minute,leg:leg??null,at:performance.now()});}
function perfReport(){return performanceSamples.map(o=>({...o}));}
// Optional local trace, one row per decision/dispatch, never shown over the pitch.
const traceEnabled=typeof location!=='undefined'&&new URLSearchParams(location.search).has('auditoria');
const playbackSamples=[];
function tracePlayback(stage,event,meta={}){
 if(!traceEnabled||!event||playbackSamples.length>=20000)return;
 playbackSamples.push({stage,type:event.type,minute:event.minute,added:event.added??0,actor:event.actor??null,leg:event.ballLeg??null,...meta,at:performance.now()});
}
function playbackReport(){return playbackSamples.map(x=>({...x}));}

const statCache=new WeakMap();
function stats(m){
 let cached=statCache.get(m.events);
 if(cached&&cached.index>m.events.length)cached=null;
 const ret=cached?.ret??{home:{time:0,shots:0,target:0,offTarget:0,passes:0,fouls:0,corners:0},away:{time:0,shots:0,target:0,offTarget:0,passes:0,fouls:0,corners:0}};
 for(let k=cached?.index??0;k<m.events.length;k++){
  const e=m.events[k], actor=e.before?.ball?.owner?.[0];
  if(actor==='h'||actor==='a')ret[actor==='h'?'home':'away'].time++;
  const side=e.side;if(!ret[side])continue;
  const ownSide=e.actor?.[0]==='h'?'home':e.actor?.[0]==='a'?'away':side;
  if(e.type==='foul')ret[ownSide].fouls++;
  if(e.type==='corner')ret[side].corners++;
  if(['pass','long'].includes(e.type)&&e.after?.ball?.owner?.[0]===e.actor?.[0]&&e.after.ball.owner!==e.actor)ret[ownSide].passes++;
  if(attempts.includes(e.type)||(e.ballLeg==='strike'&&!attempts.includes(e.type))){ret[side].shots++;const v=e.shotTrace?.verdict??e.shotTrace?.outcome;if(['goal','save','catch','parry','tip'].includes(v)||['save','catch','parry','tip'].includes(e.shotTrace?.contact?.kind)||e.type==='goal'||e.type==='save')ret[side].target++;else ret[side].offTarget++;}
  // Terminal goals or saves lacking a separate shot event.
  if(['goal','save'].includes(e.type)&&!e.ballLeg&&!attempts.includes(m.events[k-1]?.type)&&!m.events[k-1]?.ballLeg&&!e.shotTrace){ret[side].shots++;ret[side].target++;}
 }
 statCache.set(m.events,{index:m.events.length,ret});
 return ret;
}
const labels={goal:'Gol',save:'Atajada',post:'Al poste',shotBlock:'Bloqueo',out:'Fuera',corner:'Tiro de esquina',foul:'Falta',substitution:'Sustitución',half:'Medio tiempo',finish:'Final',yellow:'Amarilla',red:'Expulsión',shot:'Remate',header:'Cabezazo',directFree:'Tiro libre',penalty:'Penal'};
const liveCache=new WeakMap();
function bulletin(e,teams){
 if(!e)return null;
 const player=id=>teams.flatMap(t=>t.players).find(p=>p.id===id)?.name;
 const actor=player(e.actor),side=teams.find(t=>t.players.some(p=>p.id===e.actor))??teams.find(t=>t.side===e.side);
 const verdict=e.shotTrace?.verdict;
 // Terminal events only: never disclose a future outcome during a strike.
 if(e.type==='out'&&verdict==='out'&&actor)return {title:'Remate desviado de '+actor,kind:'Remate fuera',side:side?.clubId};
 if(e.type==='save'&&e.ballLeg!=='strike')return {title:player(e.shotTrace?.contact?.id)?'Atajada de '+player(e.shotTrace?.contact?.id):'El portero detiene el remate',kind:'Atajada',side:teams.find(t=>t.players.some(p=>p.id===e.shotTrace?.contact?.id))?.clubId};
 if(e.type==='corner')return {title:'Tiro de esquina'+(side?' · '+side.name:''),kind:'Córner',side:side?.clubId};
 if(e.discipline==='yellow'||e.discipline==='red')return {title:(e.discipline==='red'?'Expulsión':'Tarjeta amarilla')+(actor?' · '+actor:''),kind:'Disciplina',side:side?.clubId};
 if(e.type==='foul')return {title:'Falta'+(actor?' de '+actor:''),kind:'Falta',side:side?.clubId};
 if(e.type==='substitution')return {title:'Sustitución'+(side?' · '+side.name:''),kind:'Banquillo',side:side?.clubId};
 if(e.type==='injury'||e.type==='injuryExit'||e.injury)return {title:'Atención médica'+(actor?' · '+actor:''),kind:'Lesión',side:side?.clubId};
 return null;
}
const formatMinute=e=>String(e?.minute??0)+(e?.added>0?'+'+e.added:'')+'′';
function updateFlow(host,panel,m,teams,f,phase,paused=false){
 let c=liveCache.get(host);
 if(!c||c.fixture!==f.id||m.events.length<c.index){c={fixture:f.id,index:m.events.length,last:-Infinity,toast:null,until:0};liveCache.set(host,c);}
 const now=performance.now();
 if(!phase){c.index=m.events.length;c.toast=null;panel.classList.remove('has-bulletin');return;}
 let newest;
 for(let i=c.index;i<m.events.length;i++){const e=m.events[i],b=bulletin(e,teams);if(b)newest={...b,minute:formatMinute(e)};}
 c.index=m.events.length;
 if(newest&&now-c.last>2400){c.toast=newest;c.last=now;c.until=now+3400;}
 if(c.toast&&now>c.until)c.toast=null;
 const b=c.toast;
 const minute=formatMinute(m.events.at(-1)??{minute:Math.floor(m.minute??0)});
 const owner=m.ball?.owner?teams.find(t=>t.players.some(p=>p.id===m.ball.owner)):null;
 const flowLine=()=>{
  const recent=m.events.slice(-6), lastEv=recent.at(-1), tName=owner?.name||teams[0]?.name||'El equipo';
  const oppName=(teams.find(t=>t!==owner)||teams[1])?.name||'el rival';
  const minNum=Math.floor(lastEv?.minute??m.minute??0), slot=Math.floor((m.events.length+minNum)/2);
  const has=tp=>recent.some(x=>x.type===tp||x.ballLeg===tp);
  const pool=has('shotBlock')?[
   'Ocasión bloqueada en el área · '+tName+' insiste',
   'La zaga de '+oppName+' cierra el disparo y despeja'
  ]:has('save')?[
   'El portero sostiene a '+oppName+' tras un aviso serio',
   'Tensión en el área: '+tName+' merodea el gol'
  ]:has('corner')?[
   'Balón parado en juego · '+tName+' carga el área',
   'Córner y segunda jugada cerca del área chica'
  ]:has('foul')?[
   'Falta táctica en la medular para frenar la contra',
   'Partido trabado: duelos físicos en el medio campo'
  ]:has('strike')||has('shot')||has('out')?[
   tName+' prueba desde la frontal buscando sorprender',
   'Aviso lejano de '+tName+' que activa a la grada'
  ]:has('recovery')||has('interception')||has('tackle')?[
   'Recuperación alta de '+tName+' · salida rápida',
   'Presión intensa: '+tName+' roba y acelera por fuera'
  ]:minNum>=80?[
   'Tramo final eléctrico: '+tName+' empuja con todo',
   'Nervios en los últimos minutos · '+tName+' busca el hueco',
   'El reloj aprieta y '+tName+' adelanta líneas'
  ]:[
   tName+' domina por banda buscando centro al área',
   'Presión alta de '+tName+' sobre la salida de '+oppName,
   'Duelo táctico en el mediocampo · '+tName+' marca el ritmo',
   tName+' circula rápido para romper el bloque rival',
   'Transición vertical de '+tName+' ante el repliegue de '+oppName,
   'Intercambio intenso de posesiones y segundas jugadas'
  ];
  let pick=pool[slot%pool.length];
  if(pick===c.lastFlow&&pool.length>1)pick=pool[(slot+1)%pool.length];
  c.lastFlow=pick;
  return esc(pick);
 };
 const isDone=!!m?.done;
 const hn1514=teams.find(t=>t.clubId===f.home)?.name??f.home,an1514=teams.find(t=>t.clubId===f.away)?.name??f.away,flip1514=f.away===m.teams.home.clubId,sh1514=flip1514?m.score.away:m.score.home,sa1514=flip1514?m.score.home:m.score.away;
 const isPrep1514=host.dataset.prep1514==='true';
 const customKind1541=host.dataset.custom154Kind||'';
 const isCustom1541=!!customKind1541;
 const exitBtn1514=isDone?'<button type="button" class="ct1514-overlay-exit" data-live42="'+(isPrep1514?'finishprep1514':isCustom1541?'quickhome152':'close1514')+'">'+(isPrep1514?'Terminar preparación · Volver a la sede →':isCustom1541?(customKind1541==='worldcup'?'← Volver al Mundial':'← Volver a la copa'):'Finalizar y ver resumen →')+'</button>':'';
 const message=isDone?'¡Silbatazo final! '+esc(hn1514)+' '+sh1514+'–'+sa1514+' '+esc(an1514):paused?'Partido detenido':b?esc(b.minute)+' · '+esc(b.title):flowLine();
 const html='<span class="est-flow-label"><i></i> <span class="est-flow-status">'+(isDone?'FINAL':paused?'EN PAUSA':'EN JUEGO')+'</span></span><strong class="est-minute">'+(isDone?'90′':esc(minute))+'</strong><span class="est-flow-message">'+message+'</span>'+exitBtn1514;
 if(panel.dataset.content!==html){panel.dataset.content=html;panel.innerHTML=html;}
 panel.classList.toggle('has-bulletin',!!b);
 panel.style.setProperty('--bulletin',b?colorFor(b.side):'#a8e5c5');
}
function live(host,s,r,m,view,ctx={}){
 if(!m||!r.focus)return;
 const f=r.focus.f, teams=Object.values(m.teams), team=(key)=>teams.find(t=>t.clubId===f[key]), a=team('home'),b=team('away'),flip=a!==m.teams.home;
 const v=m.league.venue44,club=cat(f.home);
 if(host.dataset.estHomeClub!==f.home){host.dataset.estHomeClub=f.home;host.style.setProperty('--team-home',colorFor(f.home));host.style.setProperty('--team-home-ui',colorUIFor(f.home));}
 if(host.dataset.estAwayClub!==f.away){host.dataset.estAwayClub=f.away;host.style.setProperty('--team-away',colorFor(f.away));host.style.setProperty('--team-away-ui',colorUIFor(f.away));}
 
 if(!host.classList.contains('est-live')){
  host.classList.add('est-live');
  for(const [key,id] of [['home',f.home],['away',f.away]]){
   const tag=host.querySelector('#cmp42-'+key),badge=tag?.parentElement.querySelector('.score64-crest');
    const customBadge154=r?.custom154?.badges?.[id];
    if(badge)badge.innerHTML=customBadge154||crest(id);
    else if(customBadge154&&tag?.parentElement)tag.parentElement.insertAdjacentHTML('afterbegin','<span class="score64-crest" aria-hidden="true">'+customBadge154+'</span>');
  }
  const score=host.querySelector('.cmp42-score'),field=host.querySelector('.cmp42-pitch');
  const stamp=document.createElement('header');stamp.className='est-stamp';score.before(stamp);
  const en=document.documentElement.lang.startsWith('en'), league=f.tournamentId??r.tournamentId;
  const mapped={'national-cup':['Copa Nacional','National Cup'],'league-cup':['Copa de Liga','League Cup'],'super-cup':['Supercopa','Super Cup'],'world-cup':['Mundial de Selecciones','World Cup'],'europe-a':['Copa de Campeones de Europa','European Champions Cup'],'europe-b':['Copa de Europa','European Cup'],'europe-c':['Copa de Conferencias','Conference Cup'],'north-champions':['Copa de Campeones de Norteamérica','North American Champions Cup'],'north-crossborder':['Copa de Fronteras','Cross-border Cup'],'second':['Segunda división','Second Division']};
  const group=mapped[league]?.[+en]??(s.profile==='mx'?((s.community05?'Liga Mexicana':en?'Mexican league':'Liga mexicana')+' · '+(String(league).includes('clausura')?'Clausura':'Apertura')):(en?'English first division':'Primera División inglesa'));
  const round=f.stage==='cup-final'?' · Final':f.stage==='cup-preliminary'?(en?' · Preliminary':' · Preliminar'):' · '+(f.stage==='cup-knockout'?(en?'Round ':'Ronda '):'J')+(f.round??'');
  stamp.innerHTML='<div class="est-context"><span class="est-mark">CT</span><span><small>'+esc(DT146.derby(f.home,f.away)||'DESDE LA BANDA')+'</small><b>'+esc(group+round)+'</b></span></div><div class="est-venue"><b>'+esc(club?.stadium??v?.stadium??'Estadio')+'</b><small>'+esc([Number.isFinite(v?.attendance)?(en?'Simulated attendance: ':'Asistencia simulada: ')+v.attendance.toLocaleString(en?'en-GB':'es-MX'):'Asistencia no registrada',v?.neutral?'Campo neutral':'Local · '+a?.name].filter(Boolean).join(' · '))+'</small></div><button type="button" class="est-sound match27-sound" data-live42="sound27" aria-label="Activar sonido" aria-pressed="false">♪</button>';
  const seed=Array.from(String(f.id)+f.date+f.home).reduce((h,c)=>(31*h+c.charCodeAt(0))>>>0,7);
  const wx=['☀ Despejado','☁ Nublado','☂ Llovizna','◒ Parcialmente nublado','☀ Soleado'][seed%5];
  const gate=[v?.attendance,v?.capacity].filter(n=>Number.isFinite(n)&&n>0).map(n=>n.toLocaleString('es-MX')).join(' / ');
  stamp.querySelector('.est-venue small').textContent=wx+' · '+(14+seed%16)+' °C  •  '+(gate?'Aforo '+gate:'Aforo sin registrar')+' · Simulado';
  const bars=document.createElement('section');bars.className='est-counts';bars.style.setProperty('--team-home',colorFor(f.home));bars.style.setProperty('--team-away',colorFor(f.away));bars.style.setProperty('--team-home-ui',colorUIFor(f.home));bars.style.setProperty('--team-away-ui',colorUIFor(f.away));bars.setAttribute('aria-label','Estadísticas en directo');score.after(bars);
  const pulse=document.createElement('section');pulse.className='ct-r7-pulse';field.after(pulse);
  pulse.innerHTML='<div class="ct-r7-vitals"></div><div class="ct-r7-direction" data-open="0"><button type="button" class="ct153-dir-trigger" data-ct153-action="toggle-direction" aria-expanded="false"><small>Dirección de juego</small><b class="ct-r7-direction-label">Equilibrado</b></button><div class="ct-r7-options" hidden><header><span>Dirección de juego</span><button type="button" class="ct153-dir-close" data-ct153-action="close-direction" aria-label="Cerrar">✕</button></header>'+Object.entries({balanced:['Equilibrado','Sin ajustes adicionales'],press:['Presión alta','Buscar la recuperación arriba; abre espacio y exige más esfuerzo'],defend:['Bloque defensivo','Cerrar espacios y ceder iniciativa'],space:['Abrir espacios','Atacar con más amplitud y aceptar más exposición'],wings:['Jugar por bandas','Orientar la construcción hacia los costados']}).map(([k,[a,b]])=>'<button type="button" data-seg44="directionR7" data-value44="'+k+'" aria-pressed="'+(k==='balanced')+'"><b>'+a+'</b><small>'+b+'</small><small class="rates143">'+plans143[k].slice(0,3).map((v,i)=>['A favor','En contra','Desgaste'][i]+' '+(v>1?'+':'')+Math.round((v-1)*100)+'%').join(' · ')+'</small></button>').join('')+'</div></div>';

  stamp.insertAdjacentHTML('beforeend','<button type="button" class="est-bench" data-live42="bench68">Sustituciones</button>');
  const pane=document.createElement('aside');pane.className='est-sidebar';pane.innerHTML='<header><span class="est-led"></span><b>Datos del partido</b><small>EN DIRECTO</small></header><div class="est-tabs" role="group" aria-label="Información en directo"><button data-tab="cifras" aria-pressed="true">Cifras</button><button data-tab="banca" aria-pressed="false">Físico</button></div><section data-panel="cifras"></section><section data-panel="banca" hidden></section>';
  const tip=document.createElement('aside');tip.className='coach144';tip.setAttribute('role','status');tip.setAttribute('aria-atomic','true');
  tip.innerHTML='<b>◆ Asistente</b><span></span>';pulse.after(tip);tip.after(pane);
  const dock=host.querySelector('.match27-dock');if(dock){tip.after(dock);dock.querySelector('.match27-speeds').title='Velocidad entre jugadas';}
  const sheet=field.querySelector('#u43-player');if(sheet)host.append(sheet);
  pane.querySelector('.est-tabs').onclick=e=>{const tab=e.target.closest('[data-tab]');if(!tab)return;for(const x of pane.querySelectorAll('[data-tab]'))x.setAttribute('aria-pressed',x===tab);for(const x of pane.querySelectorAll('[data-panel]'))x.hidden=x.dataset.panel!==tab.dataset.tab;pane.__ctRead?.(tab.dataset.tab);};
  if(!field.querySelector('.est-live-screen'))field.insertAdjacentHTML('beforeend','<div class="est-live-screen" role="status" aria-live="polite"></div>');
 }
 const left=flip?'away':'home',right=flip?'home':'away',data=stats(m),ha=data[left],aw=data[right];
 const possession=ha.time+aw.time>=6?Math.round(100*ha.time/(ha.time+aw.time)):null;
 const energy=t=>Math.round(t.xi.reduce((z,id)=>z+(Number.isFinite(m.condition[id])?m.condition[id]:94),0)/Math.max(1,t.xi.length));
 const bars=host.querySelector('.est-counts');
 const domOf=(x,y)=>x===y?'even':x>y?'home':'away';
 const offH=ha.offTarget??Math.max(0,ha.shots-ha.target), offA=aw.offTarget??Math.max(0,aw.shots-aw.target);
 const statsHTML=[
  ['Posesión',possession===null?'—':possession+'%',possession===null?'—':(100-possession)+'%',possession??50,possession===null?'even':domOf(possession,100-possession)],
  ['Remates',ha.shots,aw.shots,(ha.shots+aw.shots?100*ha.shots/(ha.shots+aw.shots):50),domOf(ha.shots,aw.shots)],
  ['A puerta',ha.target,aw.target,(ha.target+aw.target?100*ha.target/(ha.target+aw.target):50),domOf(ha.target,aw.target)],
  ['Fuera',offH,offA,(offH+offA?100*offH/(offH+offA):50),domOf(offH,offA)]
 ].map(([key,x,y,balance,dom])=>'<article data-dom="'+dom+'"><small>'+key+'</small><div><b>'+x+'</b><b>'+y+'</b></div><i style="--balance:'+balance.toFixed(1)+'%"></i></article>').join('');
 if(bars.__ctHTML!==statsHTML){bars.__ctHTML=statsHTML;bars.innerHTML=statsHTML;}
 const report=host.querySelector('.est-sidebar'), name=(id)=>m.teams[id?.[0]==='a'?'away':'home']?.players.find(p=>p.id===id)?.name??teams.find(t=>t.players.some(p=>p.id===id))?.players.find(p=>p.id===id)?.name;
 const setHTML=(el,html)=>{if(el&&el.__ctHTML!==html){el.__ctHTML=html;el.innerHTML=html;}};
 // A hidden tab never forces HTML generation or layout. Selecting one draws
 // immediately from the latest public snapshot, even when the game is paused.
 const read=(mode)=>{
  let markup='';
  if(mode==='cifras')markup=comparison(m,left,right)+(m.league.qualityR8?impactHTML(m,[a,b]):'');
  else if(mode==='relato'){
   const rows=[];
   if(report.__ctNarrationFixture!==f.id){report.__ctNarrationFixture=f.id;report.__ctNarration=new WeakMap();}
   for(let i=m.events.length-1;i>=0&&rows.length<8;i--){
    const e=m.events[i];
    const offset=String(f.id).split('').reduce((h,c)=>(h*7+c.charCodeAt(0))%11,0),beats=[9+offset,36-offset,53+offset,84-offset],beat=beats.findIndex(n=>e.minute>=n&&(m.events[i-1]?.minute??0)<n);
    if(beat>=0&&e.type!=='goal'){
     const line=offset%2?['La ola comienza detrás de la portería y atraviesa las dos tribunas.','El sector visitante no se calla. Se oye el nombre de '+(b?.name||'su equipo')+' por encima de los altavoces.','Vuelven los tambores. La cabecera local marca el ritmo con las palmas.','La afición de '+(a?.name||'casa')+' pide un último esfuerzo desde la tribuna.'][beat]:['La ola recorre la cabecera y ya llega a la tribuna lateral.','Desde el fondo se escucha a la gente de '+(b?.name||'la visita')+'. Hasta aquí llegan sus bombos.','Bufandas en alto. La porra de '+(a?.name||'casa')+' arranca el segundo tiempo cantando.','El estadio se pone de pie. Cada recuperación se festeja como un gol.'][beat];
     rows.push('<article class="est-log amb144"><time>'+formatMinute(e)+'</time><div><small>♫ Desde la tribuna</small><b>'+esc(line)+'</b></div></article>');
    }
    if(!(labels[e.type]||e.discipline||e.injury||(m.league.qualityR8&&e.carry55?.kind==='duel')))continue;
    let row=report.__ctNarration.get(e);
    if(!row||row.index!==i){row={index:i,html:'<article class="est-log '+(e.type==='goal'?'is-goal':'')+'"><time>'+formatMinute(e)+'</time><div><small class="ct-speaker">'+esc(i%3===1?'Mateo · Análisis':'Lucía · Narración')+'</small><b>'+esc(incidentText145(e,m)||comment(e,teams,i,m.events.slice(0,i+1)))+'</b></div></article>'};report.__ctNarration.set(e,row);}
    rows.push(row.html);
   }
   markup=rows.join('')||'<p>El partido está por comenzar.</p>';
  }else if(mode==='banca'){
   const physical=teams.find(t=>t.clubId===s.clubId),core=physical?.xi.slice().sort((i,j)=>m.condition[i]-m.condition[j]).slice(0,4)??[];
   markup='<h3>Condición del equipo</h3>'+core.map(id=>'<div class="est-fit"><span>'+esc(name(id))+'</span><b>'+Math.round(m.condition[id])+'%</b></div>').join('');
  }else return;
  setHTML(report.querySelector('[data-panel='+mode+']'),markup);
 };
 report.__ctRead=read;read(report.querySelector('[data-tab][aria-pressed="true"]')?.dataset.tab??'relato');
 const managedId154=r?.custom154?.userTeamId||s.clubId;
  const chosenTeam=teams.find(t=>t.clubId===managedId154)??teams.find(t=>t.clubId===s.clubId)??(r?.custom154?(a??teams[0]):undefined);
 const tip=host.querySelector('.coach144 span'), card=host.querySelector('#assistant27-live .assistant27-card');
 if(tip){
  const alert=card?.querySelector('p')?.textContent?.trim();
  const own=chosenTeam===a?ha:aw,opp=chosenTeam===a?aw:ha;
  const note=alert?[card.querySelector('small')?.textContent,alert].filter(Boolean).join(' · '):ctx.assistant?.trim();
  if(note)tip.dataset.last=note;
  const msg=tip.dataset.last||(opp.target>=2?'Ya nos han tirado '+opp.target+' veces a puerta. Cierra los espacios entre líneas.':own.shots>=3&&!own.target?'Sin tiros a puerta en '+own.shots+' intentos. Busca un pase más antes de definir.':'Vigila la espalda de los laterales cuando perdamos el balón.');
  if(tip.textContent!==msg)tip.textContent=msg;
 }
 const vitals=host.querySelector('.ct-r7-vitals'),direction=host.querySelector('.ct-r7-direction');
 if(vitals){
  const vs=[['Físico',chosenTeam?energy(chosenTeam):null],['Afición',s.world40?.finance78?.clubs?.[s.clubId]?.fans],['Directiva',s.world40?.club79?.clubs?.[s.clubId]?.board?.trusted]];
  if(vitals.children.length!==vs.length){vitals.innerHTML=vs.map(([label])=>'<article><small>'+label+'</small><b>—</b><i></i></article>').join('');}
   vs.forEach(([label,value],idx)=>{const art=vitals.children[idx];if(!art)return;const v=Number.isFinite(value)?Math.round(value):null;const sig=v===null?'#a5c6ef':v>=70?'#38ff9c':v>=50?'#ffdf4a':'#ff507e';if(art.style.getPropertyValue('--signal')!==sig)art.style.setProperty('--signal',sig);const b=art.querySelector('b');const txt=String(v??'—');if(b&&b.textContent!==txt)b.textContent=txt;const bar=art.querySelector('i');const lv=(v??0)+'%';if(bar&&bar.style.getPropertyValue('--level')!==lv)bar.style.setProperty('--level',lv);});
  const active=m.league.directionR7?.id??'balanced';
  if(direction.dataset.activeDirection!==active){direction.dataset.activeDirection=active;
   for(const btn of direction.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.value44===active));
   direction.querySelector('.ct-r7-direction-label').textContent=direction.querySelector('[aria-pressed=true] b')?.textContent??'Equilibrado';
  }
 }
 const bench=host.querySelector('.est-bench'),native=host.querySelector('.bench68-entry');if(bench){
  const disabled=!native||native.hidden;if(bench.disabled!==disabled)bench.disabled=disabled;
  const title='Alineación';
  if(bench.textContent!==title)bench.textContent=title;
 }
 const order=(r.focus?.m??m).league.instruction145,button=host.querySelector('.match27-main [data-live42=orders145]');
 if(button){const label=order?orderNames145[order.id]+' · '+Math.min(15,Math.max(0,Math.ceil(order.until-(r.focus?.m??m).minute-1e-7)))+'′':'Instrucciones';if(button.textContent!==label)button.textContent=label;button.dataset.on=String(!!order);}
 const panel=host.querySelector('.est-live-screen'),phase=host.dataset.flow70==='true';
 updateFlow(host,panel,m,teams,f,phase,!!ctx.paused);
 const phaseBadge=host.querySelector('#mode70');if(phaseBadge&&host.dataset.flow70==='false'&&host.dataset.estChance&&!m.done){const text=familyLabels[host.dataset.estChance]||'Jugada destacada';if(phaseBadge.textContent!==text)phaseBadge.textContent=text;}
 const goal=host.querySelector('.match27-goal'),goalSide=host.dataset.estGoal;
 if(goal&&!goal.hidden&&goalSide&&goal.dataset.celebration!==host.dataset.estGoalIndex){
  const e=m.events[Number(host.dataset.estGoalIndex)-1];if(e?.type==='goal'){
   const scorer=name(e.actor),cid=goalSide==='home'?f.home:f.away,sc=(flip?m.score.away:m.score.home)+'–'+(flip?m.score.home:m.score.away);
   goal.dataset.celebration=host.dataset.estGoalIndex;celebrate(host,e,teams);
   goal.dataset.style145=e.shotTrace?.technique==='chip'?'chip':m.events.at(-2)?.type==='header'?'header':e.minute>75?'late':'drive';
   goal.innerHTML='<span class="est-goal-burst">'+crest(cid)+'<span><small>'+esc(formatMinute(e))+' · '+esc(cat(cid)?.name??'')+'</small><strong>¡GOOOL!</strong><b>'+esc(scorer??'')+'</b></span><em>'+esc(sc)+'</em></span>';
  }
 }
 const pause=String(!!ctx.paused);if(host.dataset.estPaused!==pause)host.dataset.estPaused=pause;
}
function playerImpact(m,team){
 const data=new Map(team.players.map(p=>[p.id,{p,shots:0,goals:0,passes:0,duels:0,saves:0}]));
 for(const e of m.events){
  const r=data.get(e.actor),winner=data.get(e.carry55?.victor);
  if(r){
   if(e.ballLeg==='strike')r.shots++;
   if(e.type==='goal')r.goals++;
   if(e.type==='pass'&&e.after?.ball?.owner!==e.actor&&e.after?.ball?.owner?.[0]===e.actor[0])r.passes++;
  }
  if(winner&&e.carry55?.kind==='duel')winner.duels++;
  if(e.type==='save'&&e.ballLeg!=='strike'){const keeper=data.get(e.shotTrace?.contact?.id??e.actor);if(keeper)keeper.saves++;}
 }
 return [...data.values()].filter(x=>x.shots+x.goals+x.passes+x.duels+x.saves>0)
 .sort((a,b)=>(b.goals*5+b.saves*3+b.duels*2+b.shots+b.passes*.5)-(a.goals*5+a.saves*3+a.duels*2+a.shots+a.passes*.5)).slice(0,5);
}
const lineOf=r=>r==='GK'?'gk':/^(CB|RB|LB|RWB|LWB)$/.test(String(r||''))?'def':/^(DM|CM|AM|RM|LM)$/.test(String(r||''))?'mid':'att';
function specialtyLineR10(m,p){
 if(!m.league.specializationR10)return '';
 const a=globalThis.Comunidad05.especialidadR10(m,p);
 const metrics=p.role==='GK'?[['Reflejos',a.reflexes],['Seguridad',a.handling]]:lineOf(p.role)==='def'?[['Marcaje',a.marking],['Fuerza',a.strength]]:lineOf(p.role)==='mid'?[['Visión',a.vision],['Control',a.control],['Pase',a.passing]]:[['Definición',a.finishing],['Colocación',a.placement],['Compostura',a.composure],['Potencia',a.power]];
 return '<small class="ct-r10-skills" title="Atributos de juego; especialidades estimadas">'+metrics.map(([name,value])=>esc(name)+' '+Math.round(value)).join(' · ')+'</small>';
}
function impactHTML(m,teams){
 return '<section class="ct-r8-impact"><h3>Protagonistas del partido</h3><p>Acciones registradas, no valoraciones inventadas.</p>'+teams.map(t=>'<h4 style="--team:'+esc(t.color)+'">'+esc(t.name)+'</h4>'+playerImpact(m,t).map(({p,shots,goals,passes,duels,saves})=>'<article><strong>'+esc(p.name)+'</strong>'+(m.league.personalityR9?'<small class="ct-r9-profile" title="Tendencia de juego estimada; no característica biográfica verificada">'+esc((m.league.identityR11?globalThis.Comunidad05.perfilR11(p):globalThis.Comunidad05.perfilR9(p)).label)+'</small>':'')+'<small>'+esc(p.role==='GK'?'Portería '+p.attrs.keeping:lineOf(p.role)==='def'?'Defensa '+p.attrs.defence:lineOf(p.role)==='mid'?'Pase '+p.attrs.passing:'Definición '+p.attrs.finishing)+'</small>'+specialtyLineR10(m,p)+'<small>'+[shots?goals+' goles / '+shots+' remates':goals?goals+' gol(es)':null,passes?passes+' pases completos':null,duels?duels+' duelos ganados':null,saves?saves+' atajadas':null].filter(Boolean).join(' · ')+'</small></article>').join('')).join('')+'</section>';
}
function comparison(m,left='home',right='away'){
 const d=stats(m),a=d[left],b=d[right],t=a.time+b.time;
 const share=t>=6?Math.round(100*a.time/t):null;
 const offA=a.offTarget??Math.max(0,a.shots-a.target), offB=b.offTarget??Math.max(0,b.shots-b.target);
 const hId=m.teams[left].clubId, aId=m.teams[right].clubId;
 return '<div class="ct-comparison" style="--team-home:'+colorFor(hId)+';--team-away:'+colorFor(aId)+';--team-home-ui:'+colorUIFor(hId)+';--team-away-ui:'+colorUIFor(aId)+'">'+
 [['Posesión',share,share===null?null:100-share,'%'],['Remates',a.shots,b.shots,''],['A puerta',a.target,b.target,''],['Disparos fuera',offA,offB,''],['Córneres',a.corners,b.corners,''],['Pases',a.passes,b.passes,''],['Faltas',a.fouls,b.fouls,'']].map(([label,x,y,u])=>{
  const has=x!==null&&y!==null&&(x+y)>0;
  const split=has?(100*x/(x+y)):50;
  const dom=!has||x===y?'even':x>y?'home':'away';
  return '<div class="ct-stat" data-dom="'+dom+'"><div><b>'+(x===null?'—':x+u)+'</b><span>'+label+'</span><b>'+(y===null?'—':y+u)+'</b></div><i style="--split:'+split.toFixed(1)+'%;--empty:'+(has?1:0)+'"></i></div>';
 }).join('')+'</div>';
}
function comment(e,teams,i,history=[]){
 const players=teams.flatMap(t=>t.players),name=id=>players.find(p=>p.id===id)?.name;
 const prior=history.slice(0,-1);
 const sentOff151=new Set(prior.filter(x=>x.discipline==='red'&&x.actor).map(x=>x.actor));
 const own=teams.find(t=>t.players.some(p=>p.id===e.actor));
 const safeActor151=e.actor&&sentOff151.has(e.actor)&&e.discipline!=='red'?(own?.players.find(p=>own.xi.includes(p.id)&&!sentOff151.has(p.id))?.id??null):e.actor;
 const n=name(safeActor151)??'El atacante',k=name(e.shotTrace?.contact?.id??e.target)??'El portero', analysis=i%3===1;
 if(e.type==='goal'&&e.side){const goals=prior.filter(x=>x.type==='goal'),a=goals.filter(x=>x.side===e.side).length,b=goals.filter(x=>x.side!==e.side).length;
  if(a+1===b)return '¡'+n+' empata! '+(e.minute>=75?'Queda poco tiempo y el partido vuelve a estar abierto.':'Su equipo vuelve al partido.');
  if(a===b)return '¡'+n+' pone por delante a '+(own?.name??'su equipo')+'! '+(e.minute>=75?'Gol en el tramo final.':'El rival tiene que reaccionar.');
  if(a>b&&a+1-b>=3)return n+' amplía la diferencia a '+(a+1-b)+' goles.';
 }
 if(analysis&&['shot','header'].includes(e.type)&&e.side){const recent=prior.filter(x=>x.minute>=e.minute-12&&x.side===e.side&&x.ballLeg==='strike');if(recent.length>=3)return n+' vuelve a intentarlo. Ya son '+(recent.length+1)+' remates de su equipo en los últimos doce minutos.';}
 if(e.carry55?.kind==='duel'){
  const v=name(e.carry55.victor),rival=name(e.carry55.victor===e.actor?e.carry55.opponent:e.actor);
  if(v&&rival)return e.carry55.victor===e.actor?v+' supera a '+rival+' y conserva el balón.':v+' frena a '+rival+' y recupera.';
 }
 const fam=chance(e,prior,teams)?.id;
 const oppTeam=teams.find(t=>t!==own);
 const phaseTag=e.minute<12?'Arranque intenso: ':e.minute>=85?'¡En el cierre del partido! ':e.minute>=75?'En la recta final, ':'';
 const famTag=fam==='contra'?'en un contragolpe fulminante':fam==='pared'?'tras una pared milimétrica':fam==='centro-cabeza'?'al cazar el centro en el área':fam==='distancia'?'con un zapatazo desde fuera del área':fam==='mano'?'en un mano a mano electrizante':fam==='rebote'?'cazando el rebote en el área chica':fam==='tiro-libre'?'a balón parado':fam==='banda'?'desbordando por la banda':'';
 const variants={
 goal:[
  phaseTag+'¡GOLAZO de '+n+'! '+(famTag?('Define '+famTag+' y hace estallar a '+(own?.name||'la grada')+'.'):('Remate letal para '+(own?.name||'su equipo')+'.')),
  phaseTag+'¡Adentro! '+n+' no perdona'+(famTag?' '+famTag:'')+' y vence a '+k+'.',
  '¡Estalla el estadio! '+n+' firma el gol de '+(own?.name||'su equipo')+(e.added?' en tiempo añadido!':'!')
 ],
 save:[
  '¡Atajadón de '+k+'! Le niega el grito de gol a '+n+(famTag?' '+famTag:'')+'.',
  'Vuela '+k+' bajo los tres palos y salva a '+(oppTeam?.name||'su equipo')+' ante el disparo de '+n+'.',
  '¡Qué reflejos de '+k+'! Desvía el intento peligroso de '+n+' y sostiene el marcador.'
 ],
 post:[
  '¡AL POSTE! '+n+' hace temblar la portería'+(famTag?' '+famTag:'')+' y ahoga el grito de gol.',
  '¡La madera salva a '+(oppTeam?.name||'la visita')+'! El remate de '+n+' se estrella en el palo.',
  '¡Por centímetros! '+n+' sacude el poste cuando '+k+' ya estaba vencido.'
 ],
 out:[
  n+' prueba desde buena posición'+(famTag?' '+famTag:'')+', pero el balón se marcha desviado.',
  '¡Cerca! El intento de '+n+' pasa rozando el arco de '+(oppTeam?.name||'su rival')+'.',
  n+' busca el ángulo con decisión, aunque su disparo no encuentra portería.'
 ],
 shotBlock:[
  '¡Cruce salvador de '+k+'! Se lanza para bloquear el disparo a quemarropa de '+n+'.',
  'Muralla defensiva: '+k+' tapa el remate de '+n+' cuando olía a peligro real.',
  'Se interpone '+k+' en la línea de tiro y apaga la ocasión de '+(own?.name||'su rival')+'.'
 ],
 shot:[
  phaseTag+n+' arma la pierna y dispara'+(famTag?' '+famTag:'')+' buscando sorprender a '+k+'.',
  n+' encuentra espacio y saca un remate lleno de intención hacia el arco rival.',
  '¡Ojo con '+n+'! Se perfila y suelta el latigazo en busca del gol.'
 ],
 header:[
  n+' se eleva por encima de la marca y conecta un cabezazo potente al área.',
  '¡Por arriba! '+n+' gana el duelo aéreo y dirige el testarazo a portería.',
  'Centro medido y cabezazo seco de '+n+' que exige a la defensa rival.'
 ],
 corner:[
  'Tiro de esquina para '+(own?.name||'el ataque')+': suben las torres al área.',
  'Córner peligroso: la grada se levanta esperando el envío al corazón del área.',
  'Nuevo balón parado desde la esquina; oportunidad de oro para romper el partido.'
 ],
 foul:[
  n+' corta el avance con falta táctica y el árbitro detiene el reloj.',
  'Infracción dura de '+n+' en una zona comprometida; el rival gana metros.',
  'Silbatazo del colegiado tras la entrada de '+n+'.'
 ],
 substitution:[
  'Piernas frescas desde el banquillo para '+(own?.name||'el equipo')+': el técnico mueve ficha.',
  'Relevo táctico en '+(own?.name||'el campo')+' buscando cambiar la energía del partido.'
 ],
 half:[
  'Silbatazo de medio tiempo. El vestuario espera ajustes y charla táctica.',
  'Final de la primera mitad: momento de leer el desgaste y corregir detalles.'
 ],
 finish:[
  '¡Silbatazo final! Se baja el telón del encuentro bajo los reflectores.',
  '¡Termina el partido! La tribuna reacciona al marcador definitivo.'
 ],
 penalty:[
  '¡Máxima tensión! '+n+' coloca el balón en el punto penal frente a '+k+'.',
  'Silencio en el estadio: '+n+' toma carrera desde los once metros.'
 ],
 directFree:[
  n+' mide la barrera y prepara un tiro libre directo con mucho veneno.',
  'Balón parado peligroso en los pies de '+n+'; la grada contiene la respiración.'
 ]
 };
 // Explain an actual preceding run of the rematador, not his estimated label.
 if(['shot','header'].includes(e.type)){
  const before=history.slice(0,-1).slice(-5).reverse();let run=null;
  for(const x of before){if(x.side!==e.side||['goal','half','finish','foul','restart','out'].includes(x.type))break;
   run=x.offBall44?.runs?.find(r=>r.id===e.actor&&r.from&&r.to&&Math.hypot(r.to.x-r.from.x,r.to.y-r.from.y)>2.2);
   if(run)break;
  }
  const route={nearPost75:'hacia el primer poste',farPost75:'hacia el segundo poste',diagonal75:'en diagonal',wideSupport75:'hacia la banda',overlap75:'por fuera',secondLine75:'desde segunda línea',wallGive75:'tras entregar el balón'}[run?.kind];
  if(route&&i%3===0)return n+' atacó el espacio '+route+' y '+(e.type==='header'?'conecta un cabezazo peligroso.':'arma el disparo a puerta.');
 }
 if(analysis&&e.type==='shot'&&Number.isFinite(e.shotTrace?.context?.range)){
 const r=e.shotTrace.context.range;return n+' intenta resolver desde '+Math.round(r)+' metros. '+(r>24?'No era una oportunidad sencilla.':r<10?'La cercanía le da margen para definir.':'La colocación puede ser decisiva.');
 }
 if(analysis&&e.type==='half'){const a=history.filter(v=>v.type==='goal'&&v.side==='home').length,b=history.filter(v=>v.type==='goal'&&v.side==='away').length;return a===b?'El partido sigue abierto. El descanso permite ajustar sin perseguir un resultado.':'El equipo que va por detrás tendrá que decidir cuándo asumir riesgos.';}
 if(analysis&&e.type==='out'&&history.slice(-12).filter(v=>v.type==='out').length>=3)return 'Se acumulan las ocasiones desviadas. El marcador no refleja todos los intentos.';
 if(e.discipline==='red')return n+' ve la roja; su equipo queda en inferioridad.';
 if(e.discipline==='yellow')return n+' recibe una amarilla. Tendrá que medir sus entradas.';
 return (variants[e.type]??[labels[e.type]??'Incidencia registrada',labels[e.type]??'Incidencia registrada'])[analysis?1:0];
}

/* ==================== R15.2 · Motor unificado: Psicología, Promesas, Lesiones, Mercado y Banquillo ==================== */
const CT152 = (() => {
  const esc152 = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp152 = (n, a, b) => Math.max(a, Math.min(b, n));
  const ROLES = {
    worldclass:  { label: 'Clase mundial / Estrella', short: 'Estrella',     share: 0.85, minMin: 75, rank: 5, desc: 'Espera ≥85% titularidades y peso estelar' },
    key:         { label: 'Titular indiscutible',     short: 'Indiscutible', share: 0.78, minMin: 68, rank: 4, desc: 'Espera ≥78% de titularidades' },
    starter:     { label: 'Titular',                  short: 'Titular',      share: 0.62, minMin: 52, rank: 3, desc: 'Espera ≥62% de titularidades' },
    rotation:    { label: 'Rotación',                 short: 'Rotación',     share: 0.35, minMin: 24, rank: 2, desc: 'Espera minutos regulares (~35% PJ)' },
    development: { label: 'Joven / Desarrollo',       short: 'Desarrollo',   share: 0.22, minMin: 16, rank: 1, desc: 'Espera minutos formativos o Sub-19' },
    backup:      { label: 'Suplente',                 short: 'Suplente',     share: 0.10, minMin: 8,  rank: 0, desc: 'Acepta rol de respaldo' }
  };
  const ROLE_RANK = { backup: 0, development: 1, rotation: 2, starter: 3, key: 4, worldclass: 5 };
  const INJURY_TYPES = [
    { id: 'contusion',        label: 'Contusión',                severity: 'leve',     min: 3,  max: 6,  zone: 'contacto' },
    { id: 'calambre',         label: 'Fatiga / calambre agudo',  severity: 'leve',     min: 3,  max: 5,  zone: 'muscular' },
    { id: 'sobrecarga',       label: 'Sobrecarga muscular',      severity: 'leve',     min: 6,  max: 11, zone: 'muscular' },
    { id: 'contractura',      label: 'Contractura de gemelo',    severity: 'moderada', min: 8,  max: 14, zone: 'muscular' },
    { id: 'distension',       label: 'Distensión de aductor',    severity: 'moderada', min: 11, max: 19, zone: 'muscular' },
    { id: 'tendinitis',       label: 'Tendinitis rotuliana',     severity: 'moderada', min: 12, max: 22, zone: 'carga' },
    { id: 'esguince_tobillo', label: 'Esguince de tobillo',      severity: 'moderada', min: 14, max: 26, zone: 'contacto' },
    { id: 'esguince_rodilla', label: 'Esguince de rodilla',      severity: 'alta',     min: 21, max: 35, zone: 'contacto' },
    { id: 'desgarro_isquio',  label: 'Desgarro de isquios',      severity: 'alta',     min: 22, max: 38, zone: 'muscular' },
    { id: 'desgarro_gemelo',  label: 'Desgarro de gemelo',       severity: 'alta',     min: 24, max: 40, zone: 'muscular' },
    { id: 'menisco',          label: 'Lesión de menisco',        severity: 'grave',    min: 42, max: 68, zone: 'contacto' },
    { id: 'ligamento',        label: 'Lesión ligamentaria',      severity: 'grave',    min: 65, max: 115, zone: 'contacto' }
  ];
  const STATES = [
    { min: 78, name: 'Motivado',     tone: 'motivated', mod:  0.045, bigMod:  0.065 },
    { min: 65, name: 'Contento',     tone: 'happy',     mod:  0.015, bigMod:  0.025 },
    { min: 50, name: 'Neutral',      tone: 'neutral',   mod:  0.000, bigMod:  0.000 },
    { min: 40, name: 'Inquieto',     tone: 'uneasy',    mod: -0.020, bigMod: -0.030 },
    { min: 28, name: 'Molesto',      tone: 'upset',     mod: -0.055, bigMod: -0.075 },
    { min:  0, name: 'En conflicto', tone: 'conflict',  mod: -0.095, bigMod: -0.125 }
  ];

  function store(s) {
    if (!s?.world40) return null;
    const w = s.world40;
    w.r152 ??= { promises: {}, contracts: {}, psych: {}, transfers: {}, shortlist: [], queuedDeals: [], clubStreak: {}, medicalLog: [] };
    w.r152.promises ??= {};
    w.r152.contracts ??= {};
    w.r152.psych ??= {};
    w.r152.transfers ??= {};
    w.r152.shortlist ??= [];
    w.r152.queuedDeals ??= [];
    w.r152.loans ??= {};
    w.r152.tactics ??= { instructions: {} };
    w.r152.sub19 ??= null;
    w.r152.clubStreak ??= {};
    w.r152.medicalLog ??= [];
    return w.r152;
  }

  function clubOf(w, p) {
    if (!p) return null;
    if (p.clubId !== undefined) return p.clubId;
    const a = p.affiliations;
    if (!Array.isArray(a) || !a.length) return null;
    const last = a[a.length - 1];
    return (last && (last.until == null || last.until >= (w?.day ?? 0))) ? last.clubId : null;
  }

  const AGENT_ARCHETYPES = {
    leal:        { id: 'leal',        label: 'Agente leal',        wageMult: 0.96, patience: 4, commPct: 3.0, tone: 'motivated' },
    equilibrado: { id: 'equilibrado', label: 'Agente equilibrado', wageMult: 1.00, patience: 3, commPct: 4.5, tone: 'happy' },
    ambicioso:   { id: 'ambicioso',   label: 'Agente ambicioso',   wageMult: 1.07, patience: 3, commPct: 6.0, tone: 'upset' },
    duro:        { id: 'duro',        label: 'Agente duro',        wageMult: 1.12, patience: 2, commPct: 7.0, tone: 'conflict' }
  };
  const INSTRUCTIONS = {
    balanced: { label: 'Equilibrado', mod: 0.000, fatigue: 1.00 },
    attack:   { label: 'Atacar',      mod: 0.018, fatigue: 1.08 },
    conserve: { label: 'Conservar',   mod: -0.006, fatigue: 0.88 },
    press:    { label: 'Presionar',   mod: 0.022, fatigue: 1.14 },
    cover:    { label: 'Cubrir',      mod: 0.012, fatigue: 0.95 }
  };

  function agentFor(s, pid) {
    const p = s?.world40?.people?.[pid];
    if (p && globalThis.CT1542Core?.AGENTS_1542) {
      const ag = globalThis.CT1542Core.AGENTS_1542.agencyForPlayer(p);
      const mods = globalThis.CT1542Core.AGENTS_1542.agencyModifiers(s.world40, s.clubId, ag.agencyId);
      const arch = AGENT_ARCHETYPES[ag.archetype] || AGENT_ARCHETYPES.equilibrado;
      return {
        ...arch,
        id: ag.archetype,
        agencyId: ag.agencyId,
        agencyName: ag.agencyName,
        label: ag.agencyName + ' (' + arch.label + ')',
        wageMult: mods.wageMult,
        patience: mods.patience,
        commPct: mods.commPct,
        relation: mods.relation,
        reputation: mods.reputation
      };
    }
    const care = s?.care?.[pid];
    const amb = care?.traits?.ambition ?? 55;
    let h = 0;
    for (const ch of String(pid || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const v = (amb * 0.6) + ((h % 100) * 0.4);
    if (v >= 76) return AGENT_ARCHETYPES.duro;
    if (v >= 60) return AGENT_ARCHETYPES.ambicioso;
    if (v <= 38) return AGENT_ARCHETYPES.leal;
    return AGENT_ARCHETYPES.equilibrado;
  }

  function isoOf(s, day) {
    const w = s?.world40;
    if (!w?.civil43?.startDate) return s?.date || '2025-07-11';
    const d = Number.isFinite(day) ? day : (w.day ?? 0);
    const ms = Date.parse(w.civil43.startDate + 'T00:00:00Z') + d * 86400000;
    return new Date(ms).toISOString().slice(0, 10);
  }

  function windowMeta(s) {
    const w = s?.world40;
    const date = isoOf(s, w?.day ?? 0);
    const mmdd = date.slice(5);
    const prof = w?.civil43?.profile || s?.profile || 'mx';
    const defs = prof === 'eng'
      ? [
          { id: 'winter', name: 'Invierno',            start: '01-01', end: '02-02', note: 'Ajustes de mitad de campaña' },
          { id: 'summer', name: 'Verano',              start: '05-20', end: '06-15', note: 'Receso de verano previo a pretemporada' },
          { id: 'start',  name: 'Inicio de temporada', start: '06-16', end: '09-01', note: 'Pretemporada y arranque liguero' }
        ]
      : [
          { id: 'winter', name: 'Invierno',            start: '01-01', end: '02-09', note: 'Entre Apertura y Clausura' },
          { id: 'summer', name: 'Verano',              start: '05-20', end: '06-30', note: 'Receso de verano previo a la siguiente campaña' },
          { id: 'start',  name: 'Inicio de temporada', start: '07-01', end: '09-12', note: 'Pretemporada y arranque del Apertura' }
        ];
    const yr = +date.slice(0, 4);
    const msNow = Date.parse(date + 'T00:00:00Z');
    const active = defs.find(x => x.start <= mmdd && mmdd <= x.end) || null;
    if (active) {
      const endMs = Date.parse(yr + '-' + active.end + 'T00:00:00Z');
      const daysLeft = Math.max(0, Math.round((endMs - msNow) / 86400000));
      return { open: true, id: active.id, name: active.name, daysLeft, endDate: yr + '-' + active.end, nextName: active.name, nextDate: date, date, windows: defs };
    }
    const next = defs.find(x => x.start > mmdd) || defs[0];
    const nextYear = next.start > mmdd ? yr : yr + 1;
    const nextDate = nextYear + '-' + next.start;
    const daysUntil = Math.max(1, Math.round((Date.parse(nextDate + 'T00:00:00Z') - msNow) / 86400000));
    return { open: false, id: null, name: 'Cerrado', daysLeft: 0, daysUntil, nextName: next.name, nextDate, date, windows: defs };
  }

  function expectedRoleFor(s, pid, targetClubId) {
    const w = s?.world40;
    const p = w?.people?.[pid];
    if (!p) return 'rotation';
    const ovrOf = q => q.ovr ?? Math.round(((q.attrs?.finishing ?? 65) + (q.attrs?.passing ?? 65) + (q.attrs?.defence ?? 65) + (q.attrs?.pace ?? 65)) / 4);
    const ovr = ovrOf(p);
    const age = p.age ?? s.care?.[pid]?.age ?? 25;
    const pot = Math.max(ovr, p.potential ?? (age <= 21 ? Math.min(96, ovr + 8) : age <= 24 ? Math.min(94, ovr + 4) : ovr));
    // Absolute elite tiers ALWAYS override age (e.g. 21yo OVR 94 demands worldclass!)
    if (ovr >= 88) return 'worldclass';
    if (ovr >= 82) return 'key';
    const cid = targetClubId || clubOf(w, p) || s.clubId;
    const peers = Object.values(w.people || {}).filter(q => q && clubOf(w, q) === cid && !q.retired);
    const withMe = peers.some(q => q.id === pid) ? peers : [...peers, p];
    const sorted = withMe.slice().sort((a, b) => ovrOf(b) - ovrOf(a));
    const idx = sorted.findIndex(q => q.id === pid);
    if (idx >= 0 && idx < 3 && ovr >= 76) return 'key';
    if (ovr >= 74 || (idx >= 0 && idx < 11 && ovr >= 68)) return 'starter';
    if (age <= 21 && (pot - ovr >= 6 || idx >= 11)) return 'development';
    if (idx >= 0 && idx < 17) return 'rotation';
    return 'backup';
  }

  function inferRole(s, pid) {
    const db = store(s);
    if (db?.promises?.[pid]) return db.promises[pid].role;
    return expectedRoleFor(s, pid);
  }

  function financialPreview(s, opts = {}) {
    const w = s?.world40;
    const me = s?.clubId;
    const clubEcon = w?.economy?.clubs?.[me] || {};
    const curPayroll = globalThis.CT152_LEDGER?.monthlyPayroll
      ? globalThis.CT152_LEDGER.monthlyPayroll(w, me)
      : Object.values(w?.economy?.contracts || {}).filter(c => c && c.clubId === me && c.startDay <= (w?.day ?? 0) && (w?.day ?? 0) <= c.endDay).reduce((n, c) => n + (c.wage || 0), 0);
    const oldCtr = opts.pid && opts.isRenewal ? getContract(s, opts.pid)?.contract : null;
    const oldWage = oldCtr?.clubId === me ? (oldCtr.wage || 0) : 0;
    const newWage = Math.max(0, Math.round(opts.newWage || 0));
    const months = Math.max(6, Math.min(48, Math.round(opts.months || 24)));
    const upfrontFee = Math.max(0, Math.round(opts.upfrontFee || 0));
    const deltaPayroll = newWage - oldWage;
    const newPayroll = Math.max(0, curPayroll + deltaPayroll);
    const ag = opts.pid ? agentFor(s, opts.pid) : AGENT_ARCHETYPES.equilibrado;
    const commBase = upfrontFee > 0 ? upfrontFee : newWage * 12;
    const agentCommission = globalThis.CT1542Core?.AGENTS_1542?.computeCommission
      ? globalThis.CT1542Core.AGENTS_1542.computeCommission(commBase, ag.commPct)
      : Math.round(commBase * (ag.commPct / 100));
    const totalContractCost = newWage * months + agentCommission;
    const cash = clubEcon.cash ?? 0;
    const reserve = clubEcon.reserve ?? 0;
    const availCash = Math.max(0, cash - reserve);
    const cashAfterFee = cash - upfrontFee - agentCommission;
    const monthsRunway = newPayroll > 0 ? Math.max(0, (cashAfterFee - reserve) / newPayroll) : 99;
    let status = 'Saludable', tone = 'motivated';
    if (upfrontFee > availCash || cashAfterFee < reserve || monthsRunway < 2) {
      status = 'Riesgo financiero'; tone = 'conflict';
    } else if (monthsRunway < 5 || (curPayroll > 0 && deltaPayroll / curPayroll > 0.14)) {
      status = 'Ajustado'; tone = 'upset';
    }
    return { curPayroll, oldWage, newWage, deltaPayroll, newPayroll, months, totalContractCost, upfrontFee, agentCommission, agent: ag, cash, reserve, availCash, cashAfterFee, status, tone };
  }

  function getContract(s, pid) {
    const w = s?.world40;
    const day = w?.day ?? 0;
    const list = Object.values(w?.economy?.contracts || {});
    const c = list.find(x => x.playerId === pid && x.startDay <= day && day <= x.endDay)
      || list.findLast?.(x => x.playerId === pid)
      || null;
    const daysLeft = c ? Math.max(0, c.endDay - day) : null;
    const monthsLeft = daysLeft != null ? Math.max(0, Math.round(daysLeft / 30)) : null;
    const custom = store(s)?.contracts?.[pid] || null;
    const status = custom?.counter ? 'En negociación' : daysLeft != null && daysLeft <= 180 ? 'Expira pronto' : 'Estable';
    return { contract: c, daysLeft, monthsLeft, status, custom };
  }

  function getInjury(s, pid) {
    const row = s?.care?.[pid];
    if (!row) return null;
    if (row.injury && row.injury.days > 0) {
      const inj = row.injury;
      const days = Math.ceil(inj.days);
      const init = Math.max(days, Math.ceil(inj.initialDays || days));
      const pct = clamp152(Math.round(((init - days) / Math.max(1, init)) * 100), 5, 99);
      const label = inj.label || (days <= 7 ? 'Contusión' : days <= 21 ? 'Sobrecarga muscular' : days <= 35 ? 'Esguince' : days <= 50 ? 'Desgarro muscular' : 'Lesión grave');
      const severity = inj.severity || (days <= 7 ? 'leve' : days <= 28 ? 'moderada' : days <= 50 ? 'alta' : 'grave');
      const canForce = pct >= 70 || days <= 5;
      return { active: true, days, initialDays: init, pct, label, severity, treatment: inj.treatment || 'conservador', forcedReturn: !!inj.forcedReturn, canForce, returnDate: isoOf(s, (s.world40?.day ?? 0) + days), cause: inj.cause || 'Carga competitiva' };
    }
    if (row.returnDays > 0) {
      const capMin = row.minutesCap || (row.infiltratedDays > 0 ? 45 : 60);
      return { active: false, returning: true, returnDays: Math.ceil(row.returnDays), minutesCap: capMin, infiltrated: (row.infiltratedDays || 0) > 0, penaltyPct: Math.min(8, Math.max(3, Math.ceil(row.returnDays * 0.9))) };
    }
    return null;
  }

  function injuryRisk(s, pid, liveCond) {
    const row = s?.care?.[pid];
    const p = s?.world40?.people?.[pid];
    const db = store(s);
    const cond = Number.isFinite(liveCond) ? liveCond : (s?.condition?.[pid] ?? 90);
    const fatigue = row?.fatigue ?? 0;
    const age = p?.age ?? row?.age ?? 25;
    const focus = row?.plan === 'focus' ? 10 : 0;
    const posLoad = p?.role === 'GK' ? -10 : /^(LW|RW|ST|LB|RB|LWB|RWB)$/.test(p?.role || '') ? 6 : 2;
    const histCount = (db?.medicalLog || []).filter(x => x.playerId === pid && x.days > 0).length;
    const histPenalty = Math.min(18, histCount * 6);
    const congestion = Math.min(16, Math.round((row?.recentLoad36 || 0) * 0.22));
    const durability = Math.round((66 - (row?.traits?.resilience ?? 65)) * 0.22);
    const forced = (row?.forcedReturnDays > 0 ? 32 : 0) + (row?.infiltratedDays > 0 ? 28 : 0) + (row?.intensiveRiskDays > 0 ? 12 : 0);
    const rawScore = (100 - cond) * 0.68 + fatigue * 0.42 + Math.max(0, age - 28) * 3.2 + focus + posLoad + histPenalty + congestion + durability + forced;
    const medProf = globalThis.CT1542Core?.SPECIALISTS_1542?.medicalProfile ? globalThis.CT1542Core.SPECIALISTS_1542.medicalProfile(s?.world40, s?.clubId) : null;
    const preventionPct = medProf ? Math.min(0.38, Math.max(0, medProf.preventionPct || 0)) : 0;
    const score = clamp152(Math.round(rawScore * (1 - preventionPct)), 0, 100);
    return { score, preventionPct, level: score >= 60 ? 'high' : score >= 38 ? 'mid' : 'low', label: score >= 60 ? 'Riesgo físico alto' : score >= 38 ? 'Carga media' : 'Fresco', factors: { histCount, posLoad, congestion, durability, forced, preventionPct } };
  }

  function setPromise(s, pid, role, windowMatches = 6) {
    const db = store(s);
    if (!db || !ROLES[role]) return null;
    const def = ROLES[role];
    const minStarts = Math.max(1, Math.round(windowMatches * def.share));
    db.promises[pid] = {
      role,
      expectedShare: def.share,
      minStarts,
      windowMatches,
      eligible: 0,
      starts: 0,
      minutes: 0,
      status: 'active',
      updatedDay: s.world40?.day ?? 0,
      pausedByInjury: false
    };
    return db.promises[pid];
  }

  function evalPlayer(s, pid) {
    const db = store(s);
    const row = s?.care?.[pid];
    const baseMorale = Number.isFinite(row?.morale) ? row.morale : 65;
    const psych = db?.psych?.[pid] || { trust: 62, streakDelta: 0, talkDelta: 0 };
    const trust = clamp152(Math.round(psych.trust ?? 62), 0, 100);
    const roleKey = inferRole(s, pid);
    const roleDef = ROLES[roleKey] || ROLES.rotation;
    const prom = db?.promises?.[pid] || null;
    const inj = getInjury(s, pid);
    const ctr = getContract(s, pid);

    const clubId = s?.clubId;
    const clubGames = (s?.results || []).filter(r => r.home === clubId || r.away === clubId).length;
    const hist = (s?.history43?.[pid] || []).filter(x => x.clubId === clubId);
    const playedGames = hist.length;
    const totalMins = hist.reduce((n, x) => n + (x.minutes || 0), 0);
    const expectedMins = Math.round(Math.max(1, clubGames) * roleDef.minMin);
    const minRatio = clubGames >= 2 ? totalMins / Math.max(1, expectedMins) : 1;

    const drivers = [];
    let delta = 0;

    // 1. Promise driver
    let promiseBadge = null;
    if (prom) {
      if (inj?.active) {
        promiseBadge = { status: 'paused', label: 'Promesa ' + roleDef.short + ' · En pausa por lesión', short: 'En pausa por lesión', tone: 'neutral' };
        drivers.push({ label: 'Promesa en pausa por lesión', delta: 0, kind: 'neu' });
      } else if (prom.status === 'breached') {
        delta -= 18;
        promiseBadge = { status: 'breached', label: 'Promesa: ' + roleDef.short + ' · INCUMPLIDA', short: 'Promesa rota', tone: 'conflict' };
        drivers.push({ label: 'Promesa de ' + roleDef.short.toLowerCase() + ' incumplida', delta: -18, kind: 'neg' });
      } else if (prom.status === 'atRisk') {
        delta -= 9;
        promiseBadge = { status: 'atRisk', label: 'Promesa: ' + roleDef.short + ' · En riesgo', short: 'Promesa en riesgo', tone: 'upset' };
        drivers.push({ label: 'Promesa de ' + roleDef.short.toLowerCase() + ' en riesgo', delta: -9, kind: 'neg' });
      } else if (prom.status === 'fulfilled') {
        delta += 8;
        promiseBadge = { status: 'fulfilled', label: 'Promesa: ' + roleDef.short + ' · Cumplida', short: 'Promesa cumplida', tone: 'motivated' };
        drivers.push({ label: 'Promesa cumplida', delta: 8, kind: 'pos' });
      } else {
        promiseBadge = { status: 'active', label: 'Promesa: ' + roleDef.short + ' · Al día', short: roleDef.short + ' · Al día', tone: 'happy' };
      }
    }

    // 2. Minutes vs expectation
    let needsMinutes = false;
    if (!inj?.active && clubGames >= 2) {
      if (minRatio < 0.45 && roleKey !== 'backup') {
        needsMinutes = true;
        const pen = roleKey === 'key' || roleKey === 'starter' ? -13 : -7;
        delta += pen;
        drivers.push({ label: 'Falta de minutos (' + totalMins + '′ / ' + expectedMins + '′ esp.)', delta: pen, kind: 'neg' });
      } else if (minRatio < 0.72 && (roleKey === 'key' || roleKey === 'starter')) {
        needsMinutes = true;
        delta -= 5;
        drivers.push({ label: 'Necesita más continuidad', delta: -5, kind: 'neg' });
      } else if (minRatio >= 0.95 && playedGames >= 2) {
        delta += 5;
        drivers.push({ label: 'Ritmo competitivo constante', delta: 5, kind: 'pos' });
      }
    }

    // 3. Streak & recent results
    const streak = db?.clubStreak?.[clubId] || 0;
    if (streak >= 2) {
      const bonus = Math.min(8, streak * 2);
      delta += bonus;
      drivers.push({ label: 'Racha positiva (' + streak + ' victorias)', delta: bonus, kind: 'pos' });
    } else if (streak <= -2) {
      const pen = Math.max(-8, streak * 2);
      delta += pen;
      drivers.push({ label: 'Racha adversa del equipo', delta: pen, kind: 'neg' });
    }

    // 4. Manager relationship / trust
    if (trust >= 74) {
      delta += 6;
      drivers.push({ label: 'Alta confianza en el DT (' + trust + ')', delta: 6, kind: 'pos' });
    } else if (trust <= 42) {
      delta -= 8;
      drivers.push({ label: 'Relación tensa con el DT (' + trust + ')', delta: -8, kind: 'neg' });
    }
    if (psych.talkDelta) {
      delta += psych.talkDelta;
      drivers.push({ label: psych.talkDelta > 0 ? 'Respaldo reciente en charla' : 'Tensión en charla reciente', delta: psych.talkDelta, kind: psych.talkDelta > 0 ? 'pos' : 'neg' });
    }

    // 5. Injury & contract
    if (inj?.active && inj.days >= 14) {
      delta -= 6;
      drivers.push({ label: 'Frustrado por ' + inj.label.toLowerCase(), delta: -6, kind: 'neg' });
    }
    if (ctr.status === 'Expira pronto') {
      delta -= 4;
      drivers.push({ label: 'Contrato próximo a vencer', delta: -4, kind: 'neg' });
    }

    const score = clamp152(Math.round(baseMorale + delta * 0.55), 5, 100);
    const st = STATES.find(x => score >= x.min) || STATES.at(-1);
    const topDriver = drivers.slice().sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))[0];
    const reason = topDriver ? topDriver.label : (needsMinutes ? 'Necesita minutos' : 'Estable en el grupo');

    return {
      score,
      state: st.name,
      tone: st.tone,
      mod: st.mod,
      bigMod: st.bigMod,
      trust,
      roleKey,
      roleLabel: roleDef.label,
      roleShort: roleDef.short,
      needsMinutes,
      totalMins,
      expectedMins,
      playedGames,
      clubGames,
      minPct: clubGames ? clamp152(Math.round((totalMins / Math.max(1, expectedMins)) * 100), 0, 150) : 100,
      promise: prom,
      promiseBadge,
      injury: inj,
      contract: ctr,
      drivers: drivers.slice(0, 4),
      reason,
      request: psych.request || null
    };
  }

  function matchModifier(s, pid, isBigMatch = false) {
    if (!s?.world40 || !pid) return 1;
    const ev = evalPlayer(s, pid);
    let m = 1 + (isBigMatch ? ev.bigMod : ev.mod);
    if (ev.injury?.returning) m -= ev.injury.penaltyPct / 100;
    return clamp152(m, 0.80, 1.08);
  }

  function pushPhoneMsg(s, pid, text, date) {
    const w = s?.world40;
    if (!w) return;
    w.phone147 ??= {};
    const me = s.clubId;
    const a = w.phone147[me] ??= { logs: [], counter: 0, used: {}, turn: 0 };
    a.logs.push({ id: pid, text, date: date || isoOf(s), me: false, read: false });
    if (a.logs.length > 80) a.logs = a.logs.slice(-80);
  }

  function afterMatch(s, r, results, recs) {
    const db = store(s);
    if (!db || !s?.world40) return;
    const me = s.clubId;
    const w = s.world40;
    const myIdx = r.games.findIndex(g => g.f.home === me || g.f.away === me);
    if (myIdx < 0) return;
    const g = r.games[myIdx];
    const res = results[myIdx];
    const rec = recs[myIdx];
    const isHome = g.f.home === me;
    const gf = isHome ? res.homeGoals : res.awayGoals;
    const ga = isHome ? res.awayGoals : res.homeGoals;
    const margin = gf - ga;
    const prevStreak = db.clubStreak[me] || 0;
    db.clubStreak[me] = margin > 0 ? (prevStreak > 0 ? prevStreak + 1 : 1) : margin < 0 ? (prevStreak < 0 ? prevStreak - 1 : -1) : 0;

    const isBig = !!(g.m?.league?.derby146 || (g.f.stage && g.f.stage !== 'regular') || ['national-cup','league-cup','super-cup','north-champions'].includes(g.f.tournamentId));
    const date = r.date || isoOf(s);
    const ownPlayers = Object.values(w.people || {}).filter(p => p && clubOf(w, p) === me && !p.retired);
    const started = new Set(rec?.starterIds || []);
    const playedMap = new Map((rec?.players || []).map(x => [x.id, x]));

    db._matchInjured153 = false;
    // 1. Enrich any new injury with Spanish type & medical log + calibrated natural injury check (R15.3)
    for (const p of ownPlayers) {
      const row = s.care?.[p.id];
      if (!row) continue;
      if (row.injury && !row.injury.label) {
        const medP1 = globalThis.CT1542Core?.SPECIALISTS_1542?.medicalProfile ? globalThis.CT1542Core.SPECIALISTS_1542.medicalProfile(w, me) : null;
        const recB1 = medP1 ? Math.min(0.42, Math.max(0, medP1.recoveryBonus || 0)) : 0;
        const d = Math.max(3, Math.round((row.injury.days || 10) * (1 - recB1)));
        const pick = INJURY_TYPES.find(t => d <= t.max) || INJURY_TYPES[1];
        row.injury = { ...row.injury, type: pick.id, label: pick.label, severity: pick.severity, initialDays: d, treatment: row.injury.treatment || 'conservador', cause: 'Contacto en partido' };
        db.medicalLog.unshift({ date, playerId: p.id, name: p.name, label: pick.label, days: d, cause: row.injury.cause });
        if (db.medicalLog.length > 30) db.medicalLog.length = 30;
        pushPhoneMsg(s, 'doctor', p.name + ' sufrió ' + pick.label.toLowerCase() + ' (' + d + ' días de baja). · Ánimo -2', date);
      } else if (!row.injury) {
        const stat = playedMap.get(p.id);
        const mins = stat?.minutes || 0;
        const risk = injuryRisk(s, p.id, s.condition?.[p.id]);
        if (row.infiltratedDays > 0) row.infiltratedDays = Math.max(0, row.infiltratedDays - 4);
        // Calibrated natural injury check (R15.3): ~1-3 natural injuries every 10-15 matches, max 1/match
        if (mins >= 25 && !db._matchInjured153) {
          const basePct = risk.score >= 65 ? 9.5 : risk.score >= 42 ? 5.2 : risk.score >= 22 ? 3.4 : 2.3;
          const minFactor = mins >= 75 ? 1.25 : 0.9;
          const prob1000 = Math.round(basePct * minFactor * 10);
          const h = (Math.imul((w.day + 31) ^ (s.results?.length || 1), 2654435761) ^ p.id.split('').reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) | 0, 19)) >>> 0;
          if ((h % 1000) < prob1000) {
            db._matchInjured153 = true;
            const sevRoll = (h >>> 10) % 100;
            const pool = sevRoll < 52 ? INJURY_TYPES.slice(0, 4) : sevRoll < 86 ? INJURY_TYPES.slice(4, 9) : INJURY_TYPES.slice(9);
            const pick = pool[(h >>> 4) % pool.length];
            const medP2 = globalThis.CT1542Core?.SPECIALISTS_1542?.medicalProfile ? globalThis.CT1542Core.SPECIALISTS_1542.medicalProfile(w, me) : null;
            const recB2 = medP2 ? Math.min(0.42, Math.max(0, medP2.recoveryBonus || 0)) : 0;
            const d = Math.max(3, Math.round((pick.min + ((h >>> 16) % (pick.max - pick.min + 1))) * (1 - recB2)));
            const causeTxt = pick.zone === 'contacto' ? 'Acción de contacto en partido' : 'Carga competitiva (' + mins + '′ · riesgo ' + risk.score + ')';
            row.injury = { days: d, initialDays: d, type: pick.id, label: pick.label, severity: pick.severity, treatment: 'conservador', cause: causeTxt };
            row.minutesCap = pick.severity === 'leve' ? 65 : 45;
            db.medicalLog.unshift({ date, playerId: p.id, name: p.name, label: pick.label, days: d, cause: causeTxt });
            if (db.medicalLog.length > 40) db.medicalLog.length = 40;
            pushPhoneMsg(s, 'doctor', 'Parte médico: ' + p.name + ' sufrió ' + pick.label.toLowerCase() + ' (' + d + ' días de baja). · ' + causeTxt, date);
          }
        }
      }
      // Accelerated treatment ticks faster
      if (row.injury && row.injury.treatment === 'intensivo' && row.injury.days > 1) {
        row.injury.days = Math.max(0, +(row.injury.days - 1.5).toFixed(1));
        if (row.injury.days <= 0) { row.injury = null; row.returnDays = Math.max(row.returnDays || 0, 6); }
      }
    }

    // 2. Evaluate promises, minutes, psychology & requests
    let conflictCount = 0;
    for (const p of ownPlayers) {
      const row = s.care?.[p.id];
      if (!row) continue;
      const ps = db.psych[p.id] ??= { trust: 62, streakDelta: 0, talkDelta: 0 };
      ps.talkDelta = Math.trunc((ps.talkDelta || 0) * 0.65);

      const stat = playedMap.get(p.id);
      const mins = stat?.minutes || 0;
      const isStart = started.has(p.id);
      const injured = !!(row.injury && row.injury.days > 0);

      // Big match performance boost/swing
      if (mins >= 20) {
        const rat = stat?.performance?.rating ?? 6.5;
        const mult = isBig ? 1.4 : 1.0;
        if (rat >= 7.5 || (stat?.goals || 0) > 0) {
          row.morale = clamp152(row.morale + Math.round(3 * mult), 5, 100);
          ps.trust = clamp152(ps.trust + 2, 0, 100);
        } else if (margin < -1 && isBig) {
          row.morale = clamp152(row.morale - 3, 5, 100);
        }
      }

      // Promise progression (paused cleanly while injured!)
      const prom = db.promises[p.id];
      if (prom) {
        if (injured) {
          prom.pausedByInjury = true;
        } else if (!row.suspension) {
          prom.pausedByInjury = false;
          prom.eligible++;
          if (isStart) prom.starts++;
          prom.minutes += mins;
          const rem = Math.max(0, prom.windowMatches - prom.eligible);
          const met = (prom.role === 'key' || prom.role === 'starter')
            ? prom.starts >= prom.minStarts
            : prom.minutes >= prom.windowMatches * (ROLES[prom.role]?.minMin || 20) * 0.65;
          if (met) {
            if (prom.status !== 'fulfilled') {
              prom.status = 'fulfilled';
              row.morale = clamp152(row.morale + 6, 5, 100);
              ps.trust = clamp152(ps.trust + 5, 0, 100);
              try { globalThis.CT1542Core?.AGENTS_1542?.onPromiseOutcome?.(w, me, p, true); } catch {}
              pushPhoneMsg(s, p.id, 'Gracias por cumplir con el rol acordado en el equipo. Me siento respaldado. · Ánimo +4', date);
            }
          } else if (rem === 0 || (prom.eligible >= 3 && (prom.role === 'key' || prom.role === 'starter') && prom.starts === 0)) {
            const wasBreached = prom.status === 'breached';
            prom.status = 'breached';
            row.morale = clamp152(row.morale - (wasBreached ? 5 : 14), 5, 100);
            row.confidence = clamp152((row.confidence ?? 60) - 6, 5, 100);
            ps.trust = clamp152(ps.trust - (wasBreached ? 4 : 12), 0, 100);
            if (!wasBreached) {
              ps.request = { kind: 'promise', text: 'Me prometiste ser ' + ROLES[prom.role].label.toLowerCase() + ' y no estoy entrando al once. Necesito una respuesta clara.', day: w.day, resolved: false };
              try { globalThis.CT1542Core?.AGENTS_1542?.onPromiseOutcome?.(w, me, p, false); } catch {}
              pushPhoneMsg(s, p.id, ps.request.text + ' · Ánimo -8', date);
              w.inbox ??= [];
              w.inbox.push({ id: 'prom152:' + p.id + ':' + w.day, day: w.day, kind: 'expectationBreached', clubId: me, playerId: p.id, read: false, data: { role: prom.role, text: ps.request.text } });
            }
          } else if (prom.eligible >= 2 && (prom.role === 'key' || prom.role === 'starter') && (prom.starts + rem) <= prom.minStarts) {
            if (prom.status !== 'atRisk') {
              prom.status = 'atRisk';
              row.morale = clamp152(row.morale - 6, 5, 100);
              ps.trust = clamp152(ps.trust - 4, 0, 100);
              ps.request = { kind: 'minutes', text: 'Míster, siento que mi promesa de ' + ROLES[prom.role].short.toLowerCase() + ' corre peligro. Necesito minutos pronto.', day: w.day, resolved: false };
              pushPhoneMsg(s, p.id, ps.request.text + ' · Ánimo -4', date);
            }
          }
        }
      }

      const ev = evalPlayer(s, p.id);
      if (ev.tone === 'conflict') {
        conflictCount++;
        if (!ps.request || ps.request.resolved) {
          const age = p.age ?? row.age ?? 25;
          const reqKind = age <= 21 ? 'loan' : 'transfer';
          const reqTxt = age <= 21
            ? 'Míster, si no voy a tener minutos aquí prefiero salir cedido para no frenar mi desarrollo.'
            : 'La situación no cambia y estoy en conflicto. Si no entro en planes, pido salir en el próximo mercado.';
          ps.request = { kind: reqKind, text: reqTxt, day: w.day, resolved: false };
          pushPhoneMsg(s, p.id, reqTxt + ' · Ánimo -5', date);
        }
      }
    }

    // 3. Locker room morale ripple
    if (conflictCount > 0) {
      const drag = Math.min(3, conflictCount);
      for (const p of ownPlayers) {
        if (s.care?.[p.id]) s.care[p.id].morale = clamp152(s.care[p.id].morale - drag, 5, 100);
      }
    } else if (db.clubStreak[me] >= 3) {
      for (const p of ownPlayers) {
        if (s.care?.[p.id]) s.care[p.id].morale = clamp152(s.care[p.id].morale + 2, 5, 100);
      }
    }

    // 4. Auto-execute queued pre-agreements when a window opens
    const win = windowMeta(s);
    for (const row of Object.values(s.care || {})) {
      if (row?.forcedReturnDays > 0) row.forcedReturnDays = Math.max(0, row.forcedReturnDays - 4);
      if (row?.intensiveRiskDays > 0) row.intensiveRiskDays = Math.max(0, row.intensiveRiskDays - 4);
    }
    try { globalThis.CT153?.onAfterMatch?.(s, r, results, recs); } catch (e) {}
    stepLoans(s);
    if (win.open && db.queuedDeals.length) {
      const remaining = [];
      for (const deal of db.queuedDeals) {
        const person = w.people?.[deal.playerId];
        if (person && person.clubId !== me) {
          const prevClub = person.clubId;
          person.clubId = me;
          db.transfers[deal.playerId] ??= [];
          db.transfers[deal.playerId].push({ window: win.name, from: prevClub, to: me, fee: deal.fee, date, reason: 'Preacuerdo ejecutado al abrir ventana de ' + win.name });
          if (deal.role) setPromise(s, deal.playerId, deal.role, 6);
          pushPhoneMsg(s, 'assistant', 'Se cerró el preacuerdo por ' + person.name + ' en la ventana de ' + win.name + '. · Ánimo +2', date);
        } else {
          remaining.push(deal);
        }
      }
      db.queuedDeals = remaining;
    }
    try {
      if (globalThis.CT1542Core?.EVENTS_1542) {
        const starP = ownPlayers.slice().sort((a, b) => (b.ovr || 0) - (a.ovr || 0))[0] || null;
        const ev1542 = globalThis.CT1542Core.EVENTS_1542.pick(w, me, {
          streak: db.clubStreak[me] || 0,
          margin,
          isBig,
          player: starP,
          fans: w.finance78?.clubs?.[me]?.fans ?? 55
        });
        if (ev1542) pushPhoneMsg(s, 'assistant', ev1542.title + ': ' + ev1542.body, date);
      }
    } catch {}
  }

  function resolveRequest(s, pid, choice) {
    const db = store(s);
    if (!db || !s?.care?.[pid]) return '';
    const ps = db.psych[pid] ??= { trust: 62, streakDelta: 0, talkDelta: 0 };
    const row = s.care[pid];
    const date = isoOf(s);
    let reply = '';
    if (choice === 'play') {
      row.morale = clamp152(row.morale + 7, 5, 100);
      ps.trust = clamp152(ps.trust + 6, 0, 100);
      ps.talkDelta = 5;
      if (db.promises[pid]) { db.promises[pid].status = 'active'; db.promises[pid].eligible = Math.max(0, db.promises[pid].eligible - 2); }
      reply = 'Perfecto, míster. Voy a responder en la cancha en el próximo partido. · Ánimo +7';
    } else if (choice === 'calm') {
      row.morale = clamp152(row.morale + 3, 5, 100);
      ps.trust = clamp152(ps.trust + 3, 0, 100);
      ps.talkDelta = 2;
      reply = 'Entiendo el plan táctico. Sigo trabajando para ganarme el lugar. · Ánimo +3';
    } else if (choice === 'renegotiate') {
      row.morale = clamp152(row.morale + 4, 5, 100);
      ps.trust = clamp152(ps.trust + 2, 0, 100);
      setPromise(s, pid, 'rotation', 6);
      reply = 'Acepto ajustar mi rol a Rotación si me das continuidad real. · Ánimo +4';
    } else {
      row.morale = clamp152(row.morale - 6, 5, 100);
      ps.trust = clamp152(ps.trust - 8, 0, 100);
      ps.talkDelta = -4;
      reply = 'No comparto tu postura. Esto complica mi continuidad aquí. · Ánimo -6';
    }
    if (ps.request) ps.request.resolved = true;
    pushPhoneMsg(s, pid, reply, date);
    return reply;
  }

  function negotiateContract(s, pid, offer) {
    const db = store(s);
    const w = s?.world40;
    const p = w?.people?.[pid];
    if (!db || !p) return { ok: false, msg: 'Jugador no disponible.' };
    const initPat = globalThis.CT1542Core?.AGENTS_1542?.initialPatience ? globalThis.CT1542Core.AGENTS_1542.initialPatience(w, s.clubId, p) : 3;
    const st = db.contracts[pid] ??= { patience: initPat, lastOfferDay: -1 };
    const minWage = offer.minWage || (globalThis.CT152_LEDGER?.wageDemand ? globalThis.CT152_LEDGER.wageDemand(w, pid, s.clubId) : 100000);
    const wage = Math.max(1000, Math.round(offer.wage || minWage));
    const months = clamp152(Math.round(offer.months || 24), 12, 36);
    const clause = Math.max(wage * 12, Math.round(offer.clause || wage * 24));
    const role = ROLES[offer.role] ? offer.role : 'rotation';
    const ev = evalPlayer(s, pid);
    const desiredRole = expectedRoleFor(s, pid, s.clubId);
    const roleGap = (ROLE_RANK[desiredRole] ?? 2) - (ROLE_RANK[role] ?? 2);
    const roleTooLow = roleGap >= 2 || (desiredRole === 'worldclass' && (ROLE_RANK[role] ?? 0) < 4);
    const bonusBoost = (offer.bonusAppearance ? 0.04 : 0) + (offer.bonusGoal ? 0.04 : 0) + (offer.optionYear ? -0.02 : 0);
    const rolePremium = roleGap === 1 ? 0.20 : 0;
    const ag = agentFor(s, pid);
    const terms1542 = globalThis.CT1542Core?.AGENTS_1542?.negotiationTerms
      ? globalThis.CT1542Core.AGENTS_1542.negotiationTerms(w, s.clubId, p, minWage, { roleGap, conflict: ev.tone === 'conflict', bonusBoost })
      : null;
    const requiredWage = terms1542 ? terms1542.requiredWage : Math.round(minWage * (1 + rolePremium - bonusBoost + (ev.tone === 'conflict' ? 0.15 : 0)));
    const agentCommission = globalThis.CT1542Core?.AGENTS_1542?.computeCommission
      ? globalThis.CT1542Core.AGENTS_1542.computeCommission(wage * 12, ag.commPct)
      : Math.round(wage * 12 * (ag.commPct / 100));

    if (!roleTooLow && wage >= requiredWage * 0.96) {
      const terms79 = { clause, appearance: offer.bonusAppearance ? Math.round(wage * 0.03) : 0, goal: offer.bonusGoal ? Math.round(wage * 0.05) : 0, optionYear: !!offer.optionYear };
      if (globalThis.CT152_LEDGER?.applyContract) {
        try {
          globalThis.CT152_LEDGER.applyContract(w, { playerId: pid, clubId: s.clubId, wage, months, terms79, kind: 'renew152', agentCommission, agencyName: ag.agencyName || ag.label });
        } catch (errComm) {
          return { ok: false, accepted: false, cash: true, msg: errComm?.message || 'Sin margen sobre reserva para cubrir la comisión del agente.' };
        }
      }
      st.patience = initPat;
      st.counter = null;
      st.clause = clause;
      st.bonusAppearance = !!offer.bonusAppearance;
      st.bonusGoal = !!offer.bonusGoal;
      st.optionYear = !!offer.optionYear;
      setPromise(s, pid, role, 6);
      const ps = db.psych[pid] ??= { trust: 62, streakDelta: 0, talkDelta: 0 };
      ps.trust = clamp152(ps.trust + 6, 0, 100);
      if (s.care?.[pid]) s.care[pid].morale = clamp152(s.care[pid].morale + 5, 5, 100);
      return { ok: true, accepted: true, wage, months, clause, role, agentCommission, msg: 'Acuerdo cerrado: ' + ROLES[role].label + ', salario y comisión de agencia aplicados.' };
    }
    st.patience = Math.max(0, (st.patience ?? initPat) - 1);
    if (st.patience <= 0) { try { globalThis.CT1542Core?.AGENTS_1542?.onBrokenTable?.(w, s.clubId, p); } catch {} }
    const counterWage = Math.round(requiredWage * 1.04);
    const counterRole = roleTooLow ? desiredRole : role;
    st.counter = { wage: counterWage, months, clause: Math.round(counterWage * 22), role: counterRole };
    return {
      ok: false,
      accepted: false,
      patience: st.patience,
      counter: st.counter,
      msg: roleTooLow
        ? p.name + ' rechaza el rol de ' + ROLES[role].label + ': por su nivel exige ' + ROLES[desiredRole].label + (desiredRole === 'worldclass' ? ' o Titular indiscutible.' : '.')
        : 'El agente contraoferta ' + Math.round(counterWage / 100).toLocaleString('es-MX') + '/mes (' + ROLES[counterRole].short + ').'
    };
  }

  function setMedical(s, pid, action) {
    const row = s?.care?.[pid];
    if (!row?.injury) return { ok: false, msg: 'El jugador no está lesionado.' };
    const inj = getInjury(s, pid);
    if (action === 'conservador') {
      row.injury.treatment = 'conservador';
      return { ok: true, msg: 'Tratamiento conservador activado (menor riesgo de recaída).' };
    }
    if (action === 'intensivo') {
      if (row.injury.accelerated || row.injury.treatment === 'intensivo') {
        return { ok: false, msg: 'El jugador ya está en tratamiento intensivo (sin recorte adicional).' };
      }
      const medLv = s?.world40?.dt146?.levels?.[s.clubId]?.medical ?? 1;
      const mult = medLv >= 4 ? 0.74 : medLv >= 3 ? 0.78 : 0.82;
      row.injury.treatment = 'intensivo';
      row.injury.accelerated = true;
      row.injury.days = Math.max(1, +(row.injury.days * mult).toFixed(1));
      row.intensiveRiskDays = medLv >= 3 ? 5 : 7;
      return { ok: true, msg: 'Tratamiento intensivo activado (Centro médico Nv.' + medLv + ', aplicación única): recuperación acelerada.' };
    }
    if (action === 'infiltracion') {
      if (inj && inj.days > 14) return { ok: false, msg: 'La infiltración solo aplica en bajas ≤14 días.' };
      row.injury = null;
      row.returnDays = 8;
      row.infiltratedDays = 8;
      row.minutesCap = 45;
      if (s.condition?.[pid] != null) s.condition[pid] = Math.min(s.condition[pid], 78);
      const db = store(s);
      db.medicalLog.unshift({ date: isoOf(s), playerId: pid, name: s.world40?.people?.[pid]?.name || pid, label: 'Infiltración (tope 45′)', days: 0, cause: 'Disponible con infiltración y riesgo alto de recaída' });
      return { ok: true, msg: 'Infiltración aplicada: disponible con tope recomendado de 45 min y riesgo elevado de recaída.' };
    }
    if (action === 'force') {
      if (!inj?.canForce) return { ok: false, msg: 'Aún no alcanza 70% de rehabilitación para alta con riesgo.' };
      row.injury = null;
      row.returnDays = 10;
      row.forcedReturnDays = 10;
      row.minutesCap = 60;
      if (s.condition?.[pid] != null) s.condition[pid] = Math.min(s.condition[pid], 74);
      const db = store(s);
      db.medicalLog.unshift({ date: isoOf(s), playerId: pid, name: s.world40?.people?.[pid]?.name || pid, label: 'Alta con riesgo (tope 60′)', days: 0, cause: 'Regreso forzado antes del alta total' });
      return { ok: true, msg: 'Alta con riesgo concedida (tope 60′). Jugará con penalización temporal y mayor riesgo de recaída.' };
    }
    return { ok: false, msg: 'Acción médica no reconocida.' };
  }

  function logTransfer(w, playerId, from, to, fee, date, reason) {
    if (!w) return;
    w.r152 ??= { promises: {}, contracts: {}, psych: {}, transfers: {}, shortlist: [], queuedDeals: [], clubStreak: {}, medicalLog: [] };
    w.r152.transfers ??= {};
    w.r152.transfers[playerId] ??= [];
    const fakeS = { world40: w, date };
    const win = windowMeta(fakeS);
    w.r152.transfers[playerId].push({ window: win.open ? win.name : 'Mercado', from: from || 'Agente libre', to, fee: fee || 0, date: date || isoOf(fakeS), reason: reason || 'Traspaso oficial' });
  }

  function psychCardHtml(s, pid, clubNameFn) {
    const ev = evalPlayer(s, pid);
    const db = store(s);
    const trList = db?.transfers?.[pid] || [];
    const nameOf = id => clubNameFn ? clubNameFn(id) : (s?.world40?.clubs?.[id]?.name || id || 'Agente libre');
    const originHtml = trList.length
      ? trList.slice(-2).reverse().map(t => '<span class="ct152-origin is-move">Fichaje · ' + esc152(t.window) + ' · desde ' + esc152(nameOf(t.from)) + (t.date ? ' (' + esc152(t.date) + ')' : '') + '</span>').join('')
      : '<span class="ct152-origin">Plantilla base · Corte feb 2026</span>';
    const injHtml = ev.injury?.active
      ? '<div class="ct152-medbox"><strong>🏥 ' + esc152(ev.injury.label) + ' · ' + ev.injury.days + ' días (alta est. ' + esc152(ev.injury.returnDate) + ')</strong><div class="ct152-bar"><i style="width:' + ev.injury.pct + '%"></i></div><small>Rehab ' + ev.injury.pct + '% · Tratamiento: ' + esc152(ev.injury.treatment) + ' · Promesa en pausa</small><div class="ct152-med-btns"><button type="button" data-ct152-med="conservador:' + esc152(pid) + '" aria-pressed="' + (ev.injury.treatment === 'conservador') + '">Conservador</button><button type="button" data-ct152-med="intensivo:' + esc152(pid) + '" aria-pressed="' + (ev.injury.treatment === 'intensivo') + '">Intensivo</button>' + (ev.injury.canForce ? '<button type="button" class="is-risk" data-ct152-med="force:' + esc152(pid) + '">Alta con riesgo</button>' : '') + '</div></div>'
      : ev.injury?.returning
        ? '<div class="ct152-medbox is-ret"><strong>🩹 Volviendo de lesión · −' + ev.injury.penaltyPct + '% ritmo</strong><small>' + ev.injury.returnDays + ' días para recuperar plenitud física.</small></div>'
        : '';
    return '<div class="ct152-psych-card">'
      + '<header><span class="ct152-pill" data-tone="' + ev.tone + '">' + esc152(ev.state) + ' · ' + ev.score + '/100</span><small>Confianza DT ' + ev.trust + '/100</small></header>'
      + '<div class="ct152-psych-meta"><span>Rol: <b>' + esc152(ev.roleLabel) + '</b></span><span>Minutos: <b>' + ev.totalMins + '′</b> / ' + ev.expectedMins + '′ (' + Math.min(100, ev.minPct) + '%)</span></div>'
      + '<div class="ct152-bar"><i style="width:' + Math.min(100, ev.minPct) + '%"></i></div>'
      + (ev.promiseBadge ? '<div class="ct152-prom-line"><span class="ct152-pill is-sm" data-tone="' + ev.promiseBadge.tone + '">' + esc152(ev.promiseBadge.label) + '</span></div>' : '')
      + (ev.drivers.length ? '<ul class="ct152-drivers">' + ev.drivers.map(d => '<li data-kind="' + d.kind + '"><span>' + esc152(d.label) + '</span><b>' + (d.delta > 0 ? '+' + d.delta : d.delta === 0 ? '—' : d.delta) + '</b></li>').join('') + '</ul>' : '')
      + injHtml
      + '<div class="ct152-origin-row">' + originHtml + '</div>'
      + '</div>';
  }

  
  function transferValuation(s, pid) {
    const w = s?.world40;
    const p = w?.people?.[pid];
    if (!p) return null;
    const ovr = p.ovr ?? Math.round(((p.attrs?.finishing ?? 65) + (p.attrs?.passing ?? 65) + (p.attrs?.defence ?? 65) + (p.attrs?.pace ?? 65)) / 4);
    const age = p.age ?? s.care?.[pid]?.age ?? 25;
    const pot = estimatePotential(s, p);
    const ctr = getContract(s, pid);
    const months = ctr.monthsLeft ?? 18;
    const ev = evalPlayer(s, pid);
    const inj = getInjury(s, pid);
    const ag = agentFor(s, pid);
    const seller = clubOf(w, p);
    const isFree = !seller;
    const me = s.clubId;
    const isRival = !!(seller && me && typeof derby === 'function' && derby(me, seller));
    const listed = !!w.listings?.[pid];
    const hist = (s.history43?.[pid] || []).slice(-6);
    const goals = hist.reduce((n, x) => n + (x.goals || 0), 0);
    const avgRat = hist.filter(x => Number.isFinite(x.rating)).reduce((a, x, _, ar) => a + x.rating / ar.length, 0) || 6.6;
    const desiredRole = expectedRoleFor(s, pid, me);

    // 1) Base & existing factors
    const ovrFactor = Math.pow(Math.max(1, (ovr - 52) / 10), 2.15);
    const ageFactor = age <= 21 ? 1.28 : age <= 25 ? 1.15 : age <= 29 ? 1.0 : age <= 32 ? 0.72 : 0.45;
    const ctrFactor = isFree ? 0.50 : months <= 6 ? 0.58 : months <= 12 ? 0.78 : months <= 24 ? 1.0 : 1.18;
    const roleFactor = ev.roleKey === 'worldclass' ? 1.38 : ev.roleKey === 'key' ? 1.24 : ev.roleKey === 'starter' ? 1.10 : ev.roleKey === 'backup' ? 0.78 : 0.94;
    const formFactor = clamp152(1 + (avgRat - 6.6) * 0.14 + goals * 0.04, 0.82, 1.35);
    const psychFactor = ev.tone === 'conflict' ? 0.84 : ev.tone === 'upset' ? 0.91 : ev.tone === 'motivated' ? 1.08 : 1.0;
    const rivalFactor = isRival ? 1.22 : 1.0;
    const listFactor = listed ? 0.82 : 1.0;

    // 2) A1 — 4 new realistic multipliers: club tier, position, potential premium, injury discount
    const sellerTier = w.finance78?.clubs?.[seller]?.tier || 'mid';
    const tierAsk = sellerTier === 'power' ? 1.12 : sellerTier === 'modest' ? 0.94 : 1.0;
    const tierFloor = sellerTier === 'power' ? 1.05 : sellerTier === 'modest' ? 0.92 : 1.0;
    const posMult = ['ST','CF','LW','RW'].includes(p.role) ? 1.12 : ['AM','CM'].includes(p.role) ? 1.06 : p.role === 'GK' ? 0.88 : 0.96;
    const potGap = Math.max(0, pot - ovr);
    const potFactor = (age <= 24 && potGap >= 6) ? clamp152(1 + (potGap - 4) * 0.035, 1.0, 1.55) : 1.0;
    const injFactor = inj?.active ? clamp152(1 - Math.min(inj.days || 14, 120) * 0.0025, 0.72, 1.0) : 1.0;

    const baseVal = Math.max(20000000, Math.round(ovrFactor * 95000000 * ageFactor * ctrFactor * roleFactor * formFactor * psychFactor * rivalFactor * listFactor * posMult * potFactor * injFactor / 100000) * 100000);
    const ask = isFree ? 0 : Math.round(baseVal * (ev.roleKey === 'worldclass' ? 1.28 : ev.roleKey === 'key' ? 1.22 : 1.14) * tierAsk);
    const floor = isFree ? 0 : Math.round(baseVal * (listed || ev.tone === 'conflict' ? 0.86 : 0.94) * tierFloor * (potFactor > 1.15 ? 1.05 : 1.0));
    const baseWage = globalThis.CT152_LEDGER?.wageDemand
      ? globalThis.CT152_LEDGER.wageDemand(w, pid, me)
      : Math.max(ctr.contract?.wage || 0, Math.round(baseVal / 135));
    const estimatedWage = Math.round(baseWage * ag.wageMult);
    const willingness = isFree
      ? { score: 86, label: 'Agente libre · disponible', tone: 'motivated' }
      : ev.tone === 'conflict' || ev.tone === 'upset'
        ? { score: 84, label: 'Quiere salir', tone: 'motivated' }
        : (ev.roleKey === 'worldclass' || ev.roleKey === 'key') && ev.tone === 'motivated'
          ? { score: 38, label: 'Prefiere quedarse', tone: 'upset' }
          : { score: 66, label: 'Abierto a escuchar', tone: 'happy' };

    return {
      playerId: pid, name: p.name, seller, isFree, sellerTier, ovr, pot, age, months, baseVal, marketValue: baseVal, ask, floor,
      isRival, listed, willingness, roleKey: ev.roleKey, desiredRole,
      desiredRoleLabel: ROLES[desiredRole]?.label || 'Titular',
      estimatedWage, agent: ag, injActive: !!inj?.active, psychTone: ev.tone
    };
  }
  function getNeg(s, pid) {
    const db = store(s);
    if (!db) return null;
    db.negotiations ??= {};
    const v = transferValuation(s, pid);
    if (!v) return null;
    const day = s.world40?.day ?? 0;
    let neg = db.negotiations[pid];
    if (!neg || neg.seller !== v.seller) {
      neg = db.negotiations[pid] = {
        playerId: pid,
        seller: v.seller,
        ask: v.ask,
        floor: v.floor,
        patience: 100,
        playerPatience: v.agent?.patience ?? 3,
        clubAgreed: !!v.isFree,
        playerCounter: null,
        rounds: 0,
        status: 'open',
        cooldownUntil: 0,
        lastOffer: Math.round(v.ask * 0.88),
        lastCounter: v.ask,
        sellOn: 0,
        installments: 1,
        bonus: 0,
        swapId: '',
        role: v.desiredRole || 'starter',
        wage: v.estimatedWage || 150000,
        months: 24,
        history: []
      };
    }
    neg.wage ??= v.estimatedWage || 150000;
    neg.months ??= 24;
    neg.playerPatience ??= 3;
    if (neg.status === 'broken' && day >= (neg.cooldownUntil || 0)) {
      const pRe = s.world40?.people?.[pid];
      neg.status = 'open';
      neg.patience = 75;
      neg.playerPatience = (pRe && globalThis.CT1542Core?.AGENTS_1542?.initialPatience)
        ? globalThis.CT1542Core.AGENTS_1542.initialPatience(s.world40, s.clubId, pRe)
        : (v.agent?.patience ?? 3);
      neg.clubAgreed = false;
      neg.playerCounter = null;
      neg.rounds = 0;
    }
    return { neg, val: v };
  }

  function submitTransferOffer(s, pid, input) {
    const pack = getNeg(s, pid);
    if (!pack) return { ok: false, msg: 'Jugador no disponible.' };
    const { neg, val } = pack;
    const w = s.world40;
    const me = s.clubId;
    const day = w?.day ?? 0;
    const win = windowMeta(s);

    if (neg.status === 'broken') {
      const wait = Math.max(1, (neg.cooldownUntil || day + 7) - day);
      return { ok: false, broken: true, msg: 'Negociación rota. Espera ' + wait + ' días para reabrir pláticas.' };
    }

    const fee = Math.max(0, Math.round(input.fee ?? neg.lastOffer ?? 0));
    const sellOn = clamp152(Math.round(input.sellOn ?? neg.sellOn ?? 0), 0, 25);
    const installments = clamp152(Math.round(input.installments ?? neg.installments ?? 1), 1, 4);
    const bonus = Math.max(0, Math.round(input.bonus ?? neg.bonus ?? 0));
    const swapId = input.swapId ?? neg.swapId ?? '';
    const role = ROLES[input.role] ? input.role : (neg.role || 'starter');
    const wage = Math.max(1000, Math.round(input.wage || neg.wage || val.estimatedWage || 120000));
    const months = clamp152(Math.round(input.months || neg.months || 24), 12, 48);

    let swapCredit = 0;
    let swapName = '';
    if (swapId && clubOf(w, w.people?.[swapId]) === me) {
      const sv = transferValuation(s, swapId);
      swapCredit = sv ? Math.round(sv.baseVal * 0.78) : 0;
      swapName = w.people[swapId].name;
    }

    const sellOnCredit = Math.round(val.baseVal * (sellOn / 100) * 0.45);
    const bonusCredit = Math.round(bonus * 0.60);
    const instPenalty = installments > 1 ? 1 - (installments - 1) * 0.035 : 1;
    const effective = Math.round(fee * instPenalty + sellOnCredit + bonusCredit + swapCredit);

    const upfront = Math.round(fee / installments);
    const clubEcon = w.economy?.clubs?.[me];
    const availCash = clubEcon ? Math.max(0, (clubEcon.cash || 0) - (clubEcon.reserve || 0)) : Infinity;
    if (upfront > availCash) {
      return { ok: false, msg: 'Pago inicial (' + Math.round(upfront / 100).toLocaleString('es-MX') + ') supera la caja disponible tras reserva.' };
    }

    neg.rounds++;
    neg.lastOffer = fee;
    neg.sellOn = sellOn;
    neg.installments = installments;
    neg.bonus = bonus;
    neg.swapId = swapId;
    neg.role = role;
    neg.wage = wage;
    neg.months = months;

    // STEP A: CLUB AGREEMENT
    const ratio = effective / Math.max(1, neg.floor);
    const gapPct = Math.max(0, Math.round((1 - effective / Math.max(1, neg.lastCounter)) * 100));
    if (!neg.clubAgreed && ratio < 0.99) {
      const drop = ratio < 0.65 ? 45 : ratio < 0.80 ? 30 : ratio < 0.92 ? 18 : 12;
      neg.patience = Math.max(0, neg.patience - drop);
      if (neg.patience <= 0 || neg.rounds >= 6) {
        neg.status = 'broken';
        neg.cooldownUntil = day + 14;
        neg.history.push({ round: neg.rounds, fee, reply: 'Negociación rota: el club rival se levantó de la mesa.' });
        return { ok: false, broken: true, patience: 0, gapPct, msg: 'Negociación rota: el club rival perdió la paciencia. Podrás reintentar en 14 días.' };
      }
      const stepDown = val.roleKey === 'worldclass' || val.roleKey === 'key' ? 0.25 : 0.42;
      neg.lastCounter = Math.max(neg.floor, Math.round((neg.lastCounter - (neg.lastCounter - neg.floor) * stepDown) / 100000) * 100000);
      const distLabel = gapPct <= 8 ? 'Muy cerca' : gapPct <= 18 ? 'Cerca' : gapPct <= 32 ? 'Lejos' : 'Muy lejos';
      neg.history.push({ round: neg.rounds, fee, reply: 'Contraoferta rival: ' + distLabel + ' (' + gapPct + '% de brecha).' });
      return {
        ok: false, counter: neg.lastCounter, patience: neg.patience, gapPct, distLabel,
        msg: 'Contraoferta del club (' + distLabel + ', brecha ' + gapPct + '%). Paciencia: ' + neg.patience + '%.'
      };
    }

    // Club agreed! Now STEP B: PLAYER / AGENT NEGOTIATION (Role + Wage + Willingness)
    neg.clubAgreed = true;
    const person = w.people[pid];
    const desiredRole = val.desiredRole || expectedRoleFor(s, pid, me);
    const roleGap = (ROLE_RANK[desiredRole] ?? 2) - (ROLE_RANK[role] ?? 2);
    const roleRejected = roleGap >= 2 || (desiredRole === 'worldclass' && (ROLE_RANK[role] ?? 0) < 4);
    const willingFactor = val.willingness?.score <= 45 ? 1.12 : val.willingness?.score >= 80 ? 0.94 : 1.0;
    const roleWageFactor = roleGap === 1 ? 1.22 : 1.0;
    const requiredWage = Math.round((val.estimatedWage || 120000) * willingFactor * roleWageFactor);

    if (roleRejected) {
      neg.playerPatience = Math.max(0, (neg.playerPatience ?? 3) - 1);
      neg.playerCounter = { wage: Math.round((val.estimatedWage || 120000) * willingFactor), role: desiredRole };
      const msg = 'Acuerdo con el club, pero ' + person.name + ' rechaza el rol de ' + ROLES[role].label + ': por su nivel (OVR ' + val.ovr + ') exige ' + ROLES[desiredRole].label + (desiredRole === 'worldclass' ? ' o Titular indiscutible.' : '.');
      neg.history.push({ round: neg.rounds, fee, reply: msg });
      if (neg.playerPatience <= 0) {
        neg.status = 'broken';
        neg.cooldownUntil = day + 14;
        try { globalThis.CT1542Core?.AGENTS_1542?.onBrokenTable?.(w, me, person); } catch {}
        return { ok: false, broken: true, clubAgreed: true, playerRejected: true, demandedRole: desiredRole, msg: msg + ' El jugador cerró las pláticas (14 días).' };
      }
      return { ok: false, clubAgreed: true, playerRejected: true, demandedRole: desiredRole, playerCounter: neg.playerCounter, playerPatience: neg.playerPatience, msg };
    }

    if (wage < requiredWage * 0.95) {
      neg.playerPatience = Math.max(0, (neg.playerPatience ?? 3) - 1);
      neg.playerCounter = { wage: Math.round(requiredWage * 1.03), role };
      const msg = 'Acuerdo con el club, pero ' + person.name + ' pide ' + Math.round(neg.playerCounter.wage / 100).toLocaleString('es-MX') + '/mes' + (roleGap === 1 ? ' (prima por aceptar rol ' + ROLES[role].short + ')' : '') + '.';
      neg.history.push({ round: neg.rounds, fee, reply: msg });
      if (neg.playerPatience <= 0) {
        neg.status = 'broken';
        neg.cooldownUntil = day + 14;
        try { globalThis.CT1542Core?.AGENTS_1542?.onBrokenTable?.(w, me, person); } catch {}
        return { ok: false, broken: true, clubAgreed: true, playerRejected: true, msg: msg + ' El agente se retiró de la mesa (14 días).' };
      }
      return { ok: false, clubAgreed: true, playerRejected: true, playerCounter: neg.playerCounter, playerPatience: neg.playerPatience, msg };
    }

    // BOTH CLUB AND PLAYER ACCEPTED!
    neg.status = 'accepted';
    neg.playerCounter = null;
    const date = isoOf(s);
    if (win.open) {
      const prev = clubOf(w, person);
      if (globalThis.CT152_LEDGER?.applyContract) {
        const snap1532 = (() => { try { return structuredClone({ economy: w.economy, person: w.people[pid], assets: w.assets?.[pid], listing: w.listings?.[pid], aff: w.people[pid]?.affiliations }); } catch (e) { return null; } })();
        try {
        const agSign = agentFor(s, pid);
        const signUpfront = Math.round(fee / Math.max(1, installments));
        const signCommBase = signUpfront > 0 ? signUpfront : wage * 12;
        const signComm = globalThis.CT1542Core?.AGENTS_1542?.computeCommission
          ? globalThis.CT1542Core.AGENTS_1542.computeCommission(signCommBase, agSign.commPct)
          : Math.round(signCommBase * (agSign.commPct / 100));
        globalThis.CT152_LEDGER.applyContract(w, {
          playerId: pid, clubId: me, wage, months, transfer: true,
          seller: prev, fee, installments, kind: 'sign152',
          agentCommission: signComm, agencyName: agSign.agencyName || agSign.label
        });
        } catch (err1532) {
          if (snap1532) {
            if (snap1532.economy) w.economy = snap1532.economy;
            if (snap1532.person) w.people[pid] = snap1532.person;
            if (w.assets) { if (snap1532.assets === undefined) delete w.assets[pid]; else w.assets[pid] = snap1532.assets; }
            if (w.listings) { if (snap1532.listing === undefined) delete w.listings[pid]; else w.listings[pid] = snap1532.listing; }
            if (snap1532.aff && w.people[pid]) w.people[pid].affiliations = snap1532.aff;
          }
          neg.status = 'open';
          const cashMsg = /cash|reserve|budget|caja|reserva/i.test(String(err1532?.message || err1532))
            ? 'La oferta supera la caja disponible después de la reserva del club. Baja el monto, divide el pago en más cuotas o espera a tener más caja.'
            : 'No se pudo cerrar el fichaje por un problema de caja o registro. La negociación sigue abierta; ajusta la oferta e inténtalo de nuevo.';
          neg.history.push({ round: neg.rounds, fee, reply: cashMsg });
          return { ok: false, cash: true, msg: cashMsg };
        }
      } else {
        person.clubId = me;
        if (clubEcon) clubEcon.cash = Math.max(0, clubEcon.cash - upfront);
      }
      if (swapId && w.people?.[swapId]) {
        w.people[swapId].clubId = prev;
        logTransfer(w, swapId, me, prev, 0, date, 'Intercambio en operación por ' + person.name);
      }
      setPromise(s, pid, role, 6);
      const detail = (sellOn ? ' · ' + sellOn + '% reventa' : '') + (installments > 1 ? ' · ' + installments + ' cuotas' : '') + (swapName ? ' · trueque ' + swapName : '');
      logTransfer(w, pid, prev, me, fee, date, 'Fichaje negociado en ' + win.name + detail);
      neg.history.push({ round: neg.rounds, fee, reply: '¡Doble acuerdo cerrado! ' + person.name + ' firma como ' + ROLES[role].label + ' (' + Math.round(wage / 100).toLocaleString('es-MX') + '/mes).' });
      pushPhoneMsg(s, 'assistant', 'Fichaje cerrado: ' + person.name + ' llega en ventana de ' + win.name + ' como ' + ROLES[role].label + '. Nómina actualizada. · Ánimo +3', date);
      return { ok: true, accepted: true, immediate: true, msg: '¡Doble acuerdo cerrado! ' + person.name + ' firma y su salario ya impacta Finanzas (' + win.name + ').' };
    } else {
      const db = store(s);
      db.queuedDeals.push({ id: 'q152:' + pid + ':' + day, playerId: pid, from: val.seller, to: me, fee, installments, wage, months, role, targetWindow: win.nextName, createdDate: date });
      neg.history.push({ round: neg.rounds, fee, reply: 'Preacuerdo cerrado (club + jugador) para ' + win.nextName + ' (' + win.nextDate + ').' });
      return { ok: true, accepted: true, queued: true, msg: 'Preacuerdo cerrado (club y jugador). Se ejecutará en ' + win.nextName + ' (' + win.nextDate + ').' };
    }
  }

  const SCOUT_STAGES = [
    { id: 0, label: 'En observación',   spread: 5, tone: 'neutral' },
    { id: 1, label: 'Primer informe',   spread: 3, tone: 'uneasy' },
    { id: 2, label: 'Seguimiento',      spread: 1, tone: 'happy' },
    { id: 3, label: 'Informe completo', spread: 0, tone: 'motivated' }
  ];
  const ROLE_MAP = {
    POR:'GK', DFC:'CB', LI:'LB', LD:'RB', MCD:'DM', MC:'CM', MCO:'AM', EI:'LW', ED:'RW', DC:'ST',
    GK:'GK', CB:'CB', LB:'LB', RB:'RB', DM:'DM', CM:'CM', AM:'AM', LW:'LW', RW:'RW', ST:'ST'
  };

  function estimatePotential(s, p) {
    const care = s?.care?.[p.id];
    const ovr = p.ovr ?? Math.round(((p.attrs?.finishing ?? 65) + (p.attrs?.passing ?? 65) + (p.attrs?.defence ?? 65) + (p.attrs?.pace ?? 65)) / 4);
    const age = globalThis.CT1532 ? globalThis.CT1532.ageOf(s, p) : (p.age ?? care?.age ?? 25);
    const raw = Number.isFinite(care?.potential) ? Math.round(care.potential) : (() => { const headroom = age <= 19 ? 12 : age <= 22 ? 8 : age <= 25 ? 3 : 0; return clamp152(ovr + headroom, ovr, 96); })();
    return globalThis.CT1532 ? globalThis.CT1532.coherentPotential(ovr, age, raw) : raw;
  }

  function requestScoutReport(s, pid) {
    const db = store(s);
    const p = s?.world40?.people?.[pid];
    if (!db || !p) return null;
    db.scoutReports ??= {};
    const day = s.world40?.day ?? 0;
    const cur = db.scoutReports[pid];
    if (!cur) {
      db.scoutReports[pid] = { playerId: pid, startedDay: day, updatedDay: day, stage: 1 };
    } else if (cur.stage < 3) {
      cur.stage = Math.min(3, cur.stage + 1);
      cur.updatedDay = day;
    }
    return getScoutReport(s, pid);
  }

  function getScoutReport(s, pid) {
    const db = store(s);
    const w = s?.world40;
    const p = w?.people?.[pid];
    if (!db || !p) return null;
    db.scoutReports ??= {};
    const rec = db.scoutReports[pid];
    const day = w?.day ?? 0;
    const elapsed = rec ? Math.max(0, day - (rec.startedDay || 0)) : 0;
    const autoStage = rec ? Math.min(3, Math.max(rec.stage || 0, elapsed >= 28 ? 3 : elapsed >= 14 ? 2 : elapsed >= 5 ? 1 : 0)) : 0;
    const st = SCOUT_STAGES[autoStage] || SCOUT_STAGES[0];
    const ovr = p.ovr ?? Math.round(((p.attrs?.finishing ?? 65) + (p.attrs?.passing ?? 65) + (p.attrs?.defence ?? 65) + (p.attrs?.pace ?? 65)) / 4);
    const pot = estimatePotential(s, p);
    const sp = st.spread;
    const val = transferValuation(s, pid);
    const ctr = getContract(s, pid);
    const inj = getInjury(s, pid);
    const cid = clubOf(w, p);
    const hist = (s.history43?.[pid] || []).slice(-5);
    const avgRat = hist.filter(x => Number.isFinite(x.rating)).reduce((a, x, _, ar) => a + x.rating / ar.length, 0) || null;
    const nat = p.nationality || p.country || '';
    const isNFM = nat && !/^(MEX|MX|M[eé]xico)$/i.test(nat);
    return {
      playerId: pid,
      requested: !!rec,
      stage: autoStage,
      stageLabel: st.label,
      stageTone: st.tone,
      name: p.name,
      clubId: cid,
      isFree: !cid,
      role: p.role,
      age: p.age ?? s.care?.[pid]?.age ?? 25,
      country: nat,
      nfm: isNFM ? 'NFM' : 'FM',
      ovrText: sp ? (Math.max(40, ovr - sp) + '–' + Math.min(99, ovr + sp)) : String(ovr),
      potText: (() => { const ageR = globalThis.CT1532 ? globalThis.CT1532.ageOf(s, p) : (p.age ?? 25); const ceil = globalThis.CT1532 ? globalThis.CT1532.potentialCeiling(ovr, ageR) : 99; if (!sp) return String(Math.min(pot, ceil)); const lo = Math.max(ovr, pot - sp); const hi = Math.max(lo, Math.min(ceil, pot + sp)); return lo === hi ? String(lo) : (lo + '–' + hi); })(),
      pot,
      ovr,
      value: val?.baseVal || 0,
      ask: val?.ask || 0,
      wageEst: val?.estimatedWage || ctr.contract?.wage || Math.round((val?.baseVal || 40000000) / 140),
      agent: val?.agent || agentFor(s, pid),
      monthsLeft: cid ? ctr.monthsLeft : 0,
      contractStatus: cid ? ctr.status : 'Agente libre',
      formText: avgRat ? avgRat.toFixed(1) : 'Sin partidos',
      medical: inj?.active ? ('🏥 ' + inj.label + ' (' + inj.days + 'd)') : 'Disponible',
      injActive: !!inj?.active,
      willingness: val?.willingness || { label: 'Abierto', tone: 'neutral' },
      desiredRole: val?.desiredRole || expectedRoleFor(s, pid, s.clubId),
      desiredRoleLabel: val?.desiredRoleLabel || ROLES[expectedRoleFor(s, pid, s.clubId)]?.label || 'Titular'
    };
  }

  function searchPlayers(s, f = {}) {
    const w = s?.world40;
    if (!w?.people) return [];
    const me = s.clubId;
    const qName = String(f.name || '').trim().toLowerCase();
    const qRole = f.role ? (ROLE_MAP[String(f.role).toUpperCase()] || String(f.role).toUpperCase()) : '';
    const minAge = Number(f.minAge) || 15;
    const maxAge = Number(f.maxAge) || 45;
    const minPot = Number(f.minPot) || 0;
    const minVal = (Number(f.minVal) || 0) * 100;
    const maxVal = (Number(f.maxVal) || 0) * 100;
    const qCat = String(f.category || '').trim();
    const qLeague = String(f.league || '').trim().toLowerCase();
    const qClub = String(f.club || '').trim().toLowerCase();
    const qCountry = String(f.country || '').trim().toLowerCase();
    const qNfm = String(f.nfm || 'all').toUpperCase();
    const avail = f.avail || 'all';
    const out = [];
    for (const p of Object.values(w.people)) {
      if (!p || p.retired || p.retiredAt !== undefined) continue;
      const cid = clubOf(w, p);
      if (cid === me) continue;
      if (qName && !String(p.name || '').toLowerCase().includes(qName)) continue;
      if (qRole && p.role !== qRole) continue;
      const age = p.age ?? s.care?.[p.id]?.age ?? 25;
      if (age < minAge || age > maxAge) continue;
      const pot = estimatePotential(s, p);
      if (pot < minPot) continue;
      if (avail === 'free' && cid) continue;
      if (avail === 'listed' && !w.listings?.[p.id]) continue;
      const inj = getInjury(s, p.id);
      if (avail === 'healthy' && inj?.active) continue;
      const ctr = getContract(s, p.id);
      if (avail === 'expiring' && !(cid && ctr.monthsLeft != null && ctr.monthsLeft <= 12)) continue;
      const cLow = String(cid || '').toLowerCase();
      const cName = String(w.clubs?.[cid]?.name || (cid ? cid : 'Agente libre')).toLowerCase();
      if (qLeague && !cLow.startsWith(qLeague)) continue;
      if (qClub && !cName.includes(qClub)) continue;
      const nat = String(p.nationality || p.country || '');
      if (qCountry && !nat.toLowerCase().includes(qCountry)) continue;
      const isNFM = nat && !/^(MEX|MX|M[eé]xico)$/i.test(nat);
      if (qNfm === 'FM' && isNFM) continue;
      if (qNfm === 'NFM' && !isNFM) continue;
      if (qCat) {
        const expR = expectedRoleFor(s, p.id, me);
        if (expR !== qCat) continue;
      }
      const rep = getScoutReport(s, p.id);
      if (!rep) continue;
      if (minVal > 0 && rep.value < minVal) continue;
      if (maxVal > 0 && rep.value > maxVal) continue;
      out.push(rep);
    }
    return out.sort((a, b) => (b.pot - a.pot) || (b.ovr - a.ovr)).slice(0, 40);
  }

  // B5: Youth Loans / Cesiones
  function loanOut(s, pid, destClubId, duration = 'half') {
    const db = store(s);
    const w = s?.world40;
    const p = w?.people?.[pid];
    if (!db || !p || clubOf(w, p) !== s.clubId) return { ok: false, msg: 'Jugador no disponible para cesión.' };
    if (db.loans[pid]) return { ok: false, msg: p.name + ' ya está cedido.' };
    const age = p.age ?? s.care?.[pid]?.age ?? 25;
    if (age > 23) return { ok: false, msg: 'Las cesiones formativas están pensadas para Sub-23.' };
    const peers = Object.keys(w.clubs || {}).filter(id => id !== s.clubId && id.startsWith(s.clubId.split('-')[0]));
    const to = destClubId && w.clubs?.[destClubId] ? destClubId : (peers[0] || Object.keys(w.clubs || {}).find(id => id !== s.clubId) || s.clubId);
    const days = duration === 'full' ? 360 : 180;
    const startDay = w.day ?? 0;
    db.loans[pid] = { playerId: pid, name: p.name, from: s.clubId, to, startDay, endDay: startDay + days, wageShare: 0.65, games: 0, goals: 0, growth: 0 };
    if (db.promises[pid]) db.promises[pid].pausedByLoan = true;
    logTransfer(w, pid, s.clubId, to, 0, isoOf(s), 'Cesión formativa (' + (duration === 'full' ? '1 año' : '6 meses') + ')');
    return { ok: true, loan: db.loans[pid], msg: p.name + ' cedido a ' + (w.clubs?.[to]?.name || to) + ' (ahorro 65% salario y minutos garantizados).' };
  }

  function returnLoan(s, pid) {
    const db = store(s);
    const w = s?.world40;
    if (!db?.loans?.[pid]) return { ok: false, msg: 'No hay cesión activa.' };
    const ln = db.loans[pid];
    delete db.loans[pid];
    if (db.promises[pid]) delete db.promises[pid].pausedByLoan;
    logTransfer(w, pid, ln.to, s.clubId, 0, isoOf(s), 'Fin de cesión (' + ln.games + ' PJ, +' + ln.growth.toFixed(1) + ' progreso)');
    return { ok: true, msg: ln.name + ' regresa al club tras ' + ln.games + ' partidos en cesión.' };
  }

  function stepLoans(s) {
    const db = store(s);
    const w = s?.world40;
    if (!db?.loans || !w) return;
    const day = w.day ?? 0;
    for (const [pid, ln] of Object.entries(db.loans)) {
      ln.games++;
      const care = s.care?.[pid];
      if (care) {
        care.gains ??= {};
        const k = w.people?.[pid]?.role === 'GK' ? 'keeping' : ['CB','LB','RB','DM'].includes(w.people?.[pid]?.role) ? 'defence' : 'passing';
        care.gains[k] = Math.round(((care.gains[k] || 0) + 0.14) * 10000) / 10000;
        care.morale = clamp152((care.morale || 65) + 1.2, 5, 100);
        ln.growth += 0.14;
      }
      if (day >= ln.endDay) returnLoan(s, pid);
    }
  }

  // B9: Squad Chemistry & Individual Instructions
  function getInstruction(s, pid) {
    const db = store(s);
    return db?.tactics?.instructions?.[pid] || 'balanced';
  }
  function setInstruction(s, pid, mode) {
    const db = store(s);
    if (!db || !INSTRUCTIONS[mode]) return false;
    db.tactics ??= { instructions: {} };
    db.tactics.instructions[pid] = mode;
    return true;
  }
  function teamChemistry(s) {
    const w = s?.world40;
    const me = s?.clubId;
    if (!w || !me) return { score: 70, label: 'Sólida', tone: 'happy', mod: 0.01 };
    const own = Object.values(w.people || {}).filter(p => p && clubOf(w, p) === me && !p.retired);
    const db = store(s);
    let tenure = 0, moraleSum = 0, broken = 0;
    for (const p of own) {
      const hist = s.history43?.[p.id]?.length || 0;
      tenure += Math.min(18, hist * 2.2);
      moraleSum += s.care?.[p.id]?.morale ?? 65;
      if (db?.promises?.[p.id]?.status === 'breached') broken++;
    }
    const avgTenure = own.length ? tenure / own.length : 8;
    const avgMorale = own.length ? moraleSum / own.length : 65;
    const streak = db?.clubStreak?.[me] || 0;
    const score = clamp152(Math.round(52 + avgTenure * 1.1 + (avgMorale - 60) * 0.45 + streak * 2.5 - broken * 5), 25, 98);
    const label = score >= 82 ? 'Vestuario unido' : score >= 68 ? 'Química sólida' : score >= 52 ? 'En construcción' : 'Desconectado';
    const tone = score >= 82 ? 'motivated' : score >= 68 ? 'happy' : score >= 52 ? 'neutral' : 'upset';
    const mod = (score - 65) * 0.0008;
    return { score, label, tone, mod };
  }

  // B7: Playable Sub-19 Match on demand
  function startSub19Match(s) {
    const db = store(s);
    const w = s?.world40;
    const me = s?.clubId;
    if (!db || !w) return null;
    const peers = Object.keys(w.clubs || {}).filter(id => id !== me && id.startsWith(me.split('-')[0]));
    const rival = peers[(w.day || 0) % Math.max(1, peers.length)] || Object.keys(w.clubs || {}).find(id => id !== me) || me;
    const ownYouth = Object.values(w.people || {}).filter(p => p && clubOf(w, p) === me && (p.age ?? 25) <= 22).slice(0, 6);
    const acList = (s.academy44?.candidates || []).slice(0, 5).map(c => ({ id: c.id || c.name, name: c.name, role: c.role || 'CM', ovr: c.ovr || 64 }));
    const xi = [...ownYouth.map(p => ({ id: p.id, name: p.name, role: p.role, ovr: p.ovr || 65 })), ...acList].slice(0, 11);
    db.sub19 = {
      rival, rivalName: (w.clubs?.[rival]?.name || rival) + ' Sub-19',
      minute: 0, homeGoals: 0, awayGoals: 0, tactic: 'balanced', done: false, subsUsed: 0,
      xi, log: ['0′ Inicio del partido Sub-19 ante ' + (w.clubs?.[rival]?.name || rival) + ' Sub-19.']
    };
    return db.sub19;
  }

  function stepSub19Match(s, tactic, makeSub) {
    const db = store(s);
    const m = db?.sub19;
    if (!m || m.done) return m;
    if (tactic) m.tactic = tactic;
    if (makeSub && m.subsUsed < 3) {
      m.subsUsed++;
      m.log.push(m.minute + '′ Cambio táctico Sub-19: entra aire fresco en ofensiva.');
    }
    const step = 15;
    m.minute = Math.min(90, m.minute + step);
    const attBoost = m.tactic === 'press' ? 0.12 : m.tactic === 'counter' ? 0.05 : 0.08;
    const defRisk = m.tactic === 'press' ? 0.09 : m.tactic === 'counter' ? 0.04 : 0.06;
    const roll = ((m.minute * 17 + (s.world40?.day || 1) * 13 + m.homeGoals * 7) % 100) / 100;
    const scorer = m.xi[Math.min(m.xi.length - 1, Math.floor(roll * Math.max(1, m.xi.length)))]?.name || 'Canterano';
    if (roll < attBoost + 0.14) {
      m.homeGoals++;
      m.log.push(m.minute + '′ ¡GOL Sub-19! ' + scorer + ' define tras jugada colectiva (' + m.homeGoals + '–' + m.awayGoals + ').');
    } else if (roll > 1 - (defRisk + 0.11)) {
      m.awayGoals++;
      m.log.push(m.minute + '′ Gol de ' + m.rivalName + ' (' + m.homeGoals + '–' + m.awayGoals + ').');
    } else {
      m.log.push(m.minute + '′ Tramo ' + (m.tactic === 'press' ? 'de presión alta' : m.tactic === 'counter' ? 'al contragolpe' : 'controlado') + ' · buen ritmo juvenil.');
    }
    if (m.minute >= 90) {
      m.done = true;
      m.log.push('90′ Final Sub-19: ' + m.homeGoals + '–' + m.awayGoals + '. Progreso juvenil registrado.');
      const w = s.world40;
      w.dt146 ??= { levels:{}, aches:{}, youth:{}, relations:{}, press:{}, academy:{}, minutes:{}, records:[] };
      w.dt146.youth ??= {};
      const bonusXp = m.homeGoals > m.awayGoals ? 14 : m.homeGoals === m.awayGoals ? 9 : 6;
      for (const p of m.xi) {
        const y = w.dt146.youth[p.id] ??= { xp: 0, games: 0 };
        y.xp += bonusXp; y.games += 1;
        if (s.care?.[p.id]) s.care[p.id].morale = clamp152((s.care[p.id].morale || 65) + 2, 5, 100);
      }
    }
    return m;
  }

  return { ROLES, ROLE_RANK, INJURY_TYPES, AGENT_ARCHETYPES, INSTRUCTIONS, clubOf, agentFor, store, expectedRoleFor, financialPreview, transferValuation, getNeg, submitTransferOffer, requestScoutReport, getScoutReport, searchPlayers, loanOut, returnLoan, stepLoans, teamChemistry, getInstruction, setInstruction, startSub19Match, stepSub19Match, isoOf, windowMeta, inferRole, getContract, getInjury, injuryRisk, setPromise, evalPlayer, matchModifier, afterMatch, resolveRequest, negotiateContract, setMedical, logTransfer, psychCardHtml };
})();
globalThis.CT152 = CT152;

function restore145(m){
 const L=m.league,o=L.instruction145;if(!o)return;
 L.directionR7=o.base;L.mentality=o.mental;
 L.coach58={...L.coach58,home:o.coach};delete L.instruction145;
}
function incidentText145(e,m){
 const red=e.discipline==='red',inj=e.injury||e.type==='injuryExit';
 if(!red&&!inj){
  if(!e.shotTrace||e.ballLeg==='strike')return '';
  const h=e.shotTrace.end?.z??0;
  return ({save:'Atajada',rebound:'¡Balón suelto!',post:'¡Al poste!',shotBlock:'Bloqueo',out:h>2.44?'Por arriba':'Desviado',corner:'Desvío a córner'})[e.type]??'';
 }
 const id=e.injury?.id??e.offender??e.actor;
 const p=Object.values(m.teams).flatMap(t=>t.players).find(p=>p.id===id);
 return (red?'Tarjeta roja':e.type==='injuryExit'?'Sale por lesión':'Entran los médicos')+' · '+(p?.name??'Atención en cancha');
}
function incident145(host,e,m){
 const parent=host.querySelector('.cmp42-pitch');if(!parent)return;
 parent.querySelector('.incident145')?.remove();
 const message=incidentText145(e,m);if(!message)return;
 const node=document.createElement('div');node.className='incident145 '+(e.discipline==='red'?'red':e.injury||e.type==='injuryExit'?'med':'finish145');
 node.setAttribute('role','status');node.textContent=formatMinute(e)+'  '+message;parent.append(node);
}
const buttons145=(key,values,active)=>'<div class="choices145">'+Object.entries(values).map(([v,label])=>'<button type="button" data-seg44="'+key+'" data-value44="'+v+'" aria-pressed="'+(v===active)+'">'+label+'</button>').join('')+'</div>';
const nav145=tab=>buttons145('tab145',{once:'Once y banca',plan:'Plan de juego',orders:'Instrucciones'},tab);
function sheet145(m,tab,tabs,clock){
 const L=m.league,o=L.instruction145;
 const title=tab==='orders'?'Instrucciones':'Alineación';
 const header='<section class="ct-bench-window" role="dialog" aria-label="'+title+'"><header><div><small>DESDE LA BANDA · '+(clock??Math.floor(m.minute)+'′')+'</small><h2>'+title+'</h2></div><button data-live42="closeprofile" aria-label="Cerrar">×</button></header>'+tabs+'<div class="sheet145">';
 const foot='</div><footer><button data-live42="closeprofile">Volver al partido</button></footer></section>';
 const info=o?'<p class="order145">'+orderNames145[o.id]+' · Quedan '+Math.min(15,Math.max(0,Math.ceil(o.until-m.minute-1e-7)))+' minutos. Al terminar vuelve el plan previo.</p>':'';
 if(tab==='orders')return header+info+'<h3>Próximos 15 minutos</h3><p>Una orden sustituye a la anterior. El reloj se reanuda con Seguir.</p>'+buttons145('order145',{
 press:'Presión alta<small>Adelantar el bloque. Búsqueda de tiro +20% propia y +10% rival. Desgaste +10%.</small>',
 defend:'Repliegue<small>Proteger el área. Búsqueda de tiro −13% propia y −18% rival. Desgaste −4%.</small>',
 left:'Atacar por izquierda<small>Priorizar al compañero abierto por la izquierda si tiene línea de pase.</small>',
 right:'Atacar por derecha<small>Cambiar de frente hacia la derecha cuando haya un receptor libre.</small>',
 ...(o?{cancel:'Cancelar y recuperar el plan'}:{})},o?.id)+foot;
 const styles={balanced:'Equilibrado',press:'Presión alta',defend:'Bloque bajo',space:'Abrir espacios',wings:'Bandas'};
 for(const k in styles)styles[k]+='<small>'+plans143[k].slice(0,3).map((n,i)=>['Tiro propio','Rival','Desgaste'][i]+' '+(n>1?'+':'')+Math.round((n-1)*100)+'%').join(' · ')+'</small>';
 return header+info+'<h3>Formación</h3>'+buttons145('u43-formation',Object.fromEntries(['433','442','4231','352','343','532','541','451','424'].map(f=>[f,[...f].join('-')])),String(L.formation))+'<h3>Mentalidad</h3>'+buttons145('mentalityLive44',{contain:'Contener',defensive:'Reservado',balanced:'Normal',attacking:'Ofensivo',allout:'Ataque total'},L.mentality)+'<h3>Estilo de juego</h3><p>Los porcentajes ajustan la búsqueda del remate y el gasto físico. Cambiar el estilo o la mentalidad cancela la orden temporal.</p>'+buttons145('directionR7',styles,L.directionR7?.id??'balanced')+'<h3>Entradas</h3>'+buttons145('cmp42-tackle',{safe:'Prudentes',normal:'Normales',aggressive:'Agresivas'},L.tackles42?.home??'normal')+foot;
}

function bench(m,o){
 const positionsES={GK:'POR',CB:'DFC',RB:'LD',LB:'LI',DM:'MCD',CM:'MC',AM:'MCO',RW:'ED',LW:'EI',ST:'DC',LM:'MI',RM:'MD'};
 const lineOf=r=>r==='GK'?0:/^(CB|LB|RB|LWB|RWB)$/.test(r)?1:/^(DM|CM|AM|LM|RM)$/.test(r)?2:3;
 const t=m.teams.home, st=o.state||globalThis.EstadioDemo?.session?.state||null;
 const queue=[m.pendingSub,...(m.league.subQueueR51??[])].filter(Boolean), reserved=new Set(queue.flatMap(q=>[q.outId,q.inId])), left=Math.max(0,o.remaining-queue.length);
 const tab=o.tab145??'once', tabs=nav145(tab);
 if(tab!=='once')return sheet145(m,tab,tabs,o.clock145);
 const x=o.out?t.players.find(p=>p.id===o.out):null, y=o.in?t.players.find(p=>p.id===o.in):null;
 const color=t.color||'#3b82f6';
 const gkColor=t.keeperColor41||'#f59e0b';
 const shirtSvg=(p,isGk)=>{
  const c=isGk?gkColor:color;
  return '<svg viewBox="0 0 52 48" aria-hidden="true"><path d="M16 5 5 10 1 23l10 5 4-7v24h22V21l4 7 10-5-4-13-11-5-6 5h-8Z" fill="'+c+'" stroke="#ecf9ff" stroke-opacity=".78" stroke-width="1.5"/><text x="26" y="32" text-anchor="middle" font-size="15.5" font-weight="900" fill="'+colorInk(c)+'">'+esc(p.number)+'</text></svg>';
 };
 const slotRoles=globalThis.ctSlots143(m.league.formation);
 const roleOf=p=>slotRoles[m.league.slotMap34?.[p.id]??t.xi.indexOf(p.id)]??p.role;
 const gidOf=p=>p.globalId||p.id;

 const formRows={
  '433':[[8,9,10],[5,6,7],[1,2,3,4],[0]],
  '442':[[9,10],[5,6,7,8],[1,2,3,4],[0]],
  '4231':[[10],[7,8,9],[5,6],[1,2,3,4],[0]],
  '352':[[9,10],[4,5,6,7,8],[1,2,3],[0]],
  '343':[[8,9,10],[4,5,6,7],[1,2,3],[0]],
  '532':[[9,10],[6,7,8],[1,2,3,4,5],[0]],
  '541':[[10],[6,7,8,9],[1,2,3,4,5],[0]],
  '451':[[10],[5,6,7,8,9],[1,2,3,4],[0]],
  '424':[[7,8,9,10],[5,6],[1,2,3,4],[0]]
 };
 const rows=formRows[String(m.league.formation)]||formRows['433'];
 const startersBySlot=new Array(11).fill(null);
 const xiPlayers=t.xi.map(id=>t.players.find(p=>p.id===id)).filter(Boolean);
 xiPlayers.forEach((p,idx)=>{
  const sIdx=m.league.slotMap34?.[p.id];
  const slot=(Number.isInteger(sIdx)&&sIdx>=0&&sIdx<11&&!startersBySlot[sIdx])?sIdx:idx;
  if(slot<11&&!startersBySlot[slot])startersBySlot[slot]=p;
 });
 xiPlayers.forEach(p=>{if(!startersBySlot.includes(p)){const eIdx=startersBySlot.indexOf(null);if(eIdx>=0)startersBySlot[eIdx]=p;}});

 const roleNames={balanced:'Libre',target9:'Referencia',false9:'Falso 9',runner9:'Ruptura',wideWing:'Abierto',invertedWing:'Invertido',playmaker:'Organizador',ballWinner:'Recuperador',attackingFullback:'Ofensivo',anticipatingCB:'Anticipativo',sweeperKeeper:'Adelantado'};
 const roleCompat={
  GK:['balanced','sweeperKeeper'],
  CB:['balanced','anticipatingCB','ballWinner'],
  LB:['balanced','attackingFullback','ballWinner'],
  RB:['balanced','attackingFullback','ballWinner'],
  DM:['balanced','ballWinner','playmaker'],
  CM:['balanced','playmaker','ballWinner'],
  AM:['balanced','playmaker','false9'],
  LM:['balanced','wideWing','invertedWing'],
  RM:['balanced','wideWing','invertedWing'],
  LW:['balanced','wideWing','invertedWing'],
  RW:['balanced','wideWing','invertedWing'],
  ST:['balanced','target9','false9','runner9']
 };
 const activePlanSlot=Number.isInteger(st?.r14Team?.activePlan)?st.r14Team.activePlan:0;
 const liveRoles=m.league.roles1546||(st?.plans63?.[activePlanSlot]?.roles)||{};
 const shortSurname=nm=>{const parts=String(nm||'').trim().split(/\s+/);return parts.length>1?parts[parts.length-1]:parts[0];};

 const pitchRowsHtml=rows.map(row=>
  '<div class="ct1546-pitch-row">'+row.map(slotIdx=>{
   const p=startersBySlot[slotIdx];
   if(!p)return '';
   const cond=Math.round(m.condition[p.id]??100);
   const condCls=cond>=70?'is-hi':cond>=50?'is-mid':'is-lo';
   const slotR=slotRoles[slotIdx]||p.role;
   const isGk=slotR==='GK'||p.role==='GK';
   const kind=y?o.compat(p,y):'starter';
   const disabled=reserved.has(p.id)||(!!y&&(!left||kind==='keeper'));
   const sel=p.id===o.out;
   const curRole=liveRoles[p.id]||liveRoles[gidOf(p)]||'balanced';
   const roleTag=curRole!=='balanced'&&roleNames[curRole]?'<em class="ct1546-p-role">'+esc(roleNames[curRole])+'</em>':'';
   return '<button type="button" class="ct1546-pitch-node'+(sel?' is-selected':'')+(reserved.has(p.id)?' is-queued':'')+'" data-seg44="bench68-out" data-value44="'+esc(p.id)+'" aria-pressed="'+sel+'" '+(disabled?'disabled':'')+'>'
    +'<span class="ct1546-p-shirt">'+shirtSvg(p,isGk)+'<i class="ct1546-p-cond '+condCls+'">'+cond+'%</i></span>'
    +'<b class="ct1546-p-name">'+esc(shortSurname(p.name))+'</b>'
    +'<small class="ct1546-p-pos">'+esc(positionsES[slotR]??slotR)+'</small>'
    +roleTag
    +'</button>';
  }).join('')+'</div>'
 ).join('');

 const pitchHtml='<div class="ct1546-lineup-pitch" aria-label="Once titular en cancha"><div class="ct1546-pitch-lines" aria-hidden="true"></div>'+pitchRowsHtml+'</div>';

 let rolePanelHtml='';
 if(x){
  const slotR=roleOf(x);
  const availRoles=roleCompat[slotR]||roleCompat[x.role]||['balanced','playmaker','ballWinner'];
  const curRole=liveRoles[x.id]||liveRoles[gidOf(x)]||'balanced';
  const g=o.grades?.get(x.id), grade=g&&g.minutes>0&&Number.isFinite(g.rating)?g.rating.toFixed(1):'—';
  const cond=Math.round(m.condition[x.id]??100);
  rolePanelHtml='<div class="ct1546-role-bar">'
   +'<div class="ct1546-role-head"><div><b>'+esc(x.name)+'</b><small>'+esc(positionsES[slotR]??slotR)+' · Físico '+cond+'% · Nota '+grade+'</small></div><span class="ct1546-role-hint">Rol en cancha</span></div>'
   +'<div class="ct1546-role-chips" role="group" aria-label="Elegir rol">'
   +availRoles.map(rk=>'<button type="button" class="ct1546-role-chip'+(curRole===rk?' is-active':'')+'" data-role1546-pid="'+esc(x.id)+'" data-role1546-gid="'+esc(gidOf(x))+'" data-role1546-val="'+rk+'" aria-pressed="'+(curRole===rk)+'">'+esc(roleNames[rk]||rk)+'</button>').join('')
   +'</div></div>';
 }

 const benchCard=p=>{
  const cond=Math.round(m.condition[p.id]??100);
  const kind=x?o.compat(x,p):'neutral';
  const tone=kind==='natural'||kind==='secondary'?'green':kind==='adapt'?(lineOf(roleOf(x))===lineOf(p.role)?'yellow':'red'):kind==='keeper'?'red':'neutral';
  const unavail=t.retired.includes(p.id)||m.league.unavailable?.[p.id];
  const disabled=reserved.has(p.id)||!left||unavail||(!!x&&kind==='keeper');
  const natOvr=o.ability(p);
  const targetSlot=x?roleOf(x):p.role;
  const fitPrev=globalThis.CT1532?globalThis.CT1532.fitInfo(globalThis.CT1532.withSecondary(st,p),targetSlot,natOvr):null;
  const ovrTxt=fitPrev&&x&&fitPrev.delta<0?(natOvr+'→'+fitPrev.effective):String(natOvr);
  return '<button type="button" class="ct1546-sub-card '+tone+'" data-seg44="cmp42-in" data-value44="'+esc(p.id)+'" aria-pressed="'+(p.id===o.in)+'" '+(disabled?'disabled':'')+'>'
   +'<span class="ct1546-sub-shirt">'+shirtSvg(p,p.role==='GK')+'</span>'
   +'<span class="ct1546-sub-info"><b>'+esc(shortSurname(p.name))+'</b><small>'+esc(positionsES[p.role]??p.role)+' · OVR '+esc(ovrTxt)+'</small></span>'
   +'<span class="ct1546-sub-cond">'+cond+'%</span>'
   +'</button>';
 };

 const availBench=t.players.filter(p=>!t.xi.includes(p.id)&&!t.retired.includes(p.id)&&!m.league.unavailable?.[p.id]);
 const injuredBench=t.players.filter(p=>!t.xi.includes(p.id)&&m.league.unavailable?.[p.id]);
 const medHtml=injuredBench.length?'<div class="ct152-med-strip"><small>NO DISPONIBLES ('+injuredBench.length+')</small><ul>'+injuredBench.map(p=>{const ij=st?CT152.getInjury(st,gidOf(p)):null;return '<li><b>'+esc(p.name)+'</b><span>'+esc(ij?.label||'Lesionado')+(ij?.days?' · '+ij.days+'d':'')+'</span></li>';}).join('')+'</ul></div>':'';
 const pair=x&&y?'<div class="ct152-sub-bar"><span>Sale <b>'+esc(shortSurname(x.name))+'</b> → Entra <b>'+esc(shortSurname(y.name))+'</b></span><button type="button" class="ct152-primary-btn" data-live42="subR51add">Confirmar cambio</button></div>':(y?'<p class="ct152-sub-hint">Elegiste a <b>'+esc(y.name)+'</b>. Toca en la cancha al titular que sale.</p>':x?'<p class="ct152-sub-hint">Elige su rol arriba o toca a un suplente abajo para cambiarlo.</p>':'<p class="ct152-sub-hint">Toca una camiseta en la cancha para cambiar rol o sustituir.</p>');
 const qHtml=queue.length?'<div class="ct152-queue"><small>CAMBIOS EN COLA ('+queue.length+')</small>'+queue.map(q=>'<span>'+esc(shortSurname(t.players.find(p=>p.id===q.outId)?.name||q.outId))+' → '+esc(shortSurname(t.players.find(p=>p.id===q.inId)?.name||q.inId))+'</span>').join('')+'</div>':'';

 return '<section class="ct-bench-window ct1546-bench-visual" data-pick-step="'+(x?'in':'out')+'" role="dialog" aria-label="Alineación">'
  +'<header><div><small>'+esc(String(m.league.formation).split('').join('-'))+' · '+left+' cambios disponibles</small><h2>Alineación</h2></div><button data-live42="closeprofile" aria-label="Cerrar alineación">×</button></header>'
  +tabs
  +'<div class="ct1546-lineup-scroll">'
   +pitchHtml
   +rolePanelHtml
   +pair
   +qHtml
   +'<div class="ct1546-bench-window-tray"><div class="ct1546-tray-head"><h4>Sustituibles ('+availBench.length+')</h4><small>Toca para entrar</small></div><div class="ct1546-sub-grid">'+availBench.map(benchCard).join('')+'</div>'+medHtml+'</div>'
  +'</div>'
  +'<footer><button data-live42="closeprofile">Volver al partido</button></footer>'
  +'</section>';
}
// Visual-only pursuit: no ball ownership, match events, contacts, or statistics altered.
const blocks143=new WeakMap();
function coverVisual(frame,line,t,players){
 if(!frame.ball||!line)return frame;
 let group=blocks143.get(players);
 const now=performance.now();
 if(!group){group={time:now-16,offsets:{}};blocks143.set(players,group)}
 const dt=Math.max(0,Math.min(.05,(now-group.time)/1000));group.time=now;
 const positions={...frame.positions},ball=frame.ball,actor=ball.owner||line.actor;
 const target=line.after?.positions?.[line.target],pass=target&&['pass','long','through','cross'].includes(line.type);
 const lead=pass?.44*(1-t):0,fx=ball.x+lead*((target?.x??ball.x)-ball.x),fy=ball.y+lead*((target?.y??ball.y)-ball.y);
 const lock=[ball.owner,line.actor,line.target,line.shotTrace?.contact?.id,line.possessionContact44?.id,line.carry55?.opponent];
 for(const id in positions){
  if(players[id]?.role==='GK')continue;
  const p=positions[id],defend=id[0]!==actor?.[0],dx=fx-p.x,dy=fy-p.y,d=Math.hypot(dx*.68,dy*1.05);
  const near=defend&&d<24, weight=Math.min(1,Math.max(0,(d-2)/7)),off=group.offsets[id]??={x:0,y:0};
  const a=1-Math.exp(-dt*(near?14:9)),goalSide=id[0]==='h'?1:-1;
  let x=Math.max(-15,Math.min(15,dx*(near?.55:defend?.31:.18)))*weight;
  let y=Math.max(-18,Math.min(18,dy*(near?.52:defend?.42:.24)+(defend?goalSide*2:0)))*weight;
  if(lock.includes(id)){x=y=0}
  const f=lock.includes(id)?1-Math.exp(-22*dt):a;
  const vx=(x-off.x)*f,vy=(y-off.y)*f;
  const step=Math.min(1,dt*(near?24:17)/Math.max(.00001,Math.abs(vx)*.68,Math.abs(vy)*1.05));
  off.x+=vx*step;off.y+=vy*step;
  const scale=id===ball.owner?0:pass&&id===line.target?Math.max(0,1-t*2):1;
  if(!scale)off.x=off.y=0;
  // Reuse only transient render coordinates. Never write into the replay frame.
  const view=off.view??={};
  view.x=Math.min(100,Math.max(0,p.x+scale*off.x));view.y=Math.min(100,Math.max(0,p.y+scale*off.y));
  positions[id]=view;
 }
 return {...frame,positions};
}
const plans143={balanced:[1,1,1,[]],press:[1.20,1.10,1.10,['highpress']],defend:[.87,.82,.96,['lowblock']],space:[1.08,1.05,1.02,['possession','vertical']],wings:[1.07,1.03,1.03,['wings']]};
function plan143(p){
 const id=p.defense==='highpress'?'press':p.defense==='lowblock'?'defend':p.attack==='wings'?'wings':'balanced';
 const [own,against,fatigue]=plans143[id];return {id,own,against,fatigue};
}
window.EstadioDemo={restore145,incident145,reset144:players=>blocks143.delete(players),plans143,plan143,traceEnabled,tracePlayback,playbackReport,defensiveCue,formatMinute,rasterBackground,chance,familyLabels,visualRate,perfFrame,perfReport,standPaint,crowdLevel,bench,comparison,comment,coverVisual,scene,liveScene,tokenMarkup,leadup,clearCelebration,camera,crest,stats,live,choice,timing,cat,labels,matchKits,sectorColors,bulletin};
})();
document.addEventListener('DOMContentLoaded',()=>{const el=document.getElementById('launch-art');if(el)el.innerHTML='<svg viewBox="0 0 1200 690">'+EstadioDemo.scene('portada',{home:(globalThis.CTCatalog05?.clubs?.[0]?.identity?.colors?.home),away:(globalThis.CTCatalog05?.clubs?.[1]?.identity?.colors?.home)})+'</svg>';});
