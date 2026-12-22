/* Original match renderer. The engine remains the sole authority for outcomes. */
(()=>{'use strict';
const TAU=Math.PI*2;
const SHOT_HUES={driven:'#ff593d',placed:'#35e8ff',chip:'#c584ff',header:'#ffdc53',high:'#ff61ba',cross:'#36ffc1'};
// A convincing cadence without changing a single world coordinate or reveal time.
function strideStep(state,x,y,t,event,playing,reduced){
 const dt=t-state.t,dx=x-state.x,dy=y-state.y,sq=dx*dx+dy*dy;
 const continuing=playing&&!reduced&&event===state.event&&dt>0&&dt<130&&sq>.014&&sq<75*75;
 state.x=x;state.y=y;state.t=t;state.event=event;
 if(!continuing){state.lift=0;state.stretch=1;state.lean=0;return state;}
 const distance=Math.sqrt(sq);
 state.phase=(state.phase+distance*.29)%TAU;
 const gait=Math.min(1,distance/Math.max(dt,8)*6);
 state.lift=gait*(.7+Math.abs(Math.sin(state.phase))*5.4);
 state.stretch=1+Math.cos(state.phase)*gait*.072;
 state.lean=dx/distance*gait*1.45;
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
  ellipse(c,1,12,16,6,'#10262165');ellipse(c,0,4,13.7,12.5,tone(color,.46));ellipse(c,0,1,13.6,12.6,tone(color,.75));
  const g=c.createLinearGradient(-9,-13,10,10);g.addColorStop(0,tone(color,1.7));g.addColorStop(.34,color);g.addColorStop(1,tone(color,.94));ellipse(c,0,-2,13.4,12.1,g);
  c.beginPath();c.ellipse(0,-2,12.2,10.8,0,Math.PI*1.07,Math.PI*1.82);c.strokeStyle='rgba(255,255,255,.72)';c.lineWidth=1.65;c.stroke();
  c.beginPath();c.ellipse(0,-2,11.8,10.5,0,.1,Math.PI*.85);c.strokeStyle=tone(color,.48);c.lineWidth=1.3;c.stroke();
  c.font='900 14px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(String(p?.number??''),0,-1);
  sprites.set(id,s);return s;
 }
 let bounds=null, sized=false;
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{bounds=entries[0].contentRect;}):null;observer?.observe(canvas);
 function size(){const r=bounds??canvas.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
  if(sized&&canvas.width===w&&canvas.height===h)return;
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.setTransform(w/1200,0,0,h/690,0,0);sized=true;
 }
 const stamp=(w,h,paint)=>{const img=document.createElement('canvas');img.width=Math.ceil(w*2);img.height=Math.ceil(h*2);const c=img.getContext('2d');c.scale(2,2);paint(c);return img;};
 const ballArt=stamp(16,16,c=>{ellipse(c,8,8,6.7,6.7,'#253c31');ellipse(c,8,7.3,5.7,5.7,'#fffdf0');ellipse(c,7,7,2,2,'#344b43');});
 const ballShadow=stamp(16,10,c=>ellipse(c,8,5,7,3.8,'#162c2168'));
 const labelFont='800 12px system-ui';
 function label(id,x,y,offset=-30,accent=''){
  const key=id+':'+accent;let cached=names.get(key);
  if(!cached){
   const name=String(roster[id]?.name??'').split(' ').slice(-1)[0];if(!name)return;
   ctx.font=labelFont;const w=Math.ceil(ctx.measureText(name).width+13);
   const img=stamp(w,17,c=>{c.font=labelFont;c.fillStyle=accent?'#273c22ed':'#102a35db';c.fillRect(0,0,w,17);
    c.fillStyle=accent==='defence'?'#ffcf75':accent?'#d9ff8f':'#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(name,w/2,8.5);});
   cached={img,w};names.set(key,cached);
  }
  ctx.drawImage(cached.img,x-cached.w/2,y+offset,cached.w,17);
 }

 function render(now=performance.now()){
  if(!last||!canvas.isConnected)return;const {frame,actors,trail,kind,lift,line}=last;size();ctx.clearRect(0,0,1200,690);
  const host=stadiumHost, paused=host?.dataset.estPaused==='true';
  const reduced=less?.matches||host?.dataset.reduced64==='true';
  if(trail?.length>1){
   ctx.lineCap='round';ctx.lineJoin='round';
   const shot=kind==='shot', hue=SHOT_HUES[line?.shotTrace?.technique]??'#ff8055';
   const color=shot?hue:kind==='aerial'?'#68d8ff':'#a7ffc6';
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(const [width,alpha,c] of (shot?[[19,.11,color],[12,.22,color],[7,.55,color],[3.0,.92,'#fff9ec']]:[[5,.18,color],[2.2,.67,color]])){
    // Two tapered strokes per layer instead of one per segment. Same traced path and duration.
    ctx.strokeStyle=c;const split=Math.max(1,Math.floor(trail.length*.55));
    for(const [lo,hi,f] of [[0,split,.40],[split,trail.length-1,.90]]){if(hi<=lo)continue;ctx.lineWidth=width*(.2+.8*f);ctx.globalAlpha=alpha*f;ctx.beginPath();ctx.moveTo(...trail[lo]);for(let i=lo+1;i<=hi;i++)ctx.lineTo(...trail[i]);ctx.stroke();}
   }ctx.restore();
  }
  const time=flash?Math.min(1,(now-flash.start)/2100):0,scorer=flash&&frame.positions[flash.actor],pos=scorer&&point(scorer);
  // No prediction: the visible registration follows only the distance already travelled.
  if(runCue&&!flash&&last.progress>0&&last.progress<1&&frame.positions[runCue.id]){
   const from=point(runCue.from),to=point(frame.positions[runCue.id]),dx=to[0]-from[0],dy=to[1]-from[1],length=Math.hypot(dx,dy);
   if(length>9){ctx.save();ctx.globalAlpha=.8;ctx.strokeStyle=runCue.defensive?'#ffcf75':'#d9ff8f';ctx.lineWidth=2.8;ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
  }
  // Reuse the depth-list records, projected coordinates and sprites; avoid one object
  // per player per frame. The same projected Y, key order and scale determine painting.
  let count=0;
  for(const id in frame.positions){
   const p=frame.positions[id],[x,y]=point(p);let q=positionsById.get(id);
   if(!q){q={id,px:0,py:0,k:1,t:0,phase:0,event:null,x,y,lift:0,stretch:1,lean:0,image:sprite(id)};positionsById.set(id,q);}
   q.px=x;q.py=y;q.k=scale(p);people[count++]=q;
  }
  people.length=count;people.sort((a,b)=>a.py-b.py);
  const active=!!line&&!paused&&!flash&&last.progress>0&&last.progress<1;
  const envelope=Math.max(0,Math.min(1,last.progress*12,(1-last.progress)*12))||0;
  const celebrate=!!(flash&&pos&&!reduced),flasherJump=celebrate?Math.abs(Math.sin(time*Math.PI*6))*10:0,
    mateJump=celebrate?Math.abs(Math.sin(time*Math.PI*4))*4:0;
  for(const q of people){
   const {id,px,py,k}=q;let x=px,y=py;
   strideStep(q,x,y,now,line,active,!!reduced);
   let raise=q.lift*envelope,lean=q.lean*envelope;
   if(celebrate){if(id===flash.actor)raise=flasherJump;
    else if(flash.mates.includes(id)){const f=Math.min(1,time*2.7)*.18;x+=(pos[0]-x)*f;y+=(pos[1]-y)*f;raise=mateJump;}}
   if(frame.ball.owner===id){ctx.beginPath();ctx.ellipse(x,y-1,16.6*k,15*k,0,0,Math.PI*2);ctx.strokeStyle='#ffe083';ctx.lineWidth=2;ctx.stroke();}
   const stretch=1+(q.stretch-1)*envelope,h=52*k*stretch,w=52*k*(2-stretch);
   ctx.drawImage(q.image,x+lean*k-w/2,y-raise*k-h*25/52,w,h);
  }
  const [x,y]=point(frame.ball),by=y+(lift||0);ctx.drawImage(ballShadow,x-8,y-1,16,10);
  if(flash){
   const [gx,gy]=point(flash.ball),r=55+time*85;
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.drawImage(glow('goal',flash.tone),gx-r,gy-r,r*2,r*2);
   for(let j=0;j<2;j++){ctx.globalAlpha=(1-time)*.85;ctx.strokeStyle=j?'#fff5e9':flash.tone;ctx.lineWidth=4-j;ctx.beginPath();ctx.ellipse(gx,gy,12+time*80+j*9,9+time*39+j*6,0,0,Math.PI*2);ctx.stroke();}
   for(let j=0;j<18;j++){const a=j*2.39996,rr=8+time*(35+(j%5)*12);ctx.globalAlpha=(1-time)*.85;ellipse(ctx,gx+Math.cos(a)*rr,gy+Math.sin(a)*rr*.65,2.5,2.5,j%2?flash.tone:'#fff');}
   ctx.restore();
  }
  if(kind==='shot'&&!flash)ctx.drawImage(glow('shot'),x-14,by-14,28,28);
  ctx.drawImage(ballArt,x-8,by-8,16,16);
  const owner=frame.ball.owner??actors?.[0],q=owner&&frame.positions[owner]&&positionsById.get(owner);
  if(q&&!flash)label(owner,q.px,q.py);
  const runner=runCue&&frame.positions[runCue.id]&&positionsById.get(runCue.id);
  if(runner&&!flash&&last.progress>.15&&last.progress<1&&runCue.id!==owner){
   if(!q||(runner.px-q.px)**2+(runner.py-q.py)**2>46**2)label(runCue.id,runner.px,runner.py,10,runCue.defensive?'defence':'attack');
  }
 }
 function startFlash(actor,ball,positions,scoringSide){
  if(flash||!actor||!ball||!positions[actor])return;
  const p=positions[actor], host=stadiumHost, club=teams[actor[0]==='h'?'home':'away'];
  const sector=club?.clubId===host?.dataset.estHomeClub?'home':'away';
  const palette=globalThis.EstadioDemo?.sectorColors?.(teams,host?.dataset.estHomeClub);
  flash={actor,ball,tone:palette?.[sector]??club?.color??'#f2bc60',start:performance.now(),mates:Object.keys(positions).filter(id=>id!==actor&&id[0]===actor[0]).sort((a,b)=>Math.hypot(positions[a].x-p.x,positions[a].y-p.y)-Math.hypot(positions[b].x-p.x,positions[b].y-p.y)).slice(0,3)};
  if(host){host.dataset.r7Crossed=sector;host.dataset.scoredEnd=ball.y<50?'left':'right';}
  let prev=performance.now();const tick=now=>{if(!flash||!canvas.isConnected)return;if(svg.closest('[data-est-paused=true]'))flash.start+=now-prev;prev=now;render(now);if(now-flash.start<2300)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);
 }
 function draw(data){
  last=data;const e=data.line;
  if(e!==runEvent){runEvent=e;runCue=null;const runs=e?.offBall44?.runs??[];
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
 function celebrate(e){if(e.type!=='goal'||!e.after?.ball)return;startFlash(e.actor,e.after.ball,e.after.positions,e.side);render();}
 function clear(){if(!flash)return;flash=null;cancelAnimationFrame(raf);const h=svg.closest('#host04');if(h)delete h.dataset.r7Crossed;render();}
 function dispose(){observer?.disconnect();cancelAnimationFrame(raf);canvas.remove();delete svg.dataset.canvasR6;}
 svg.dataset.canvasR6='true';return {draw,celebrate,clear,dispose};
}
globalThis.EstadioCanvasR6={create,strideStep};
})();
