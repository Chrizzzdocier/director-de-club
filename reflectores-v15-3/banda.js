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
 let i=(a.counter++*3)%stories.length;if(i===1&&s.history43[p.id]?.length)i=2;
 a.req={id:p.id,i,pledge:false};a.last=p.id;push(a,p.id,stories[i][0],s.date);
}
function minutes(s,p){return (s.history43[p.id]||[]).slice(-3).reduce((n,r)=>n+(r.minutes||0),0)}
function push(a,id,text,date,me=false){a.logs.push({id,text,date,me,read:me});if(a.logs.length>250)a.logs.shift()}
function book(s){
 const w=s.world40;w.phone147??={};let a=w.phone147[s.clubId];if(a)return a;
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
 const known=w.phone147[me],a=known||book(s),q=known?.req,game=r.games[i],rec=recs[i];
 const alter=(id,n)=>{const p=s.care[id];if(p)s.care[id]={...p,morale:cap(p.morale+n)}};
 if(q){
  const row=rec.players.find(x=>x.id===q.id&&x.clubId===me),t=Object.values(game.m.teams).find(x=>x.clubId===me);
  const ok=q.i===6?t.initialXI.some(k=>t.players.find(p=>p.id===k)?.globalId===q.id):row?.minutes>0;
  const unavailable=!t.players.some(p=>p.globalId===q.id&&!game.m.league.unavailable?.[p.id]);
  const delta=unavailable&&!ok?0:ok?(q.pledge?7:4):q.pledge?-8:q.honest?-1:-4;
  alter(q.id,delta);push(a,q.id,(delta===0?'Sé que no estaba habilitado. Lo volvemos a hablar.':stories[q.i][ok?1:2])+' · Ánimo '+(delta>0?'+':'')+delta,s.date);delete a.req;
 }
 for(const [k,v] of Object.entries(game.m.league.talk147||{})){alter(k,v);push(a,k,v>0?'Me ayudó la charla del descanso. Gracias.':'La charla me dejó tocado. Tenemos que hablar.',s.date)}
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
 const tag=p=>p.icon?'Club':position(p)+' · '+role(s,p,xi)+' · '+(mood(s,p)>72?'😄':mood(s,p)<53?'😟':'🙂')+' '+mood(s,p);
 const draw=id=>{
  const p=list.find(p=>p.id===id);
  if(p)for(const x of a.logs)if(x.id===id)x.read=true;
  const rows=a.logs.filter(x=>x.id===id),last=k=>a.logs.findLastIndex(x=>x.id===k);
  modal.innerHTML='<header><button data-back>‹</button><strong>'+(p?'Conversación':'Mi teléfono')+'</strong><button data-close>×</button></header>'+(p?
   '<div class="person147">'+avatar(p)+'<b>'+esc(p.name)+'<small>'+tag(p)+'</small></b></div><div class="chat147">'+rows.slice(-8).map(x=>'<p class="'+(x.me?'mine':'')+'">'+esc(x.text)+'<small>'+esc(x.date||'Pretemporada')+'</small></p>').join('')+'</div><section>'+(speak(s,id,null,xi)?.map(([label],k)=>k===4&&a.req?.id!==id?'':'<button data-say="'+k+'">'+esc(label)+'</button>').join('')||'<small>Volvemos a hablar después del partido.</small>')+'</section>':
   '<button data-mail>✉ Buzón institucional · '+native(s)+' sin leer ↗</button>'+list.sort((p,q)=>last(q.id)-last(p.id)).map(p=>{const n=a.logs.filter(x=>x.id===p.id&&!x.read).length;return '<button class="person147" data-contact="'+esc(p.id)+'">'+avatar(p)+'<b>'+esc(p.name)+'<small>'+tag(p)+'</small><span>'+esc(a.logs[last(p.id)]?.text)+'</span></b>'+(n?'<u>'+n+'</u>':'')+'</button>'}).join(''));
  modal.scrollTop=0;const chat=modal.querySelector('.chat147');if(chat)chat.scrollTop=chat.scrollHeight;
  modal.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset;
   if('mail'in t){modal.onclose=()=>modal.remove();modal.close();host.r14Go('inbox');return}
   if('close'in t||'back'in t&&!p){modal.close();return}
   if('back'in t)return draw();
   if(t.contact)return draw(t.contact);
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
function report(s,f,desk,plan){
 if(!f)return '';
 const me=s.clubId,id=f.home===me?f.away:f.home,op=style(s,id),p=plan||CT14Team.active(s)||{formation:desk.formation||'433',attack:'balanced',defense:'balanced'};
 const own=desk.lineup.map(k=>desk.players.find(q=>q.id===k)).filter(Boolean);
 const val=q=>(q.ovr||65)-Math.max(0,95-(s.condition[q.id]??95))*.12-(s.world40.dt146?.aches?.[q.id]||0)*2;
 const avg=t=>t.reduce((n,x)=>n+val(x),0)/Math.max(1,t.length);
 const other=members(s,id).filter(q=>!s.care[q.id]?.injury&&!s.care[q.id]?.suspension).sort((a,b)=>val(b)-val(a)).slice(0,11);
 const [fav,pit,form,weak,desc]=({press:['direct','possession','4231','343','Salta la primera línea con envíos directos.'],compact:['wings','direct','433','541','Abre el bloque con extremos.'],wide:['counter','direct','541','352','Protege las dos bandas y sal a la contra.'],counter:['possession','direct','4231','343','Conserva un mediocentro por detrás del balón.'],possession:['counter','possession','352','424','Dales la pelota y ataca los espacios.'],direct:['possession','counter','532','343','Asegura el segundo balón.']})[op]||['wings','direct','442','541','Alterna el lado del ataque.'];
 const tactic=(p.attack===fav?-13:p.attack===pit?13:0)+(p.formation===form?-8:p.formation===weak?9:0)+(op==='counter'&&p.defense==='highpress'?12:op==='possession'&&p.defense==='highpress'?-9:0);
 const risk=Math.round(cap(50+(other.length?avg(other)-avg(own):0)*3+(me===f.home?-4:4)+tactic)),tone=risk<40?'#5effb9':risk<63?'#ffd35b':'#ff698a';
 return '<div class="risk147" style="--risk:'+tone+'"><small>RIESGO ESTIMADO · '+esc(String(p.formation).split('').join('–'))+'</small><strong>'+risk+' / 100 · '+(risk<40?'Favorable':risk<63?'Parejo':'Difícil')+'</strong><div>'+Array.from({length:10},(_,i)=>'<i style="opacity:'+(i<Math.round(risk/10)?1:.15)+'"></i>').join('')+'</div><b>'+esc(s.world40.clubs[id]?.name||id)+' · '+esc(styles[op])+'</b><p>'+desc+'</p><small>Once, físico, localía y ajuste táctico '+(tactic>0?'+':'')+tactic+' pts</small></div>'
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
 const node=host.querySelector('.prep63-layout'),c=host.r14Desk(),slot=s.r14Team?.activePlan??0,plan=CT14Team.active(s)||{...c.plans()[slot],attack:'balanced',formation:desk.formation},pane=document.createElement('aside');
 const opt=(k,map)=>Object.entries(map).map(([id,v])=>'<button data-choice147="'+k+'" data-v="'+id+'" aria-pressed="'+(plan[k]===id)+'">'+v+'</button>').join('');
 pane.className='strategy147';pane.innerHTML=report(s,f,desk,plan)+'<h3>Dibujo</h3>'+opt('formation',Object.fromEntries(['433','442','4231','352','343','532','541'].map(x=>[x,x.split('').join('–')])))+'<h3>Con balón</h3>'+opt('attack',{balanced:'Equilibrio',wings:'↗ Bandas',direct:'↑ Directo',counter:'⚡ Contra',possession:'◉ Posesión'})+'<h3>Sin balón</h3>'+opt('defense',{balanced:'Equilibrio',lowblock:'▰ Bloque bajo',highpress:'▲ Presión'})+'<p role="status">Cambios guardados en el plan '+(slot+1)+'</p><button class="call147">☏ Hablar con el equipo</button>';
 node.querySelector('.plan63')?.remove();node.append(pane);
 const vs=host.querySelector('.fixture44-versus');if(vs){vs.querySelector('span')?.insertAdjacentHTML('afterbegin',EstadioDemo.crest(s.clubId));vs.querySelector('strong')?.insertAdjacentHTML('afterbegin',EstadioDemo.crest(f.home===s.clubId?f.away:f.home))}
 pane.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.className==='call147')return phone(host,s,desk.lineup);
  const q={...plan,[b.dataset.choice147]:b.dataset.v};
  if(q.attack==='counter'&&q.defense==='highpress'){if(b.dataset.choice147==='attack')q.defense='lowblock';else q.attack='balanced'}
  const scroll=window.scrollY,ans=c.changeTeam({kind:'savePlan',slot,plan:q,activate:true});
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
 modal.innerHTML='<header><strong>Charla del descanso</strong><button data-exit>×</button></header>'+(done?'<p>Ánimo para el segundo tiempo</p>'+Object.entries(done).map(([id,n])=>'<p>'+esc(m.teams.home.players.find(q=>q.globalId===id)?.name)+' '+(n>0?'+':'')+n+'</p>').join(''):'<section>'+['Elogiar el esfuerzo','Exigir más intensidad','Transmitir calma','Pedir concentración'].map((txt,i)=>'<button data-tone="'+i+'">'+txt+'</button>').join('')+'</section><button data-who="all" aria-pressed="'+(who==='all')+'">Todo el equipo</button>'+m.teams.home.xi.map(id=>{const p=m.teams.home.players.find(q=>q.id===id);return '<button class="person147" data-who="'+id+'" aria-pressed="'+(who===id)+'">'+portrait(p)+position(p)+' · '+esc(p.name)+'</button>'}).join(''))};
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
return {home,phone,book,prep,style,finish,half,pep,portrait,position,tier,request,speak};
})();
