import {cellAt} from './district-layout.js?v=workshop1';

// Four reclaimed islands. Electrical waste goes back to work.
export function tidalIslands(k,neighbor,street){
 const {T,mat,group,sign,box,hoop,cyl,tube,ball,line,rock,glow,pool,block,skin,light,animate,picture,roll}=k;
 const r=group(0,3.5,0),P=Math.PI,sea='#32635b',sand='#ffdfa0',coral='#f27a4e',tin='#906550',black='#34283b',yellow='#ffc540';
 const green=['#3a795b','#5e9a49','#88ac4b','#abc344'];
 function mark(x,z,angle,main,sub,width=5.5){
   const p=group(x,0,z,angle,r);
   box(p,0,3.39,0,width,1.03,.24,tin);
   for(const s of [-1,1]){
     sign(p,0,3.39,s*.13,width-.07,.94,main,sea,sand,sub,s<0?P:0);
     cyl(p,s*(width/2-.16),1.94,0,.091,4.32,tin,8);
     ball(p,s*(width/2-.16),4.05,0,.14,.195,.14,'!'+yellow);
     block(x+Math.cos(angle)*s*(width/2-.16),z-Math.sin(angle)*s*(width/2-.16),.21,.21);
   }
 }
 mark(-32,-36.5,P/2,'KILN YARD','COMMUNITY RADIO    /    WEST',4.65);
 mark(32,-35.5,P/2,'BOTTLE GARDEN','SEED EXCHANGE    /   EAST',4.65);
 mark(-36,-62,P/2,'FLOAT PARADE','FM 06   /   RADIO',3.87);
 mark(36,-58.5,P/2,'FIN MARKET','RIVERBED    /    FRESH THIS MORNING',4.83);
 mark(-10.5,-64,0,'NEST ISLAND','BELL ROPE    /    NO SHOES',4.6);
 for(const [x,z,tag] of [[-60,-32.4,'WASH LINE'],[51,-32.4,'GLASSHOUSE']])mark(x,z,P,tag,'ZANG   /   MARKET LEVEL');
 mark(51,-74,0,'PADDLE MARSH','THE LONG WAY ROUND');
 // Three broken loudspeakers make a transmitter.
 const studio=group(-55,0,-66,0,r);
 let channel=0;
 for(let j=-1;j<=1;j++){
   const p=group(j*4,0,Math.abs(j)*1.3,-.32*j,studio);
   block(-55+j*4,-66+Math.abs(j)*1.3,4.08,2.92);pool(p,0,0,0,7,5);
   const n=j===0?2:1;
   for(let i=0;i<n;i++){
     const y=1.95+i*3.88;
     box(p,0,y,0,3.89,3.85,1.95,'~#8a5037');
     picture(p,0,y,1,3.8,3.8,'./art/woofer.webp');
     hoop(p,0,y,1.07,1.55,.088,coral);
     const cap=ball(p,0,y,1.057,.636,.636,.29,black);
     animate(cap,t=>{cap.scale.z=.34+.15*Math.sin(t*[8,13,17][channel]+i)},34);
     for(const s of [-1,1])skin(p,s*1.951,y,0,1.88,3.8,'replast',1,1,sand,s*P/2);
   }
   for(let i=0;i<7;i++){
     const height=.5+roll()*.6,bar=box(p,i*.45-1.35,n*3.89+.04,.55,.32,height,.23,'!'+[yellow,coral,sand][i%3]);
     animate(bar,t=>{bar.scale.y=.13+height*(.6+.54*Math.sin(t*(channel+3)+i));bar.position.y=n*3.89+.04+bar.scale.y/2},36);
   }
 }
 sign(studio,0,4.01,1.36,6,1.14,'DEAD AIR',black,yellow,'FM 06    /    NEIGHBOURHOOD RADIO');
 for(let i=0;i<5;i++){
   const x=i*.54-1.08;
   cyl(studio,x,1.04,4.08,.118,.29,'!'+[sand,coral,yellow][i%3]);
   box(studio,x,.913,4.08,.41,.12,.89,black);
 }
 box(studio,0,.49,4.11,3,.97,1.2,sea);block(-55,-61.89,3,1.24);
 light(-55,8,-62,coral,26,9);
 street.resident(-55,4.63,-61.29,'the radio','','Tune ',()=>{
   channel=(channel+1)%3;
   return {text:['FM 06  /  The fog report. Tomorrow has been cancelled due to poor visibility.','FM 13  /  A request from apartment 604. Play the part before the song again.','FM 17  /  Twelve hours of uninterrupted frog.'][channel],note:[196,294,587][channel]};
 });
 neighbor(-52.62,-61.15,-.72,'Watt','When the power goes out I do the bass with my mouth.',coral,false);
 // Kiln powered by dish aerials. The forms double as recycled planters.
 function dish(x,z,h,heading){
   const p=group(x,0,z,heading,r);
   block(x,z,2.3,2.3);cyl(p,0,.39,0,1.29,.78,sea);
   cyl(p,0,h/2,0,.27,h,tin,10);pool(p,0,0,0,4,4);
   const plate=group(0,h,0,0,p);plate.rotation.x=-.61;
   for(let i=0;i<5;i++){
     const rad=.39+i*.36;
     hoop(plate,0,0,rad*rad*.19,rad,.23,i%2?'#cfa479':sand);
   }
   for(const j of [0,2.094,4.188])line(plate,[0,0,2.29],[Math.sin(j)*1.85,Math.cos(j)*1.85,.64],.048,sea);
   ball(plate,0,0,2.29,.23,.23,.28,'!'+coral);
 }
 for(const [x,z,h,a] of [[-65,-39,4,1.22],[-53,-44,4.23,.49],[-51,-35,3,-.86],[-64,-82,5,1.31],[-68,-63,7,.73]])dish(x,z,h,a);
 for(const [x,z] of [[-56,-40],[70,-67],[-21,-82]]){
   const p=group(x,0,z,0,r);block(x,z,3.34,3.34);pool(p,0,0,0,6,6);
   for(let j=0;j<9;j++)cyl(p,0,.21+j*.36,0,1.83-.097*j,.38,j%3===1?'~#bd513a':'~#3e7d6b',16);
   cyl(p,0,3.55,0,.5,.92,black,12);
   hoop(p,0,1.08,1.52,.67,.103,sand);
   ball(p,0,1.08,1.49,.65,.65,.22,'!'+yellow);glow(p,0,1.13,1.75,coral,4.2);
   for(let j=0;j<5;j++){
     const bubble=ball(p,0,4,0,.06,.06,.06,'!'+yellow);
     animate(bubble,t=>{bubble.position.y=4+(t+j*.51)%2.4;bubble.position.x=Math.sin(t+j)*.37},25);
   }
 }
 neighbor(-58.7,-38,.6,'Shine','We melt loyalty cards down into roof tiles. Five more coffees and I get a chimney.',sand);
 // The eastern glasshouse is built from cut bottles and lengths of garden hose.
 const glass=mat(new T.MeshPhysicalMaterial({color:'#4cdfc5',transparent:true,opacity:.24,roughness:.17,metalness:.14,depthWrite:false}));
 const house=group(60,0,-40.3,0,r);
 for(let i=-3;i<=3;i++){
   const a=i*2;
   tube(house,[[-6,0,a],[-6,3.1,a],[-4,5.63,a],[0,6.48,a],[4,5.63,a],[6,3.1,a],[6,0,a]],.12,i%2?sea:tin,18);
   if(i%2===0)for(const s of [-1,1])block(60+s*6,-40.3+a,.24,.24);
   ball(house,0,5.97,a,.25,.46,.25,'!'+yellow);
 }
 for(const s of [-1,1])box(house,s*3,5.28,0,6.25,.09,12.1,glass).rotation.z=-s*.34;
 function reeds(p,x,y,z,n,scale){
   for(let i=0;i<n;i++){
     const a=i*2.399,h=scale*(.56+roll()*.75);
     const pl=group(x,y,z,a,p);
     const leaf=ball(pl,0,h*.45,h*.24,.13*scale,h*.55,.082*scale,green[i%4]);
     leaf.rotation.x=.56;
     if(i%4===0)ball(pl,0,h*.94,h*.52,.12*scale,.15*scale,.11*scale,[coral,yellow,sand][i%3]);
   }
 }
 for(const [x,z] of [[56,-36],[56,-43],[64,-36],[64,-43],[60,-45],[69,-44],[46,-46],[47,-71],[63,-61],[-10,-82],[1,-80],[-66,-44]]){
   const p=group(x,0,z,0,r);
   block(x,z,2.36,2.36);pool(p,0,0,0,4.7,4.7);
   cyl(p,0,.23,0,1.29,.46,sea);
   for(let j=0;j<3;j++)hoop(p,0,.42+j*.22,0,1.01,.155,[sand,tin,coral][j],true);
   cyl(p,0,.87,0,1,.15,black);reeds(p,0,.93,0,14,1.07);
   cyl(p,0,2.06,0,1.18,2.1,glass,20,.85);
   cyl(p,0,3.45,0,1,.67,glass,20,.29);
   cyl(p,0,3.91,0,.33,.32,coral);
   hoop(p,0,3.8,0,.36,.048,'!'+yellow,true);
 }
 sign(house,0,4.26,6.24,7.31,1.21,'BOTTLE GARDEN',sea,sand,'TAKE A CUTTING    /    LEAVE A CAP');
 light(60,7,-41,yellow,20);
 neighbor(58,-39,.36,'Pipette','A plastic bottle takes a long time to grow. It helps if you sing the jingle.',green[2],false);
 // Display a catch of reclaimed fish along a canopy on the ferry quay.
 for(let i=0;i<4;i++){
   const x=45.5+4.18*i;
   const p=group(x,0,-72.42,0,r);
   block(x,-72.42,3.89,1.61);
   for(let n=0;n<7;n++)box(p,n*.568-1.7,3.61,0,.57,.138,3.05,n%2?sand:coral).rotation.x=.19;
   for(const s of [-1,1])cyl(p,s*1.79,1.83,-.67,.096,3.66,sea);
   box(p,0,.51,0,3.83,1.02,1.62,tin);skin(p,0,.5,.82,3.84,1,'replast');
   for(let n=0;n<4;n++){
     const a=group(n*.87-1.3,2.15,0,-.73+n*.35,p);
     line(a,[0,0,0],[0,1.58,0],.013,black);
     ball(a,0,0,0,.229,.49,.14,[sand,green[2],coral,'#70c5cd'][n]);
     ball(a,0,-.21,.132,.074,.074,.04,black);
     for(const s of [-1,1])rock(a,s*.11,.54,0,.13,.234,.087,sea).rotation.z=-s*.65;
   }
 }
 sign(r,51.82,3.77,-70.79,7.34,1.19,'FIN MARKET',sea,sand,'RIVERBED    →    FRESHLY TINNED');
 neighbor(51,-67,.61,'Gilt','We catch the same four fish each week. They enjoy the walk back.',yellow);
 // Nest island sits above a clutch of old porcelain insulators.
 const nest=group(-5,0,-86,0,r);
 block(-5,-86,8.48,6.56);pool(nest,0,0,0,13,10);
 for(let i=0;i<14;i++){
   const loop=hoop(nest,0,.55+i*.102,0,3.54+roll()*.45,.163,i%3?tin:sea,true);
   loop.rotation.x+=.1*Math.sin(i);loop.rotation.y=.15*Math.cos(i);
 }
 for(let i=-1;i<=1;i++){
   const p=group(i*1.93,2.08,-Math.abs(i)*.4,0,nest);p.rotation.z=-i*.37;
   ball(p,0,0,0,1.13,1.62,1.13,creamColor(i));
   for(let j=0;j<3;j++)hoop(p,0,-.37+j*.3,0,1.14,.078,i?sea:coral,true);
   for(const s of [-1,1])ball(p,s*.41,.65,.95,.094,.16,.07,black);
   cyl(p,0,1.63,0,.26,.32,tin);
 }
 function creamColor(i){return i===0?'#ffb651':'#fff2d3'}
 for(const [x,z] of [[-5,-86],[-64,-70],[5,-88],[54,-86],[-71,-52],[73,-47],[46,-54],[-32,-76],[31,-88],[-45,-76],[14,-79]]){
   const p=group(x,0,z,roll()*2*P,r);
   const h=5+roll()*6;
   if(z===-86&&x===-5)p.position.z-=4;
   block(x,p.position.z,1.75,1.75);
   cyl(p,0,h/2,0,.83,h,'~#74503e',10,.46);
   for(let j=0;j<8;j++){
     const a=group(0,h,0,j*2.4,p),u=1+roll()*2;
     line(a,[0,-2.75,0],[0,.35,u],.215,tin,8,.45);
     ball(a,0,0,u,2,1+roll(),2.6,green[j%4]);
     for(let t=0;t<2;t++)line(a,[t-.5,0,u+1.36],[t-.5,-1.9-roll()*2,u+1.39],.052,green[1],5);
     ball(a,0,-1.34,u+.5,.177,.32,.177,'!'+yellow);
   }
 }
 neighbor(-2,-81.2,-.36,'Crackle','If the middle one hatches we get the tram back.',coral,false);
 street.resident(-64,5.1,-80.8,'the antenna','Only one signal. Someone in the laundry is thinking very loudly.','Listen to ');
 // The wetlands continue past the boardwalks.
 for(let i=0;i<160;i++){
   const x=roll()*152-76,z=-35-roll()*59;
   if((Math.abs(x)<36&&z>-73)||cellAt(x,z))continue;
   const p=group(x,-.89,z,roll()*P,r);
   cyl(p,0,.04,0,.41+roll()*.89,.09,green[i%4],10);
   for(let j=0;j<4;j++)line(p,[j*.16,0,0],[j*.16-.23,.4+roll()*1.5,.17],.109,green[j],5,.03);
 }
}
