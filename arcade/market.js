// Enamel Market. All the public space belongs to a subscription service.
export function enamelMarket(k,neighbor) {
 const {T,group,box,cyl,hoop,ball,line,tube,sign,picture,pool,glow,light,roll,animate,block}=k;
 const P=Math.PI,root=k.root,ink='#1c1b36',peach='#ff9565',aqua='#78ffe4',pink='#ff538d',lemon='#ffd569',cream='#ffedce';
 const tones=[aqua,pink,lemon,peach,'#a591ff'];
 function building(x,z,w,d,h,yaw,back=false){
   const p=group(x,0,z,yaw), trim=tones[Math.floor(roll()*tones.length)];
   box(p,0,h*.5,0,w,h,d,back?'#494563':'#38334e');
   const levels=Math.ceil(h/2.5);
   for(let i=0;i<levels;i++){
     const y=1.5+i*2.5;
     box(p,0,y-.94,0,w+.55,.27,d+.56,ink);
     if(i%4===1)box(p,0,y-.72,0,w+.57,.085,d+.58,'!'+trim);
     if(back && yaw===0){
       for(let s=-2;s<=2;s++)box(p,s*1.19,y,-d/2-.034,1.04,1.2,.1,roll()<.29?'!'+trim:'#262a41');
     }
     for(let j=-w/2+1;j<w/2;j+=1.85){
       box(p,j,y,d/2+.04,1.52,1.38,.11,roll()<.23?'!'+(roll()<.6?cream:trim):'#242641');
       if(!back){
         box(p,j+.4,y,d/2+.118,.055,1.41,.08,ink);
         box(p,j,y-.45,d/2+.28,1.55,.13,.68,'#ba8067');
       }
     }
   }
   box(p,0,h+.4,0,w*.66,1.35,d*.6,ink);
   cyl(p,w*.25,h+2.4,0,.055,5,ink);
   ball(p,w*.25,h+4.9,0,.12,.12,.12,'!'+pink);
   if(!back){
     const sideways=Math.abs(Math.sin(yaw))>.5;
     block(x,z,sideways?d+.5:w+.5,sideways?w+.5:d+.5);
   }
   return p;
 }
 for(let i=0;i<12;i++){
   const x=(i-5.5)*7;
   if(Math.abs(Math.abs(x)-18)>6&&Math.abs(x)<30)building(x,17+roll()*4,6.3,8,12+roll()*29,P,true);
   if((Math.abs(x)>23&&Math.abs(x)<32)||Math.abs(x)<13)building(x,-22,6.7,8,9+roll()*16,0,true);
   for(const a of [-1,1])if(i<7)building(a*(84+roll()*5),i*6-19,5.9,8,7+roll()*22,-a*P/2,true);
 }
 function shop(x,z,dir,title,small,tint,path,h){
   const p=building(x,z,7,4,h,dir*P/2);
   box(p,0,2.15,2.1,7.1,4.3,.29,'~#4c2436');
   picture(p,0,1.69,2.27,6.42,3.13,path);
   box(p,0,3.65,2.54,7.22,.37,1.52,ink);
   for(let i=-3;i<=3;i++){
     const awning=box(p,i,3.5,3.17,.982,.11,1.58,i%2?tint:cream);
     awning.rotation.x=.34;
     box(p,i,3.13,3.9,.982,.27,.09,i%2?tint:cream);
     box(p,i,3.29,2.54,.9,.043,.116,'!'+tint);
   }
   sign(p,0,4.53,2.38,6.83,1.46,title,ink,tint,small);
   for(const s of [-1,1]){
     box(p,s*3.27,1.68,2.29,.12,3.26,.14,'!'+tint);
     ball(p,s*2.82,2.57,3.41,.205,.44,.205,'!'+tint);
     cyl(p,s*2.82,2.54,3.41,.089,1.01,ink);
     glow(p,s*2.82,2.57,3.65,tint,1.63);
   }
   pool(p,0,0,2.72,11,5.4);
   pool(p,0,.01,3.4,6,4,tint,.36,true);
   const tx=Math.sin(dir*P/2),tz=Math.cos(dir*P/2);
   light(x+tx*3.35,2.7,z+tz*3.35,tint,17,6);
   const blade=group(-2.8,7,2.84,-.36,p);
   box(blade,0,0,0,1.48,4.05,.32,ink);
   for(let i=0;i<3;i++)sign(blade,0,1.32-1.32*i,.18,1.31,1.28,title.replace(/\s/g,'')[i],tint,ink);
   return p;
 }
 shop(-8.35,-1,1,'SUGAR  ×  1','MEAL FOR ONE    /    SEATS FOR NONE',pink,'../art/backdrops/sugar-drum.webp',17);
 shop(8.35,-1,-1,'COMPANY','THE NEIGHBOUR YOU NEVER HAVE TO MEET',aqua,'./art/district-market.webp',21);
 shop(-20,5,0,'ZONK','CALL YOUR FRIENDS   •   SKIP THE VISIT',lemon,'../art/backdrops/zonk.webp',9);
 shop(-5.7,-13.65,0,'WEFT','THREADS ON DEMAND',aqua,'../art/backdrops/cats-cradle.webp',14);
 shop(7.3,-13.65,0,'MOTH CLUB','TOP 0.01%   /   COURTSIDE SLEEP PODS',pink,'../art/backdrops/blamball.webp',11);
 shop(24.9,-.8,2,'ORBIT','18 HOLES   /   ONE PLANET',lemon,'../art/backdrops/jumbo-mini-golf.webp',12);
 // A raised ribbon railway frames the central view. An unoccupied car keeps running.
 for(const z of [-7.95,-6.37]){
   box(root,0,6.65,z,62,.45,.24,ink);box(root,0,6.56,z+.13,62,.055,.025,'!'+lemon);
 }
 for(let j=-30;j<=30;j+=1.46)box(root,j,6.5,-7.17,.19,.16,2.13,'#49364e');
 const car=group(0,7.97,-7.14);
 for(let j=-1;j<=1;j++) {
   box(car,j*6.25,0,0,6,2.04,2,'#cb4657');
   box(car,j*6.25,.07,0,6.12,1.02,2.05,ink);
   box(car,j*6.25,-.66,0,6.03,.11,2.11,'!'+aqua);
   for(let i=-2;i<=2;i++)box(car,j*6.25+i*1.13,.05,0,.87,.75,2.085,'!'+cream);
 }
 animate(car,t=>{car.position.x=(t*5)%90-45},65);
 for(const s of [-1,1]){
   for(const z of [-6,5.5]){
     const x=s*4.24;
     cyl(root,x,3.12,z,.107,6.24,ink);cyl(root,x,.37,z,.24,.74,'#ef8550');
     block(x,z,.35,.35);
   }
   for(const z of [3.6,5.1,6.6,8.1,9.6]){
     const x=s*6.5;
     box(root,x,1.34,z,1.42,2.69,1.46,ink);
     box(root,x-s*.735,1.35,z,.081,2.17,1.29,'~#995466');
     for(let j=0;j<4;j++)box(root,x-s*.8,.57+j*.53,z+.36,.055,.18,.36,'!'+tones[j]);
     block(x,z,1.53,1.46);
   }
   sign(root,s*5.72,2.97,6.6,6.7,.57,s===1?'PICK UP  /  001—020':'RETURNS   /   NO EYE CONTACT',ink,lemon,'',-s*P/2);
   // Rail-side illuminated strips and a phone-sized lane for foot traffic.
   for(const x of [2.65,2.82])box(root,s*x,.014,.9,.048,.015,21.7,'!'+(s===1?aqua:pink));
   for(let j=0;j<11;j++)box(root,s*2.39,.019,10-j*1.92,.16,.014,.52,cream);
 }
 for(let j=0;j<5;j++){
   const z=5.5-j*2.8;
   tube(root,[[-6,5.85,z],[0,4.67,z+.45],[6,5.85,z]],.023,ink);
   for(let i=-5;i<=5;i++){
     const y=4.68+i*i*.032,tint=tones[(i+j+6)%4],dz=z+.445-i*i*.011;
     cyl(root,i,y-.27,dz,.145,.36,'!'+tint,8);
     cyl(root,i,y-.209,dz,.078,.57,ink);
     if(i%3===0)glow(root,i,y-.35,dz+.13,tint,1.26);
   }
 }
 // Clockwork weather plant and public standings.
 const p=group(0,0,-12.37);
 block(0,-12.37,3.84,3.84);
 for(let j=0;j<4;j++)cyl(p,0,.24+j*.49,0,2-j*.17,.49,j%2?'~#644464':ink,32);
 for(const s of [-1,1])tube(p,[[s*1.48,0,1],[s*2.28,2.2,1.1],[s*2.24,4.52,0],[s*.9,5.37,0]],.17,'#c38350');
 ball(p,0,4.15,0,1.82,1.82,1.82,'!#78dcde');
 for(const s of [-1,1]){
   const ring=hoop(p,0,4.15,0,2.15,.065,'!'+lemon);
   animate(ring,t=>{ring.rotation.set(.7*s,t*.56*s,.54)});
 }
 sign(p,0,4.25,2.4,6.42,1.7,'Z A N G',ink,lemon,'ENAMEL MARKET     /     OPEN  25 HRS');
 sign(p,0,2.92,2.38,6.03,.69,'←   TRASHLAND    •    TRASHLAND   →',aqua,ink);
 light(0,3.2,-8.4,aqua,27,9);
 for(const s of [-1,1]){
   const x=18*s;
   sign(root,x,3.86,-15.92,6.2,1.1,s===-1?'PICKER’S RISE':'FREIGHT RAMP',ink,lemon,s===-1?'↑    LANDFILL   /   LIGHTHOUSE':'↑    SWAMP ROCKET   /   GONGFROG');
   sign(root,x,3.6,11.89,6.34,1.22,'↓  GUT PUNCH',ink,aqua,'INTAKE   /   KEEP BREATHING',P);
   for(const signZ of [-15.98,11.98])box(root,x,4.35,signZ,6.1,.18,.51,ink);
   sign(root,x,3.35,-15.93,5.53,.64,'↓   ZANG   /   ENAMEL MARKET',lemon,ink,'',P);
   sign(root,x,3.4,12.13,5.7,.7,'↑   ZANG   /   APARTMENTS',aqua,ink);
 }
 // Competition court.
 for(let i=0;i<2;i++){
   box(root,24,.023,-9.8,12,.016,8,'#953f61');
   box(root,24,.036,-13.59+i*7.5,11.7,.012,.085,cream);
   box(root,18.25+i*11.52,.036,-9.84,.086,.014,7.5,cream);
 }
 hoop(root,24,.052,-9.85,1.53,.038,cream,true);
 box(root,25,3.97,-14.12,3.7,2,.18,'#eebf97');
 box(root,25,3.97,-14.01,1.7,1.03,.06,ink);
 hoop(root,25,3.41,-13.34,.62,.062,'!'+pink,true);
 for(let i=0;i<12;i++){
   const a=i*P/6;
   line(root,[25+.59*Math.cos(a),3.4,-13.34+.59*Math.sin(a)],[25+.34*Math.cos(a+.47),2.81,-13.34+.34*Math.sin(a+.47)],.019,cream);
 }
 const bounce=group(23,1,-12.1);
 ball(bounce,0,0,0,.362,.362,.362,'#ff732c');
 for(let i=0;i<3;i++)hoop(bounce,0,0,0,.363,.012,ink).rotation.y=i*P/3;
 animate(bounce,t=>{
   const f=k.shot?.('blamball')??2;
   if(f<1){
     bounce.position.set(23+2*f,1.55+1.89*f+Math.sin(P*f)*2.14,-12.1-1.24*f);
   }else{
     const returning=Math.min(1,(f-1)*2.5);
     const idle=.4+1.9*(1-((t*1.9)%2-1)**2);
     bounce.position.set(25-returning*2,3.44+(idle-3.44)*returning,-13.34+1.24*returning);
   }
   bounce.rotation.x=t*3.1;
 });
 const putt=ball(root,23,.34,6,.195,.195,.195,'#fdf1d2');
 animate(putt,()=>{
   const age=k.shot?.('jumbo-mini-golf')??2;
   const f=age<1.65?Math.min(1,age):0;
   putt.position.set(23+4.3*f,.323+.67*Math.sin(f*P)-.31*f**6,6-.85*f);
 });
 sign(root,25,6.27,-15.59,7.8,1.7,'MOTH CLUB',pink,ink,'01   NIX    521164      02   YOU    000000');
 for(let i=0;i<5;i++){
   const x=23+i*1.52;
   box(root,x,.056,5.8,1.53,.099,3.54,'#488470');
 }
 cyl(root,27.3,.13,5.15,.28,.039,ink);cyl(root,27.3,1.27,5.15,.03,2.4,cream);
 box(root,27.83,2.16,5.15,1.03,.48,.06,pink);
 hoop(root,25,1.24,4.37,1.15,.11,'!'+lemon);
 for(let i=0;i<3;i++){
   const x=[-24,-28,-23][i],z=[-10,-6,-3][i];
   cyl(root,x,3.28,z,2.52,.7,[pink,aqua,lemon][i],12,.1);
   cyl(root,x,2.94,z,2.53,.09,cream,12);
   cyl(root,x-1.78,1.54,z,.072,3.07,ink);block(x-1.78,z,.15,.15);
   pool(root,x,.01,z,6.1,6.1,ink,.91);
   for(let j=0;j<8;j++)line(root,[x,3.57,z],[x+2.52*Math.cos(j*P/4),2.93,z+2.52*Math.sin(j*P/4)],.035,cream);
 }
 for(let i=0;i<8;i++)tube(root,[[-15,4.61,-13+i],[-11,3.27,-9+i*.28],[-8,5,-13+i]],.029,'!'+tones[i%5]);
 for(let i=0;i<3;i++){
   const a=group(12+1.82*i,0,-6);
   box(a,0,1.24,0,1.65,2.46,.86,'~'+[pink,aqua,lemon][i]);
   block(12+1.82*i,-6,1.65,.86);box(a,0,1.57,.46,1.33,1.43,.06,ink);
   for(let n=0;n<12;n++){
     const x=n%4*.3-.5,y=1.14+Math.floor(n/4)*.45;
     cyl(a,x,y,.54,.105,.29,tones[(n+i)%5],12);
     for(const u of [-.14,.14])cyl(a,x,y+u,.54,.106,.023,cream,12);
     box(a,x,y,.65,.093,.116,.012,'!'+cream).rotation.z=.45;
     if(n%4===0)box(a,0,y-.187,.55,1.34,.042,.22,'!'+aqua);
   }
   for(const s of [-1,1]){
     box(a,s*.793,1.25,.424,.087,2.4,.166,ink);
     k.skin(a,s*.83,1.32,0,.79,2.13,'grille',1,2,cream,s*P/2);
   }
   picture(a,0,3.86,0,1.81,1.81,'./art/'+['fizz','spin','nap'][i]+'.webp');
   box(a,0,3.86,-.11,1.85,1.85,.17,ink);
   box(a,.39,.66,.47,.49,.25,.083,ink);
   for(let j=0;j<3;j++)ball(a,.25+.14*j,.66,.526,.054,.053,.037,'!'+tones[j]);
   for(let j=0;j<4;j++)box(a,-.47,.55-.087*j,.472,.43,.036,.071,ink);
   sign(a,0,2.62,.47,1.78,.49,['FIZZ','MISO','QUIET'][i],ink,cream);
   box(a,.23,.327,.48,.86,.23,.05,ink);
 }
 for(const [x,z] of [[-5,-5.23],[8.85,-4]])block(x,z,1.28,1.24);
 // Two delivery drones follow painted lanes between numbered parcel lockers.
 for(const s of [-1,1]){
   const courier=group(1.79*s,1.35,0),tint=s>0?aqua:pink;
   ball(courier,0,.12,0,.32,.24,.34,cream);
   ball(courier,0,.132,.202,.302,.176,.19,ink);
   box(courier,0,-.234,0,.49,.36,.52,'#d58446');
   box(courier,0,-.235,0,.095,.376,.54,lemon);
   for(const a of [-1,1]){
     ball(courier,.109*a,.15,.39,.035,.065,.024,'!'+tint);
     hoop(courier,.354*a,.19,0,.19,.039,'!'+tint,true);
     cyl(courier,.354*a,.185,0,.164,.028,ink,16);
   }
   animate(courier,t=>{
     const u=t*.41+s*1.9;
     courier.position.z=1.4+Math.sin(u)*7.2;
     courier.position.y=1.26+.092*Math.sin(3*t+s);
     courier.rotation.y=(1-Math.tanh(Math.cos(u)*8))*P*.5;
   },32);
 }
 // Solo booths with privacy baffles, one stool, steam and a paid audience.
 for(let j=0;j<4;j++){
   const x=[-10.5,-12.95,-25,-27.45][j],stall=group(x,0,10.23,P);
   block(x,10.23,2.32,2.6);pool(stall,0,0,.2,4,4);
   box(stall,0,1.28,-.62,2.35,2.6,.29,'~#834365');
   for(const s of [-1,1])box(stall,s*1.14,1.16,.19,.11,2.34,1.84,ink);
   box(stall,0,.92,.06,2.27,.11,1.08,'#df8263');
   box(stall,0,2.55,.16,2.35,.17,1.84,ink);
   box(stall,0,2.43,.42,1.8,.06,.09,'!'+peach);
   sign(stall,0,1.68,-.456,1.7,.85,j===2?'# 03':'# '+(34+j*9),ink,aqua,'LIVE   /   MEALS PER HOUR');
   cyl(stall,0,.31,1.26,.14,.62,ink);
   cyl(stall,0,.64,1.26,.38,.16,pink);
   cyl(stall,0,1.08,.25,.16,.24,cream,18,1.71);
   cyl(stall,0,1.21,.25,.24,.017,'#be4c22');
   for(const a of [-1,1])line(stall,[a*.035,1.21,.25],[.19+a*.076,1.61,.17],.014,lemon);
   for(let n=0;n<3;n++)tube(stall,[[n*.075-.19,1.22,.26],[n*.08-.24,1.38,.24],[n*.079-.18,1.51,.26]],.01,'#efb880');
   light(x,2.21,9.58,peach,4.8,3.2);
 }
 for(const x of [-11.72,-26.23])sign(root,x,3.26,10.23,5.03,1.17,'QUIET DINING',ink,lemon,'RANKED    /    AUDIENCE SOLD SEPARATELY',P);
 neighbor(-3.36,3.94,.5,'Pip','You can pay to hide your score. Your neighbours can pay more to see it.',pink);
 neighbor(10,-9,0,'Miki','The last train home is a display model. I’ve been timing it.',aqua);
 neighbor(-17,1.32,1.86,'Rue','My flat sleeps one. My umbrella sleeps six.',lemon);
 neighbor(14.46,-4.94,-.6,'Sprig','I print my own prize tickets. Mostly for the texture.','#bc86ef');
}
