// Walk-through establishments in ZANG's outer blocks.
import {hotel,exchange,bottleHouse} from './facades.js?v=ship1';
export function nightLife(k,neighbor,street){
 const {group,root,sign,box,hoop,cyl,tube,ball,line,glow,pool,block,skin,light,animate,picture,roll}=k;
 const P=Math.PI,ink='#191932',cream='#ffecce',orange='#ff8548',aqua='#55ffed',lilac='#bb8bff',fuchsia='#ff4083',gold='#ffca53';
 const poster=(p,x,y,z,w,key,angle=0)=>picture(p,x,y,z,w,w,'./art/'+key+'.webp',angle);
 const lit=c=>'!'+c;
 function canopy(x,z,w,d,h,tone){
   const p=group(x,0,z);
   for(const s of [-1,1])for(const a of [-1,1]){
     const dx=s*(w/2-.29),dz=a*(d/2-.28);
     box(p,dx,h*.5,dz,.372,h,.399,ink);
     block(x+dx,z+dz,.381,.417);
     box(p,dx,.43,dz,.473,.867,.483,'#ac7369');
     line(p,[dx,h-1.62,dz],[dx-s*1.45,h-.13,dz],.115,ink,6);
     line(p,[dx,h-1.76,dz],[dx,h-.13,dz-a*1.43],.125,ink,6);
     box(p,dx,h-1.68,dz,.421,.093,.451,lit(tone));
   }
   box(p,0,h,0,w,.38,d,'~#4e344c');
   for(const s of [-1,1])box(p,0,h-.12,s*d/2,w,.16,.15,lit(tone));
   for(let i=1;i<w;i+=2.45)box(p,i-w/2,h-.23,0,.135,.1,d*.88,lit(cream));
   return p;
 }
 function tower(x,z,w,d,h,t){
   if(x===-52||x===68){
     exchange(k,x,z,x===68?7:w,x===68?4:d,h,x===68?-P/2:0);
     return;
   }
   const p=group(x,0,z);
   box(p,0,h/2,0,w,h,d,ink);block(x,z,w+.4,d+.4);pool(p,0,0,0,w*1.8,d*1.8);
   for(let i=0;i<4;i++){
     const u=i%2?d:w,v=i%2?w:d,side=group(0,0,0,i*P/2,p);
     skin(side,0,2.32,v/2+.02,u,4.64,'grille',Math.ceil(u/3),1);
     for(let j=5;j<h;j+=3.12){
       box(side,0,j,v/2+.08,u,.31,.42,'#ad716e');
       for(let n=1;n<u;n+=2)box(side,n-u/2,j+1.5,v/2+.03,1.45,1.86,.13,roll()<.36?lit(roll()<.3?cream:t):'#40506b');
     }
     box(side,u/2-.09,h/2,v/2+.05,.083,h,.13,lit(t));
   }
 }
 function arch(x,z,yaw,title,sub,color,w=5){
   const p=group(x,0,z,yaw);
   box(p,0,3.91,0,w,1.35,.32,ink);
   sign(p,0,3.91,.18,w,1.29,title,ink,color,sub);
   sign(p,0,3.91,-.18,w,1.29,title,ink,color,sub,P);
   for(const s of [-1,1]){
     box(p,s*w*.49,2.25,0,.255,4.5,.312,ink);
     box(p,s*w*.49,2.22,0,.072,4.44,.335,lit(color));
     box(p,s*w*.49,.35,0,.336,.707,.456,'#99504a');
     line(p,[s*w*.49,2.48,0],[s*w*.33,3.38,0],.079,ink);
     block(x+Math.cos(yaw)*s*w*.49,z-Math.sin(yaw)*s*w*.49,.14,.14);
   }
   light(x,3,z,color,12);pool(p,0,0,0,w,4,color,.31,true);
 }
 arch(-31,-10,P/2,'SPIN DISTRICT','LAUNDRY    •    CINEMA    •    HOTEL',gold);
 arch(31,-9,-P/2,'NIGHT ORCHARD','BATHS   /   EAST EXCHANGE',fuchsia);
 arch(-35,10,P/2,'DEAD LETTERS','POST OFFICE    /    604',aqua,3.85);
 arch(31,9,-P/2,'RAIN COURT','ORBIT WALK',lilac);
 for(const [x,z,w,d,h,t] of [[-65,-10,5,6,17,lilac],[-52,-12,6,5,24,gold],[-37,-17,8,6,16,fuchsia],
 [-42,6,5,5,15,aqua],[-49,23,7,3,21,gold],[50,21,8,3,13,fuchsia],[42,13,4,4,11,aqua],[68,-11,4,8,21,gold],[57,-12,4,6,16,lilac],[47,5,3,5,11,fuchsia],[74,10,3,5,22,aqua]])tower(x,z,w,d,h,t);
 // A linear skyline well outside the four new walks up and down.
 for(const s of [-1,1])for(let i=0;i<4;i++) {
   const x=s*(43+i*10);
   if(Math.abs(x+60)<7||Math.abs(x-51)<7)continue;
   tower(x,-24,7,5,15+roll()*19,roll()<.4?aqua:gold);
 }
 for(const [x,z,w,name,sub,t] of [[-60,-17.8,6,'WASH LINE','↑    CRATE KILN',gold],[51,-16.8,6,'GLASSHOUSE','↑    BOTTLE GARDEN',aqua]]){
   arch(x,z,0,name,sub,t,w);
 }
 for(const [x,z] of [[-58,18.82],[66,13.82]])arch(x,z,P,'GUT PUNCH',x<0?'MOLT WARD':'RESPIRATION',aqua,5.86);
 for(const [x,z,yaw,caption] of [[-43.3,-10,-P/2,'ENAMEL MARKET'],[44.15,-9,P/2,'ENAMEL MARKET'],[-48.5,10,-P/2,'POST OFFICE'],[57.8,5,-P/2,'STEAM CLUB']])
   arch(x,z,yaw,caption,'PEDESTRIAN LANE',gold,4.18);
 // The west arcade. Washing drums have rotating windows and actual loose socks.
 canopy(-55,.5,14,11,5.4,aqua);arch(-55,-4.82,P,'SPIN  ×  24','RESIDENTS WASH FREE   /   DRYING AUCTION AT 01',gold,8);
 bottleHouse(k,street);
 street.resident(-52,1.53,-9.27,'Civic Exchange','Your application for a quiet hour came in fourth. Try again at 4 am.','Check ');
 for(const side of [-1,1]){
   const p=group(-55+side*5.87,0,.5,-side*P/2);
   for(let j=-2;j<=2;j++){
     const x=j*1.88;
     if(j===0)continue;
     box(p,x,1.16,0,1.83,2.28,1.53,j%2?'~#fc9545':'~#3b909e');
     block(-55+side*5.87,.5+side*x,1.56,1.86);
     for(const [rad,z,c] of [[.738,.78,ink],[.68,.81,cream],[.618,.85,'#19374d']])
       cyl(p,x,1.02,z,rad,.093,c,32).rotation.x=P/2;
     hoop(p,x,1.02,.93,.542,.027,lit(aqua));
     const drum=group(x,1.02,.936,0,p);
     for(let b=0;b<3;b++)ball(drum,Math.sin(2.1*b)*.36,Math.cos(2.1*b)*.36,0,.178,.094,.03,[gold,cream,fuchsia][b]).rotation.z=-2.1*b;
     animate(drum,t=>{drum.rotation.z=side*t*(j+3)+x},20);
     box(p,x,1.996,.78,1.58,.25,.1,ink);
     for(let b=0;b<4;b++)ball(p,x-.54+b*.128,2,.862,.046,.06,.04,lit([fuchsia,cream,aqua,gold][b]));
     sign(p,x+.436,2,.846,.58,.18,'00:01',ink,aqua);
   }
   box(p,0,2.84,.311,8.98,.937,.207,ink);
   for(const x of [-3.72,3.72])cyl(p,x,3.673,.09,.064,3.457,ink);
   sign(p,0,2.85,.42,8.97,.84,side<0?'LAST WASH   /   24:59':'EVERY SINGLE SOCK HAS A MATCH',gold,ink);
   poster(p,0,2.09,-.59,1.55,'spin');
   light(-55+side*3.7,2,.5,side<0?orange:aqua,14);
 }
 neighbor(-57.4,-.8,.83,'Lint','I kept all the odd socks. I have enough to knit a brother.',gold,false);
 street.resident(-50.13,1.53,2.38,'Drum 08','Your shirt is currently third. Tumble again to enter the finals.','Check ');
 // Screening room and solitary post office.
 canopy(-74.5,-11,9,10,5,lilac);
 box(root,-78.982,2.444,-11,.126,4.89,5.067,ink);
 poster(root,-78.89,2.57,-11,4.6,'nap',P/2);
 for(const z of [-13,-11,-9]){
   const x=-73.6; block(x,z,1.3,1.56);
   box(root,x,.56,z,1.33,.86,1.5,'~#b32664');box(root,x+.56,1.06,z,.24,1.7,1.51,ink);
 }
 neighbor(-76,-13,1,'Ush','Your screening starts as soon as the other customer goes home.',lilac);
 box(root,-44,3.42,3.543,4.51,1.31,.19,ink);
 for(const x of [-45.86,-42.14]){box(root,x,1.742,3.536,.156,3.51,.2,ink);block(x,3.536,.16,.2)}
 sign(root,-44,3.42,3.44,4.4,1.14,'MAIL',ink,aqua,'DELIVERY ATTEMPT   /   003',P);
 for(let i=0;i<7;i++){
   const x=-47.21+i*1.71;
   block(x,13.36,1.65,1);
   for(let j=0;j<5;j++){
     box(root,x,.33+j*.58,13.36,1.65,.54,.92,i%2?'~#88445a':'~#356983');
     box(root,x,.4+j*.58,12.89,.74,.078,.04,ink);
     box(root,x+.59,.34+j*.58,12.89,.11,.154,.04,lit(gold));
   }
 }
 street.resident(-41.9,1.43,12.7,'604','You missed yourself again. Your parcel will be returned to you.','Read ');
 // Capsule beds, facing an eight-minute clock.
 canopy(-59,12.5,22,13,6.2,lilac);
 arch(-55,6.52,0,'8 MIN HOTEL','LATE CHECKOUT AT 00:09',lilac,7);
 hotel(k,street);
 neighbor(-60,9.15,.3,'Tock','You slept through the complimentary breakfast. It lasted eight seconds.',lilac,false);
 poster(root,-77.93,2.4,12,4.6,'fizz',P/2);
 // Neon fruit-bearing trees. Every branch doubles as a street lamp.
 for(const [x,z] of [[49,-12],[56,-5],[63,-8],[73,-6],[48,14],[55,16],[39,7]]){
   const p=group(x,0,z);pool(p,0,0,0,6,6);block(x,z,2.96,2.96);
   cyl(p,0,.36,0,1.57,.72,ink,24);hoop(p,0,.65,0,1.49,.09,lit(fuchsia),true);
   for(let i=0;i<7;i++){
     const a=i*2.4,dx=Math.cos(a),dz=Math.sin(a),h=4.38+1.84*roll();
     tube(p,[[0,.48,0],[dx*.25,2.49,dz*.25],[dx*1.99,h,dz*1.99],[dx*2.56,h-.35,dz*2.56]],.107,'#cc855c',10);
     const c=[aqua,fuchsia,gold,lilac][i%4];
     ball(p,dx*2.56,h-.73,dz*2.56,.35,.48,.35,lit(c));
     ball(p,dx*1.96,h+.31,dz*1.96,.89,.18,.43,'#407179').rotation.y=-a;
     if(i%2)glow(p,dx*2.56,h-.63,dz*2.56,c,2.3);
   }
   light(x,3.6,z,fuchsia,24,8);
 }
 for(let j=0;j<3;j++){
   const p=group(52+j*5.1,0,-9.41);
   tube(p,[[-3,7,3],[1,5.7,0],[-1,7,-7]],.037,ink);
   for(let i=0;i<8;i++)cyl(p,.7*Math.cos(i*.57),5.61+.029*i*i,1-i*.91,.18,.34,lit(i%2?gold:fuchsia),8);
 }
 neighbor(60,-6.4,-1.6,'Pith','Every pear is a light bulb. You should see the electricity bill in autumn.',orange);
 // A defunct luxury bathhouse, fed by the facility below it.
 canopy(67,6.5,18,15,6.42,gold);
 for(const [x,z,r] of [[63,4,2.92],[71,3.44,2.38],[60,10,1.43]]){
   const p=group(x,0,z);block(x,z,2*r,2*r);
   cyl(p,0,.47,0,r,.93,'~#6c465d',32);
   for(const off of [.18,.66,.91])hoop(p,0,off,0,r,.079,off===.66?lit(gold):cream,true);
   cyl(p,0,.94,0,r-.18,.05,lit('#32c6bc'),32);
   for(let j=0;j<12;j++){
     const u=roll()*2*P,v=roll()*(r-.22);
     ball(p,Math.cos(u)*v,.97,Math.sin(u)*v,.184,.096,.184,'#e0ffff');
   }
   for(let i=0;i<4;i++){
     const v=glow(p,Math.sin(i*3)*r,.96,Math.cos(i*3)*r*.5,'#cefff9',2.8);
     animate(v,t=>{v.position.y=1+(t*.53+i*.67)%2.7;v.scale.setScalar(3.5-.83*v.position.y)},19);
   }
   light(x,2,z,aqua,18);
 }
 for(let i=0;i<8;i++){
   const x=59.7+i*2.13;
   tube(root,[[x,0,-.8],[x,3.14,-.8],[x,3.93,.37],[x,3.6,1.08]],.18,'#b57159',12);
   hoop(root,x,3.57,1.08,.28,.076,lit(gold),true);
 }
 for(const x of [62,70])cyl(root,x,5.352,.81,.071,2.073,cream);
 box(root,66,4.51,.8,9.842,1.784,.23,ink);
 sign(root,66,4.51,.92,9.67,1.58,'STEAM CLUB',ink,gold,'RECLAIMED HEAT    •    SOURCE CLASSIFIED');
 neighbor(68.75,8.54,-.73,'Flannel','The bubbles come up in alphabetical order. I reported it. They called it a feature.',aqua,false);
}
