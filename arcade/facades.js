// Architectural details share the district's static geometry batches.
const P=Math.PI,coal='#211c34',tile='#ffdfbd',ice='#84f6fa',melon='#f86652';
function mould(k){
 const {T}=k,shapes=new Map();
 // Rounded rectangles, open through the middle for the capsule reveals.
 function outline(w,h,r){
   const s=new T.Shape(),x=w/2,y=h/2;
   s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);
   s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);
   s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);
   s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);s.closePath();
   return s;
 }
 return (p,x,y,z,w,h,r,d,color,gap=0)=>{
   const key=[w,h,r,d,gap].join('/');
   if(!shapes.has(key)){
     const profile=outline(w,h,r);
     if(gap)profile.holes.push(outline(w-2*gap,h-2*gap,r-gap));
     const g=k.geom(new T.ExtrudeGeometry(profile,{depth:d,bevelEnabled:true,
       bevelSegments:2,bevelSize:Math.min(.034,d*.22),bevelThickness:Math.min(.037,d*.24),curveSegments:4}));
     g.translate(0,0,-d/2);shapes.set(key,g);
   }
   return k.part(p,shapes.get(key),x,y,z,1,1,1,color);
 };
}

export function hotel(k,street){
 const {root,group,box,line,cyl,ball,sign,block,skin,picture,light,pool,animate}=k;
 const rounded=mould(k),frame='#514068',berry='#af335d',mint='#72dfd0',gold='#ffb331';
 // Wall modules have a deep alcove and a lip. Leave the central routes clear.
 for(const side of [-1,1]){
   const p=group(-59+side*8,0,12,-side*P/2);
   box(p,0,3,-.88,10.53,6,1.52,coal);
   for(let i=-1;i<=1;i++){
     const x=i*3.45;
     block(-59+side*8,12+side*x,3.55,3.45);
     box(p,x,.155,0,3.45,.31,3.28,frame);
     box(p,x,.19,1.664,3.15,.064,.045,'!'+gold);
     for(let j=0;j<2;j++){
       const n=(side>0?6:0)+j*3+i+2,y=1.43+j*2.28;
       const q=group(x,y,0,0,p);
       const stripe=n%3===1?mint:n%3===2?berry:'#9745b8';
       box(q,0,0,.16,3.44,2.23,.51,frame);
       rounded(q,0,0,1.01,3.342,2.14,.565,1.28,tile,.211);
       rounded(q,0,0,1.658,3.094,1.898,.486,.054,stripe,.081);
       rounded(q,0,0,1.694,2.955,1.759,.415,.034,'!'+(j?ice:'#ffb975'),.021);
       rounded(q,0,0,.42,3.115,1.934,.46,.077,'#292039');
       // Reading lamp, pillow, duvet, and a retractable privacy shutter.
       box(q,0,.728,.89,1.83,.061,.28,'!#ffeada');
       box(q,-.86,.198,.52,.78,.47,.074,coal);
       sign(q,-.86,.198,.56,.73,.43,'07:59',coal,ice,'SLEEP CREDIT');
       rounded(q,0,-.646,.984,2.805,.34,.16,1.17,'#e9a59f');
       ball(q,-.93,-.371,1.084,.409,.173,.5,'#fff3d7').rotation.z=-.21;
       rounded(q,.376,-.432,1.01,1.848,.234,.107,1.078,stripe);
       for(let a=0;a<4;a++)box(q,-.461+a*.067,-.432,1.587,.021,.22,.028,tile);
       const closed=n===4||n===9||n===11;
       const folds=closed?14:1+n%4;
       for(let m=0;m<folds;m++){
         const u=1.273-m*.197;
         box(q,u,.045,1.342,.209,1.527,.134,j?frame:berry);
         cyl(q,u,.044,1.411,.032,1.48,'#bc92a5',8);
       }
       const plate=group(1.249,.719,1.773,0,q);
       rounded(plate,0,0,0,.647,.278,.086,.054,coal);
       sign(plate,0,0,.055,.55,.211,'8'+String(n).padStart(2,'0'),coal,closed?'#ff7179':ice);
       if(closed)sign(q,0,.07,1.46,1.32,.36,'DO NOT RANK',coal,tile);
     }
   }
   box(p,0,5.343,.21,10.49,1.092,2.951,frame);
   skin(p,0,5.32,1.695,10.36,.933,'grille',4,1,'#caa3ce');
   for(const x of [-5.19,-1.72,1.72,5.19])box(p,x,3.1,1.683,.082,5.94,.166,coal);
   for(const x of [-1.723,1.723]){
     for(const s of [-1,1])cyl(p,x+s*.241,1.5,1.902,.034,2.978,'#c88355',8);
     for(let j=0;j<8;j++)box(p,x,.29+j*.365,1.902,.551,.065,.119,'#ebb979');
   }
   sign(p,0,5.31,1.828,7.08,.708,side<0?'SILENCE INCLUDED':'DREAMS SOLD SEPARATELY',coal,tile);
   light(-59+side*4,2.75,12,side>0?'#ff947e':'#b98bff',21,8);
   street.resident(-59+side*5.91,1.42,12,'Sleep meter',
     'Your complimentary eight minutes elapsed while you read the terms. Welcome back.','Tap ');
 }
 // A continuous, structural coffer above the beds.
 for(let j=0;j<7;j++){
   const z=6.83+j*1.873;
   box(root,-59,5.846,z,13.44,.418,.242,frame);
   for(const s of [-1,1])line(root,[-59+s*6.3,4.88,z],[-59+s*4.75,5.861,z],.136,frame,8);
   box(root,-59,5.617,z,4.88,.051,.115,'!'+(j%2?ice:'#ffab86'));
 }
 const booth=group(-62.75,0,6.58);
 box(booth,0,3.06,0,4.556,6.12,.334,coal);
 picture(booth,0,3.47,.186,4.156,4.156,'./art/nap.webp');
 block(-62.75,6.58,4.56,.4);
 rounded(booth,0,.6,.44,4.388,1.194,.242,.799,frame);
 box(booth,0,1.218,.443,4.46,.088,1.017,'#f2af83');
 block(-62.75,7.15,4.395,.79);
 pool(booth,0,0,.4,6,3);
 rounded(booth,-1.19,1.68,.507,1.284,.791,.135,.164,coal);
 sign(booth,-1.19,1.68,.601,1.139,.625,'08:00',coal,'#e8ffb6','TAP TO SNOOZE');
 cyl(booth,.99,1.314,.542,.279,.099,coal);
 ball(booth,.99,1.392,.542,.198,.128,.198,'#ed9d4c');
 cyl(booth,.99,1.552,.542,.056,.095,coal);
 let time=0,pressed=-1;
 const key=ball(booth,.99,1.602,.542,.092,.049,.093,'!'+gold);
 animate(key,t=>{time=t;key.position.y=1.602-.068*Math.max(0,1-(t-pressed)*4)},14);
 street.resident(-61.76,1.39,7.49,'Night bell','', 'Ring ',()=>{
   pressed=time;return {text:'Shhh. Every guest has been billed for waking up.',note:987};
 });
}

// Heavy concrete exchange. Offset occupied floors sit on two service cores.
export function exchange(k,x,z,w,d,h,heading=0){
 const {group,box,skin,sign,cyl,line,block,pool,light}=k;
 const p=group(x,0,z,heading),grey='#a39895',chalk='#e0c8af',night='#242638';
 const sideways=Math.abs(Math.sin(heading))>.5;
 block(x,z,(sideways?d:w)+.58,(sideways?w:d)+.58);
 pool(p,0,0,0,w*1.65,d*1.64);
 box(p,0,h/2,-d*.109,w*.823,h,d*.738,night);
 const floors=Math.floor((h-4)/3.19);
 for(let j=0;j<=floors;j++){
   const y=3.63+j*3.19,dx=(j%3-1)*.674;
   box(p,dx,y,0,w+.88,1.632,d+1.138,grey);
   box(p,dx,y-.774,0,w+1,.144,d+1.204,chalk);
   for(const s of [-1,1]){
     const q=group(dx,y,0,s>0?0:P,p);
     skin(q,0,0,d/2+.576,w+.86,1.502,'landfill/concrete',3,1,'#c0aba1');
     box(q,0,.781,d/2+.681,w+.96,.071,.252,night);
     for(let i=0;i<4;i++)box(q,(i-1.5)*(w+.88)/4,0,d/2+.596,.036,1.47,.055,grey);
     if(j===floors)continue;
     box(q,0,1.54,d/2-.352,w-.37,1.593,.162,'#24223c');
     for(let i=0;i<7;i++){
       const a=(i-3)*(w-.62)/7;
       box(q,a,1.497,d/2-.247,(w-.82)/7,.885,.11,(i*3+2*j)%7<2?'!#ffc271':'#403950');
       box(q,a+(w-.65)/14,1.58,d/2-.005,.098,1.596,.695,grey);
     }
   }
 }
 for(const s of [-1,1]){
   const a=s*(w/2-.51);
   box(p,a,(h+.6)/2,-.38,1.24,h+.6,d+.203,grey);
   skin(p,a,(h+.6)/2,d*.5-.258,1.18,h+.6,'landfill/concrete',1,Math.round(h/3),chalk);
   // Deep returns on the exposed side faces and a full-height drain.
   skin(p,s*(w/2+.123),h/2,-.38,d+.182,h,'landfill/concrete',2,Math.ceil(h/3),chalk,s*P/2);
   cyl(p,s*(w/2+.2),h/2,d*.19,.112,h,'#613e39',10);
   for(let j=0;j<floors;j++){
     const y=2.63+j*3.19;
     box(p,s*(w/2+.142),y,-.33,.123,.086,d+.18,night);
     box(p,s*(w/2+.144),y+.821,-d*.233,.109,.817,1.43,night);
     for(let a=0;a<4;a++)box(p,s*(w/2+.22),y+.54+a*.186,-d*.233,.137,.062,1.378,grey);
     cyl(p,s*(w/2+.2),y+.16,d*.19,.155,.131,chalk,10);
   }
   box(p,a,.32,d/2-.173,1.39,.64,.788,night);
   line(p,[a,1.02,d*.5-.1],[a*.63,2.96,d*.5+.27],.213,grey,6);
   cyl(p,a*.94,h+.63,0,.335,1.826,night,12);
   box(p,a,2.16,d*.5-.214,.089,1.488,.18,'!'+melon);
 }
 const zf=d/2+.018;
 box(p,0,1.39,zf-.33,w-2,2.78,.66,night);
 skin(p,0,1.41,zf+.01,w-2.5,2.718,'grille',2,1,'#bd9387');
 box(p,0,3.678,zf+.657,w-.266,1.222,.157,'#a63932');
 sign(p,0,3.68,zf+.749,w-.417,1.12,'CIVIC EXCHANGE','#a63932','#ffedcb','PUBLIC SPACE   /   PRIVATE HOURS');
 const fin=group(-w*.5+.525,7.889,d*.5+.853,.27,p);
 box(fin,0,0,0,1.373,6.762,1.653,'#ca4933');
 sign(fin,0,1.763,.851,1.212,2.116,'04','#ca4933',tile);
 for(let j=0;j<4;j++)box(fin,0,-2.52+j*.61,.846,1.093,.112,.094,'!#ffcd68');
 light(x,2.46,z+d*.5+1.572,'#ff7452',14,6);
}

// Reclaimed detergent jugs still have their caps and handles. The continuous
// courses around the landing are printed from discarded transit cards.
export function bottleHouse(k,street){
 const {group,box,line,cyl,hoop,ball,tube,skin,block,sign,pool,light,animate}=k;
 const p=group(-13,3.5,-33.13,P),round=mould(k);
 const green='#276357',chalk='#ffe2ab',dark='#24373e',rust='#b45739',sun='#ffbd4f';
 block(-13,-33.13,6.23,4.9);pool(p,0,0,0,10.66,7.96);
 box(p,0,1.4,0,5.82,2.8,4.15,dark);
 skin(p,0,1.38,2.087,5.71,2.74,'replast',2,1,'#daa375');
 for(const s of [-1,1]){
   for(const z of [-1.95,1.95])cyl(p,s*2.85,1.713,z,.168,3.456,rust,12);
   box(p,s*1.86,1.496,2.134,1.732,1.674,.139,green);
   round(p,s*1.86,1.56,2.25,1.462,1.253,.308,.197,coal);
   for(let j=-1;j<=1;j++)for(let i=0;i<2;i++){
     const x=s*1.86+j*.415;
     cyl(p,x,1.244+i*.549,2.375,.119,.371,[melon,ice,sun][(j+1+i)%3],10);
     cyl(p,x,1.449+i*.549,2.375,.091,.069,chalk,10);
   }
   box(p,s*1.86,.87,2.31,1.95,.137,.72,chalk);
   tube(p,[[s*2.68,.137,2.28],[s*2.68,2.87,2.31],[s*2.55,3.22,1.91],[s*2.44,3.26,1.24]],.072,sun,12);
 }
 round(p,0,1.19,2.184,1.53,2.397,.47,.206,green);
 hoop(p,0,1.627,2.318,.406,.084,chalk);
 cyl(p,0,1.627,2.307,.402,.074,'!#ffc460',24).rotation.x=P/2;
 box(p,0,.897,2.354,.669,.117,.102,dark);
 for(let j=0;j<8;j++)box(p,0,2.68+j*.083,0,6.372+Math.sin(j*.6)*.27,.093,4.817+j*.069,j===6?sun:green);
 sign(p,0,2.975,2.677,4.644,.649,'SECOND POUR',chalk,green,'RETURN A BOTTLE   /   RENT A ROOM');
 function jug(x,y,z,color,yaw,n){
   const q=group(x,y,z,yaw,p);
   round(q,0,1.421,0,2.765,2.796,.679,3.312,color);
   round(q,-.424,2.707,-.09,1.727,.884,.427,2.89,color);
   round(q,.673,2.967,.32,1.283,1.033,.476,.635,color,.209);
   cyl(q,-.671,3.223,-.07,.452,.429,color,24);
   cyl(q,-.671,3.523,-.07,.538,.353,green,24);
   for(let j=0;j<22;j++){
     const a=P*j/11;
     cyl(q,-.671+.532*Math.sin(a),3.522,-.07+.532*Math.cos(a),.026,.32,chalk,6);
   }
   // A repurposed washer hatch makes the apartment's only window.
   cyl(q,0,1.544,1.68,.959,.179,dark,28).rotation.x=P/2;
   hoop(q,0,1.544,1.8,.874,.109,chalk);
   cyl(q,0,1.544,1.818,.769,.058,'!#ffd690',28).rotation.x=P/2;
   for(const u of [-1,0,1])box(q,u*.412,1.544,1.866,.047,u?1.322:1.545,.062,green);
   sign(q,0,.389,1.72,1.216,.315,'PET  /  '+n,green,chalk);
   for(const a of [-1,1])for(let j=0;j<5;j++)
     box(q,a*1.386,1.034+j*.183,0,.064,.061,2.65,chalk);
 }
 jug(-1.481,3.33,.187,'#d35d44',-.047,11);
 jug(1.47,3.33,.187,'#4fbfa5',.052,12);
 for(const s of [-1,1])for(const a of [-1,1])
   cyl(p,s*2.799,5.388,a*1.798,.099,4.174,rust,10);
 box(p,0,7.421,0,6.04,.267,4.137,green);
 for(const z of [-1.802,1.802])box(p,0,7.066,z,5.71,.58,.137,rust);
 jug(.071,7.568,-.11,sun,.148,21);
 const wind=group(2.136,9.831,.55,0,p);
 cyl(p,2.136,8.774,.35,.069,2.662,rust,12);
 line(p,[2.136,9.831,.35],[2.136,9.831,.72],.078,chalk);
 for(let j=0;j<7;j++){
   const vane=group(0,0,0,0,wind);vane.rotation.z=j*2*P/7;
   ball(vane,0,.523,0,.137,.463,.067,j%2?melon:chalk).rotation.y=.55;
 }
 k.batch(wind);animate(wind,t=>{wind.rotation.z=-1.43*t},45);
 light(-13,6.7,-36.297,'#fba768',13,6);
 street.resident(-13,4.92,-35.57,'Second Pour','Room 21 is empty. You can still smell the lemon in there.','Buzz ');
}
