(function (g) {
 'use strict';
 // Career staff board: native plans, native workload controls and position-aware development.
 const formations=['433','442','4231','352','343','532','541'];
 const mentality={contain:'Contención',defensive:'Reservada',balanced:'Equilibrada',attacking:'Ofensiva',allout:'Ataque total'};
 const scale={low:'Baja',normal:'Media',high:'Alta'};
 const attack={balanced:'Equilibrado',possession:'Posesión',direct:'Directo',wings:'Bandas',counter:'Contraataque'};
 const defense={balanced:'Equilibrada',lowblock:'Bloque bajo',highpress:'Presión alta'};
 const fields={pace:'Velocidad',passing:'Pase',vision:'Visión',defence:'Defensa',finishing:'Definición',stamina:'Resistencia',keeping:'Portería'};
 const position={GK:'POR',CB:'DFC',LB:'LI',RB:'LD',DM:'MCD',CM:'MC',AM:'MCO',LM:'MI',RM:'MD',RW:'ED',LW:'EI',ST:'DC'};
 const work={
  normal:{label:'Semana equilibrada',desc:'Combina recuperación y desarrollo habitual.'},
  rest:{label:'Recuperación',desc:'Reduce la carga y favorece la recuperación. No genera progreso técnico durante los días de descanso.'},
  focus:{label:'Trabajo intenso',desc:'Aumenta el trabajo de desarrollo de jugadores aptos, pero el esfuerzo adicional reduce la recuperación.'},
  adapt:{label:'Ensayo táctico',desc:'Mantiene una carga equilibrada y practica los apoyos del plan activo durante el intervalo entre partidos. No cambia atributos ni velocidad.'}
 };
 const choices=Object.keys(work), safe=/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/;
 const trained={
  GK:['keeping','vision','passing','stamina'],
  CB:['defence','passing','stamina','pace'],
  LB:['defence','passing','stamina','pace'],RB:['defence','passing','stamina','pace'],
  DM:['defence','passing','vision','stamina'],
  CM:['passing','vision','stamina','defence'],AM:['passing','vision','finishing','stamina'],
  LM:['pace','passing','vision','stamina'],RM:['pace','passing','vision','stamina'],
  LW:['pace','finishing','passing','stamina'],RW:['pace','finishing','passing','stamina'],
  ST:['finishing','pace','passing','stamina']
 };
 const roles={balanced:'Libre',target9:'Referencia',false9:'Falso nueve',runner9:'Ruptura',wideWing:'Extremo abierto',invertedWing:'Extremo invertido',playmaker:'Organizador',ballWinner:'Recuperador',attackingFullback:'Lateral ofensivo',anticipatingCB:'Central anticipativo',sweeperKeeper:'Portero adelantado'};
 const compatible={
  GK:['sweeperKeeper'],CB:['anticipatingCB','ballWinner'],LB:['attackingFullback','ballWinner'],RB:['attackingFullback','ballWinner'],DM:['ballWinner','playmaker'],CM:['playmaker','ballWinner'],AM:['playmaker','false9'],LM:['wideWing','invertedWing'],RM:['wideWing','invertedWing'],LW:['wideWing','invertedWing'],RW:['wideWing','invertedWing'],ST:['target9','false9','runner9']
 };
 const baseline=p=>p.role==='GK'?['keeping','vision']:['CB','LB','RB','DM'].includes(p.role)?['defence','passing']:['CM','AM'].includes(p.role)?['passing','vision']:['finishing','pace'];
 const permitted=p=>trained[p.role]??['passing','vision','stamina'];
 const isMode=x=>choices.includes(x);
 const own=(s)=>Object.values(s.world40?.economy?.contracts??{}).filter(c=>c?.clubId===s.clubId&&c.startDay<=s.world40.day&&s.world40.day<=c.endDay).map(c=>c.playerId);
 const fail=(why='La instrucción de entrenamiento no es válida.')=>{throw new Error(why);};
 function active(s) {
  const i=s?.r14Team?.activePlan;
  return Number.isInteger(i)&&i>=0&&i<3&&s.plans63?.[i]?{...s.plans63[i],formation:s.shape44??s.plans63[i].formation,slot:i}:null;
 }
 function validate(s, native=null){
  const meta=s.r14Team;
  if(meta!==undefined){
   if(!meta||typeof meta!=='object'||Array.isArray(meta))fail();
   if(meta.activePlan!==undefined&&!active(s))fail('La partida contiene un plan activo inválido.');
   const week=meta.week;
   if(meta.familiar!==undefined){
    const f=meta.familiar;
    if(!f||typeof f!=='object'||!s.world40?.clubs?.[f.club]||f.db?.v!==1||f.db.day>s.world40.day)fail('La adaptación táctica no es válida.');
    if(native)native(f.db);
   }
   if(week!==undefined&&(!week||!isMode(week.plan)||typeof week.club!=='string'||!s.world40?.clubs?.[week.club]||!Number.isInteger(week.day)||week.day<0||week.day>s.world40.day))fail('La semana de entrenamiento no es válida.');
  }
  for(const [id,care] of Object.entries(s.care??{})) {
   if(care?.focus14!==undefined&&(!safe.test(id)||!Object.hasOwn(fields,care.focus14)))fail('La partida contiene una especialización inválida.');
  }
  return true;
 }
 function focusFor(row,p){
  const k=row?.focus14;
  if(!permitted(p).includes(k))return null;
  // Same development budget as before: reallocate two ordinary growth components.
  return [k,baseline(p).find(x=>x!==k)??'passing'];
 }
 function kitPlayers(s,deps){
  const view=deps?.squad?.(s);
  if(view?.players)return view.players;
  return own(s).map(id=>s.world40.people?.[id]).filter(Boolean);
 }
 function change(s, cmd, deps={}){
  if(!cmd||typeof cmd!=='object'||!s.world40||s.world40.club79?.manager?.dismissed)fail('No puedes asignar trabajo a este club.');
  const meta=s.r14Team??{};
  const players=()=>kitPlayers(s,deps);
  if(cmd.kind==='savePlan'||cmd.kind==='activatePlan'){
   if(!deps.plans||!deps.normalizePlan)fail('El editor táctico no está conectado.');
   const slot=cmd.slot;
   if(!Number.isInteger(slot)||slot<0||slot>2)fail('Elige una de las tres pizarras.');
   const book=deps.plans(s.plans63);
   if(cmd.kind==='savePlan'){
    const roleKeys=Object.entries(cmd.plan?.roles??{});
    const allowed=new Map(players().map(p=>[p.id,p]));
    if(roleKeys.some(([id,r])=>!allowed.has(id)||r!=='balanced'&&!compatible[allowed.get(id).role]?.includes(r)))fail('Ese rol no está disponible para el puesto del futbolista.');
    if(cmd.plan?.attack==='counter'&&cmd.plan?.defense==='highpress')fail('Elige un bloque bajo o equilibrado para contragolpear; la presión alta y el contragolpe son incompatibles en este motor.');
    book[slot]=deps.normalizePlan({...cmd.plan,slot});
   }
   const next={...s,plans63:book,r14Team:{...meta}};
   if(cmd.kind==='activatePlan'||cmd.activate||meta.activePlan===slot){
    next.r14Team.activePlan=slot;
    const form=book[slot].formation;
    if(!formations.includes(form))fail('Esta formación no está disponible para el registro del once.');
    const set=deps.squad?.(s);
    return set&&deps.setSquad?deps.setSquad(next,set.lineup,form):{...next,shape44:form};
   }
   return next;
  }
  const rows=players();
  const care={...s.care};
  if(cmd.kind==='promote'){
   const set=deps.squad?.(s), p=rows.find(x=>x.id===cmd.id), old=rows.find(x=>x.id===cmd.replace);
   if(!set||!deps.setSquad||!p?.available||!Number.isFinite(p.age)||p.age<16||p.age>21||!old||set.lineup.includes(p.id)||!set.lineup.includes(old.id)||(p.role==='GK')!==(old.role==='GK'))fail('Ese juvenil o esa plaza no están disponibles en el próximo encuentro.');
   return deps.setSquad(s,set.lineup.map(x=>x===old.id?p.id:x),set.formation);
  }
  if(cmd.kind==='week'){
   if(!isMode(cmd.plan))fail();
   if(cmd.plan==='adapt'&&!active(s))fail('Primero guarda y usa un plan táctico para poder ensayarlo.');
   for(const p of rows){
    if(!care[p.id])continue;
    // Do not set injured players to intense work; keep genuine native load.
    const injured=care[p.id].injury?.days>0||care[p.id].returnDays>0;
    care[p.id]={...care[p.id],plan:injured&&cmd.plan==='focus'?'rest':cmd.plan==='adapt'?'normal':cmd.plan};
   }
   return {...s,care,r14Team:{...meta,week:{plan:cmd.plan,club:s.clubId,day:s.world40.day}}};
  }
  if(cmd.kind==='specialism'){
   const p=rows.find(x=>x.id===cmd.id);
   if(!p||!care[p.id]||(cmd.focus!=='normal'&&!permitted(p).includes(cmd.focus)))fail('El trabajo elegido no corresponde a un futbolista de esta plantilla.');
   care[p.id]={...care[p.id]};
   if(cmd.focus==='normal')delete care[p.id].focus14;
   else care[p.id].focus14=cmd.focus;
   return {...s,care};
  }
  fail();
 }
 const coach='career14';
 const planTokens=p=>[p.attack,p.defense].filter(k=>k!=='balanced');
 function bindFamiliar(m,s,day){
  const p=active(s), f=s.r14Team?.familiar;
  if(!p||m.teams.home.clubId!==s.clubId)return;
  m.league.ct14FamiliarXI=m.teams.home.xi.map(id=>m.teams.home.players.find(p=>p.id===id)?.globalId).filter(Boolean);
  if(!f?.db||f.club!==s.clubId)return;
  m.league.sessionFamiliar58={coach,day,db:f.db,initialPlan59:planTokens(p)};
 }
 function learn(s,r,{day,days,apply}={}){
  const activePlan=active(s);
  const f=r?.focus,m=f?.m;
  if(!activePlan||!m||!m.done||m.teams.home.clubId!==s.clubId||m.league.cpu||typeof apply!=='function')return null;
  const events=m.events.filter(e=>e.coach58?.home&&['pass','carry','hold','loss','duel','shot','header'].includes(e.type));
  if(!events.length)return null;
  const patterns=new Map();
  for(const e of events){
   const k=JSON.stringify(e.coach58.home);
   patterns.set(k,(patterns.get(k)??0)+1);
  }
  const [leading,count]=[...patterns].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];
  const roster=new Map(m.teams.home.players.map(p=>[p.id,p.globalId]));
  const atStart=m.league.ct14FamiliarXI??m.teams.home.xi.map(id=>roster.get(id));
  const chosen=[...new Set(atStart.filter(Boolean))];
  const w=s.r14Team?.week;
  const previous=s.r14Team.familiar?.club===s.clubId?s.r14Team.familiar:null;
  if(previous?.lastFixture===f.f.id)return s.r14Team;
  const body={club:s.clubId,coach,players:chosen,day};
  const dose=Math.min(1,Math.max(.02,count/events.length));
  let db=apply(previous?.db,{...body,plan:JSON.parse(leading),id:'match:'+f.f.id,kind:'match',dose});
  // Training takes effect upon advancing through a real recovery interval.
  const didPractice=w?.club===s.clubId&&w.plan==='adapt'&&days>0;
  if(didPractice)db=apply(db,{...body,plan:planTokens(activePlan),id:'training:'+f.f.id,kind:'training',dose:Math.min(1,days/7)});
  return {...s.r14Team,familiar:{club:s.clubId,db,lastFixture:f.f.id,official:(previous?.official??0)+1,practice:(previous?.practice??0)+Number(didPractice)}};
 }
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const SHIRT='<svg viewBox="0 0 40 36" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M13 4 1 15l7 7 5-5v15h14V17l5 5 7-7-12-11c-3 4-11 4-14 0Z"/></svg>';
 const section=(label,title,sub,contents)=>'<section class="ct14-team"><header><span>'+E(label)+'</span><h2>'+E(title)+'</h2><p>'+E(sub)+'</p></header>'+contents+'<p class="ct14-team-status" role="status"></p></section>';
 const picker=(key,label,dict,current)=>'<fieldset><legend>'+E(label)+'</legend><div class="ct14-team-options">'+Object.entries(dict).map(([v,t])=>'<label><input type="radio" name="'+E(key)+'" value="'+E(v)+'"'+(v===current?' checked':'')+'><span>'+E(t)+'</span></label>').join('')+'</div></fieldset>';
 const fLabel=k=>k.split('').join('–');
 const plName=p=>p.displayName??p.name??p.id;
 const stdPlayers=(s,w)=> (w.own??[]).map(p=>({...p,role:p.role??s.world40?.people?.[p.id]?.role}));
 const english=new Map(Object.entries({
  'Equipo / Pizarra':'Squad / Tactics','Planes de partido':'Match plans',
  'Edita tres planteamientos diferentes. El que quede en uso sale al césped y también se aplica al simular. Puedes cambiarlo antes del partido.':'Build three distinct plans. Your active plan applies in live matches and quick simulations. You can change it before kickoff.',
  'Nombre del plan':'Name','Guardar y usar':'Save and use','Solo guardar':'Save only','Formación':'Formation','Mentalidad':'Mentality','Construcción ofensiva':'Attack','Comportamiento defensivo':'Defence','Amplitud':'Width','Altura defensiva':'Defensive line','Intensidad':'Intensity','Instrucciones individuales':'Player instructions',
  'Contención':'Contain','Reservada':'Cautious','Equilibrada':'Balanced','Equilibrado':'Balanced','Ofensiva':'Positive','Ataque total':'All out','Baja':'Low','Media':'Medium','Alta':'High','Posesión':'Possession','Directo':'Direct','Bandas':'Wide play','Contraataque':'Counterattack','Bloque bajo':'Low block','Presión alta':'High press',
  'Libre':'Default','Referencia':'Target forward','Falso nueve':'False nine','Ruptura':'Runner','Extremo abierto':'Wide winger','Extremo invertido':'Inverted winger','Organizador':'Playmaker','Recuperador':'Ball winner','Lateral ofensivo':'Attacking full-back','Central anticipativo':'Anticipating centre-back','Portero adelantado':'Sweeper keeper',
  'Equipo / Entrenamiento':'Squad / Training','Plan semanal':'Weekly plan','Instrucción opcional para todo el plantel. Se usa al avanzar el juego deportivo y puedes sustituirla cuando quieras. No adelanta la fecha.':'Optional instructions for the squad. They apply when the season progresses and can be changed any time. Selecting one does not change the date.',
  'Semana equilibrada':'Balanced week','Combina recuperación y desarrollo habitual.':'Balances recovery and normal development.','Recuperación':'Recovery','Reduce la carga y favorece la recuperación. No genera progreso técnico durante los días de descanso.':'Reduces workload to improve recovery. Rest days do not add technical development.',
  'Trabajo intenso':'Intensive training','Aumenta el trabajo de desarrollo de jugadores aptos, pero el esfuerzo adicional reduce la recuperación.':'Increases development work for fit players, but the extra effort reduces recovery.',
  'Ensayo táctico':'Tactical rehearsal','Mantiene una carga equilibrada y practica los apoyos del plan activo durante el intervalo entre partidos. No cambia atributos ni velocidad.':'Balances workload while practising the active plan between matches. It does not change attributes or speed.',
  'Plan en uso:':'Current plan:','Se conserva el plan individual actual de cada jugador.':'Players keep their current individual plans.','Últimas cargas reales':'Recent recorded workloads','Aún no hay cargas registradas en la carrera.':'No training loads have been recorded yet.',
  'Equipo / Desarrollo':'Squad / Development','Especialización':'Specialisation','Reorienta el desarrollo de un futbolista hacia una capacidad de su puesto. No añade progreso gratuito: edad, salud, minutos, potencial y carga siguen limitando el crecimiento.':'Direct development towards one skill for the player’s position. Growth still depends on age, health, minutes, potential and workload.',
  'Desarrollo habitual':'Normal development','Habitual':'Normal','Velocidad':'Pace','Pase':'Passing','Visión':'Vision','Defensa':'Defending','Definición':'Finishing','Resistencia':'Stamina','Portería':'Goalkeeping','Todavía no hay cambios de atributos registrados.':'No attribute changes have been recorded yet.','No hay jugadores inscritos para asignar.':'There are no registered players to assign.',
  'Equipo / Formación':'Squad / Youth development','Cantera':'Academy','Explora candidatos con informes graduales o da un puesto en el once a un juvenil inscrito y disponible.':'Scout prospects with progressive reports, or give an available registered youth player a place in the starting XI.',
  'Futbolistas del club':'Club youth','Promover al once en lugar de:':'Promote to the starting XI in place of:','El once y la disponibilidad respetan la inscripción y las reglas de la próxima jornada.':'Availability and the starting XI follow the registration rules for the next matchday.',
  'No hay juveniles disponibles en el club.':'There are no youth players available at this club.','Informes':'Reports','Cerrar seguimiento':'Stop scouting','Sin encargos de observación.':'No scouting assignments.','Jugadores para observar':'Players to scout','Enviar ojeador':'Send scout','No hay más candidatos en este ciclo.':'There are no more prospects in this cycle.',
  'No se pudo guardar este cambio.':'This change could not be saved.'
 }));
 function localise(el,ctx){
  if(ctx.locale!=='en')return;
  const walk=el.ownerDocument.createTreeWalker(el,4);
  while(walk.nextNode()){
   const t=walk.currentNode, raw=t.nodeValue, code=raw.trim();
   if(!code||t.parentElement?.closest('[translate=no]'))continue;
   if(english.has(code)){t.nodeValue=raw.replace(code,english.get(code));continue;}
   t.nodeValue=raw.replace(/Próximo rival · /g,'Next opponent · ').replace(/Resultados registrados: /g,'Results on record: ').replace(/Trabajo registrado:/g,'Work on record:').replace(/ partidos oficiales y /g,' competitive matches and ').replace(/ ensayos tácticos\. El apoyo depende de quién ocupa el once y del plan utilizado\./g,' tactical rehearsals. Support play depends on the XI and plan used.').replace(/ · En uso/g,' · Active').replace(/ encargos restantes · /g,' assignments left · ').replace(/ observaciones activas\./g,' active assignments.').replace(/ años\b/g,' years').replace(/ · En el once/g,' · In the starting XI').replace(/ · No elegible para la próxima jornada/g,' · Unavailable next matchday').replace(/ · Disponible/g,' · Available').replace(/Progreso registrado: /g,'Recorded gains: ').replace(/ min disputados · /g,' minutes played · ');
  }
 }
 const boardRows={
  '433':[[8,9,10],[5,6,7],[1,2,3,4],[0]],'442':[[7,9],[8,5,6,10],[1,2,3,4],[0]],
  '4231':[[9],[8,7,10],[5,6],[1,2,3,4],[0]],'352':[[7,9],[8,5,6,10,4],[1,2,3],[0]],
  '343':[[8,9,10],[1,5,6,7],[2,3,4],[0]],'532':[[9,10],[5,6,7],[1,2,3,4,8],[0]],
  '541':[[9],[5,6,7,10],[1,2,3,4,8],[0]]
 };
 const strategy={
  balanced:[['Equilibrar','Balance'],['Mantiene la estructura de partida, sin añadir preferencia de ataque o defensa.','Keeps the initial shape without adding an attacking or defensive preference.'],'M22 18h20m-10-9v18 M22 18l4-3m-4 3 4 3m16-3-4-3m4 3-4 3'],
  possession:[['Conservar y avanzar','Keep and advance'],['Prioriza apoyos y circulación; el plan baja un poco la posición objetivo en ataque.','Prioritises passing support and circulation, slightly lowering attacking targets.'],'M16 25l16-16 16 16H16m16-16-5 2m5-2-1 5m17 11-5-3m5 3-5 1'],
  direct:[['Atacar vertical','Go direct'],['Busca progresar antes y adelanta la posición objetivo. Depende de que haya espacio.','Looks for earlier progression and pushes targets higher. It still depends on space.'],'M32 29V7m0 0-6 6m6-6 6 6'],
  wings:[['Abrir el campo','Use the flanks'],['Amplía los apoyos al atacar. No fuerza centros si no hay una opción viable.','Widens attacking support. It does not force a cross without a viable option.'],'M31 25 12 12m0 0 7 1m-7-1 1 6m20 7 19-13m0 0-7 1m7-1-1 6'],
  counter:[['Salir al contraataque','Counter quickly'],['Adelanta la posición objetivo del ataque para aprovechar la salida. No combina con presión alta.','Moves attacking targets forward to support a break. Incompatible with high pressing.'],'M16 29 31 18l17-9m0 0-6 0m6 0-3 6'],
  lowblock:[['Cerrar espacios','Sit deeper'],['Retrasa la posición objetivo al defender. Complementa un plan de espera.','Moves defensive targets deeper. Complements a patient game plan.'],'M17 24h30m-22-7h14m-7 0v-6m0 6-4-3m4 3 4-3'],
  highpress:[['Presionar arriba','Press high'],['Adelanta el bloque sin balón; el entrenador del motor eleva el ritmo salvo indicación que prevalezca.','Pushes up the block without the ball. The engine raises tempo unless a stronger instruction overrides it.'],'M16 28 23 10m9 18V10m16 18-7-18m-22 4 4-4 2 5m4-1 3-4 3 4m4 1 2-5 4 4']
 };
 const strategySvg=k=>'<svg viewBox="0 0 64 36" aria-hidden="true"><rect x="3" y="3" width="58" height="30" rx="2"/><path class="board-line" d="M32 3v30"/><circle class="board-line" cx="32" cy="18" r="5"/><path class="strategy-path" d="'+strategy[k][2]+'"/></svg>';
 function pitch14(formation,people=[],mismatches=[],mini=false){
  const rows=boardRows[formation]??boardRows['433'], width=308,height=198;
  const dots=rows.flatMap((row,ri)=>row.map((slot,ci)=>{
   const p=people[slot], diag=mismatches[slot];
   const y=23+(height-46)*ri/(rows.length-1), x=(ci+1)*width/(row.length+1);
   const fit=diag?.ajuste==='fuera'?'out':diag?.ajuste==='secundaria'?'secondary':'native';
   const text=p?.number??diag?.puesto??'';
   return '<g class="ct14-lineup-marker" data-fit="'+fit+'" data-slot14="'+slot+'"'+(p?' data-player14="'+E(p.id)+'"':'')+'><circle cx="'+x+'" cy="'+y+'" r="'+(mini?6:11)+'"/>'+(!mini&&text?'<text x="'+x+'" y="'+(y+3.4)+'" text-anchor="middle">'+E(text)+'</text>':'')+'</g>';
  })).join('');
  return '<svg '+(mini?'aria-hidden="true"':'role="img" aria-label="Esquema de posiciones"')+' class="ct14-plan-pitch'+(mini?' ct14-plan-mini':'')+'" viewBox="0 0 308 198"><rect x="5" y="5" width="298" height="188" rx="5"/><path d="M5 99h298 M99 5v25h110V5 M99 193v-25h110v25"/><circle cx="154" cy="99" r="25"/>'+dots+'</svg>';
 }
 function panelPlans(s,w,el,ctx,doChange,slot=0,selected=null){
  const book=ctx.plans?.()??s.plans63;
  if(!book)return false;
  const t=(a,b)=>ctx.locale==='en'?b:a;
  const activeSlot=s.r14Team?.activePlan,p=book[slot],draft=selected??{...p,roles:{...p.roles}};
  const ro=stdPlayers(s,w);
  const nativeSquad=g.Comunidad05?.plantilla?.(s);
  const nativeIds=nativeSquad?.lineup??[];
  const byId=new Map((nativeSquad?.players??[]).map(q=>[q.id,q]));
  const lineup=nativeIds.map(k=>byId.get(k));
  const slots=lineup.length===11?g.Comunidad05?.diagnosticar?.(nativeSquad.players,nativeIds,draft.formation)??[]:[];
  const rivals=ctx.tt?.batch?.find(x=>x.home===s.clubId||x.away===s.clubId);
  const rival=rivals&&(rivals.home===s.clubId?rivals.away:rivals.home);
  const record=rival?(s.results??[]).filter(r=>r.home===rival||r.away===rival).slice(-3).map(r=>r.home===rival?r.homeGoals+'–'+r.awayGoals:r.awayGoals+'–'+r.homeGoals).join(' · '):'';
  const planImpact=(pl)=>{
   const ev=rivals&&nativeSquad&&g.Banda147?.evaluate?g.Banda147.evaluate(s,rivals,nativeSquad,pl):null;
   const mods=g.EstadioDemo?.plan143?g.EstadioDemo.plan143(pl):{own:1,against:1,fatigue:1};
   const ownP=Math.round((mods.own-1)*100), agP=Math.round((mods.against-1)*100), fatP=Math.round((mods.fatigue-1)*100);
   const score=ev?ev.risk:Math.round(50+agP*1.2+fatP*.8-ownP*.9);
   const level=ev?ev.level:(score<45?'green':score<62?'amber':'red');
   const lbl=ev?ev.label:(level==='green'?t('Favorable','Favourable'):level==='amber'?t('Parejo','Balanced'):t('Exigente','High risk'));
   return {level,lbl,score,ownP,agP,fatP,hasRival:!!ev};
  };
  const plans=book.map((plan,i)=>{
   const imp=planImpact(plan);
   return '<button type="button" class="ct14-plan-file" data-ct-plan-tab="'+i+'" aria-pressed="'+(i===slot)+'" data-level="'+imp.level+'"><span class="ct14-plan-id">0'+(i+1)+'</span>'+pitch14(plan.formation,[],[],true)+'<b translate="no">'+E(plan.name)+'</b><small>'+fLabel(plan.formation)+' · '+(activeSlot===i?t('En uso','Active'):t('Alternativa','Alternative'))+'</small><span class="r149-semaphore" data-level="'+imp.level+'" aria-label="'+t('Impacto','Impact')+': '+E(imp.lbl)+'"><i aria-hidden="true"></i>'+E(imp.lbl)+(imp.hasRival?' · '+imp.score+'/100':'')+'</span><small class="r149-plan-metrics">'+t('Ataq','Att')+' '+(imp.ownP>0?'+':'')+imp.ownP+'% · '+t('Def','Def')+' '+(imp.agP>0?'+':'')+imp.agP+'% · '+t('Fís','Fat')+' '+(imp.fatP>0?'+':'')+imp.fatP+'%</small></button>';
  }).join('');
  const formationsControl=formations.map(k=>'<button type="button" class="ct14-formation" data-plan-field="formation" data-plan-value="'+k+'" aria-pressed="'+(draft.formation===k)+'">'+pitch14(k,[],[],true)+'<b>'+fLabel(k)+'</b></button>').join('');
  const cards=(field,keys)=>'<div class="ct14-strategy-cards" role="group">'+keys.map(k=>{
   const v=strategy[k], current=draft[field]===k;
   const cand={...draft,[field]:k};
   const mods=g.EstadioDemo.plan143(cand), imp=planImpact(cand);
   const rates=[mods.own,mods.against,mods.fatigue].map((n,i)=>[t('A favor','For'),t('En contra','Against'),t('Desgaste','Fatigue')][i]+' '+(n>1?'+':'')+Math.round((n-1)*100)+'%').join(' · ');
   return '<button type="button" class="ct14-strategy-card" data-plan-field="'+field+'" data-plan-value="'+k+'" aria-pressed="'+current+'" data-level="'+imp.level+'"><div class="r149-card-top">'+strategySvg(k)+'<span class="r149-semaphore r149-sem-mini" data-level="'+imp.level+'"><i aria-hidden="true"></i>'+E(imp.lbl)+'</span></div><strong>'+t(...(k==='balanced'&&field==='defense'?['Defensa equilibrada','Balanced defence']:v[0]))+'</strong><small>'+t(...v[1])+'</small><small class="rates143">'+rates+'</small></button>';
  }).join('')+'</div>';
  const more=(field,title,dict)=>'<div class="ct14-tweak"><strong>'+title+'</strong><div class="ct14-team-options" role="group">'+Object.entries(dict).map(([v,n])=>'<button type="button" data-plan-field="'+field+'" data-plan-value="'+v+'" aria-pressed="'+(draft[field]===v)+'">'+n+'</button>').join('')+'</div></div>';
  const rows=ro.map(q=>{const rk=draft.roles[q.id]??'balanced';return '<button type="button" class="ct1545-plan-row" data-plan-role-btn="'+E(q.id)+'" data-role-pos="'+E(q.role)+'"><span translate="no">'+E(plName(q))+'</span><span class="pr-role">'+E(roles[rk]||rk)+'</span></button>';}).join('');
  const preserve=el.querySelector('.ct14-tactic-options')?.open??true, preserveRoles=el.querySelector('.ct14-individual')?.open??false;
  const names=lineup.map((q,i)=>q?'<li data-fit="'+E(slots[i]?.ajuste??'natural')+'"><b>'+E(q.number??'')+'</b><span translate="no">'+E(q.name)+'</span><small title="'+t('Ajuste de posición','Position fit')+'">'+E(slots[i]?.puesto??position[q.role]??'')+'</small></li>':'').join('');
  const bench=(nativeSquad?.players??[]).filter(x=>!nativeIds.includes(x.id)&&x.available).slice(0,5);
  const alternatives=bench.length?'<div class="ct14-lineup-bench"><h4>'+t('Alternativas disponibles','Available alternatives')+'</h4><ul>'+bench.map(q=>'<li><b>'+E(position[q.role]??'—')+'</b><span translate="no">'+E(q.name)+'</span><small>'+E(q.condition)+'%</small></li>').join('')+'</ul></div>':'';
  const field='<aside class="ct14-board-roster" tabindex="-1"><div class="ct14-board-roster-top"><span>'+t('TU ONCE','STARTING XI')+'</span><strong>'+fLabel(draft.formation)+'</strong></div>'+pitch14(draft.formation,lineup,slots)+'<p>'+t('Previa de tus titulares en este dibujo. El partido se juega con el plan que actives.','Preview of your current XI in this shape. The active plan is used at kickoff.')+'</p><div class="ct14-xi-legend" aria-label="'+t('Compatibilidad del once','Starting XI fit')+'"><span>'+t('Natural','Natural')+'</span><span>'+t('Secundaria','Secondary')+'</span><span>'+t('Fuera de puesto','Out of position')+'</span></div><ul>'+names+'</ul>'+alternatives+'<button type="button" data-r14to="lineup">'+t('Editar alineación','Edit starting XI')+'</button></aside>';
  const archive=s.r14Team?.familiar;
  const meta=rival?'<aside class="ct14-team-opponent"><strong>'+t('Próximo rival','Next opponent')+' · '+E(ctx.name?.(rival)??s.foundation43?.[rival]?.name??rival)+'</strong><small>'+E(rivals.date)+(record?' · '+t('Últimos resultados registrados: ','Recent results on record: ')+E(record):'')+'</small></aside>':'';
  const workTag=archive?.club===s.clubId?'<p class="ct14-tactic-familiar">'+t('Trabajo registrado','Work on record')+': '+Number(archive.official)+' '+t('partidos oficiales y','competitive matches and')+' '+Number(archive.practice)+' '+t('ensayos tácticos. Mejora los apoyos del once familiarizado, no sus atributos.','rehearsals. Improves support from a familiar XI without changing attributes.')+'</p>':'';
  el.innerHTML=section(t('Equipo / Pizarra','Squad / Tactics'),t('Planes de partido','Match plans'),t('Dibuja tu próximo partido. Guarda variantes y elige cuál saldrá al campo.','Shape your next match. Save alternatives and choose which plan goes onto the pitch.'),meta+'<p>'+t('Los porcentajes indican cambios en la probabilidad de buscar remate y en el desgaste. Se muestra el plan combinado. Presión alta y bloque bajo tienen prioridad sobre bandas.','Percentages adjust shot decisions and fatigue. High press and low block take priority over wing play.')+'</p><div class="ct14-team-tabs" aria-label="'+t('Tres pizarras','Three plans')+'">'+plans+'</div><div class="ct14-tactic-layout"><div class="ct14-tactic-main"><div class="ct14-tactic-apply"><label>'+t('Nombre del plan','Name')+'<input data-ct-plan-name type="text" maxlength="28" value="'+E(draft.name)+'"></label><div><button type="button" class="ct14-team-primary" value="save-use">'+t('Guardar y usar','Save and use')+'</button> <button type="button" value="save">'+t('Solo guardar','Save only')+'</button></div><small data-plan-draft>'+((JSON.stringify(draft)===JSON.stringify(p))?(activeSlot===slot?t('Este plan está en uso.','This plan is active.'):t('Alternativa guardada.','Saved alternative.')):t('Cambios sin guardar.','Unsaved changes.'))+'</small><button type="button" class="ct14-plan-view-xi">'+t('Ver once y alternativas','View XI and alternatives')+'</button></div><h3>'+t('Formación','Formation')+'</h3><div class="ct14-formation-rail">'+formationsControl+'</div><h3>'+t('Con balón','With the ball')+'</h3>'+cards('attack',['balanced','possession','direct','wings','counter'])+'<h3>'+t('Sin balón','Without the ball')+'</h3>'+cards('defense',['balanced','lowblock','highpress'])+workTag+'<details class="ct14-tactic-options" '+(preserve?'open':'')+'><summary>'+t('Ajustes finos del bloque','Fine tune the team')+'</summary>'+more('mentality',t('Mentalidad','Mentality'),mentality)+more('width',t('Amplitud','Width'),scale)+more('line',t('Altura defensiva','Defensive line'),scale)+more('intensity',t('Intensidad','Intensity'),scale)+'<p>'+t('La amplitud y la altura mueven el punto objetivo; la intensidad y la mentalidad pueden cambiar el ritmo. Estas instrucciones no alteran atributos.','Width and line change target positions; intensity and mentality can change tempo. None of these instructions changes attributes.')+'</p></details><details class="ct14-individual" '+(preserveRoles?'open':'')+'><summary>'+t('Instrucciones individuales (opcional)','Player instructions (optional)')+'</summary><div class="ct14-team-roles">'+rows+'</div></details></div>'+field+'</div>');
  localise(el,ctx);
  el.querySelectorAll('[data-ct-plan-tab]').forEach(b=>b.onclick=()=>panelPlans(s,w,el,ctx,doChange,+b.dataset.ctPlanTab));
  const refresh=b=>{
   const key=b.dataset.planField,val=b.dataset.planValue;
   if(draft[key]===val)return;
   draft[key]=val;
   panelPlans(s,w,el,ctx,doChange,slot,draft);
   [...el.querySelectorAll('[data-plan-field]')].find(x=>x.dataset.planField===key&&x.dataset.planValue===val)?.focus({preventScroll:true});
  };
  el.querySelectorAll('[data-plan-field]').forEach(b=>b.onclick=()=>refresh(b));
  el.querySelector('.ct14-plan-view-xi').onclick=()=>{const q=el.querySelector('.ct14-board-roster');q.focus({preventScroll:true});q.scrollIntoView({block:'start',behavior:'instant'});};
  el.querySelector('[data-ct-plan-name]').oninput=e=>{draft.name=e.currentTarget.value;el.querySelector('[data-plan-draft]').textContent=t('Cambios sin guardar.','Unsaved changes.');};
  el.querySelectorAll('[data-plan-role-btn]').forEach(btn=>btn.onclick=()=>{const id=btn.dataset.planRoleBtn,pos=btn.dataset.rolePos,q=ro.find(x=>x.id===id),cur=draft.roles[id]??'balanced',opts=['balanced',...(compatible[pos]??[])];window.CT1545UI?.openPlayerSheet({title:q?plName(q):id,subtitle:'Rol táctico en el plan',sections:[{label:'Elegir rol',chips:opts.map(k=>({label:roles[k]||k,active:k===cur,onSelect:()=>{if(k==='balanced')delete draft.roles[id];else draft.roles[id]=k;const b=btn.querySelector('.pr-role');if(b)b.textContent=roles[k]||k;el.querySelector('[data-plan-draft]').textContent=t('Cambios sin guardar.','Unsaved changes.');}}))}]});});
  el.querySelectorAll('[value=save-use],[value=save]').forEach(b=>b.onclick=()=>doChange({kind:'savePlan',slot,plan:draft,activate:b.value==='save-use'}));
  return true;
 }
 function render(id,ctx,el){
  if(!['tactics','training','specialism','academy'].includes(id)||!el||!ctx?.state||!ctx?.w||typeof ctx.changeTeam!=='function')return false;
  const s=ctx.state,w=ctx.w;
  const run=cmd=>{
   try{const res=ctx.changeTeam(cmd);if(typeof res==='string')throw Error(res);}
   catch(err){const out=el.querySelector('.ct14-team-status');if(out)out.textContent=err?.message??'No se pudo guardar este cambio.';}
  };
  if(id==='tactics'){
   if(globalThis.CT1542Core?.CORE_HELPERS_1542?.suspensionOverlay&&s.r14Team?.plans){
    try{
     const bans=Object.values(w.discipline41?.bans||{}).filter(b=>b&&b.clubId===s.clubId&&b.remaining>0);
     const activeP=s.r14Team.plans[s.r14Team.activePlan??0];
     if(bans.length&&activeP?.setPieces){
      const ov=globalThis.CT1542Core.CORE_HELPERS_1542.suspensionOverlay(stdPlayers(s,w),bans,activeP.setPieces);
      if(ov?.replacements?.length)activeP.setPieces=ov.setPieces;
     }
    }catch{}
   }
   return panelPlans(s,w,el,ctx,run,s.r14Team?.activePlan??0);
  }
  if(id==='academy'){
   const a=w.academy44;
   if(!a||typeof ctx.command!=='function')return false;
   const t=globalThis.Comunidad05?.plantilla?.(s);
   const starters=new Set(t?.lineup??[]);
   const all=t?.players??[], names=new Map(stdPlayers(s,w).map(p=>[p.id,plName(p)]));
   const stage={assigned:'En observación',initial:'Primer informe',followup:'Seguimiento',mature:'Informe completo',closed:'Seguimiento cerrado'};
   const band=b=>b?b.min+'–'+b.max:'Sin estimación';
   const reports=a.reports.map(x=>'<article class="ct14-team-youth"><strong translate="no">'+E(plName(x))+'</strong><small>'+E(stage[x.stage]??'En observación')+' · Nivel '+E(band(x.observed))+' · Potencial '+E(band(x.potential))+'</small><button type="button" data-ct-scout="release44" data-player="'+E(x.id)+'">Cerrar seguimiento</button></article>').join('');
   const discoveries=a.discoveries.filter(x=>!x.assigned).map(q=>'<article class="ct14-team-youth"><strong translate="no">'+E(plName(q))+'</strong><small>'+E(position[q.role]??'—')+' · '+E(q.age)+' años</small><button type="button" data-ct-scout="observe44" data-player="'+E(q.id)+'"'+(a.remaining<=0||a.active>=a.limit?' disabled':'')+'>Enviar ojeador</button></article>').join('');
   const youth=a.localYouth.map(x=>{
    const y=all.find(q=>q.id===x.id);
    const subs=all.filter(q=>starters.has(q.id)&&(q.role==='GK')===(y?.role==='GK')).sort((u,v)=>Number(v.role===y?.role)-Number(u.role===y?.role)).slice(0,4);
    return '<details class="ct14-team-player"><summary>'+SHIRT+'<span><strong translate="no">'+E(plName(x))+'</strong><small>'+E(position[y?.role??x.role]??'—')+' · '+E(x.age)+' años · '+(starters.has(x.id)?'En el once':y?.available?'Disponible':'No elegible para la próxima jornada')+'</small></span></summary>'+(!starters.has(x.id)&&y?.available&&subs.length?'<p>Promover al once en lugar de:</p><div class="ct14-team-options">'+subs.map(q=>'<button type="button" data-ct-promote="'+E(x.id)+'" data-replace="'+E(q.id)+'">'+E(names.get(q.id)??plName(q))+' · '+E(position[q.role]??'—')+'</button>').join('')+'</div>':'<p>El once y la disponibilidad respetan la inscripción y las reglas de la próxima jornada.</p>')+'</details>';
   }).join('');
   el.innerHTML=section('Equipo / Formación','Cantera','Explora candidatos con informes graduales o da un puesto en el once a un juvenil inscrito y disponible.', '<p><strong>'+E(a.remaining)+'</strong> encargos restantes · '+E(a.active)+' de '+E(a.limit)+' observaciones activas.</p><h3>Futbolistas del club</h3>'+ (youth||'<p>No hay juveniles disponibles en el club.</p>')+'<h3>Informes</h3><div class="ct14-team-youthlist">'+(reports||'<p>Sin encargos de observación.</p>')+'</div><h3>Jugadores para observar</h3><div class="ct14-team-youthlist">'+(discoveries||'<p>No hay más candidatos en este ciclo.</p>')+'</div>');
   localise(el,ctx);
   el.querySelectorAll('[data-ct-scout]').forEach(b=>b.onclick=()=>{try{const res=ctx.command({kind:b.dataset.ctScout,playerId:b.dataset.player});if(typeof res==='string')throw Error(res);}catch(err){el.querySelector('.ct14-team-status').textContent=err.message;}});
   el.querySelectorAll('[data-ct-promote]').forEach(b=>b.onclick=()=>run({kind:'promote',id:b.dataset.ctPromote,replace:b.dataset.replace}));
   return true;
  }
  if(id==='training'){
   const last=s.r14Team?.week;
   const selected=last?.club===s.clubId?last.plan:null;
   const available=stdPlayers(s,w);const rests=available.filter(p=>s.care[p.id]?.injury?.days>0||s.care[p.id]?.returnDays>0);
   const worked=choices.map(k=>'<button type="button" class="ct14-team-choice" data-ct-work="'+k+'" aria-pressed="'+(selected===k)+'"><strong>'+E(work[k].label)+'</strong><span>'+E(work[k].desc)+'</span></button>').join('');
   const recent=available.flatMap(p=>(s.care[p.id]?.recentLog36??[]).slice(-1).map(r=>({p,r}))).sort((a,b)=>b.r.day-a.r.day).slice(0,6);
   el.innerHTML=section('Equipo / Entrenamiento','Plan semanal','Instrucción opcional para todo el plantel. Se usa al avanzar el juego deportivo y puedes sustituirla cuando quieras. No adelanta la fecha.',(selected?'<p><strong>Plan en uso:</strong> '+E(work[selected].label)+'.</p>':'<p>Se conserva el plan individual actual de cada jugador.</p>')+'<div class="ct14-team-options ct14-team-work">'+worked+'</div>'+(rests.length?'<p>'+rests.length+' futbolista(s) lesionados o en vuelta gradual. Si eliges trabajo intenso, se les asigna recuperación.</p>':'')+'<h3>Últimas cargas reales</h3>'+(recent.length?'<ul>'+recent.map(({p,r})=>'<li><strong translate="no">'+E(plName(p))+'</strong> · '+Number(r.minutes)+' min disputados · '+E(work[r.training]?.label??'Sin registro')+'</li>').join('')+'</ul>':'<p>Aún no hay cargas registradas en la carrera.</p>'));
   localise(el,ctx);
   el.querySelectorAll('[data-ct-work]').forEach(b=>b.onclick=()=>run({kind:'week',plan:b.dataset.ctWork}));
   return true;
  }
  const plys=stdPlayers(s,w);
  const cards=plys.map(p=>{
   const care=s.care[p.id],now=care?.focus14;
   const options=['normal',...permitted(p)].map(k=>'<button type="button" data-ct-focus="'+E(k)+'" data-player="'+E(p.id)+'" aria-pressed="'+((now??'normal')===k)+'">'+E(fields[k]??'Desarrollo habitual')+'</button>').join('');
   const prog=Object.entries(care?.gains??{}).filter(([k,x])=>Object.hasOwn(fields,k)&&Math.abs(x)>0).map(([k,x])=>E(fields[k])+' '+(x>0?'+':'')+Number(x).toLocaleString('es-MX',{maximumFractionDigits:2})).join(' · ');
   return '<details class="ct14-team-player"><summary>'+SHIRT+'<span><strong translate="no">'+E(plName(p))+'</strong><small>'+E(position[p.role]??'—')+' · '+E(fields[now]??'Habitual')+(p.age===undefined?'':' · '+E(p.age)+' años')+'</small></span></summary><div class="ct14-team-options">'+options+'</div><p>'+ (prog?'Progreso registrado: '+prog:'Todavía no hay cambios de atributos registrados.')+'</p></details>';
  }).join('');
  el.innerHTML=section('Equipo / Desarrollo','Especialización','Reorienta el desarrollo de un futbolista hacia una capacidad de su puesto. No añade progreso gratuito: edad, salud, minutos, potencial y carga siguen limitando el crecimiento.',cards||'<p>No hay jugadores inscritos para asignar.</p>');
  localise(el,ctx);
  el.querySelectorAll('[data-ct-focus]').forEach(b=>b.onclick=()=>run({kind:'specialism',id:b.dataset.player,focus:b.dataset.ctFocus}));
  return true;
 }
 g.CT14Team=Object.freeze({active,validate,change,focusFor,bindFamiliar,learn,render});
})(globalThis);
