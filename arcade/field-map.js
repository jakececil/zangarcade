import {districts} from './district-layout.js?v=walk1';

// The same metre plan drives movement, the deck mesh and the pocket map.
export function drawMap(canvas,{doors,sites,blocks,camera,location},found,games,focus){
 const ctx=canvas.getContext('2d');
 const W=canvas.width,H=canvas.height,unit=H/159;
 const X=x=>W/2+x*unit,Z=z=>(z+73)*unit;
 const stops=[...doors.map(d=>({id:d.game?.id||'home',x:d.x,z:d.z})),...sites];
 const here=location==='corridor'?camera:stops.find(d=>d.id===location);
 ctx.fillStyle='#0a191f';ctx.fillRect(0,0,W,H);
 ctx.lineWidth=1;ctx.strokeStyle='#21313b';
 for(let i=-80;i<=90;i+=5){ctx.beginPath();ctx.moveTo(X(i),0);ctx.lineTo(X(i),H);ctx.moveTo(0,Z(i));ctx.lineTo(W,Z(i));ctx.stroke()}
 for(const d of districts){
   const colors={dock:'#437778',yard:'#58836b',city:'#7b526a',rise:'#b4865b',drop:'#44546e',gut:'#39476e',deep:'#44546e'};
   ctx.fillStyle=colors[d.style];
   ctx.fillRect(X(d.x0),Z(d.z0),(d.x1-d.x0)*unit+.5,(d.z1-d.z0)*unit+.5);
 }
 ctx.fillStyle='#14152187';
 for(const [x,z,w,d] of blocks)ctx.fillRect(X(x-w),Z(z-d),2*w*unit,2*d*unit);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 20px Consolas, monospace';
 for(const [z,title] of [[-70,'TRASHLAND   /   +3.5 m'],[-23,'ZANG   /   0 m'],[23,'GUT PUNCH   /   −9 m'],[62,'LOWER   /   −12 m']]){
   ctx.fillStyle='#d8eeee';ctx.fillText(title,W/2,Z(z));
 }
 for(const s of stops){
   const active=s.id===focus;
   const n=games.findIndex(g=>g.id===s.id);
   ctx.beginPath();ctx.arc(X(s.x),Z(s.z),active?19:14,0,Math.PI*2);
   ctx.fillStyle=active?'#ffae58':found.has(s.id)?'#c4ff79':'#ffefd1';ctx.fill();
   ctx.lineWidth=2;ctx.strokeStyle='#12303a';ctx.stroke();
   ctx.fillStyle='#17212c';ctx.font='bold 16px Arial';
   ctx.fillText(n===-1?'H':String(n+1),X(s.x),Z(s.z)+1);
 }
 if(here){
   ctx.save();ctx.translate(X(here.x),Z(here.z));ctx.rotate(-(here.yaw??0));
   ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(11,11);ctx.lineTo(0,6);ctx.lineTo(-11,11);ctx.closePath();
   ctx.strokeStyle='#082233';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#40fffb';ctx.fill();ctx.restore();
 }
}
