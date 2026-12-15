// Shared chassis and controls, different castings above the service lights.
export function fitMachine(k,s,pin){
 const {group,box,ball,hoop,tube,rock,cyl,line,skin,animate}=k;
 const {p,id,game,y}=s;
 const tint=game.shellColors.top,ink='#152334',gold='#e8a346',cream='#ffe8c0',red='#f0524c',leaf='#459668';
 const light='!'+tint,P=Math.PI;
 const crown=group(0,y>0&&!pin?3.04:2.77,0,0,p);
 if(id==='sugar-drum')crown.position.z=.72;
 const turn=(part,speed=1)=>animate(part,t=>{part.rotation.y=t*speed},24);
 const mirror=fn=>{fn(-1);fn(1)};
 // Each fascia has a cast lip, lamp sockets, screw heads and a change cup.
 mirror(a=>{
   box(p,.532*a,1.59,.382,.068,1.024,.099,gold);
   box(p,.487*a,1.57,.424,.041,1.03,.093,ink);
   for(let i=0;i<3;i++)ball(p,.541*a,1.19+.39*i,.444,.019,.019,.017,cream);
   for(const j of [-1,1])cyl(p,.49*a,.069,j*.53,.103,.138,ink,8);
   if(!pin){
     box(p,a*.52,.57,.335,.085,.615,.14,ink);
     cyl(p,a*.519,.43,.43,.021,.46,gold,8);
   }
 });
 skin(p,0,1.34,-.54,.98,1.34,y===0?'grille':y>0?'replast':'septum',1,1,cream,P);
 if(!pin){
   skin(p,0,.558,.35,.875,.56,'grille');
   box(p,0,.373,.387,.336,.14,.092,ink);
   box(p,0,.32,.458,.378,.054,.11,gold);
   for(let i=0;i<3;i++)hoop(p,.06+.147*i,1.033,.5,.064,.014,cream,true);
   for(let i=-2;i<=2;i++)box(p,i*.194,.909,.648,.063,.045,.016,i%2?light:gold);
 }else{
   for(const a of [-1,1])for(let j=0;j<4;j++)ball(p,.568*a,1.135,.51+.29*j,.026,.036,.026,'!'+cream);
   cyl(p,.41,.92,1.74,.049,.224,cream).rotation.x=P/2;
   ball(p,.41,.92,1.87,.082,.083,.07,red);
 }
 const foot=(a,h,c)=>cyl(crown,a,h/2,0,.048,h,c,10);
 switch(id){
 case 'sugar-drum':
   cyl(crown,0,.136,0,.235,.4,red,14,1.6);
   for(let i=0;i<3;i++)ball(crown,(i-1)*.22,i===1?.664:.449,0,.24,.216,.236,[tint,cream,'#ff638c'][i]);
   ball(crown,.13,.84,0,.107,.107,.107,red);line(crown,[.13,.9,0],[.18,1.06,0],.021,leaf);
   break;
 case 'little-company':
   for(let i=0;i<3;i++){
     const b=group(.14*Math.sin(i*4),i*.29+.15,0,i*.38,crown);
     box(b,0,0,0,.53,.28,.39,gold);box(b,0,0,0,.067,.29,.4,cream);box(b,-.15,0,.206,.138,.08,.018,ink);
   }break;
 case 'the-weather-engine':{
   foot(0,.86,gold);const arrow=group(0,.72,0,0,crown);
   line(arrow,[-.52,0,0],[.5,0,0],.048,cream);
   rock(arrow,.48,0,0,.28,.17,.075,light);box(arrow,-.51,0,0,.17,.31,.08,red);turn(arrow,1.6);break;
 }
 case 'cats-cradle':
   ball(crown,0,.349,0,.469,.396,.354,tint);
   mirror(a=>{rock(crown,a*.31,.66,0,.23,.285,.12,tint);ball(crown,a*.19,.39,.31,.062,.092,.033,ink)});
   for(let i=0;i<4;i++)hoop(crown,0,.342,0,.46,.022,cream).rotation.y=i*.38;
   break;
 case 'parasol':
   foot(0,.77,cream);cyl(crown,0,.829,0,.891,.46,red,12,.08);
   for(let i=0;i<12;i++)line(crown,[0,1.07,0],[Math.cos(i*P/6)*.89,.59,Math.sin(i*P/6)*.89],.031,cream);
   break;
 case 'blamball':
   mirror(a=>{cyl(p,a*.681,2.07,.43,.046,.87,gold);ball(p,a*.681,2.53,.43,.195,.195,.195,red)});
   for(let i=0;i<3;i++)hoop(crown,0,.21,0,.49-i*.076,.026,'!'+cream,true).position.y=.21-.074*i;
   break;
 case 'triple-giblet':
   for(let j=-1;j<=1;j++){
     const piece=ball(crown,.39*j,.35,0,.182,.26,.19,[cream,gold,red][j+1]);
     animate(piece,t=>piece.position.y=.32+.31*Math.abs(Math.sin(2.4*t+j)),22);
   }break;
 case 'jumbo-mini-golf':
   foot(-.39,1,cream);box(crown,-.086,.83,0,.62,.34,.062,red);
   ball(crown,0,.27,0,.27,.27,.27,cream);hoop(crown,0,.12,0,.47,.06,leaf,true);break;
 case 'trashland-pinball':
   for(let j=0;j<3;j++){
     const wheel=hoop(crown,(j-1)*.4,j%2?.548:.225,0,.24,.079,j%2?gold:ink);
     turn(wheel,j%2?1:-1);
   }break;
 case 'garden-song':
   for(let i=-2;i<=2;i++){
     const h=.68+.26*Math.cos(i*2);
     foot(i*.215,h,leaf);ball(crown,i*.215,h,0,.105,.12,.109,light);
     ball(crown,i*.215+.081,h-.21,0,.107,.045,.052,leaf).rotation.z=.61;
   }break;
 case 'riverbed':
   for(const j of [-1,1]){
     const f=group(0,.52+j*.18,0,j<0?P:0,crown);
     ball(f,0,0,0,.33,.14,.11,j<0?gold:tint);rock(f,-.34,0,0,.178,.182,.068,red);
     mirror(a=>ball(f,.194,.036,a*.082,.044,.048,.04,ink));
     animate(f,t=>{f.position.x=.21*Math.sin(t*2.1+j);f.rotation.z=.09*Math.cos(t*2.1+j)},23);
   }break;
 case 'lighthouse-keeper':{
   for(let j=0;j<4;j++)cyl(crown,0,.11+j*.206,0,.286-j*.026,.21,j%2?cream:red,12,.92);
   const lamp=group(0,.99,0,0,crown);cyl(lamp,0,0,0,.21,.31,'!'+cream);
   box(lamp,0,0,.2,.21,.33,.09,ink);turn(lamp,1.72);cyl(crown,0,1.24,0,.333,.24,red,12,.03);break;
 }
 case 'gongfrog':
   mirror(a=>{tube(p,[[.58*a,.95,.59],[.71*a,1.2,1],[.67*a,1.13,1.54]],.035,gold);
     ball(crown,.28*a,.159,0,.157,.162,.142,leaf);ball(crown,.28*a,.19,.122,.084,.087,.056,light)});
   break;
 case 'swamp-rocket':
   mirror(a=>{
     const motor=group(.333*a,.57,0,0,crown);motor.rotation.z=-a*.46;
     cyl(motor,0,0,0,.181,.67,cream);cyl(motor,0,.49,0,.18,.32,red,12,.06);
     cyl(motor,0,-.41,0,.089,.21,'!'+gold,12,1.8);
   });break;
 case 'undergrowth-advance':
   mirror(a=>{
     ball(crown,a*.316,.43,0,.206,.478,.099,light).rotation.z=-a*.62;
     ball(crown,a*.49,.54,.07,.104,.104,.048,ink);
     ball(crown,a*.278,.054,0,.162,.264,.092,red).rotation.z=a*.69;
   });break;
 case 'gut-punch-specimen-run':
   for(let j=-1;j<=1;j++){
     const h=.89-.24*Math.abs(j);
     cyl(crown,j*.3,h/2,0,.118,h,ink,10);cyl(crown,j*.3,h/2,.035,.104,h-.154,light);
     hoop(crown,j*.3,h*.9,0,.119,.033,gold,true);
   }break;
 case 'gut-punch-lower-management':
   cyl(crown,0,.38,.01,.45,.176,gold,24).rotation.x=P/2;
   cyl(crown,0,.38,.105,.386,.033,cream,24).rotation.x=P/2;
   line(crown,[0,.38,.14],[0,.71,.14],.026,ink);
   line(crown,[0,.38,.14],[.24,.42,.14],.029,ink);
   break;
 }
}
