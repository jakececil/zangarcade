import {districts} from './district-layout.js?v=ship1';

// Branching organs around the old pump. The deepest route is a closed loop.
export function organs(k,neighbor,street,tank){
 const {root,group,box,cyl,ball,tube,line,hoop,glow,pool,light,skin,block,sign,animate}=k;
 const P=Math.PI,ink='#111728',brass='#ca8553',bone='#ffe9c2',flesh='#963e63',sea='#50ffdf',red='#ff6187',gold='#ffc966',violet='#b68cff';
 const schemes=[sea,red,gold,violet];
 // New cultures follow the original fourteen. Both sides have scan plates.
 for(const t of [
   [-68,41,-9,6.8,1.95,sea,-1],[-60,39,-9,5.7,1.49,gold,1],
   [-54.6,51.74,-9,5.9,1.78,gold,1],[-54.6,55.6,-9,6.8,1.78,sea,1],[-54.6,59.5,-9,5.9,1.78,red,1],
   [56,51,-9,7.45,2.71,sea,1],[71,41,-9,6.54,2.24,red,1],
   [-69,82,-12,5.78,1.94,gold,1],[47,78,-12,6.17,1.94,violet,1],
   [-33,117,-16,5.92,1.9,sea,-1],[-25.7,117,-16,6.86,2.26,violet,-1],[19,114,-16,7.62,2.92,gold,1]
 ])tank(...t);
 // Rib cages are transverse to the route. Seams lead to the next opening.
 for(const d of districts){
   if(d.north!==d.south||d.north>=0||['boss','gut','specimen'].includes(d.id))continue;
   const w=d.x1-d.x0,l=d.z1-d.z0,wide=w>l;
   const u=Math.min(w,l),v=Math.max(w,l);
   const p=group((d.x0+d.x1)/2,d.north,(d.z0+d.z1)/2,wide?P/2:0);
   const color=d.north===-16?gold:d.north===-12?violet:d.x0<0?sea:red;
   for(const s of [-1,1]){
     box(p,s*(u*.5-.37),.011,0,.052,.018,v,'!'+color);
     tube(p,[[s*.65,7.42,-v/2],[s*.92,6.76,-v/4],[s*1.25,7.04,0],[s*.92,6.76,v/4],[s*.65,7.42,v/2]],.184,flesh,10);
     if(u<8)box(p,s*(u*.5-.64),.009,0,.14,.017,v,'#b68353');
   }
   const n=Math.ceil(v/5.5);
   for(let j=0;j<n;j++){
     const z=v*((j+.5)/n-.5),x=u*.5;
     for(const s of [-1,1]){
       // Each rib has a ceiling socket, even over a cross-passage.
       const foot=s*(x-.112);
       cyl(p,foot,6.37,z,.145,6.276,flesh,10);
       cyl(p,foot,3.232,z,.324,.472,ink,12);
       cyl(p,foot,3.154,z,.332,.069,'!'+color,12);
       line(p,[0,6.38,z],[foot,3.44,z],.044,flesh);
       const points=[[s*(x-.05),3.18,z],[s*(x-.22),4.67,z],[s*x*.63,6.24,z+.17],[0,6.51,z]];
       tube(p,points,.27,brass,9);
       tube(p,points.map(([a,b,c])=>[a,b-.24,c]),.034,'!'+color,9);
     }
     cyl(p,0,8,z,.29,3.17,ink,12);
     cyl(p,0,9.318,z,.597,.285,brass,16);
     for(const s of [-1,1])line(p,[s*.863,6.494,z],[s*.92,7.387,z],.127,brass);
     ball(p,0,6.21,z,.46,.61,.46,ink);ball(p,0,5.85,z,.32,.44,.32,'!'+color);
     if(j%2===0)light(p.position.x+(wide?z:0),d.north+4.34,p.position.z+(wide?0:z),color,19,8);
   }
 }
 function banner(x,z,yaw,s,sub,c=sea,y=-9,w=5.3){
   const p=group(x,y,z,yaw);
   box(p,0,3.72,0,w,1.17,.17,ink);
   for(const a of [-1,1]){
     sign(p,0,3.72,.101*a,w-.076,1.09,s,ink,c,sub,a===1?0:P);
     line(p,[a*w*.38,4,0],[a*w*.38,9.63,0],.064,brass);
   }
   light(x,y+3,z,c,11,6);
 }
 for(const args of [
   [-28,39,P/2,'MOLT WARD','01    /    UNDERGROWTH'],[-28,53,P/2,'CHOIR PIT','02    /    KEEP QUIET',gold],
   [28,38.5,-P/2,'OSMOSIS','03    /    SPECIMEN RUN',red],[28,51,-P/2,'DOUBLE IRIS','04    /    FOCUSING',red],
   [-58,34.24,P,'ZANG','LAUNDRY RETURN',sea],[66,34.24,P,'ZANG','BATHHOUSE RETURN',sea],
   [-46.5,48,0,'CHOIR PIT','02   /   SUSTAIN',gold,-9,4.8],[-37,63.7,P,'ROOT OFFICE','↓    LOWER WORKS',violet],
   [-70,63.7,P,'NIGHT SHIFT','↓    UNION',violet],[42,61.7,P,'RECORDS','↓    LOWER WORKS',violet],
   [65,65.8,P,'DORMANT STOCK','↓    LOWER WORKS',violet],[-25,76.5,P/2,'UNION','NIGHT SHIFT',violet,-12,4.85],
   [25,72,-P/2,'RECORDS','ALL COPIES ARE ORIGINALS',violet,-12],[0,80,P,'BRINE CHAPEL','↓   SALT LEVEL   /   –16 m',gold,-12,8.48],
   [-30,95,P,'BRINE CHAPEL','↓    GLASS DESCENT',gold,-12],[22,93,P,'QUIET ENGINE','↓    SALT DESCENT',gold,-12],
   [-30,106.39,P,'BRINE CHAPEL','PLEASE RINSE YOUR HANDS',gold,-16],[22,106.39,P,'QUIET ENGINE','SALT LEVEL',gold,-16],
   [-29.9,105.64,0,'RETURN','↑    FAX GARDEN',sea,-16],[22,105.64,0,'RETURN','↑    SORTING LOOP',sea,-16]
 ])banner(...args);
 // Tune the pipes in the choir. They rise, ring, then sink into the floor.
 for(let i=0;i<7;i++){
   const x=-48.84,z=50.97+i*1.55,base=group(x,-9,z,P/2);
   let stroke=0;
   cyl(base,0,.34,0,.58,.68,ink);
   const pipe=group(0,0,0,0,base);
   cyl(pipe,0,1.53,0,.25,2.57,brass);hoop(pipe,0,2.83,0,.28,.071,'!'+sea,true);
   cyl(pipe,0,2.85,0,.22,.06,ink);block(x,z,.93,.93);
   ball(base,0,1,0,.32,.29,.32,'!'+schemes[i%4]);
   animate(pipe,t=>{pipe.scale.y=.37+.095*Math.abs(i-3)+.45*stroke;stroke*=.952},26);
   street.resident(x,-7.76,z,'pipe '+(i+1),'','Sound ',()=>{
     stroke=1;
     return {note:[220,247,294,330,370,440,494][i],text:['The bass stirs.','A click travels up to the laundry.','The floor holds the note.','There is a second voice.','The soprano opens one eye.','A glass sheds its skin.','Somebody upstairs applauds.'][i]};
   });
 }
 neighbor(-48.5,59.4,2.69,'Cantor','We tune the pipes to the building. The building keeps growing.',gold,false);
 // The paired fluid valves at either end of the receiving hall.
 function valve(x,y,z,c,r=1.81){
   const p=group(x,y,z);
   block(x,z,r*1.93,r*1.93);pool(p,0,.04,0,r*4.04,r*4.04,c,.31,true);
   cyl(p,0,.32,0,r,.64,ink,24);cyl(p,0,.71,0,r*.79,.23,'!'+c,24);
   const knot=group(0,2.61,0,0,p);
   for(let j=0;j<3;j++)hoop(knot,0,0,0,r*.86,.112,j?'!'+c:brass).rotation.set(j*.74,j*.83,0);
   ball(knot,0,0,0,r*.43,r*.66,r*.43,flesh);
   animate(knot,t=>knot.rotation.set(.39*Math.sin(t),t*.57,t*.34));
   for(let j=0;j<5;j++){
     const a=j*P*.4,dx=Math.cos(a),dz=Math.sin(a);
     tube(p,[[dx*r*.81,.59,dz*r*.81],[dx*r,2.65,dz*r],[.9*dx,5.1,.9*dz],[.49*dx,8.9,.49*dz]],.106,flesh,14);
   }
   light(x,y+2.3,z,c,21,7);
 }
 for(const data of [[-23,-9,47,sea],[22,-9,49,red],[-70,-9,56,sea,2.42],[60,-9,62,red],[68,-12,88,violet],[-37,-12,82,sea],[-15,-12,91,gold,1],[12,-12,90,violet,1],[-2,-16,125,gold,1]])valve(...data);
 // Stacks of living paper, breathing in pairs across the two archives.
 for(const [x,z,yaw] of [[-74,84,P/2],[-60,80,-P/2],[51,81,-P/2],[39.1,78.84,P/2],[64,91,-P/2],[71,81,-P/2]]){
   const p=group(x,-12,z,yaw);block(x,z,1.81,5.8);
   box(p,0,2.21,0,5.84,4.45,1.44,ink);
   for(let j=0;j<5;j++)for(let i=0;i<4;i++){
     const xx=i*1.43-2.15,y=.55+j*.84;
     box(p,xx,y,.79,1.33,.76,.15,j%2?'~#865069':'~#626a7e');
     box(p,xx,y,.9,.56,.24,.1,bone);
     box(p,xx,y,.96,.22,.07,.04,ink);
     if((i+j)%4===0){
       const tendril=group(xx,y,.96,0,p);
       tube(tendril,[[0,0,0],[0,.05,.39],[.33,-.2,.61],[.22,-.48,.73]],.043,'!'+red,9);
       animate(tendril,t=>{tendril.rotation.z=.39*Math.sin(t*1.2+j)},18);
     }
   }
 }
 neighbor(44,82,.09,'Dupe','The lower drawers contain complaints about the upper drawers.',violet);
 neighbor(-64,86,1.62,'Chair','We took a vote and the chairs carried the motion. Nobody stood against them.',sea,false);
 for(let j=0;j<4;j++){
   const p=group(-19+j*3,-12,92.57,0);
   for(let i=0;i<3;i++){
     const x=i*.53;
     tube(p,[[x,0,0],[x,.91,.12],[x-.28,1.38+j%3,0],[x-.54,1.19+j%3,-.43]],.061,flesh,11);
     ball(p,x-.54,1.19+j%3,-.43,.155,.16,.31,'!'+schemes[(i+j)%4]);
   }
   block(-18.5+j*3,92.57,1.76,1.05);
 }
 // Capillaries and hanging prisms in the salt level.
 for(const [x,z,rad] of [[19,114,8.74],[-29,116.5,7.29]]){
   for(let j=0;j<24;j++){
     const a=j*P/12,dx=Math.cos(a),dz=Math.sin(a),h=6.36+1.36*Math.sin(5*a);
     const p=group(x+dx*rad,-16,z+dz*rad);
     line(p,[0,h,0],[0,9.3,0],.036,brass);
     cyl(p,0,h,0,.24,1.37,j%2?bone:'!'+gold,5,.01);
     cyl(p,0,h-.91,0,.01,.51,gold,5,24);
     if(j%3===0)glow(p,0,h,0,gold,2);
     tube(p,[[0,h+.69,0],[-dx*2,8,-dz*2],[-dx*rad*.68,7.85,-dz*rad*.68],[-dx*rad,8.77,-dz*rad]],.099,j%2?flesh:brass,12);
   }
   for(let j=0;j<4;j++)hoop(root,x,-15.963,z,4.5+j*.56,.035,j%2?'!'+gold:brass,true);
   for(const s of [-1,1])light(x+s*4,-12,z,gold,26,9);
 }
 sign(root,-29,-10.44,121.76,12.9,2.2,'BRINE CHAPEL',ink,gold,'EVERYTHING THAT DRAINS AWAY ARRIVES',P);
 sign(root,31.84,-11,114,9.66,1.95,'QUIET ENGINE',ink,sea,'MUNICIPAL HEARTBEAT    /    RESERVE',-P/2);
 neighbor(11,117.5,-1.54,'Undertone','You can hear them walking in the market. Just now somebody stopped.',gold,false);
 neighbor(-19,113.3,-.82,'Salt','The first time I saw rain I thought the ceiling was coming apart.',bone);
}
