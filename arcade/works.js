// Gut Punch. The facility grows its own pressure vessels and staff.
import {livingCulture} from './living-cultures.js?v=ship1';
import {ledger,specimen} from './specimens.js?v=ship1';
import {organs} from './organs.js?v=ship1';
export function gutPunch(k,neighbor,street){
 const cultures=street.cultures=[];
 const {T,group,box,ball,cyl,hoop,rock,line,tube,sign,picture,mat,glow,light,animate,block,pool,roll}=k;
 const P=Math.PI,ink='#1b2030',skin='#873e56',teal='#50ffe0',brass='#ce8853',coral='#ff6992',bone='#fed1aa';
 const glass=mat(new T.MeshPhysicalMaterial({color:'#7aeed9',transparent:true,opacity:.17,depthWrite:false,roughness:.17,metalness:.42}));
 function tank(x,z,y,h,r,c,flip=1){
   const p=group(x,y,z,0);
   const id=cultures.length, [name,note]=ledger[id];
   const yaw=p.rotation.y=id>=16&&id<=18?P/2:id===19||id===25?-P/2:0;
   const dx=Math.sin(yaw),dz=Math.cos(yaw);
   cultures.push({x,y,z,r,name,id,dx,dz});
   // Fine nickel collars, sampling ports and a graduated liquid gauge.
   for(const j of [0,1])for(let i=0;i<12;i++){
     const a=P*i/6,q=group(0,j*h,0,a,p);
     box(q,0,0,r*1.26,.131,.24,.081,brass);
     ball(q,0,0,r*1.315,.037,.048,.023,'!'+c);
   }
   for(let i=0;i<18;i++){
     const q=group(0,.93+(h-1.86)*i/17,0,-.86,p);
     box(q,0,0,r+.022,i%3?.08:.2,.015,.02,'!'+bone);
   }
   block(x,z,r*2.14,r*2.14);pool(p,0,0,0,r*4.8,r*4.8,ink,.93);
   pool(p,0,.019,0,r*4.2,r*4.2,c,.38,true);
   for(const a of [0,h]){
     cyl(p,0,a,0,r*1.22,.63,skin,20);
     cyl(p,0,a,0,r*1.27,.27,ink,24);
     cyl(p,0,a+(a?-.38:.38),0,r*1.09,.077,'!'+c,24);
     hoop(p,0,a+(a?-.57:.57),0,r*.98,.084,brass,true);
   }
   cyl(p,0,h/2,0,r,h,glass,28);
   for(const a of [-1,1]){
     line(p,[a*r,0,0],[a*r,h,0],.117,ink);
     line(p,[a*r,.77,.109],[a*r,h-.77,.109],.04,'!'+c);
     tube(p,[[a*r*.52,h,0],[a*r*.93,h+.8,.13],[a*r*.41,8,.54],[a*4.6,9,2.51]],r*.2,skin);
   }
   const baby=group(0,h*.52,0,0,p);
   specimen(k,baby,id);
   k.batch(baby);
   const organism=livingCulture(k,baby,id,x,z);
   const size=Math.min(r*(organism ? .865 : .94),(h-1.82)/2.48);
   baby.scale.setScalar(size);
   for(const s of [-1,1]){
     box(p,0,.71,s*(r+.09),1.8,.47,.14,ink);
     sign(p,0,.71,s*(r+.17),1.77,.44,name.toUpperCase(),ink,c,'GP  /  '+String(id+1).padStart(2,'0'),s<0?P:0);
     street.resident(x+s*dx*(r+.11),y+1.39,z+s*dz*(r+.11),name,note,'Scan ',()=>{
       organism?.scan();return {text:name+'  /  '+note};
     });
   }
   animate(baby,(t,_,camera)=>{
     organism?.tick(t,camera);
     baby.position.y=h*.48+.15*Math.sin(t*(.76+id%4*.16)+x);
     baby.rotation.set((organism ? .068 : .12)*Math.sin(t*.51+x),(flip<0?P:0)+(organism ? .285 : .44)*Math.sin(t*.58+z),.14*Math.sin(t*.73+id));
     baby.scale.y=size*(1+.046*Math.cos(t*1.88+id));
   },39);
   for(let i=0;i<14;i++){
     const radius=.041+roll()*.052;
     const b=ball(p,(roll()-.5)*r,1+roll()*(h-2),r*.73,radius,radius,radius,'!'+c);
     if(i<3)animate(b,t=>b.position.y=.75+(t*.54+i*2.41)%(h-1.47),18);
   }
   light(x+dx*flip*r*.86,y+h*.57,z+dz*flip*r*.86,id===4?'#ffb688':c,organism?4.8:20,7);
   glow(p,0,h*.41,-flip*r*.79,c,r*3.81);
 }
 for(const x of [-18,18]){
   for(let j=0;j<7;j++) {
     const z=13.4+j*3.16,y=-(z-12)*9/22;
     for(const s of [-1,1]){
       tube(k.root,[[x+s*2.8,y-.48,z],[x+s*2.24,y+2.4,z],[x+s*1.4,y+3.66,z],[x,y+3.88,z]],.179,skin);
       ball(k.root,x+s*2.32,y+1.59,z,.154,.46,.154,'!'+(j%3?teal:coral));
     }
     light(x,y+2.9,z,j%3?teal:coral,10,5);
   }
   for(const [z,y] of [[34.21,-5.44],[56.97,-5.61],[67.4,-8.12]]){
     const end=y+(z===67.4?5.8:5.94);
     for(const s of [-1,1])line(k.root,[x+s*2.18,y,z],[x+s*2.18,end,z],.093,brass);
     box(k.root,x,y,z,5.78,1.073,.069,ink);
   }
   sign(k.root,x,-5.42,34.17,5.67,1.14,'GUT PUNCH',ink,teal,x<0?'01   /   NURSERY':'02   /   DISPATCH',P);
   sign(k.root,x,-5.71,34.28,5.83,.71,'↑    ENAMEL MARKET',ink,bone);
   sign(k.root,x,-5.63,56.914,5.78,.94,'↓   LOWER MANAGEMENT',ink,coral,'LEVEL  –12',P);
   sign(k.root,x,-8.2,67.456,5.79,.85,'↑    RETURN TO NURSERY',ink,teal);
   for(let i=0;i<4;i++)light(x,-7-i,58+i*2.68,i%2?coral:teal,12,6);
 }
 for(const [x,z,r] of [[-12,39,1.56],[-6.8,42,1.1],[-10,49,1.76],[-15,51,1.18],[12,39,1.73],[7.8,48,1.45],[14,53,1.16],[24,43,1.96]]){
   tank(x,z,-9,5.3+roll()*1.4,r,x>0?'#fe6389':teal,-1);
 }
 for(const x of [-24,-16,-8,0,8,16,24]){
   for(const side of [-1,1]){
     tube(k.root,[[x,-9,45.5+side*11.16],[x,-3.1,45.5+side*10],[x,-.76,45.5+side*6.8],[x,-.48,45.5]],.34,skin);
     tube(k.root,[[x+.22,-8,45.5+side*11.16],[x+.22,-3.1,45.5+side*10],[x+.22,-1.4,45.5+side*6.8],[x+.22,-1.05,45.5]],.082,'!#cb717a');
   }
 }
 for(let i=0;i<9;i++){
   const z=36+i*2.47;
   tube(k.root,[[-28,-4,z],[-22,-2.47,z+1],[-12,-1.35,z],[0,-2.1,z-1],[16,-1.33,z],[28,-4,z]],.17+roll()*.21,i%2?ink:'#5b716c');
 }
 // The central circulation pump is suspended over a pool.
 const core=group(0,-9,45.3);
 block(0,45.3,7.41,7.41);
 cyl(core,0,.21,0,4.16,.55,ink,36);
 cyl(core,0,.5,0,3.94,.21,'!#317674',36);
 for(let i=0;i<3;i++)hoop(core,0,.62,0,1.2+i*1.23,.051,'!'+teal,true);
 const heart=group(0,4.21,0,0,core);
 for(const s of [-1,1])ball(heart,s*.86,.32,0,1.4,1.89,1.5,'#e54275').rotation.z=-s*.413;
 ball(heart,0,-.69,0,1.39,1.56,1.47,'#de3762');
 for(let j=0;j<11;j++){
   const a=j*P*2/11,dx=Math.cos(a),dz=Math.sin(a);
   tube(core,[[dx,4.34,dz],[dx*2.24,6.81,dz*1.92],[dx*1.95,8.1,dz*2],[dx*6,9.34,dz*6]],j%2 ? .32 : .16,j%2?skin:'#ac7380');
   tube(core,[[dx*3.92,.42,dz*3.92],[dx*3,2.78,dz*3],[dx*2.48,4.4,dz*2.48],[dx*1.06,5.34,dz*1.18]],.091,'!#fc80a0');
 }
 animate(heart,t=>heart.scale.setScalar(1+.068*Math.pow(.5+.5*Math.sin(t*4.1),7)),60);
 for(const s of [-1,1]){
   light(0,-5,45.3+s*2.75,coral,55,10);
   light(3*s,-7.7,45.3,teal,23,7);
   glow(core,0,4,s*1.79,coral,7);
   for(const z of [37,54])box(k.root,0,-8.978,z,34,.04,.068,'!'+teal);
 }
 for(const side of [-1,1]){
   line(k.root,[side*3.54,-5,55.156],[side*3.54,.55,55.156],.107,brass);
   line(k.root,[side*3.54,-7.26,77.52],[side*3.54,-2.4,77.52],.107,brass);
 }
 box(k.root,0,-5.21,55.201,8.7,2,.18,ink);
 box(k.root,0,-7.44,77.52,8.63,1.75,.18,ink);
 sign(k.root,0,-5.21,55.1,8.61,1.88,'BACKFLOW',ink,coral,'←   LOWER MANAGEMENT   →',P);
 // Two rows of desks, grown to fit a single employee.
 for(const side of [-1,1]){
   for(let j=0;j<3;j++){
     const x=side*(4+j*5.5);
     tank(x,78.14,-12,5.9,1.28,j%2?teal:coral,-1);
     const desk=group(x,-12,73.1);
     block(x,73.1,2.64,1.62);
     cyl(desk,0,.56,0,.78,1.12,skin,10,.61);
     ball(desk,0,1.05,0,1.52,.23,.91,'#996572');
     ball(desk,0,1.65,.13,.73,.64,.48,ink);
     sign(desk,0,1.68,-.36,1.04,.52,'GROW   '+(j+1),ink,teal,'',P);
     light(x,-10,72.22,teal,9);
   }
 }
 for(const s of [-1,1])for(let i=0;i<26;i++){
   const x=s*(1+i*.88);
   tube(k.root,[[x,-12,79.1],[x*.88,-7.6,78.6],[x*.91,-5.31,79.41],[x,-3.1,74]],.26,i%2?'#632836':'#974052',11);
 }
 sign(k.root,0,-7.44,77.42,8.5,1.57,'LOWER MANAGEMENT',ink,coral,'SHIFT  05    /    NO VACANCIES',P);
 organs(k,neighbor,street,tank);
 if(cultures.length!==ledger.length)throw Error('Unplaced specimens');
 neighbor(-14.5,42,-1.72,'Molt','We grow the glass around them. It never breaks. It just sheds.','#81f1c2',false);
 neighbor(21.77,48,2.4,'Nurse Nine','The test was to see whether it would remember you. It did.','#ff7f91');
 neighbor(-2,76.5,2.8,'The Clerk','I was printed on Tuesday. My pension came through this morning.','#c3b8f9',false);
}
