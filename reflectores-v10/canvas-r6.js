/* Original match renderer. The engine remains the sole authority for outcomes. */
(()=>{'use strict';
function create(svg,teams,roster,point,scale){
 const canvas=document.createElement('canvas');canvas.className='ct-canvas-r6';canvas.setAttribute('aria-hidden','true');svg.after(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx){canvas.remove();return null;}
 const sprites=new Map();let last=null,flash=null,raf=0;
 const tone=(hex,k)=>{const a=hex.match(/[a-f0-9]{2}/gi);return a?'rgb('+a.map(x=>Math.round(Math.min(255,Math.max(0,parseInt(x,16)*k+(k>1?14:0))))).join(',')+')':hex;};
 function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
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
 let bounds=null;const observer=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{bounds=entries[0].contentRect;}):null;observer?.observe(canvas);
 function size(){const r=bounds??canvas.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}ctx.setTransform(w/1200,0,0,h/690,0,0);}
 function render(now=performance.now()){
  if(!last||!canvas.isConnected)return;const {frame,actors,trail,kind,lift,line}=last;size();ctx.clearRect(0,0,1200,690);
  if(trail?.length>1){
   ctx.lineCap='round';ctx.lineJoin='round';
   const shot=kind==='shot', hue=({driven:'#ff593d',placed:'#35e8ff',chip:'#c584ff',header:'#ffdc53',high:'#ff61ba',cross:'#36ffc1'})[line?.shotTrace?.technique]??'#ff8055';
   const color=shot?hue:kind==='aerial'?'#68d8ff':'#a7ffc6';
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(const [width,alpha,c] of (shot?[[19,.11,color],[12,.22,color],[7,.55,color],[3.0,.92,'#fff9ec']]:[[5,.18,color],[2.2,.67,color]])){
    ctx.strokeStyle=c;for(let i=1;i<trail.length;i++){const f=i/trail.length;ctx.lineWidth=width*(.2+.8*f);ctx.globalAlpha=alpha*f;ctx.beginPath();ctx.moveTo(...trail[i-1]);ctx.lineTo(...trail[i]);ctx.stroke();}
   }ctx.restore();
  }
  const time=flash?Math.min(1,(now-flash.start)/2100):0,scorer=flash&&frame.positions[flash.actor],pos=scorer&&point(scorer);
  const people=Object.entries(frame.positions).map(([id,p])=>({id,p,xy:point(p)})).sort((a,b)=>a.xy[1]-b.xy[1]);
  for(const {id,p,xy} of people){let [x,y]=xy;const k=scale(p);if(flash&&pos){if(id===flash.actor)y-=Math.abs(Math.sin(time*Math.PI*6))*10;else if(flash.mates.includes(id)){const f=Math.min(1,time*2.7)*.22;x+=(pos[0]-x)*f;y+=(pos[1]-y)*f-Math.abs(Math.sin(time*Math.PI*4))*5;}}
   if(frame.ball.owner===id){ctx.beginPath();ctx.ellipse(x,y-1,16.6*k,15*k,0,0,Math.PI*2);ctx.strokeStyle='#ffe083';ctx.lineWidth=2;ctx.stroke();}
   ctx.drawImage(sprite(id),x-26*k,y-25*k,52*k,52*k);
  }
  const [x,y]=point(frame.ball),by=y+(lift||0);ellipse(ctx,x,y+4,7,3.8,'#162c2168');
  if(flash){
   const [gx,gy]=point(flash.ball),r=55+time*85,gl=ctx.createRadialGradient(gx,gy,0,gx,gy,r);
   gl.addColorStop(0,'#ffffff');gl.addColorStop(.12,'#faffac');gl.addColorStop(.32,'#a8ff44e0');gl.addColorStop(.62,'#39ff8170');gl.addColorStop(1,'#30ff9600');
   ctx.save();ctx.globalCompositeOperation='lighter';ellipse(ctx,gx,gy,r,r*.68,gl);
   for(let j=0;j<2;j++){ctx.globalAlpha=(1-time)*.85;ctx.strokeStyle=j?'#e7ff44':'#72ffdb';ctx.lineWidth=4-j;ctx.beginPath();ctx.ellipse(gx,gy,12+time*80+j*9,9+time*39+j*6,0,0,Math.PI*2);ctx.stroke();}
   for(let j=0;j<18;j++){const a=j*2.39996,rr=8+time*(35+(j%5)*12);ctx.globalAlpha=(1-time)*.85;ellipse(ctx,gx+Math.cos(a)*rr,gy+Math.sin(a)*rr*.65,2.5,2.5,j%2?'#a8ff49':'#fff');}
   ctx.restore();
  }
  if(kind==='shot'&&!flash){const g=ctx.createRadialGradient(x,by,0,x,by,14);g.addColorStop(0,'#fffde6');g.addColorStop(.45,'#ffe2aa77');g.addColorStop(1,'#ffde9500');ellipse(ctx,x,by,14,14,g);}
  ellipse(ctx,x,by,6.7,6.7,'#253c31');ellipse(ctx,x,by-.7,5.7,5.7,'#fffdf0');ellipse(ctx,x-1,by-1,2,2,'#344b43');
  const owner=frame.ball.owner??actors?.[0],p=owner&&frame.positions[owner];if(p&&!flash){const [a,b]=point(p),name=String(roster[owner]?.name??'').split(' ').slice(-1)[0];if(name){ctx.font='800 12px system-ui';const w=ctx.measureText(name).width+13;ctx.fillStyle='#102a35db';ctx.fillRect(a-w/2,b-30,w,17);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,a,b-21.5);}}
 }
 function startFlash(actor,ball,positions,scoringSide){
  if(flash||!actor||!ball||!positions[actor])return;
  const p=positions[actor];flash={actor,ball,start:performance.now(),mates:Object.keys(positions).filter(id=>id!==actor&&id[0]===actor[0]).sort((a,b)=>Math.hypot(positions[a].x-p.x,positions[a].y-p.y)-Math.hypot(positions[b].x-p.x,positions[b].y-p.y)).slice(0,3)};
  const host=svg.closest('#host04');if(host){const club=teams[actor[0]==='h'?'home':'away']?.clubId;host.dataset.r7Crossed=club===host.dataset.estHomeClub?'home':'away';host.dataset.scoredEnd=ball.y<50?'left':'right';}
  let prev=performance.now();const tick=now=>{if(!flash||!canvas.isConnected)return;if(svg.closest('[data-est-paused=true]'))flash.start+=now-prev;prev=now;render(now);if(now-flash.start<2300)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);
 }
 function draw(data){
  last=data;const e=data.line,b=data.frame.ball,t=e?.shotTrace;
  // Never light the goal during flight: the resolved ball must actually reach the goal plane.
  const atLine=b.y<=.015||b.y>=99.985;
  if(e&&((e.ballLeg==='strike'&&t?.verdict==='goal'&&atLine&&data.progress>=.98)||(e.type==='goal'&&data.progress>=0&&atLine)))startFlash(e.actor,b,data.frame.positions,e.side);
  render();
 }
 function celebrate(e){if(e.type!=='goal'||!e.after?.ball)return;startFlash(e.actor,e.after.ball,e.after.positions,e.side);render();}
 function clear(){if(!flash)return;flash=null;cancelAnimationFrame(raf);const h=svg.closest('#host04');if(h)delete h.dataset.r7Crossed;render();}
 function dispose(){observer?.disconnect();cancelAnimationFrame(raf);canvas.remove();delete svg.dataset.canvasR6;}
 svg.dataset.canvasR6='true';return {draw,celebrate,clear,dispose};
}
globalThis.EstadioCanvasR6={create};
})();
