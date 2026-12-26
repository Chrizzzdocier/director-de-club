/* Office R14.1 — presentation only. Decisions belong to World40/club79. */
(function(g){
"use strict";
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sign=Object.freeze({income:1,bonus:1,transferIn:1,loanPrincipalIn:1,wage:-1,cost:-1,transferOut:-1,loanPrincipalOut:-1,interest:-1});
const mult=[0,1,1.63,2];
const projectFactors={training:.055,medical:.060,academy:.045,stadium:.070,hotel:.20,transport:.11};
const projectRecurring={training:.007,medical:.006,academy:.008,stadium:.009,hotel:.007,transport:.005};
const money79=(base,ratio)=>Math.max(1,Math.round(base*ratio));
const states=new Map();
const valid=(x)=>Number.isSafeInteger(x)&&x>=0;
const ids=['build','staff','finance'];
function chartData(world,club,view,span=90){
 const to=view.day;
 if(!valid(to)||!Number.isSafeInteger(view.cash))return null;
 const first=Math.max(0,to-span+1), width=span===30?5:Math.max(7,Math.ceil(span/10));
 const ledger=new Map();
 for(const list of [...(world.financeArchive41??[]).map(a=>a.movements??[]),world.economy?.events??[]])for(const r of list){
  if(r.clubId===club&&typeof r.id==='string'&&valid(r.day)&&r.day>=first&&r.day<=to&&r.status==='settled'&&valid(r.amount)&&Object.hasOwn(sign,r.kind))ledger.set(r.id,r);
 }
 const rows=[...ledger.values()].sort((a,b)=>a.day-b.day||a.id.localeCompare(b.id));
 const groups=[];
 for(let lo=first;lo<=to;lo+=width)groups.push({from:lo,to:Math.min(to,lo+width-1),in:0,out:0,end:null});
 for(const r of rows){const group=groups[Math.min(groups.length-1,Math.floor((r.day-first)/width))];group[sign[r.kind]>0?'in':'out']+=r.amount;}
 let close=view.cash;
 for(let i=groups.length-1;i>=0;i--){groups[i].end=close;close-=groups[i].in-groups[i].out;}
 return {groups,rows,first,to,initial:close,close:view.cash,in:groups.reduce((n,x)=>n+x.in,0),out:groups.reduce((n,x)=>n+x.out,0)};
}
function booked(view){
 const day=view.day;
 const select=(rows,isIn)=>rows.filter(x=>x.status==='pending'&&valid(x.day)&&x.day>day&&x.day<=day+90&&valid(x.amount)&&sign[x.kind]===(isIn?1:-1));
 const inside=select(view.snapshot?.receivables??view.receivables??[],true),outside=select(view.snapshot?.obligations??view.obligations??[],false);
 return {in:inside.reduce((n,x)=>n+x.amount,0),out:outside.reduce((n,x)=>n+x.amount,0),next:[...inside,...outside].sort((a,b)=>a.day-b.day).slice(0,8)};
}
function capitalCheck(view,cost,monthly,c,summary){
 if(![cost,monthly,view.cash,view.lowest,view.reserve,c?.base,summary?.monthly].every(Number.isFinite))return null;
 const reserve=cost+monthly*6;
 return {reserve,ok:view.cash-reserve>=view.reserve&&view.lowest-reserve>=0&&summary.monthly+monthly<=c.base*.109/12};
}
const action=(name,value,label,pressed)=>'<button type="button" data-office-action="'+esc(name)+'" data-office-value="'+esc(value)+'"'+(typeof pressed==='boolean'?' aria-pressed="'+pressed+'"':'')+'>'+esc(label)+'</button>';
const cell=(label,value,unit='')=>'<div class="of141-metric"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong>'+(unit?'<small>'+esc(unit)+'</small>':'')+'</div>';
const pill=(s,t)=>'<span class="of141-status" data-tone="'+t+'">'+esc(s)+'</span>';
const money=x=>Number.isFinite(x)?x:0;
const glyphs={
 assistant:'M4 18h16M6 17v-4m4 4V7m4 10v-5m4 5V4',fitness:'M2 9h4v6H2zm16 0h4v6h-4M6 12h12m-10-5v10m8-10v10',
 physio:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',domestic:'M4 7h16l-2 11H6zm3-4h10M7 11h3m4 3h4',
 foreign:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18m-9-9v18M5 7h14M5 17h14',
 youth:'M12 20v-8m0 4c-5 0-7-2-7-6 4 0 7 2 7 6Zm0-3c0-5 3-8 7-8 0 5-2 8-7 8Z',
 analyst:'M4 19V5h16v14zm3-4 3-4 3 2 4-5',training:'M3 5h18v14H3zm9 0v14m-8-8h4m8 0h4',
 medical:'M6 7V4h12v3m3 1H3v12h18zM9 14h6m-3-3v6',academy:'M2 9l10-5 10 5-10 5zm4 2v5q6 4 12 0v-5',
 stadium:'M3 16l2-8 7-3 7 3 2 8-9 3zm3-3 6 2 6-2m-6-8v10',
 hotel:'M3 17V7m18 11v-7H3m0 6h18M6 8h4v3m2 0V8h8v3',
 transport:'M3 7h12v9H3zm12 3h4l2 3v3h-6M7 16v3m11-3v3'
};
const icon=id=>'<svg class="of141-icon" viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="'+(glyphs[id]??glyphs.analyst)+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const effects = {
 assistant:(n,e)=>e?'Live fatigue alerts start at '+[55,59,65][n]+'% condition after 15′.':'Desde el 15′, avisa cuando un jugador baja a '+[55,59,65][n]+'% de condición.',
 fitness:(n,e)=>e?'+'+(2.2*n).toFixed(1)+'% to the post-match recovery rate, not to energy points.':'+'+(2.2*n).toFixed(1).replace('.',',')+'% a la tasa de recuperación, no a puntos de energía.',
 physio:(n,e)=>e?'+'+(1.125*n).toFixed(2)+'% to the injury recovery rate.':'+'+(1.125*n).toFixed(2).replace('.',',')+'% a la tasa de recuperación de lesiones.',
 domestic:(n,e)=>e?'Narrows the scouting range by '+1.5*n+' points, subject to the quality floor.':'Reduce '+String(1.5*n).replace('.',',')+' puntos el margen del informe nacional, hasta su límite.',
 foreign:(n,e)=>e?'Up to '+n+' more candidates per scouting cycle; narrower reports abroad.':'Hasta '+n+' candidatos más por ciclo y menor incertidumbre al observar en el extranjero.',
 youth:(n,e)=>e?'+'+(0.475*n).toFixed(2)+' potential in the academy formula, before rounding and the cap.':'+'+(0.475*n).toFixed(2).replace('.',',')+' de potencial en el cálculo de cantera, antes de redondear y aplicar el tope.',
 analyst:(n,e)=>e?'Analysis level '+n+' contributes to the thresholds for detecting flank and central play.':'Análisis nivel '+n+': suma con el asistente para detectar patrones por bandas y el centro.'
};
const staffLimits={
 assistant:['No toma decisiones ni cambia atributos.','Does not make decisions or change attributes.'],
 fitness:['El efecto depende del descanso, el esfuerzo y la regla de fatiga del encuentro.','The impact depends on rest, effort and the active fatigue rule.'],
 physio:['Solo produce efecto cuando hay una lesión o una recuperación limitada.','Helps when injury recovery or fitness is limited.'],
 domestic:['El informe no convierte una estimación en una certeza.','A narrower report does not guarantee talent.'],
 foreign:['No abre el mercado ni garantiza fichajes.','Does not open the transfer market or guarantee signings.'],
 youth:['Solo influye en generaciones nuevas; no cambia el nivel actual del plantel.','Affects new generations, not the current squad’s ability.'],
 analyst:['Algunas alertas solo se anticipan cuando el nivel combinado llega a 3.','Some alerts arrive earlier only at combined level 3.']
};
function deltaText(key,n,e){
 const f=(projectFactors[key]??0)*(mult[n]??0), p=(x,d=1)=>x.toFixed(d).replace('.',e?'.':',');
 if(key==='training')return e?'+'+p(f*100)+'% recovery rate':'+'+p(f*100)+'% a la tasa de recuperación';
 if(key==='medical')return e?'+'+p(f*45)+'% injury recovery rate':'+'+p(f*45)+'% a la tasa de recuperación de lesiones';
 if(key==='academy')return e?'+'+p(f*19)+' potential before rounding and cap':'+'+p(f*19)+' de potencial antes de redondeo y tope';
 if(key==='stadium')return e?'+'+p(f*100)+'% to the maximum gate demand factor':'+'+p(f*100)+'% al tope del factor de taquilla';
 if(['hotel','transport'].includes(key))return e?'+'+p(f*43)+'% short-rest away recovery rate':'+'+p(f*43)+'% a la tasa de recuperación en salidas con descanso corto';
 return '—';
}
const projectLimits={
 training:['No añade energía instantánea y depende del descanso.','No instant energy; rest still matters.'],
 medical:['Acelera la recuperación de lesiones, no elimina el riesgo de lesión.','Improves injury recovery, not injury prevention.'],
 academy:['Solo aplica a nuevos jugadores de cantera y puede quedar absorbido por redondeo.','Only affects new academy players and may be absorbed by rounding.'],
 stadium:['El ingreso adicional requiere demanda. No es una promesa de aumentar el aforo físico ni la asistencia.','Extra revenue requires demand. No promise of higher physical capacity or attendance.'],
 hotel:['Aplica a salidas con hasta cinco días entre partidos, según la regla de fatiga.','Applies to away matches with up to five days of rest, depending on the fatigue rule.'],
 transport:['Aplica a salidas con hasta cinco días entre partidos, según la regla de fatiga.','Applies to away matches with up to five days of rest, depending on the fatigue rule.']
};
function office(id,ctx,root){
 if(!ids.includes(id)||!ctx?.w?.finance78||!ctx?.w?.club79||!ctx.state?.world40)return false;
 const {state,w}=ctx,world=state.world40,club=state.clubId,c=world.club79.clubs[club],summary=w.club79;
 if(!c||((id==='build'||id==='staff')&&summary.manager?.dismissed))return false;
 const en=ctx.locale==='en',T=(a,b)=>en?b:a,L=a=>a?.[en?1:0], date=ctx.date??String;
 const exact=new Intl.NumberFormat(en?'en-GB':'es-MX',{style:'currency',currency:w.finance78.currency,minimumFractionDigits:2,maximumFractionDigits:2});
 const exactMoney=x=>Number.isFinite(x)?exact.format(x/100):'—';
 const key=[world.seed,club,id].join(':');
 if(!states.has(key)){if(states.size>=60)states.delete(states.keys().next().value);states.set(key,{selected:null,offer:1,confirm:null,range:90,message:'',opened:false});}
 const st=states.get(key), list=id==='staff'?summary.staff:id==='build'?summary.projects:[];
 const selection=()=>list.find(x=>x.id===st.selected)??list[0];
 const risk=(a,r)=>{const q=capitalCheck(w,a,r,c,summary);return q?.ok===false
  ?pill(T('Presión sobre caja','Cash pressure'),'warn')
  :q?.ok===true?pill(T('Dentro del margen','Within headroom'),'ok'):pill(T('Requiere validación','Needs review'),'idle');};
 const hasProject=q=>q.active>=3?T('Nivel máximo','Max level'):q.queue?T('En obra','Under construction'):q.active?T('Nivel ','Level ')+q.active:T('Nivel base','Basic');
 const entry=(d,active,text)=>'<button type="button" data-office-action="pick" data-office-value="'+esc(d.id)+'" aria-pressed="'+active+'">'+icon(d.id)+'<span><strong>'+esc(L(d.label))+'</strong><small>'+esc(text)+'</small></span></button>';
 function review(text,description,op,data,key){
  return '<section class="of141-review" aria-label="'+esc(T('Confirmación','Review'))+'"><h4>'+esc(text)+'</h4><p>'+esc(description)+'</p><div class="of141-actions">'+action('apply',op+':'+data+':'+key,T('Confirmar','Confirm'))+action('cancel','',T('Cancelar','Cancel'))+'</div></section>';
 }
 function staff(){
  const q=selection();if(!q)return '';
  const active=q.active,o=q.options.find(k=>k.level===st.offer)??q.options[0];
  const chosen=active?.level??o.level,rank=chosen===1?T('Profesional','First team'):T('Especialista','Specialist');
  const release=active?Math.min(3,Math.max(1,Math.ceil((active.end-w.day)/30)))*active.wage:0;
  const renewAllowed=active&&active.end-w.day<=365;
  let confirm='';
  if(st.confirm==='hire')confirm=review(T('Confirmar alta de ','Confirm appointment of ')+L(q.label),T('Alta: ','Signing: ')+exactMoney(o.wage)+' · '+T('Cada mes: ','Monthly: ')+exactMoney(o.wage)+' · '+T('365 días de contrato.','365-day contract.'),'hire',o.level,q.id);
  if(st.confirm==='fire')confirm=review(T('Dar de baja','Release staff member'),T('Compensación con cargo a caja: ','Compensation debited from cash: ')+exactMoney(release)+'.','fire',0,q.id);
  if(st.confirm==='renew')confirm=review(T('Renovar contrato','Renew contract'),T('Amplía 365 días sin cambiar el sueldo mensual. El motor revisa la reserva de caja.','Extends by 365 days without changing monthly pay. The engine checks cash reserves.'),'renew',0,q.id);
  return '<header class="of141-intro"><strong>'+esc(T('Cuerpo técnico y ojeadores','Backroom staff & scouts'))+'</strong><span>'+esc(summary.staff.filter(x=>x.active).length+'/'+summary.staff.length+' '+T('puestos cubiertos','roles filled'))+'</span></header>'+
   '<div class="of141-two"><nav class="of141-picks" aria-label="'+esc(T('Puestos del club','Club roles'))+'">'+list.map(x=>entry(x,q.id===x.id,x.active?T('Contratado','Appointed'):T('Vacante','Vacant'))).join('')+'</nav>'+
   '<section class="of141-card of141-focus"><header>'+icon(q.id)+'<div><p>'+esc(T('Equipo de trabajo','Backroom team'))+'</p><h3>'+esc(L(q.label))+'</h3></div>'+pill(active?T('Activo','Active'):T('Vacante','Vacant'),active?'ok':'idle')+'</header>'+
   '<p class="of141-benefit">'+esc(effects[q.id]?.(chosen,en)??'')+'</p><p class="of141-limit">'+esc(L(staffLimits[q.id]))+'</p>'+
   (active?'<div class="of141-metrics">'+cell(T('Sueldo mensual','Monthly salary'),exactMoney(active.wage))+cell(T('Vence','Ends'),date(active.end))+cell(T('Compensación de salida','Release fee'),exactMoney(release))+'</div>'+
    '<div class="of141-actions">'+(renewAllowed?action('review','renew',T('Revisar renovación','Review renewal')):pill(T('Renovación ya asegurada','Renewal already secured'),'idle'))+action('review','fire',T('Revisar baja','Review release'))+'</div>'
    :'<div class="of141-compare" aria-label="'+esc(T('Comparar perfiles','Compare profiles'))+'">'+q.options.map(v=>'<div class="of141-option" data-selected="'+(v.level===o.level)+'">'+action('level',v.level,v.level===1?T('Profesional','First team'):T('Especialista','Specialist'),v.level===o.level)+'<strong>'+esc(exactMoney(v.wage))+'</strong><small>'+esc(T('al mes · misma alta','per month · same signing fee'))+'</small></div>').join('')+'</div>'+
    '<div class="of141-actions">'+action('review','hire',T('Revisar contratación','Review appointment'))+risk(o.wage,o.wage)+'</div>')+
   '<p class="of141-footnote">'+esc(active?rank:T('La contratación se valida con el presupuesto y los compromisos del club.','Appointments are checked against cash and commitments.'))+'</p>'+confirm+'</section></div>'+
   '<section class="of141-card of141-delegate"><h3>'+esc(T('Delegación','Delegation'))+'</h3><p>'+esc(summary.delegated?T('La gestión de inversiones y personal está delegada.','Investment and staffing are delegated.'):T('La gestión de inversiones y personal queda en tus manos.','You control investment and staffing.'))+'</p>'+action('delegate',summary.delegated?0:1,summary.delegated?T('Recuperar control','Take back control'):T('Delegar gestión','Delegate decisions'))+'</section>';
 }
 function build(){
  const q=selection();if(!q)return '';
  const current=q.active?money79(c.base,(projectRecurring[q.id]??0)*(mult[q.active]??0)/12):0, bump=Math.max(0,q.upkeep-current);
  const next=q.queue?.level??q.level;
  const confirm=st.confirm==='build'&&!q.queue&&q.active<3?review(T('Confirmar inversión','Confirm investment'),T('Cargo inicial: ','Initial cost: ')+exactMoney(q.price)+' · '+T('Mantenimiento después de activación: ','Maintenance after activation: ')+exactMoney(q.upkeep)+T(' al mes.',' per month.'),'build',0,q.id):'';
  return '<header class="of141-intro"><strong>'+esc(T('Instalaciones y logística','Facilities & logistics'))+'</strong><span>'+esc(list.filter(x=>x.queue).length+' '+T('proyectos en curso','projects underway'))+'</span></header>'+
   '<div class="of141-two"><nav class="of141-picks" aria-label="'+esc(T('Proyectos del club','Club projects'))+'">'+list.map(x=>entry(x,q.id===x.id,hasProject(x))).join('')+'</nav>'+
   '<section class="of141-card of141-focus"><header>'+icon(q.id)+'<div><p>'+esc(T('Proyecto de club','Club project'))+'</p><h3>'+esc(L(q.label))+'</h3></div>'+pill(hasProject(q),q.queue?'warn':q.active?'ok':'idle')+'</header>'+
   '<div class="of141-level" aria-label="'+esc(T('Niveles de instalación','Facility levels'))+'">'+[0,1,2,3].map(n=>'<span data-on="'+(n<=q.active)+'" data-next="'+(q.active<3&&n===next)+'">'+esc(n===0?T('Base','Basic'):T('Nivel ','Level ')+n)+'</span>').join('')+'</div>'+
   '<div class="of141-compare effect"><div class="of141-option"><small>'+esc(T('Efecto actual de la instalación','Current facility effect'))+'</small><strong>'+esc(deltaText(q.id,q.active,en))+'</strong></div><div class="of141-option" data-selected="'+(q.active<3)+'"><small>'+esc(q.queue?T('Al finalizar obra','When complete'):q.active<3?T('Siguiente nivel','Next level'):T('Al máximo','At maximum'))+'</small><strong>'+esc(deltaText(q.id,next,en))+'</strong></div></div>'+
   '<p class="of141-limit">'+esc(L(projectLimits[q.id]))+'</p>'+
   (q.queue?'<div class="of141-metrics">'+cell(T('Entrega prevista','Scheduled completion'),date(q.queue.ready))+cell(T('Mantenimiento actual','Current maintenance'),exactMoney(current))+cell(T('Mantenimiento al abrir','Maintenance at launch'),exactMoney(q.upkeep)+T('/mes','/mo'))+'</div>':
    q.active<3?'<div class="of141-metrics">'+cell(T('Inversión inicial','Initial investment'),exactMoney(q.price))+cell(T('Mantenimiento nuevo','New maintenance'),exactMoney(q.upkeep)+T('/mes','/mo'),T('Incremento: ','Increase: ')+exactMoney(bump))+cell(T('Plazo','Lead time'),q.days?q.days+T(' días',' days'):T('Inmediato','Immediate'))+'</div>':'<div class="of141-metrics">'+cell(T('Mantenimiento vigente','Current maintenance'),exactMoney(current)+T('/mes','/mo'))+'</div>')+
   (!q.queue&&q.active<3?'<div class="of141-actions">'+action('review','build',T('Revisar inversión','Review investment'))+risk(q.price,bump)+'</div>':'')+confirm+'</section></div>';
 }
 function graph(h){
  const buckets=h.groups,W=480,H=146,pad=14, max=Math.max(1,...buckets.flatMap(q=>[q.in,q.out])), slot=(W-pad*2)/buckets.length, half=Math.min(17,slot*.34);
  const scale=x=>x/max*66, bbase=H/2;
  const bars=buckets.map((v,k)=>{const x=pad+k*slot+(slot-half*2)/2;
   return '<g><title>'+esc(date(v.from)+' – '+date(v.to)+' · '+T('Entradas ','In ')+exactMoney(v.in)+' · '+T('Salidas ','Out ')+exactMoney(v.out))+'</title>'+
    '<rect x="'+x.toFixed(2)+'" y="'+(bbase-scale(v.in)).toFixed(2)+'" width="'+half.toFixed(2)+'" height="'+scale(v.in).toFixed(2)+'" rx="3" fill="#82cbd0"/>'+
    '<rect x="'+(x+half+2).toFixed(2)+'" y="'+bbase+'" width="'+half.toFixed(2)+'" height="'+scale(v.out).toFixed(2)+'" rx="3" fill="#e99c72"/></g>';}).join('');
  const low=Math.min(h.initial,...buckets.map(q=>q.end)),high=Math.max(h.initial,...buckets.map(q=>q.end));
  const points=[h.initial,...buckets.map(q=>q.end)].map((v,k)=>[pad+k*(W-pad*2)/buckets.length,44-(v-low)/Math.max(1,high-low)*32].map(n=>n.toFixed(2)).join(',')).join(' ');
  const aria=T('Entradas y salidas de caja liquidadas.','Settled cash inflows and outflows.')+' '+T('La tabla contiene los mismos importes.','The table lists the same amounts.');
  return '<div class="of141-figure"><svg role="img" aria-label="'+esc(aria)+'" viewBox="0 0 '+W+' '+H+'"><path d="M12 '+bbase+'H468" stroke="#747c8e" stroke-width="1"/>'+bars+'</svg><div><i class="of141-in"></i>'+esc(T('Entradas','Inflows'))+' <i class="of141-out"></i>'+esc(T('Salidas','Outflows'))+'</div></div>'+
   '<div class="of141-balance"><small>'+esc(T('Saldo al cierre de cada tramo','Closing cash by period'))+'</small><svg role="img" aria-label="'+esc(T('Tendencia del saldo contabilizado','Recorded cash balance trend'))+'" viewBox="0 0 '+W+' 54"><polyline points="'+points+'" fill="none" stroke="#dfc189" stroke-width="2.8" vector-effect="non-scaling-stroke"/></svg><div><span>'+esc(exactMoney(h.initial))+'</span><b>'+esc(exactMoney(h.close))+'</b></div></div>';
 }
 function finance(){
  const f=w.finance78,h=chartData(world,club,w,st.range), p=booked(w), spend=Math.max(0,Math.min(money(w.available),money(w.transferBudget)));
  const asStatus=f.status==='crisis'?T('Caja en crisis','Cash crisis'):f.status==='tight'?T('Caja ajustada','Tight cash'):T('Caja estable','Stable cash');
  const title={income:T('Ingreso operativo','Operating income'),cost:T('Operación del club','Club operations'),wage:T('Nómina','Payroll'),bonus:T('Premio','Prize'),transferIn:T('Cobro de traspaso','Transfer receipt'),transferOut:T('Cuota de fichaje','Transfer instalment'),loanPrincipalIn:T('Crédito','Loan'),loanPrincipalOut:T('Pago de crédito','Principal repayment'),interest:T('Intereses','Interest')};
  const rows=(all)=>all.map(o=>'<li><time>'+esc(date(o.day))+'</time><span>'+esc(title[o.kind]??'—')+'</span><strong class="'+(sign[o.kind]>0?'of141-positive':'of141-negative')+'">'+(sign[o.kind]>0?'+':'−')+esc(exactMoney(o.amount))+'</strong></li>').join('');
  return '<header class="of141-intro"><strong>'+esc(T('Presupuesto del club','Club budget')+' · '+f.currency)+'</strong>'+pill(asStatus,f.status==='stable'?'ok':'warn')+'</header>'+
   '<section class="of141-card"><div class="of141-metrics leading">'+cell(T('Saldo en caja','Cash on hand'),exactMoney(w.cash))+cell(T('Disponible para fichajes','Available for transfers'),exactMoney(spend),T('Sujeto a la reserva y al compromiso concreto.','Subject to reserves and individual commitments.'))+cell(T('Nómina mensual del plantel','Monthly squad payroll'),exactMoney(f.payroll))+cell(T('Personal e instalaciones','Staff & facilities'),exactMoney(summary.monthly)+T('/mes','/mo'))+'</div></section>'+
   '<div class="of141-ledgers"><section class="of141-card"><div class="of141-split"><h3>'+esc(T('Movimientos liquidados','Settled movements'))+'</h3><div class="of141-range" role="group" aria-label="'+esc(T('Periodo','Period'))+'">'+[30,90].map(n=>action('range',n,n+T(' días',' days'),n===st.range)).join('')+'</div></div>'+
   (h?.rows.length?graph(h)+'<p class="of141-footnote">'+esc(date(h.first)+' – '+date(h.to)+'. '+T('Incluye financiamiento y traspasos; no es un estado de resultados.','Includes financing and transfers; not a profit-and-loss statement.'))+'</p><div class="of141-metrics">'+cell(T('Entradas liquidadas','Settled inflows'),exactMoney(h.in))+cell(T('Salidas liquidadas','Settled outflows'),exactMoney(h.out))+'</div>'+
   '<details class="of141-history"><summary>'+esc(T('Importes por tramo y últimos movimientos','Period values and latest entries'))+'</summary><ul class="of141-rows">'+h.groups.slice().reverse().map(k=>'<li><time>'+esc(date(k.to))+'</time><span>'+esc(T('Entrada ','In ')+exactMoney(k.in)+' · '+T('Salida ','Out ')+exactMoney(k.out))+'</span><strong>'+esc(exactMoney(k.end))+'</strong></li>').join('')+'</ul><ul class="of141-rows">'+rows(h.rows.slice(-12).reverse())+'</ul></details>':'<p class="of141-empty">'+esc(T('Todavía no hay movimientos liquidados en este periodo. La gráfica aparecerá después del primero.','No cash movements are settled in this period. The chart will appear after the first one.'))+'</p>')+'</section>'+
   '<section class="of141-card"><h3>'+esc(T('Previsión · 90 días','Projection · 90 days'))+'</h3><div class="of141-metrics">'+cell(T('Mínimo previsto','Projected low'),exactMoney(w.lowest))+cell(T('Reserva exigida','Required reserve'),exactMoney(w.reserve))+cell(T('Cobros previstos registrados','Booked receipts'),exactMoney(p.in))+cell(T('Pagos previstos registrados','Booked payments'),exactMoney(p.out))+cell(T('Ingresos base al año','Base annual revenue'),exactMoney(f.annualRevenue),T('Estimación estructural; no está en caja.','Structural estimate; not cash on hand.'))+cell(T('Compromisos pendientes','Outstanding commitments'),exactMoney(w.commitmentTotal))+'</div>'+
   '<p class="of141-footnote">'+esc(T('La previsión del motor también reserva costes del club; no suma ventas, taquillas o premios todavía desconocidos.','The engine also reserves club costs; the projection excludes unknown sales, gate receipts and prizes.'))+'</p>'+
   (p.next.length?'<h4>'+esc(T('Próximos vencimientos registrados','Next booked due dates'))+'</h4><ul class="of141-rows">'+rows(p.next)+'</ul>':'')+'</section></div>'+
   (g.CT1542Core&&g.CT1542UI?g.CT1542UI.renderFinanceCard(world,club,{currency:f.currency,payrollMonthly:f.payroll}):'')+
   '<section class="of141-card of141-delegate"><h3>'+esc(T('Patrocinio y deuda','Sponsorship & debt'))+'</h3><p>'+esc(f.sponsor?f.sponsor.name+' · '+exactMoney(f.sponsor.monthly)+T('/mes','/mo'):T('No hay acuerdo de patrocinio vigente.','No active sponsorship agreement.'))+' · '+esc(T('Deuda: ','Debt: ')+exactMoney(w.debt))+'</p><button type="button" data-r14to="sponsor">'+esc(T('Ver patrocinios','View sponsorships'))+'</button></section>';
 }
 function extra1542(){
  if(!g.CT1542Core||!g.CT1542UI)return '';
  const cur=w.finance78?.currency||'MXN';
  if(id==='staff'||id==='build'){
   const facRows=Object.keys(g.CT1542Core.FACILITIES_1542.DEFS).map(k=>{
    const q=g.CT1542Core.FACILITIES_1542.quoteUpgrade(world,club,k);
    const def=g.CT1542Core.FACILITIES_1542.DEFS[k];
    return '<div class="ct1542-risk-row"><div style="flex:1"><strong>'+esc(def.label)+'</strong><small style="display:block;opacity:.8">Nv. '+q.current+'/10 · '+esc((q.tierName||('Nivel '+(q.current||0))))+' · Mant.: '+esc(exactMoney((q.prevMonthly||0)))+'/mes</small></div>'+
     (q.maxed?'<span class="ct1542-badge" data-tone="ok">Máx</span>':q.inProgress?'<span class="ct1542-badge" data-tone="warn">En obra</span>':'<button type="button" class="ct1542-btn" data-variant="primary" data-ct1542="fac-upgrade:'+esc(k)+'">Invertir Nv.'+q.next+' ('+esc(exactMoney(q.cost))+')</button>')+'</div>';
   }).join('');
   return g.CT1542UI.renderHospitalCard(world,club,cur)+'<section class="ct1542-card" aria-label="Instalaciones nv. 0-10"><div class="ct1542-head"><h3>Instalaciones del club (Nv. 0–10)</h3><span class="ct1542-badge" data-tone="ok">Mant. '+esc(exactMoney(g.CT1542Core.FACILITIES_1542.totalFacilityMonthly(world,club)))+'/mes</span></div><div class="ct1542-risk-list">'+facRows+'</div></section>';
  }
  return '';
 }
 function paint(){
  root.innerHTML='<div class="of141" data-office="'+id+'"><output role="status" '+(st.message?'':'hidden')+'>'+esc(st.message)+'</output>'+(id==='staff'?staff():id==='build'?build():finance())+extra1542()+'</div>';
 }
 function refresh(focus){
  paint();
  if(focus)root.querySelector(focus)?.focus({preventScroll:true});
 }
 paint();
 root.onclick=e=>{
  const b1542=e.target.closest('[data-ct1542]');
  if(b1542&&root.contains(b1542)&&g.CT1542Core){
   const act=b1542.dataset.ct1542||'';
   let res=null;
   if(act.startsWith('fac-upgrade:'))res=g.CT1542Core.FACILITIES_1542.startUpgrade(world,club,act.slice(12));
   else if(act.startsWith('spec-hire:')){const [,sid,tier]=act.split(':');res=g.CT1542Core.SPECIALISTS_1542.hireSpecialist(world,club,sid,Number(tier)||1);}
   else if(act.startsWith('spec-fire:'))res=g.CT1542Core.SPECIALISTS_1542.fireSpecialist(world,club,act.slice(10));
   else if(act==='continue'){st.message='';refresh(null);return;}
   if(res){st.message=res.msg||'Actualizado.';try{g.document.querySelector('#host04')?.store147?.();}catch{}refresh(null);return;}
  }
  const b=e.target.closest('[data-office-action]');if(!b||!root.contains(b))return;
  const a=b.dataset.officeAction,v=b.dataset.officeValue;
  if(a==='pick'){st.selected=v;st.offer=1;st.confirm=null;st.message='';refresh('[aria-pressed=true][data-office-action=pick]');return;}
  if(a==='level'){st.offer=Number(v);st.confirm=null;st.message='';refresh('[aria-pressed=true][data-office-action=level]');return;}
  if(a==='range'){st.range=Number(v);refresh('[aria-pressed=true][data-office-action=range]');return;}
  if(a==='review'){st.confirm=v;st.message='';refresh('[data-office-action=apply]');return;}
  if(a==='cancel'){st.confirm=null;st.message=T('Sin cambios en caja ni contratos.','Cash and contracts were not changed.');refresh('[data-office-action=review]');return;}
  if(a==='apply'||a==='delegate'){
   const [op,n,k]=a==='delegate'?['delegate',Number(v),'cpu']:v.split(':');
   if(a==='apply'&&st.confirm!==op)return;
   const command=ctx.command??root.closest('#host04')?.r14Command;if(!command)return;
   st.confirm=null;
   st.message=T('Decisión registrada.','Decision recorded.');
   let result;
   try{result=command({kind:'worldClub79',op,id:k,n:Number(n)});}catch(err){result=err?.message;}
   if(result!==true){
    st.message=result==='Insufficient working capital'?T('La caja o la reserva no permiten agregar el compromiso.','Cash or reserves cannot cover this commitment.'):T('La operación ya no está disponible. No se aplicó ningún cambio.','The operation is no longer available. No change was made.');
    refresh('[data-office-action=review]');
   }else if(root.isConnected)refresh(null);
  }
 };
 return true;
}
g.CT141Oficina=g.CT141Office={render:office,chartData,booked,capitalCheck};
})(globalThis);
