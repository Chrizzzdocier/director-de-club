/* Bajo los reflectores: vector geometry and presentation only. */
(() => {
'use strict';
const n=(v)=>Number(v.toFixed(1));
const proj=(x,z,h=0)=>{const k=1+.29*(z/68-.5);return [n(600+(x-52.5)*8.7*k),n(130+z*6.18-h*6.3*k)];};
const camera=()=>{const scale=globalThis.matchMedia?.("(max-width: 520px)")?.matches?1.17:1.0;return {wide:true,width:1200,height:690,scale:p=>scale+.19*(p.x/100-.5),map:p=>proj(p.y*1.05,p.x*.68)}};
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
 let h='<defs><linearGradient id="'+pref+'sky" x2="0" y2="1"><stop stop-color="#809798"/><stop offset="1" stop-color="#d5d7c9"/></linearGradient><radialGradient id="'+pref+'light"><stop stop-color="#fbffd1" stop-opacity=".21"/><stop offset="1" stop-color="#d9fd9b" stop-opacity="0"/></radialGradient><pattern id="'+pref+'grass" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 2v1M4 5l1-1" stroke="#e9ffc9" opacity=".19" stroke-width=".45"/></pattern><radialGradient id="'+pref+'token" cx=".32" cy=".23" r=".83"><stop stop-color="#fff" stop-opacity=".56"/><stop offset=".48" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient><linearGradient id="'+pref+'shot" gradientUnits="userSpaceOnUse"><stop stop-color="#fff5c8" stop-opacity="0"/><stop offset=".55" stop-color="#fff5c8" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".91"/></linearGradient></defs><rect width="1200" height="690" fill="url(#'+pref+'sky)"/>';
 h+='<path d="M0 86 Q270 8 490 35 T1200 47 V563 Q900 669 482 656 T0 517Z" fill="'+parts.home.concrete+'" stroke="#a7b3ad" stroke-width="3"/>';
 const density=.42+.58*crowdLevel(crowd);
 const hash=(a,b)=>((Math.imul(a+995,1103515245)^Math.imul(b+465,19435127))>>>8)%1000;
 function stand(base,kind,side='home'){
  const paint=parts[side];
  const end=kind==='end', rev=base==='south'||base==='left', s=rev?-1:1;
  const u0=end?-8:-13,u1=end?77:118;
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
 h+=rect(-4,-3,113,74,'#17663f','stroke="#579d75" stroke-width="1.3"');
 for(let i=0;i<12;i++)for(let j=0;j<8;j++)h+=rect(i*8.75,j*8.5,8.75,8.5,(i+j)%2?(j%2?'#2d9c52':'#268d4c'):(j%2?'#45b95b':'#3aa455'));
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
 const d=x?-1:1,back=x-d*2.8,lo=30.34,hi=37.66;
 const poly=(points)=>points.map(p=>xy(proj(...p))).join(' ');
 const line=(points,style='')=>'<polyline points="'+poly(points)+'" fill="none" '+(style||'stroke="#f4f8ef" stroke-opacity=".86" stroke-width="1"')+'/>';
 let g='<g class="est-net" data-end="'+(x?'right':'left')+'"><g class="est-mesh"><polygon points="'+poly([[back,lo,0],[x,lo,0],[x,hi,0],[back,hi,0]])+'" fill="#e9f4eb" opacity=".26"/>';
 for(let i=0;i<=10;i++){const t=lo+i*(hi-lo)/10;g+=line([[back,t,0],[back,t,2],[x,t,2.44]]);}
 for(let i=0;i<=6;i++){g+=line([[back,lo,i/3],[back,hi,i/3]]);g+=line([[back+d*i*.45,lo,2+i*.07],[back+d*i*.45,hi,2+i*.07]]);}
 return g+'</g>'+line([[x,lo,0],[x,lo,2.44],[x,hi,2.44],[x,hi,0]],'stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"')+'</g>';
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
 const fans=(side,areas)=>'<g class="ct-fan-surge '+side+'" style="--fan:'+colors[side]+'">'+areas.map(([x,y,w,h],g)=>[0,1,2].map(band=>'<g class="ct-fan-row" style="--band-delay:'+(band*53+g*34)+'ms">'+Array.from({length:16},(_,j)=>{const i=j*3+band,a=x+(i*73%997)/997*w,b=y+(i*137%991)/991*h;return '<rect x="'+a.toFixed(1)+'" y="'+b.toFixed(1)+'" width="5" height="4" rx="1" fill="'+(i%3===0?'#faffff':colors[side])+'"/>';}).join('')+'</g>').join('')).join('')+'</g>';
 const surges=fans('home',[[180,42,830,48],[15,160,58,340],[140,610,900,55]])+fans('away',[[1125,130,58,380]]);
 const markup=defs+'<image width="1200" height="690" href="'+src+'"/><g class="est-crowd-glow"><path class="home" d="M0 110L135 30 1065 30 1020 110 180 110 70 550 0 510Z" fill="'+colors.home+'"/><path class="away" d="M1020 110L1065 30 1200 90V570L1120 550Z" fill="'+colors.away+'"/><path class="home" d="M65 568L1135 568 1200 690H0Z" fill="'+colors.home+'"/></g>'+surges+rails+netMarkup(0)+netMarkup(105);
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
function tokenMarkup(c,ink,num,accent='#f4fff8'){
 return '<ellipse rx="17" ry="7" cy="11" fill="#102b25" opacity=".58"/><ellipse rx="14.5" ry="12.6" cy="4" fill="#12332e" stroke="#0e2326" stroke-width="1.5"/><ellipse rx="14.1" ry="12.3" cy="1.8" fill="'+c+'" stroke="#102b36" stroke-width="2"/><ellipse rx="13.4" ry="12.3" cy="-1.7" fill="'+c+'" stroke="'+accent+'" stroke-width="1.6"/><ellipse rx="11.3" ry="10.6" cy="-1.7" fill="url(#vivotoken)" opacity=".93"/><path d="M-10 2Q0 10 10 2" fill="none" stroke="'+accent+'" stroke-opacity=".7" stroke-width="1.5"/><path d="M-10 -5Q-7 -13 2 -12" stroke="#fff" fill="none" stroke-width="2.1" stroke-linecap="round" opacity=".92"/><text y="3" text-anchor="middle" fill="'+ink+'" font-family="system-ui,sans-serif" font-size="14.2" font-weight="900" style="paint-order:stroke;stroke:'+ (ink==='#ffffff'?'#132b38':'#f0fff8')+';stroke-width:1px">'+num+'</text>';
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
  if(set||!e.before?.ball?.owner?.startsWith(side)||picked.length===3)break;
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
 svg.__ctCanvasR6?.celebrate(e);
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
function crest(id){const c=cat(id),x=c?.identity?.crest,k=c?.identity?.colors;if(!x||!k)return '';return '<svg class="est-crest" aria-hidden="true" viewBox="'+esc(x.viewBox)+'"><path d="'+esc(x.framePath)+'" fill="'+esc(k.home)+'" stroke="#efeedf" stroke-opacity=".6"/><path d="'+esc(x.motifPath)+'" fill="none" stroke="'+esc(k.away)+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';}
const colorFor=id=>cat(id)?.identity?.colors?.home??'#7c8ca2';
const colorInk=c=>{const v=c.match(/[a-f0-9]{2}/gi)?.map(x=>parseInt(x,16));return v&&(.2126*v[0]+.7152*v[1]+.0722*v[2]>155)?'#101920':'#ffffff';};
function sectorColors(teams,homeId){const a=Object.values(teams),home=a.find(t=>t.clubId===homeId)??a[0],away=a.find(t=>t!==home);return {home:colorFor(home?.clubId),away:colorFor(away?.clubId)};}
function matchKits(teams){
 const a=Object.values(teams);if(!a.every(t=>cat(t.clubId)))return teams;
 const colors=a.map(t=>colorFor(t.clubId));
 const dist=(a,b)=>Math.hypot(...[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)));
 if(dist(...colors)<115)colors[1]=cat(a[1].clubId).identity.colors.away;
 if(dist(...colors)<115)colors[1]=colorInk(colors[0])==='#ffffff'?'#edf3f6':'#16283e';
 return Object.fromEntries(Object.entries(teams).map(([key,t],i)=>[key,{...t,color:colors[i],kitInk41:colorInk(colors[i]),keeperColor41:i===0?'#f2cb54':'#ba75d6',keeperInk41:'#18202b'}]));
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
 const detail=!!(strike||opening||span>0);
 const pattern=detail?chance(e,history,teams):null;
 return {detail,next:closed&&!opening?0:detail?1:0,strike,family:detail?pattern.id:null,label:detail?pattern.label:''};
}
const visualRate=rate=>Number(rate)===4?1.60:Number(rate)===2?1.28:1;
function timing(e,detail,reduced=false){
 if(!e)return {duration:0,hold:18};
 if(!detail)return {duration:0,hold:e.type==='half'?120:155};
 if(e.type==='goal')return {duration:520,hold:0};
 const a=e.before?.ball,b=e.after?.ball;
 if(!a||!b)return {duration:640,hold:0};
 const m=Math.hypot((a.x-b.x)*.68,(a.y-b.y)*1.05);
 const sec=e.ballLeg==='redirect'?.74:e.ballLeg==='strike'?Math.max(.69,Math.min(1.75,m/20)):['carry','dribble','duel'].includes(e.type)?Math.max(.64,Math.min(1.35,m/8+.35)):Math.max(.58,Math.min(1.55,.29+m/19));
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
 const ret=cached?.ret??{home:{time:0,shots:0,target:0,passes:0,fouls:0,corners:0},away:{time:0,shots:0,target:0,passes:0,fouls:0,corners:0}};
 for(let k=cached?.index??0;k<m.events.length;k++){
  const e=m.events[k], actor=e.before?.ball?.owner?.[0];
  if(actor==='h'||actor==='a')ret[actor==='h'?'home':'away'].time++;
  const side=e.side;if(!ret[side])continue;
  const ownSide=e.actor?.[0]==='h'?'home':e.actor?.[0]==='a'?'away':side;
  if(e.type==='foul')ret[ownSide].fouls++;
  if(e.type==='corner')ret[side].corners++;
  if(['pass','long'].includes(e.type)&&e.after?.ball?.owner?.[0]===e.actor?.[0]&&e.after.ball.owner!==e.actor)ret[ownSide].passes++;
  if(attempts.includes(e.type)||(e.ballLeg==='strike'&&!attempts.includes(e.type))){ret[side].shots++;const v=e.shotTrace?.verdict??e.shotTrace?.outcome;if(['goal','save','catch','parry','tip'].includes(v)||['save','catch','parry','tip'].includes(e.shotTrace?.contact?.kind)||e.type==='goal'||e.type==='save')ret[side].target++;}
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
 const message=paused?'Partido detenido':b?esc(b.minute)+' · '+esc(b.title):owner?'Con balón: '+esc(owner.name):'Sin posesión clara';
 const html='<span class="est-flow-label"><i></i> <span class="est-flow-status">'+(paused?'EN PAUSA':'EN JUEGO')+'</span></span><strong class="est-minute">'+esc(minute)+'</strong><span class="est-flow-message">'+message+'</span>';
 if(panel.dataset.content!==html){panel.dataset.content=html;panel.innerHTML=html;}
 panel.classList.toggle('has-bulletin',!!b);
 panel.style.setProperty('--bulletin',b?colorFor(b.side):'#a8e5c5');
}
function live(host,s,r,m,view,ctx={}){
 if(!m||!r.focus)return;
 const f=r.focus.f, teams=Object.values(m.teams), team=(key)=>teams.find(t=>t.clubId===f[key]), a=team('home'),b=team('away'),flip=a!==m.teams.home;
 const v=m.league.venue44,club=cat(f.home);
 if(host.dataset.estHomeClub!==f.home){host.dataset.estHomeClub=f.home;host.style.setProperty('--team-home',colorFor(f.home));}
 if(host.dataset.estAwayClub!==f.away){host.dataset.estAwayClub=f.away;host.style.setProperty('--team-away',colorFor(f.away));}
 
 if(!host.classList.contains('est-live')){
  host.classList.add('est-live');
  for(const [key,id] of [['home',f.home],['away',f.away]]){
   const tag=host.querySelector('#cmp42-'+key),badge=tag?.parentElement.querySelector('.score64-crest');
   if(badge)badge.innerHTML=crest(id);
  }
  const score=host.querySelector('.cmp42-score'),field=host.querySelector('.cmp42-pitch');
  const stamp=document.createElement('header');stamp.className='est-stamp';score.before(stamp);
  const en=document.documentElement.lang.startsWith('en'), league=f.tournamentId??r.tournamentId;
  const mapped={'national-cup':['Copa Nacional','National Cup'],'league-cup':['Copa de Liga','League Cup'],'super-cup':['Supercopa','Super Cup'],'europe-a':['Copa de Campeones de Europa','European Champions Cup'],'europe-b':['Copa de Europa','European Cup'],'europe-c':['Copa de Conferencias','Conference Cup'],'north-champions':['Copa de Campeones de Norteamérica','North American Champions Cup'],'north-crossborder':['Copa de Fronteras','Cross-border Cup'],'second':['Segunda división','Second Division']};
  const group=mapped[league]?.[+en]??(s.profile==='mx'?((s.community05?'Liga MX':en?'Mexican league':'Liga mexicana')+' · '+(String(league).includes('clausura')?'Clausura':'Apertura')):(en?'English first division':'Primera División inglesa'));
  const round=f.stage==='cup-final'?' · Final':f.stage==='cup-preliminary'?(en?' · Preliminary':' · Preliminar'):' · '+(f.stage==='cup-knockout'?(en?'Round ':'Ronda '):'J')+(f.round??'');
  stamp.innerHTML='<div class="est-context"><span class="est-mark">CT</span><span><small>DESDE LA BANDA</small><b>'+esc(group+round)+'</b></span></div><div class="est-venue"><b>'+esc(club?.stadium??v?.stadium??'Estadio')+'</b><small>'+esc([Number.isFinite(v?.attendance)?(en?'Simulated attendance: ':'Asistencia simulada: ')+v.attendance.toLocaleString(en?'en-GB':'es-MX'):'Asistencia no registrada',v?.neutral?'Campo neutral':'Local · '+a?.name].filter(Boolean).join(' · '))+'</small></div><button type="button" class="est-sound match27-sound" data-live42="sound27" aria-label="Activar sonido" aria-pressed="false">♪</button>';
  const bars=document.createElement('section');bars.className='est-counts';bars.style.setProperty('--team-home',colorFor(f.home));bars.style.setProperty('--team-away',colorFor(f.away));bars.setAttribute('aria-label','Estadísticas en directo');score.after(bars);
  const pulse=document.createElement('section');pulse.className='ct-r7-pulse';bars.after(pulse);
  pulse.innerHTML='<div class="ct-r7-vitals"></div><details class="ct-r7-direction"><summary><small>Dirección de juego</small><b class="ct-r7-direction-label">Equilibrado</b></summary><div class="ct-r7-options"><header>Plan para el partido</header>'+Object.entries({balanced:['Equilibrado','Sin ajustes adicionales'],press:['Presión alta','Buscar la recuperación arriba; abre espacio y exige más esfuerzo'],defend:['Bloque defensivo','Cerrar espacios y ceder iniciativa'],space:['Abrir espacios','Atacar con más amplitud y aceptar más exposición'],wings:['Jugar por bandas','Orientar la construcción hacia los costados']}).map(([k,[a,b]])=>'<button type="button" data-seg44="directionR7" data-value44="'+k+'" aria-pressed="'+(k==='balanced')+'"><b>'+a+'</b><small>'+b+'</small></button>').join('')+'</div></details>';

  stamp.insertAdjacentHTML('beforeend','<button type="button" class="est-bench" data-live42="bench68">Sustituciones</button>');
  const pane=document.createElement('aside');pane.className='est-sidebar';pane.innerHTML='<header><span class="est-led"></span><b>La jornada</b><small>EN DIRECTO</small></header><div class="est-tabs" role="group" aria-label="Información en directo"><button data-tab="relato" aria-pressed="true">Relato</button><button data-tab="jornada" aria-pressed="false">Marcadores</button><button data-tab="cifras" aria-pressed="false">Cifras</button><button data-tab="banca" aria-pressed="false">Asistente</button></div><section data-panel="relato"></section><section data-panel="jornada" hidden></section><section data-panel="cifras" hidden></section><section data-panel="banca" hidden></section>';
  field.after(pane);
  const sheet=field.querySelector('#u43-player');if(sheet)host.append(sheet);
  pane.querySelector('.est-tabs').onclick=e=>{const tab=e.target.closest('[data-tab]');if(!tab)return;for(const x of pane.querySelectorAll('[data-tab]'))x.setAttribute('aria-pressed',x===tab);for(const x of pane.querySelectorAll('[data-panel]'))x.hidden=x.dataset.panel!==tab.dataset.tab;pane.__ctRead?.(tab.dataset.tab);};
  if(!field.querySelector('.est-live-screen'))field.insertAdjacentHTML('beforeend','<div class="est-live-screen" role="status" aria-live="polite"></div>');
 }
 const left=flip?'away':'home',right=flip?'home':'away',data=stats(m),ha=data[left],aw=data[right];
 const possession=ha.time+aw.time>=6?Math.round(100*ha.time/(ha.time+aw.time)):null;
 const energy=t=>Math.round(t.xi.reduce((z,id)=>z+(m.condition[id]??0),0)/t.xi.length);
 const bars=host.querySelector('.est-counts');
 const statsHTML=[['Posesión estimada',possession===null?'—':possession+'%',possession===null?'—':(100-possession)+'%',possession??50],['Remates',ha.shots,aw.shots,(ha.shots+aw.shots?100*ha.shots/(ha.shots+aw.shots):50)],['A puerta',ha.target,aw.target,(ha.target+aw.target?100*ha.target/(ha.target+aw.target):50)],['Condición',energy(a)+'%',energy(b)+'%',50]].map(([key,x,y,balance])=>'<article><small>'+key+'</small><div><b>'+x+'</b><b>'+y+'</b></div><i style="--balance:'+balance+'%"></i></article>').join('');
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
    const e=m.events[i];if(!(labels[e.type]||e.discipline||(m.league.qualityR8&&e.carry55?.kind==='duel')))continue;
    let row=report.__ctNarration.get(e);
    if(!row||row.index!==i){row={index:i,html:'<article class="est-log '+(e.type==='goal'?'is-goal':'')+'"><time>'+formatMinute(e)+'</time><div><small class="ct-speaker">'+esc(i%3===1?'Mateo · Análisis':'Lucía · Narración')+'</small><b>'+esc(comment(e,teams,i,m.events.slice(0,i+1)))+'</b></div></article>'};report.__ctNarration.set(e,row);}
    rows.push(row.html);
   }
   markup=rows.join('')||'<p>El partido está por comenzar.</p>';
  }else if(mode==='jornada')markup=view.fixtures.filter(x=>x.id!==view.primary).map(x=>'<article class="est-live-score"><span>'+esc(cat(x.home)?.name??x.home)+'</span><b>'+(x.started?x.homeGoals+'–'+x.awayGoals:'—')+'</b><span>'+esc(cat(x.away)?.name??x.away)+'</span></article>').join('')||'<p>No hay otros encuentros en juego.</p>';
  else if(mode==='banca'){
   const physical=teams.find(t=>t.clubId===s.clubId),core=physical?.xi.slice().sort((i,j)=>m.condition[i]-m.condition[j]).slice(0,4)??[];
   markup='<p>'+esc(ctx.assistant?.trim()||'Sin observaciones del asistente por ahora.')+'</p><h3>Condición del equipo</h3>'+core.map(id=>'<div class="est-fit"><span>'+esc(name(id))+'</span><b>'+Math.round(m.condition[id])+'%</b></div>').join('');
  }else return;
  setHTML(report.querySelector('[data-panel='+mode+']'),markup);
 };
 report.__ctRead=read;read(report.querySelector('[data-tab][aria-pressed="true"]')?.dataset.tab??'relato');
 const chosenTeam=teams.find(t=>t.clubId===s.clubId);
 const vitals=host.querySelector('.ct-r7-vitals'),direction=host.querySelector('.ct-r7-direction');
 if(vitals){
  const vs=[['Físico',chosenTeam?energy(chosenTeam):null],['Afición',s.world40?.finance78?.clubs?.[s.clubId]?.fans],['Directiva',s.world40?.club79?.clubs?.[s.clubId]?.board?.trusted]];
  setHTML(vitals,vs.map(([label,value])=>{const v=Number.isFinite(value)?Math.round(value):null;return '<article style="--signal:'+(v===null?'#a5c6ef':v>=70?'#38ff9c':v>=50?'#ffdf4a':'#ff507e')+'"><small>'+label+'</small><b>'+(v??'—')+'</b><i style="--level:'+(v??0)+'%"></i></article>';}).join(''));
  const active=m.league.directionR7?.id??'balanced';
  if(direction.dataset.activeDirection!==active){direction.dataset.activeDirection=active;
   for(const btn of direction.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.value44===active));
   direction.querySelector('.ct-r7-direction-label').textContent=direction.querySelector('[aria-pressed=true] b')?.textContent??'Equilibrado';
  }
 }
 const bench=host.querySelector('.est-bench'),native=host.querySelector('.bench68-entry');if(bench){
  const disabled=!native||native.hidden;if(bench.disabled!==disabled)bench.disabled=disabled;
  const title=disabled?'Sin cambios disponibles':native.getAttribute('aria-label')||'Sustituciones · '+native.textContent.replace(/[^0-9]/g,'');
  if(bench.textContent!==title)bench.textContent=title;
 }
 const panel=host.querySelector('.est-live-screen'),phase=host.dataset.flow70==='true';
 updateFlow(host,panel,m,teams,f,phase,!!ctx.paused);
 const phaseBadge=host.querySelector('#mode70');if(phaseBadge&&host.dataset.flow70==='false'&&host.dataset.estChance&&!m.done){const text=familyLabels[host.dataset.estChance]||'Jugada destacada';if(phaseBadge.textContent!==text)phaseBadge.textContent=text;}
 const goal=host.querySelector('.match27-goal'),goalSide=host.dataset.estGoal;
 if(goal&&!goal.hidden&&goalSide&&goal.dataset.celebration!==host.dataset.estGoalIndex){
  const e=m.events[Number(host.dataset.estGoalIndex)-1];if(e?.type==='goal'){
   const scorer=name(e.actor),cid=goalSide==='home'?f.home:f.away,sc=(flip?m.score.away:m.score.home)+'–'+(flip?m.score.home:m.score.away);
   goal.dataset.celebration=host.dataset.estGoalIndex;celebrate(host,e,teams);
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
 return '<div class="ct-comparison" style="--team-home:'+colorFor(m.teams[left].clubId)+';--team-away:'+colorFor(m.teams[right].clubId)+'">'+
 [['Posesión estimada',share,share===null?null:100-share,'%'],['Remates',a.shots,b.shots,''],['A puerta',a.target,b.target,''],['Faltas',a.fouls,b.fouls,''],['Pases completados',a.passes,b.passes,''],['Córneres',a.corners,b.corners,'']].map(([label,x,y,u])=>'<div class="ct-stat"><div><b>'+ (x===null?'—':x+u)+'</b><span>'+label+'</span><b>'+(y===null?'—':y+u)+'</b></div><i style="--split:'+(x+y?100*x/(x+y):50)+'%;--empty:'+(x+y?1:0)+'"></i></div>').join('')+'</div>';
}
function comment(e,teams,i,history=[]){
 const players=teams.flatMap(t=>t.players),name=id=>players.find(p=>p.id===id)?.name;
 const n=name(e.actor)??'El atacante',k=name(e.shotTrace?.contact?.id??e.target)??'El portero', analysis=i%3===1;
 const own=teams.find(t=>t.players.some(p=>p.id===e.actor));
 const prior=history.slice(0,-1);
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
 const variants={
 goal:[n+' marca. ¡Se mueve el marcador!',n+' culmina la ocasión; ahora cambia el contexto del partido.'],
 save:[k+' evita el gol. ¡Qué respuesta!',k+' mantiene a su equipo en el partido con esa intervención.'],
 post:['¡Al poste! '+n+' se queda muy cerca.', 'El remate de '+n+' encuentra la madera; no cuenta como gol.'],
 out:[n+' prueba fortuna; el balón se va fuera.','La ocasión de '+n+' no termina entre los tres palos.'],
 shotBlock:[k+' bloquea el intento.','La defensa consigue cerrar la trayectoria del remate.'],
 shot:[n+' busca portería.','Hay intención de finalizar por parte de '+n+'.'],
 header:[n+' va de cabeza.','El balón aéreo acaba en un remate de '+n+'.'],
 corner:['Tiro de esquina. Se prepara el balón parado.','Una nueva oportunidad a balón parado, sin garantía de remate.'],
 foul:[n+' comete falta.','El juego se detiene por una infracción de '+n+'.'],
 substitution:['Hay movimiento en el banquillo.','Cambio de efectivos: toca observar cómo responde el equipo.'],
 half:['El árbitro señala el descanso.','Tiempo para revisar el desgaste y el planteamiento.'],
 finish:['¡Termina el encuentro!','Ya podemos valorar el rendimiento completo.'],
 penalty:[n+' se dispone a lanzar el penal.','Una oportunidad desde los once metros.'],
 directFree:[n+' ejecuta el tiro libre.','El balón parado puede desequilibrar el encuentro.']
 };
 // Explain an actual preceding run of the rematador, not his estimated label.
 if(['shot','header'].includes(e.type)){
  const before=history.slice(0,-1).slice(-5).reverse();let run=null;
  for(const x of before){if(x.side!==e.side||['goal','half','finish','foul','restart','out'].includes(x.type))break;
   run=x.offBall44?.runs?.find(r=>r.id===e.actor&&r.from&&r.to&&Math.hypot(r.to.x-r.from.x,r.to.y-r.from.y)>2.2);
   if(run)break;
  }
  const route={nearPost75:'hacia el primer poste',farPost75:'hacia el segundo poste',diagonal75:'en diagonal',wideSupport75:'hacia la banda',overlap75:'por fuera',secondLine75:'desde segunda línea',wallGive75:'tras entregar el balón'}[run?.kind];
  if(route)return n+' inició su desmarque '+route+'. '+(e.type==='header'?'Ahora remata de cabeza.':'Ahora busca portería.');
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
const positionsES={GK:'POR',CB:'DFC',LB:'LI',RB:'LD',DM:'MCD',CM:'MC',AM:'MCO',LW:'EI',RW:'ED',ST:'DC',LM:'MI',RM:'MD',CF:'SD'};
const lineOf=r=>['CB','LB','RB','LWB','RWB'].includes(r)?'def':['DM','CM','AM','LM','RM'].includes(r)?'mid':['ST','CF','LW','RW'].includes(r)?'att':r;
function bench(m,o){
 const t=m.teams.home, queue=[m.pendingSub,...(m.league.subQueueR51??[])].filter(Boolean), reserved=new Set(queue.flatMap(q=>[q.outId,q.inId])), left=Math.max(0,o.remaining-queue.length), x=t.players.find(p=>p.id===o.out),y=t.players.find(p=>p.id===o.in),color=colorFor(t.clubId);
 const shirt=p=>'<svg viewBox="0 0 52 48" aria-hidden="true"><path d="M16 5 5 10 1 23l10 5 4-7v24h22V21l4 7 10-5-4-13-11-5-6 5h-8Z" fill="'+color+'" stroke="#ecf9ff" stroke-opacity=".65" stroke-width="1.4"/><text x="26" y="32" text-anchor="middle" font-size="15" font-weight="900" fill="'+colorInk(color)+'">'+esc(p.number)+'</text></svg>';
 const row=(p,starter)=>{
 const g=o.grades?.get(p.id),grade=g&&g.minutes>0&&Number.isFinite(g.rating)?g.rating.toFixed(1):'—',kind=starter?'starter':!x?'neutral':o.compat(x,p);
 const tone=kind==='natural'||kind==='secondary'?'green':kind==='adapt'?(lineOf(x.role)===lineOf(p.role)?'yellow':'red'):kind==='keeper'?'red':'neutral';
 const disabled=reserved.has(p.id)||!left||!starter&&(!x||kind==='keeper'||kind==='unavailable'||t.retired.includes(p.id)||m.league.unavailable?.[p.id]);
 const hint=reserved.has(p.id)?'Cambio preparado':starter?(m.league.cautions?.[p.id]?'Amonestado':'En cancha'):disabled&&x&&kind!=='keeper'?'No disponible':({natural:'Puesto natural',secondary:'Puesto secundario',adapt:tone==='yellow'?'Puesto de la misma línea':'Fuera de posición',keeper:'Portería incompatible'})[kind]??'Elige titular';
 return '<button type="button" class="ct-bench-row '+tone+'" data-seg44="'+(starter?'bench68-out':'cmp42-in')+'" data-value44="'+esc(p.id)+'" aria-pressed="'+(p.id===(starter?o.out:o.in))+'" '+(disabled?'disabled':'')+'>'+shirt(p)+'<span><b>'+esc(p.name)+'</b><small>'+esc(positionsES[p.role]??p.role)+' · '+esc(hint)+'</small>'+(m.league.personalityR9?'<small class="ct-r9-profile" title="Tendencia de juego estimada; no característica biográfica verificada">'+esc((m.league.identityR11?globalThis.Comunidad05.perfilR11(p):globalThis.Comunidad05.perfilR9(p)).label)+'</small>':'')+specialtyLineR10(m,p)+'</span><span><b>'+Math.round(m.condition[p.id]??100)+'%</b><small>Físico</small></span><span><b>'+ (starter?grade:o.ability(p))+'</b><small>'+(starter?'Nota':'Nivel')+'</small></span></button>';
 };
 const valid=left>0&&x&&y&&!reserved.has(x.id)&&!reserved.has(y.id)&&!['keeper','unavailable'].includes(o.compat(x,y));
 return '<section class="ct-bench-window" data-pick-step="'+(x?'in':'out')+'" role="dialog" aria-label="Sustituciones"><header><div><small>CUERPO TÉCNICO · '+left+' disponibles · '+queue.length+' preparados</small><h2>Sustituciones</h2></div><button data-live42="closeprofile" aria-label="Cerrar sustituciones">×</button></header>'+(queue.length?'<div class="ct-queued-sub">'+queue.map(q=>'<span>✓ '+esc(t.players.find(p=>p.id===q.outId)?.name)+' → '+esc(t.players.find(p=>p.id===q.inId)?.name)+'</span>').join('')+'<small>Se aplican al continuar. Puedes preparar más o cerrar.</small></div>':'')+'<div class="ct-bench-grid"><section class="ct-bench-out"><h3>En cancha · elige quién sale</h3><div class="ct-bench-list">'+t.players.filter(p=>t.xi.includes(p.id)).map(p=>row(p,true)).join('')+'</div></section><section class="ct-bench-in"><h3>Banquillo · '+(x?'sale '+esc(x.name):'selecciona un titular')+'</h3>'+(x?'<button class="ct-other-starter" type="button" data-live42="bench68-other">← Elegir otro titular</button>':'')+'<div class="ct-bench-list bench69-options">'+t.players.filter(p=>!t.xi.includes(p.id)).map(p=>row(p,false)).join('')+'</div></section></div><footer><span><i class="green">● Natural</i> <i class="yellow">● Adaptado</i> <i class="red">● Fuera de puesto</i><small>Compatibilidad posicional, no predicción de rendimiento.</small></span>'+ (m.pendingSub?'<button data-live42="bench68-cancel">Cancelar preparados</button>':'')+'<button class="ct-confirm" data-live42="sub" '+(valid?'':'disabled')+'>'+(valid?'Confirmar '+esc(x.name.split(' ').at(-1))+' → '+esc(y.name.split(' ').at(-1)):left?'Selecciona dos jugadores':'Cambios preparados')+'</button></footer></section>';
}
// Visual-only pursuit: no ball ownership, match events, contacts, or statistics altered.
const coverageEvents=new WeakMap(), coverageTypes=new Set(['shot','header','carry','dribble','pass','long']);
function coverVisual(frame,line,t,players){
 if(!line||t<=0||t>=1||!coverageTypes.has(line.type))return frame;
 const id=line.actor,origin=frame.positions[id];if(!origin||!players[id]||players[id].role==='GK')return frame;
 let profile=coverageEvents.get(line);
 if(!profile||profile.players!==players){
  const contact=new Set([line.target,line.shotTrace?.contact?.id,line.possessionContact44?.id,line.possessionContact44?.actor,line.carry55?.contact?.id,line.carry55?.opponent]);
  const slots=[];
  for(const k in line.before?.positions){
   const earlier=line.before.positions[k],later=line.after?.positions?.[k];
   if(k[0]===id[0]||players[k]?.role==='GK'||contact.has(k)||!later)continue;
   const move=Math.hypot((earlier.x-later.x)*.68,(earlier.y-later.y)*1.05);
   slots.push([k,Math.min(2.2,Math.max(.85,move*.16))]);
  }
  profile={players,slots};coverageEvents.set(line,profile);
 }
 const shape=Math.sin(Math.PI*t)**2;
 let changed=null;
 for(const [k,bias] of profile.slots){
  const p=frame.positions[k];if(!p||frame.ball.owner===k)continue;
  const dx=origin.x-p.x,dy=origin.y-p.y,sq=(dx*.68)**2+(dy*1.05)**2;
  if(sq<16||sq>576)continue;
  const ease=bias*shape/Math.sqrt(sq);
  changed??={...frame.positions};
  changed[k]={...p,x:Math.min(100,Math.max(0,p.x+dx*ease)),y:Math.min(100,Math.max(0,p.y+dy*ease))};
 }
 return changed?{...frame,positions:changed}:frame;
}
window.EstadioDemo={traceEnabled,tracePlayback,playbackReport,defensiveCue,formatMinute,rasterBackground,chance,familyLabels,visualRate,perfFrame,perfReport,standPaint,crowdLevel,bench,comparison,comment,coverVisual,scene,liveScene,tokenMarkup,leadup,clearCelebration,camera,crest,stats,live,choice,timing,cat,labels,matchKits,sectorColors,bulletin};
})();
document.addEventListener('DOMContentLoaded',()=>{const el=document.getElementById('launch-art');if(el)el.innerHTML='<svg viewBox="0 0 1200 690">'+EstadioDemo.scene('portada',{home:EstadioDemo.cat('ligamx-santos-laguna')?.identity.colors.home,away:EstadioDemo.cat('ligamx-cruz-azul')?.identity.colors.home})+'</svg>';});
