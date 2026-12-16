import {districts,excursions,arrivals} from './district-layout.js?v=workshop1';

// Select the nearest stop in canvas coordinates, accounting for letterboxing.
export function mapStop(canvas,{doors,sites},event){
 const {left,top,width,height}=canvas.getBoundingClientRect();
 const W=canvas.width,H=canvas.height,unit=Math.min(W/176,H/238);
 const scale=Math.min(width/W,height/H);
 const x=(event.clientX-left-width/2)/(scale*unit);
 const z=((event.clientY-top-height/2)/scale+H/2)/unit-100;
 const targets=[...doors.map(d=>({id:d.game?.id||'home',x:d.x,z:d.z})),...sites,
   ...Object.entries(excursions).map(([id,[name,x,z]])=>({id,x,z}))];
 let nearest,dist=Math.max(4.2,11/(scale*unit));
 for(const t of targets){
   const next=Math.hypot(x-t.x,z-t.z);
   if(next<dist){nearest=t.id;dist=next}
 }
 return nearest;
}

// Metre plan shared with the collision pass. Gold diamonds mark optional stops.
export function drawMap(canvas,{doors,sites,blocks,camera,location},found,games,focus){
 const ctx=canvas.getContext('2d');
 const W=canvas.width,H=canvas.height,unit=Math.min(W/176,H/238);
 const X=x=>W/2+x*unit,Z=z=>(z+100)*unit;
 const stops=[...doors.map(d=>({id:d.game?.id||'home',x:d.x,z:d.z})),...sites];
 const here=location==='corridor'?camera:stops.find(d=>d.id===location);
 ctx.fillStyle='#0a191f';ctx.fillRect(0,0,W,H);
 ctx.lineWidth=1;ctx.strokeStyle='#21313b';
 for(let i=-100;i<=140;i+=5){ctx.beginPath();ctx.moveTo(X(i),0);ctx.lineTo(X(i),H);ctx.moveTo(0,Z(i));ctx.lineTo(W,Z(i));ctx.stroke()}
 for(const d of districts){
   const colors={dock:'#438489',yard:'#668f52',city:'#995174',rise:'#bf9667',drop:'#64619b',gut:'#3c507d',deep:'#6966a1'};
   ctx.fillStyle=d.north===-16?'#684d80':colors[d.style];
   ctx.fillRect(X(d.x0),Z(d.z0),(d.x1-d.x0)*unit+.5,(d.z1-d.z0)*unit+.5);
 }
 ctx.fillStyle='#14152187';
 for(const [x,z,w,d] of blocks)ctx.fillRect(X(x-w),Z(z-d),2*w*unit,2*d*unit);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 29px Consolas, monospace';
 for(const [x,z,title] of [[0,-96,'TRASHLAND   /   +3.5 m'],[0,-23,'ZANG   /   0 m'],[0,26,'GUT PUNCH'],[0,62,'−12 m'],[0,100,'−16 m']]){
   ctx.fillStyle='#d8eeee';ctx.fillText(title,X(x),Z(z));
 }
 for(const id of Object.keys(excursions)){
   const [x,z]=arrivals[id];
   ctx.save();ctx.translate(X(x),Z(z));ctx.rotate(Math.PI/4);
   ctx.fillStyle='#ffb653';ctx.fillRect(-9,-9,18,18);ctx.restore();
 }
 for(const s of stops){
   const n=games.findIndex(g=>g.id===s.id);
   ctx.beginPath();ctx.arc(X(s.x),Z(s.z),20,0,Math.PI*2);
   ctx.fillStyle=found.has(s.id)?'#c4ff79':'#ffefd1';ctx.fill();
   ctx.lineWidth=2;ctx.strokeStyle='#12303a';ctx.stroke();
   ctx.fillStyle='#17212c';ctx.font='bold 24px Arial';
   ctx.fillText(n===-1?'H':String(n+1),X(s.x),Z(s.z)+1);
 }
 const active=stops.find(s=>s.id===focus);
 const point=active?[active.x,active.z]:arrivals[focus];
 if(Array.isArray(point)){
   ctx.strokeStyle='#ffab40';ctx.lineWidth=6;ctx.beginPath();ctx.arc(X(point[0]),Z(point[1]),28,0,Math.PI*2);ctx.stroke();
 }
 if(here){
   ctx.save();ctx.translate(X(here.x),Z(here.z));ctx.rotate(-(here.yaw??0));
   ctx.beginPath();ctx.moveTo(0,-23);ctx.lineTo(16,16);ctx.lineTo(0,9);ctx.lineTo(-16,16);ctx.closePath();
   ctx.strokeStyle='#082233';ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#40fffb';ctx.fill();ctx.restore();
 }
}
