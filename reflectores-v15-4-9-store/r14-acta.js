/* Acta R14.1: solo hechos del motor y movimientos registrados. */
(function(root){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100;
const marks={
 goal:['Gol','Goal','M0 -2.5 2.5 0 0 2.5 -2.5 0Z',true],
 save:['Atajada','Save','M-2 -2H2V2H-2Z',false],
 parry:['Rechace del portero','Keeper parry','M0 -2.5 2.4 1.7H-2.4Z',true],
 post:['Poste o travesaño','Woodwork','M-2 2L2 -2M-2 -2L2 2',false],
 block:['Bloqueo defensivo','Defensive block','M-2.1 -1.1 0 -2.3 2.1 -1.1V1.1L0 2.3-2.1 1.1Z',true],
 out:['Fuera','Off target','M2 0A2 2 0 1 0-2 0 2 2 0 1 0 2 0',false],
 corner:['Desvío a córner','Deflected for a corner','M-1.7 2V-2H1.9L0 .05H-1.7',false],
 throwIn:['Desvío a saque de banda','Deflected for a throw-in','M-1.75 2V-2M1.75 2V-2M-1.75 0H1.75',false],
 ownGoal:['Autogol','Own goal','M0 -2.6 2.6 0 0 2.6-2.6 0Z M0 -1V1',false],
 unknown:['Desenlace sin desglosar','Unclassified result','M-1.8 0H1.8',false]
};
const canonical={shotBlock:'block',miss:'out',outside:'out'};
function shots(match,fixture){
 const byId={};
 for(const team of Object.values(match?.teams??{}))for(const p of team.players)byId[p.id]={team:team.clubId,name:p.name};
 const reverse=match?.teams?.home?.clubId!==fixture.home, out=[];
 for(const [i,e] of (match?.events??[]).entries()){
  if(!['shot','header','directFree','penalty'].includes(e.type)||e.ballLeg!=='strike'||!byId[e.actor])continue;
  const trace=e.shotTrace, point=trace?.from;
  if(!valid(point))continue;
  const result=canonical[trace.verdict]??trace.verdict;
  out.push({i,minute:e.minute,added:e.added??0,home:byId[e.actor].team===fixture.home,name:byId[e.actor].name,x:reverse?100-point.x:point.x,y:reverse?100-point.y:point.y,result:Object.hasOwn(marks,result)?result:'unknown',source:'shotTrace.from'});
 }
 return out;
}
function snapshot(base,next,m,f){
 const movements=s=>[...(s.world40.economy.events??[]),...(s.world40.financeArchive41??[]).flatMap(x=>x.movements??[])];
 const owner=base.clubId, cash=s=>s.world40.economy.clubs[owner]?.cash;
 const before=new Set(movements(base).filter(x=>x.clubId===owner&&x.status==='settled').map(x=>x.id));
 const settled=new Map(movements(next).filter(x=>x.clubId===owner&&x.status==='settled'&&!before.has(x.id)).map(x=>[x.id,x]));
 const income=['income','transferIn','bonus','loanPrincipalIn'],expense=['cost','wage','transferOut','interest','loanPrincipalOut'];
 const money={before:cash(base),after:cash(next),in:0,out:0};
 for(const v of settled.values()){if(!Number.isFinite(v.amount))continue;if(income.includes(v.kind))money.in+=v.amount;else if(expense.includes(v.kind))money.out+=v.amount;}
 if(Number.isFinite(money.before)&&Number.isFinite(money.after)){money.net=money.after-money.before;money.other=money.net-(money.in-money.out);}
 const signal=s=>({fans:s.world40?.finance78?.clubs[owner]?.fans,board:s.world40?.club79?.clubs[owner]?.board?.trusted,
  morale:(()=>{const values=Object.values(s.world40?.people??{}).filter(p=>p.affiliations?.findLast(a=>a.from<=s.world40.day&&(a.until===null||s.world40.day<a.until))?.clubId===owner).map(x=>s.care?.[x.id]?.morale).filter(Number.isFinite);return values.length?values.reduce((a,b)=>a+b,0)/values.length:null;})()});
 const kit141=Object.fromEntries(Object.values(m?.teams??{}).map(v=>[v.clubId,v.color]));
 return {shotMap141:true,kit141,shots:shots(m,f),money,signals:[signal(base),signal(next)]};
}
function html(a,{name,clubColor,format,locale='es'}){
 const d=a.record14;if(!d)return '';
 const en=locale==='en',t=(a,b)=>en?b:a;
 const color=(id,fallback)=>{const c=d.kit141?.[id]??clubColor(id);return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c??'')?c:fallback;};
 const h=color(a.official.home,'#eac48b'),v=color(a.official.away,'#a1caff');
 const rows=(Array.isArray(d.shots)?d.shots:[]).filter(valid).map(p=>({...p,result:Object.hasOwn(marks,canonical[p.result]??p.result)?canonical[p.result]??p.result:'unknown'}));
 const outcomes=Object.keys(marks).filter(k=>rows.some(x=>x.result===k));
 const count=rows.reduce((a,p)=>{a[p.result]=(a[p.result]??0)+1;return a;},Object.create(null));
 const glyph=(k,ink='#f4e5c7')=>'<path d="'+marks[k][2]+'" fill="'+(marks[k][3]?ink:'none')+'" stroke="'+ink+'" stroke-width=".72" stroke-linecap="round" stroke-linejoin="round"/>';
 const icon=k=>'<svg class="r141-legend-icon" viewBox="-3 -3 6 6" aria-hidden="true">'+glyph(k)+'</svg>';
 const label=k=>marks[k][+en];
 const time=p=>p.minute+(p.added?'+'+p.added:'')+'′';
 const pitch='<path d="M2 2h101v64H2z M52.5 2v64 M2 14h16v40H2 M103 14H87v40h16 M2 24h6v20H2 M103 24h-6v20h6" fill="none" stroke="#bccdd3" stroke-width=".48"/><circle cx="52.5" cy="34" r="9.15" fill="none" stroke="#bccdd3" stroke-width=".48"/>';
 const markers=rows.map(p=>{
  const xy=[(2+p.y*1.01).toFixed(2),(2+p.x*.64).toFixed(2)],ink=p.home?h:v;
  return '<g data-shot-result="'+p.result+'" data-shot-side="'+(p.home?'home':'away')+'" transform="translate('+xy.join(' ')+')"><title>'+esc(time(p)+' · '+p.name+' · '+label(p.result))+'</title><circle r="2.9" fill="#13191c" opacity=".87"/>'+glyph(p.result,ink)+'</g>';
 }).join('');
 const chart=rows.length?'<svg viewBox="0 0 105 68" class="r14-shotmap" role="img" aria-label="'+t('Origen de los remates, resultados en la leyenda','Shot origins, outcomes in legend')+'">'+pitch+markers+'</svg>':'<p>'+t('No hay remates con origen registrado en esta acta.','No recorded shot origins in this report.')+'</p>';
 const btn=(k,text,svg='')=>'<button type="button" data-r141-shot-filter="'+k+'" aria-pressed="'+(k==='all')+'">'+svg+esc(text)+'</button>';
 const legend=rows.length?'<fieldset class="r141-shot-legend"><legend>'+t('Leyenda y filtros','Legend and filters')+'</legend>'+btn('all',t('Todos','All')+' · '+rows.length)+outcomes.map(k=>btn(k,label(k)+' · '+count[k],icon(k))).join('')+'</fieldset><p class="r141-shot-live" role="status"></p>':'';
 const list=rows.length?'<details><summary>'+t('Remates por minuto','Shots by minute')+'</summary><ol>'+rows.map(p=>'<li data-shot-result="'+p.result+'" data-shot-side="'+(p.home?'home':'away')+'">'+esc(time(p)+' · '+p.name+' ('+name(p.home?a.official.home:a.official.away)+') · '+label(p.result))+'</li>').join('')+'</ol></details>':'';
 const m=d.money??{}, fin=Number.isFinite(m.net)?'<dl data-net146="'+(m.net<0?'loss':'gain')+'"><div><dt>'+t('↗ Ingresos','Settled income')+'</dt><dd>'+esc(format(m.in))+'</dd></div><div><dt>'+t('↘ Gastos','Settled expenses')+'</dt><dd>'+esc(format(m.out))+'</dd></div>'+(m.other?'<div><dt>'+t('Otros movimientos netos','Other net movements')+'</dt><dd>'+esc(format(m.other))+'</dd></div>':'')+'<div><dt>'+t('Variación de caja','Change in cash')+'</dt><dd>'+esc(format(m.net))+'</dd></div><div><dt>'+t('Saldo al cierre','Closing balance')+'</dt><dd>'+esc(format(m.after))+'</dd></div></dl>':'<p>'+t('No hay saldo comparable registrado.','No comparable recorded balance.')+'</p>';
 const response=(key,title)=>d.signals?.every(s=>Number.isFinite(s[key]))?'<span>'+title+': '+Math.round(d.signals[0][key])+' → '+Math.round(d.signals[1][key])+'</span>':'';
 return '<section class="r14-acta-extras"><div class="r14-stat-card" data-r141-shot-card><small>'+t('Trayectoria deportiva','On the pitch')+'</small><h3>'+t('Mapa de remates','Shot map')+'</h3><p class="r14-chart-legend"><span style="--kit:'+h+'">'+esc(name(a.official.home))+'</span><span style="--kit:'+v+'">'+esc(name(a.official.away))+'</span></p>'+(d.shotMap141?'':'<p>'+t('Acta anterior: las posiciones aproximadas del registro original se conservan.','Legacy match record: original approximate positions are retained.')+'</p>')+chart+legend+list+'</div><div class="r14-stat-card"><small>'+t('Cierre de caja','Between career checkpoints')+'</small><h3>'+t('Balance de la jornada','Matchday balance')+'</h3>'+fin+'<p>'+response('fans',t('Afición','Supporters'))+response('board',t('Directiva','Board'))+response('morale',t('Vestuario','Dressing room'))+'</p></div></section>';
}
function flash(press,response,locale='es'){
 const q=response?.effects?null:press?.invitation;if(!q&&!response)return '';
 const en=locale==='en';
 return '<aside class="r14-flash" aria-labelledby="r14-flash-title"><svg class="mic146" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#ff476e"/><rect x="18" y="6" width="12" height="24" rx="6" fill="#fff4a3"/><path d="M12 21a12 12 0 0 0 24 0M24 34v7M16 41h16" stroke="white" stroke-width="3" fill="none"/></svg><small>'+(en?'Mixed zone · Optional':'Zona mixta · Opcional')+'</small><h3 id="r14-flash-title">'+(en?'Flash interview':'Entrevista flash')+'</h3>'+
 (q?'<strong>'+esc(q.author)+'</strong><p>'+esc(q.question)+'</p><div class="r14-flash-options">'+q.choices.map(c=>'<button type="button" data-answer68="'+esc(c.id)+'"><b>'+esc(c.label)+'</b><span>“'+esc(c.quote)+'”</span></button>').join('')+'</div>':response?.effects?globalThis.DT146.feedback(response):'<p>'+(en?'Statement recorded in the match report.':'Declaración registrada en la crónica de este encuentro.')+'</p>')+'</aside>';
}
root.document?.addEventListener?.('click',e=>{
 const button=e.target.closest?.('[data-r141-shot-filter]'),card=button?.closest('[data-r141-shot-card]');if(!card)return;
 const key=button.dataset.r141ShotFilter;
 for(const b of card.querySelectorAll('[data-r141-shot-filter]'))b.setAttribute('aria-pressed',String(b===button));
 for(const marker of card.querySelectorAll('[data-shot-result]'))marker.toggleAttribute('hidden',key!=='all'&&marker.dataset.shotResult!==key);
 const live=card.querySelector('.r141-shot-live');live.textContent=button.textContent;
});
root.CTActa14={shots,snapshot,html,flash};
})(globalThis);
