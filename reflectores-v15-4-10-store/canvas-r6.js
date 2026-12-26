/* Original match renderer. The engine remains the sole authority for outcomes. */
(()=>{'use strict';
const TAU=Math.PI*2;
const SHOT_HUES={driven:'#ff593d',placed:'#35e8ff',chip:'#c584ff',header:'#ffdc53',high:'#ff61ba',cross:'#36ffc1'};
// A convincing cadence without changing a single world coordinate or reveal time.
function strideStep(state,x,y,t,event,playing,reduced){
 const dt=t-state.t,dx=x-state.x,dy=y-state.y,sq=dx*dx+dy*dy;
 const continuing=playing&&!reduced&&event===state.event&&dt>0&&dt<210&&sq>.014&&sq<75*75;
 state.x=x;state.y=y;state.t=t;state.event=event;
 if(!continuing){state.lift=0;state.stretch=1;state.lean=0;return state;}
 const distance=Math.sqrt(sq);
 state.phase=(state.phase+dt*(.011+.011*Math.min(1,distance/dt*7)))%TAU;
 const gait=Math.min(1,distance/Math.max(dt,8)*6);
 state.lift=gait*(.7+Math.abs(Math.sin(state.phase))*6.4);
 state.stretch=1+Math.cos(state.phase)*gait*.055;
 state.lean=dx/distance*gait*2.35;
 return state;
}
function create(svg,teams,roster,point,scale){
 const canvas=document.createElement('canvas');canvas.className='ct-canvas-r6';canvas.setAttribute('aria-hidden','true');svg.after(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx){canvas.remove();return null;}
 const sprites=new Map(),names=new Map(),glows=new Map(),people=[],positionsById=new Map();let last=null,flash=null,raf=0,runEvent=null,runCue=null;
 const stadiumHost=svg.closest('#host04'), less=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 const tone=(hex,k)=>{const a=hex.match(/[a-f0-9]{2}/gi);return a?'rgb('+a.map(x=>Math.round(Math.min(255,Math.max(0,parseInt(x,16)*k+(k>1?14:0))))).join(',')+')':hex;};
 function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
 // Pre-render the same radial lighting once per effect. No gradient allocation per frame.
 function glow(kind,tint){
  const key=tint??kind;
  if(glows.has(key))return glows.get(key);
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);
  const stops=kind==='goal'?[[0,'#ffffff'],[.12,'#fffbe2'],[.32,tone(tint??'#f2bc60',1.55)],[.62,(tint??'#f2bc60')+'67'],[1,(tint??'#f2bc60')+'00']]:[[0,'#fffde6'],[.45,'#ffe2aa77'],[1,'#ffde9500']];
  for(const [p,color] of stops)r.addColorStop(p,color);
  ellipse(g,128,128,128,kind==='goal'?128*.68:128,r);glows.set(key,c);return c;
 }
 function sprite(id){
  if(sprites.has(id))return sprites.get(id);
  const p=roster[id],team=teams[id[0]==='h'?'home':'away'],keeper=p?.role==='GK',color=(keeper?team.keeperColor41:team.color)||'#5ca9ef',ink=(keeper?team.keeperInk41:team.kitInk41)||'#fff';
  const s=document.createElement('canvas');s.width=104;s.height=104;const c=s.getContext('2d');c.scale(2,2);c.translate(26,25);
  ellipse(c,0,4,13.7,12.5,tone(color,.46));ellipse(c,0,1,13.6,12.6,tone(color,.75));
  const g=c.createLinearGradient(-9,-13,10,10);g.addColorStop(0,tone(color,1.7));g.addColorStop(.34,color);g.addColorStop(1,tone(color,.94));ellipse(c,0,-2,13.4,12.1,g);
  c.beginPath();c.ellipse(0,-2,12.2,10.8,0,Math.PI*1.07,Math.PI*1.82);c.strokeStyle='rgba(255,255,255,.72)';c.lineWidth=1.65;c.stroke();
  c.beginPath();c.ellipse(0,-2,11.8,10.5,0,.1,Math.PI*.85);c.strokeStyle=tone(color,.48);c.lineWidth=1.3;c.stroke();
  const stripe154=!keeper&&team.kitSecondary154;if(stripe154){c.save();c.beginPath();c.ellipse(0,-2,13.2,12.1,0,0,Math.PI*2);c.clip();c.beginPath();c.moveTo(-12.6,-4.2);c.lineTo(-4.2,-12.6);c.lineTo(12.6,4.2);c.lineTo(4.2,12.6);c.closePath();c.fillStyle=stripe154;c.globalAlpha=.92;c.fill();c.restore();c.beginPath();c.arc(0,-2,13.25,0,Math.PI*2);c.strokeStyle=stripe154;c.lineWidth=1.6;c.stroke();}
  c.beginPath();c.arc(0,-2,13.8,0,Math.PI*2);c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=1.8;c.stroke();c.beginPath();c.arc(0,-2,14.9,0,Math.PI*2);c.strokeStyle='rgba(8,14,22,.88)';c.lineWidth=1.2;c.stroke();c.font='900 14.5px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=2.6;c.strokeStyle=ink==='#fff'||ink==='#ffffff'?'rgba(10,16,24,.72)':'rgba(255,255,255,.45)';c.strokeText(String(p?.number??''),0,-1);c.fillStyle=ink;c.fillText(String(p?.number??''),0,-1);
  sprites.set(id,s);return s;
 }
 let bounds=null, sized=false;
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{bounds=entries[0].contentRect;}):null;observer?.observe(canvas);
 function size(){const r=bounds||(bounds=canvas.getBoundingClientRect()),d=Math.min(2,devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
  if(sized&&canvas.width===w&&canvas.height===h)return;
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.setTransform(w/1200,0,0,h/690,0,0);sized=true;
 }
 const stamp=(w,h,paint)=>{const img=document.createElement('canvas');img.width=Math.ceil(w*2);img.height=Math.ceil(h*2);const c=img.getContext('2d');c.scale(2,2);paint(c);return img;};
 const fanLayers={};
 const palette147=globalThis.EstadioDemo?.sectorColors?.(teams,svg.closest('#host04')?.dataset.estHomeClub);
 for(const sector of ['home','away']){
 const layer=document.createElement('canvas');layer.width=1200;layer.height=690;
 const c=layer.getContext('2d'),tone=palette147?.[sector]||teams[sector].color;
 const spark=stamp(14,14,d=>{const g=d.createRadialGradient(7,7,0,7,7,7);g.addColorStop(0,'white');g.addColorStop(.25,tone);g.addColorStop(1,'transparent');d.fillStyle=g;d.fillRect(0,0,14,14);d.fillStyle='#fff';d.fillRect(6,5,2,3)});
 let seed=73;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<(sector==='home'?990:315);i++){
 let x,y;if(sector==='home'&&i>314){x=185+rand()*825;y=(i%2?73:582)+rand()*29}
 else{y=115+rand()*440;const off=rand()*60+20+(550-y)*.21;x=sector==='home'?off:1200-off}
 const z=7+rand()*9;c.drawImage(spark,x-z/2,y-z/2,z,z)
 }
 fanLayers[sector]=layer;
 }
 const gold143=stamp(32,32,c=>{
 const g=c.createRadialGradient(12,10,1,16,16,12);
 ['#fff8e1','#f3d77c','#d9b24c','#b88a28','#f5dfa0'].forEach((v,i)=>g.addColorStop(i/4,v));
 ellipse(c,16,16,12,12,'#713410');ellipse(c,16,15,11,11,g);
 c.beginPath();for(let j=0;j<5;j++)c.lineTo(16+4*Math.sin(j*1.257),15-4*Math.cos(j*1.257));c.closePath();c.fillStyle='#aa5300';c.fill();ellipse(c,12,9,3,1.7,'#fff');
 });
 const ballArt=stamp(16,16,c=>{ellipse(c,8,8,6.7,6.7,'#253c31');ellipse(c,8,7.3,5.7,5.7,'#fffdf0');ellipse(c,7,7,2,2,'#344b43');});
 const ballShadow=stamp(16,10,c=>ellipse(c,8,5,7,3.8,'#162c2168'));
 const labelFont='800 12px system-ui';
 function label(id,x,y,offset=-30,accent=''){
  const key=id+':'+accent;let cached=names.get(key);
  if(!cached){
   const name=String(roster[id]?.name??'').split(' ').slice(-1)[0];if(!name)return;
   ctx.font=labelFont;const w=Math.ceil(ctx.measureText(name).width+13);
   const img=stamp(w,17,c=>{c.font=labelFont;c.fillStyle=accent?'#1c160aee':'#0d121be8';c.fillRect(0,0,w,17);
    c.fillStyle=accent==='defence'?'#f5dfa0':accent?'#f3d77c':'#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(name,w/2,8.5);});
   cached={img,w};names.set(key,cached);
  }
  ctx.drawImage(cached.img,x-cached.w/2,y+offset,cached.w,17);
 }

 function net145(b,t){
  const [x,y]=point(b),u=Math.min(1,t*8);
  return [x+(b.y<50?-1:1)*(14*Math.sin(u*2.1)),y-(b.z||0)*6.3*(1-u)];
 }
 function render(now=performance.now()){
  if(!last||!canvas.isConnected)return;const {frame,actors,trail,kind,lift,line}=last;size();ctx.clearRect(0,0,1200,690);
 if(flash){const ms=now-flash.start;ctx.save();ctx.fillStyle='rgba(4,6,24,.32)';ctx.fillRect(0,0,1200,690);ctx.globalAlpha=.86+.13*Math.sin(ms*.009);ctx.drawImage(fanLayers[flash.sector],0,-2*Math.sin(ms*.012));ctx.restore()}
  const host=stadiumHost, paused=host?.dataset.estPaused==='true';
  const reduced=less?.matches||host?.dataset.reduced64==='true';
  if(!flash&&trail?.length>1){
   ctx.lineCap='round';ctx.lineJoin='round';
   const shot=kind==='shot', hue=SHOT_HUES[line?.shotTrace?.technique]??'#ff8055';
   const color=shot?hue:kind==='aerial'?'#68d8ff':'#a7ffc6';
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(const [width,alpha,c] of (shot?[[28,.15,color],[16,.32,color],[8,.72,color],[3.0,.92,'#fff9ec']]:[[5,.18,color],[2.2,.67,color]])){
    // Two tapered strokes per layer instead of one per segment. Same traced path and duration.
    ctx.strokeStyle=c;const split=Math.max(1,Math.floor(trail.length*.55));
    for(const [lo,hi,f] of [[0,split,.40],[split,trail.length-1,.90]]){if(hi<=lo)continue;ctx.lineWidth=width*(.2+.8*f);ctx.globalAlpha=alpha*f;ctx.beginPath();ctx.moveTo(...trail[lo]);for(let i=lo+1;i<=hi;i++)ctx.lineTo(...trail[i]);ctx.stroke();}
   }ctx.restore();
  }
  const time=flash?Math.min(1,(now-flash.start)/2100):0,scorer=flash&&frame.positions[flash.actor],pos=scorer&&point(scorer);
  // No prediction: the visible registration follows only the distance already travelled.
  if(runCue&&!flash&&last.progress>0&&last.progress<1&&frame.positions[runCue.id]){
   const from=point(runCue.from),to=point(frame.positions[runCue.id]),dx=to[0]-from[0],dy=to[1]-from[1],length=Math.hypot(dx,dy);
   if(length>9){ctx.save();ctx.globalAlpha=.8;ctx.strokeStyle=runCue.defensive?'#f5dfa0':'#d9b24c';ctx.lineWidth=2.8;ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
  }
  // Reuse the depth-list records, projected coordinates and sprites; avoid one object
  // per player per frame. The same projected Y, key order and scale determine painting.
  let count=0;
  for(const id in frame.positions){
   const p=frame.positions[id],[x,y]=point(p);let q=positionsById.get(id);
   if(!q){q={id,px:0,py:0,k:1,t:0,phase:count*2.4,event:null,x,y,lift:0,stretch:1,lean:0,image:sprite(id)};positionsById.set(id,q);}
   q.px=x;q.py=y;q.k=scale(p);people[count++]=q;
  }
  people.length=count;people.sort((a,b)=>a.py-b.py);
  const active=!!line&&!paused&&!flash&&last.progress>0&&last.progress<1;
  const envelope=Math.max(0,Math.min(1,last.progress*12,(1-last.progress)*12))||0;
  const celebrate=!!(flash&&pos&&!reduced),flasherJump=celebrate?Math.abs(Math.sin(time*Math.PI*7.5))*15:0,
    teamJump=celebrate?Math.abs(Math.sin(time*Math.PI*5))*5:0;
  for(const q of people){
   const {id,px,py,k}=q;let x=px,y=py;
   strideStep(q,x,y,now,line,active,!!reduced);
   let raise=q.lift*envelope,lean=q.lean*envelope;
   if(celebrate){const wave=Math.min(1,time*2.1),sign=flash.ball.y<50?1:-1;
    const run=flash.variant===0?[58*sign,-64]:flash.variant===1?[30*sign,68]:[-34*sign,26];
    const mi=flash.mates.indexOf(id);
    if(id===flash.actor){raise=flasherJump;x+=wave*run[0];y+=wave*run[1];lean=Math.sin(time*18)*4.5;}
    else if(mi>=0){const f=Math.min(1,time*2.9)*.6;x+=(pos[0]-x)*f+wave*run[0]*.82;y+=(pos[1]-y)*f+wave*run[1]*.82;raise=Math.abs(Math.sin(time*Math.PI*6+mi*.7))*9.5;lean=Math.sin(time*14+mi)*2.5;}
    else if(id[0]===flash.actor[0]){raise=Math.abs(Math.sin(time*Math.PI*5+q.phase))*teamJump;}}
   if(frame.ball.owner===id){ctx.beginPath();ctx.ellipse(x,y-1,16.6*k,15*k,0,0,Math.PI*2);ctx.strokeStyle='#ffe083';ctx.lineWidth=2;ctx.stroke();}
   const stretch=1+(q.stretch-1)*envelope,h=52*k*stretch,w=52*k*(2-stretch);
   ellipse(ctx,x+1,y+12*k,(16-raise*.44)*k,5*k,'#04162680');
   if(Math.abs(lean)>.2){
    const step=Math.cos(q.phase)*lean*2.4;
    ellipse(ctx,x+step*k,y+11*k,3.6*k,2.8*k,'#ffefae');
    ellipse(ctx,x-step*k,y+10*k,3.2*k,2.3*k,'#152241');
   }
   ctx.drawImage(q.image,x+lean*k-w/2,y-raise*k-h*25/52,w,h);
  }
  let [x,y]=point(frame.ball),by=y+(lift||0);
  if(!flash&&line?.type==='out'&&line.ballLeg==='settle'){
   const u=last.progress,drift=u*(2-u);
   x+=(frame.ball.y<50?-1:1)*33*drift;
   by=y-6.3*Math.max(0,(line.shotTrace?.end?.z??0)*(1-u*u));
  }ctx.drawImage(ballShadow,x-6,y-1,12,7);
  if(flash){
   if(celebrate)for(let j=0;j<56;j++){
    const u=(j*137)%1200,v=time*(420+j%13*22)-(j*23%230);
    ctx.fillStyle=['#f3d77c','#d9b24c','#b88a28',flash.tone,'#fff6dc'][j%5];ctx.fillRect(u+Math.sin(time*11+j)*26,v,5.5,3.5+4*Math.sin(j+time*15));
   }
   const [gx,gy]=net145(flash.ball,time),r=22+5*Math.sin(16*time);
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.drawImage(glow('gold','#d9b24c'),gx-r,gy-r,r*2,r*2);
   for(let j=0;j<2;j++){ctx.globalAlpha=(1-time)*.85;ctx.strokeStyle=j?'#f5dfa0':'#d9b24c';ctx.lineWidth=4-j;ctx.beginPath();ctx.ellipse(gx,gy,12+time*80+j*9,9+time*39+j*6,0,0,Math.PI*2);ctx.stroke();}
   for(let j=0;j<18;j++){const a=j*2.39996,rr=8+time*(35+(j%5)*12);ctx.globalAlpha=(1-time)*.85;ellipse(ctx,gx+Math.cos(a)*rr,gy+Math.sin(a)*rr*.65,2.5,2.5,j%2?'#d9b24c':'#f3d77c');}
   ctx.restore();
  }
  if(kind==='shot'&&!flash){
    ctx.drawImage(glow('shot'),x-12,by-12,24,24);
    if(line?.ballLeg==='strike'&&last.progress>.85&&line.shotTrace?.contact&&!reduced){
     ctx.save();ctx.strokeStyle='#fff6b8';ctx.globalAlpha=(last.progress-.85)*5;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,by,7+30*(last.progress-.85),0,2*Math.PI);ctx.stroke();ctx.restore();
    }
  }
  if(flash){const [gx,gy]=net145(flash.ball,time);ctx.drawImage(gold143,gx-7.5,gy-7.5,15,15)}else ctx.drawImage(ballArt,x-5,by-5,10,10);
  const owner=frame.ball.owner??actors?.[0],q=owner&&frame.positions[owner]&&positionsById.get(owner);
  if(q&&!flash)label(owner,q.px,q.py);
  const runner=runCue&&frame.positions[runCue.id]&&positionsById.get(runCue.id);
  if(runner&&!flash&&last.progress>.15&&last.progress<1&&runCue.id!==owner){
   if(!q||(runner.px-q.px)**2+(runner.py-q.py)**2>46**2)label(runCue.id,runner.px,runner.py,10,runCue.defensive?'defence':'attack');
  }
 }
 function startFlash(actor,ball,positions,scoringSide){
  if(flash||!actor||!ball||!positions[actor])return;
  const p=positions[actor], host=stadiumHost, club=teams[scoringSide]||teams[actor[0]==='h'?'home':'away'];
  const sector=club?.clubId===host?.dataset.estHomeClub?'home':'away';
  const palette=globalThis.EstadioDemo?.sectorColors?.(teams,host?.dataset.estHomeClub);
  flash={actor,ball,sector,variant:Math.floor(ball.x*10)%3,tone:palette?.[sector]??club?.color??'#f2bc60',start:performance.now(),mates:Object.keys(positions).filter(id=>id!==actor&&id[0]===actor[0]).sort((a,b)=>Math.hypot(positions[a].x-p.x,positions[a].y-p.y)-Math.hypot(positions[b].x-p.x,positions[b].y-p.y)).slice(0,5)};
  if(host){host.dataset.r7Crossed=sector;host.dataset.scoredEnd=ball.y<50?'left':'right';}
  let prev=performance.now();const tick=now=>{if(!flash||!canvas.isConnected)return;const holding=stadiumHost?.dataset.estPaused==='true';flash.start+=holding?now-prev:Math.max(0,now-prev-95);prev=now;if(!holding)render(now);if(now-flash.start<2300)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);
 }
 function draw(data){
  last=data;const e=data.line;
  if(e!==runEvent){runEvent=e;runCue=null;if(e&&(e.type==='shot'||e.type==='header'||e.type==='pass'||e.type==='long'))globalThis.CT1545Audio?.playKick?.(e.type==='shot'||e.type==='header');const runs=e?.offBall44?.runs??[];
   // Select a single executed movement; no planned destination, result or future path.
   const score=r=>Math.hypot(r.to.x-r.from.x,r.to.y-r.from.y);
   const real=runs.filter(r=>r.id!==e.actor&&r.from&&r.to&&score(r)>1.5).sort((a,b)=>(b.id===e.target)-(a.id===e.target)||score(b)-score(a));
   const defensive=e&&['carry','dribble','pass','long','shot','header','duel','shotBlock'].includes(e.type)?globalThis.EstadioDemo?.defensiveCue(e,roster):null;
   runCue=defensive&&(e.ballLeg==='strike'||!real.length)?{...defensive,defensive:true}:real[0]??null;
  }
  // No celebration from a shot verdict, even in its final animation frame.
  // Only the public, recorded goal event may trigger the net and crowd.
  render();
 }
 function celebrate(e){if(e.type!=='goal'||!e.after?.ball)return;if(!flash){startFlash(e.actor,e.after.ball,e.after.positions,e.side);render();}}
 function clear(){if(!flash)return;flash=null;cancelAnimationFrame(raf);const h=svg.closest('#host04');if(h)delete h.dataset.r7Crossed;}
 function dispose(){observer?.disconnect();cancelAnimationFrame(raf);canvas.remove();delete svg.dataset.canvasR6;}
 svg.dataset.canvasR6='true';return {draw,celebrate,clear,dispose};
}
globalThis.EstadioCanvasR6={create,strideStep};
})();
