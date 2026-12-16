import {loadCartridgeAsset} from './cartridge-assets.js';

// Measurements on the baked meshes in metres. Origin is the centre of the foot.
// CRT = centre height, front depth, width, height and tilt. Deck = y, z, width.
export const castings={
 'the-weather-engine':{key:'weather',width:1.54,crt:[1.67,.197,.584,.452,-.054],deck:[1.062,.646,.887]},
 'garden-song':{key:'garden',width:1.58,crt:[1.699,.132,.625,.476,-.117],deck:[1.1,.64,.74]},
 'sugar-drum':{key:'sugar',width:1.49,crt:[1.55,.144,.647,.444,0],deck:[.963,.625,.92]},
 'swamp-rocket':{key:'swamp',width:1.62,crt:[1.66,.268,.597,.433,-.124],deck:[.932,.663,.78]},
 'gut-punch-specimen-run':{key:'specimen',width:1.59,crt:[1.802,.176,.671,.488,-.044],deck:[1.19,.635,.94]}
};

function monitor(k,p,{crt:[y,z,w,h,tilt],key}){
 const {T}=k;
 const map=k.texture('./art/workshop/'+key+'.png');
 // The emulator captures have a pillarbox around the LCD.
 map.offset.x=92/480;map.repeat.x=296/480;
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
 const g=k.geom(new T.PlaneGeometry(w,h,30,20)),v=g.attributes.position;
 for(let i=0;i<v.count;i++){
   const x=v.getX(i)*2/w,y=v.getY(i)*2/h;
   v.setXYZ(i,x*w*.5*(1-.055*y**8),y*h*.5*(1-.066*x**8),.037*(1-.52*x*x-.48*y*y));
 }
 const phosphor=k.mat(new T.MeshBasicMaterial({map,toneMapped:false}));
 phosphor.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float line = cos(vMapUv.y * 1005.31) * (1.0-smoothstep(.002,.005,fwidth(vMapUv.y)));
    float gleam = smoothstep(.82,1.,vMapUv.y - .16*(vMapUv.x-.32)*(vMapUv.x-.32));
    diffuseColor.rgb *= 1.23 + line*.19;
    diffuseColor.rgb += vec3(.056,.085,.1)*gleam;
   `);
 };
 const screen=new T.Mesh(g,phosphor);screen.position.set(0,y,z);screen.rotation.x=tilt;
 screen.name=key+' • title glass';p.add(screen);
}

function drums(k,p,s){
 const palette=['#ff4870','#ffe16c','#7fe9de','#ff926e','#fce3cc'];
 const reels=[],stops=[];
 for(let j=0;j<3;j++){
   const drum=k.group((j-1)*.299,.652,.38,0,p);
   const core=k.cyl(drum,0,0,0,.18,.268,'#893737',24);core.rotation.z=Math.PI/2;
   for(let i=0;i<12;i++){
     const row=k.group(0,0,0,0,drum);row.rotation.x=i*Math.PI/6;
     for(let n=-1;n<=1;n++){
       const candy=k.ball(row,n*.085,0,.188,.044,.05,.035,palette[(i*2+n+5+j)%5]);
       candy.rotation.z=i*.7+n;
       k.ball(row,n*.085-.012,.014,.22,.011,.01,.004,'!#ffefd7');
     }
   }
   k.batch(drum);drum.userData.dynamic=true;reels.push(drum);
 }
 return (t,dt)=>{
   for(const [j,drum] of reels.entries()){
     if(s.step<=j){
       drum.rotation.x=t*(1.25+j*.42);
       stops[j]=drum.rotation.x;
     }else if(s.step===j+1&&dt<.32&&t>0)drum.rotation.x=(stops[j]??0)+.86*(1-(1-dt/.32)**3);
   }
 };
}
function propeller(k,p,s,dials){
 const rotor=k.group(0,.59,-.666,0,p);
 k.hoop(p,0,.59,-.667,.345,.026,'#b46931');
 k.ball(rotor,0,0,0,.099,.099,.098,'#db9849');
 for(let i=0;i<3;i++){
   const socket=k.group(0,0,0,0,rotor);socket.rotation.z=i*2*Math.PI/3;
   const blade=k.ball(socket,.04,.187,0,.09,.157,.033,'#dca253');
   blade.rotation.set(.23,.38,-.46);
 }
 k.batch(rotor);rotor.userData.dynamic=true;
 let last;
 return t=>{
   dials[0].rotation.z=1.06-.68*Math.sin(t*2.13)-.38*s.step;
   dials[1].rotation.z=2.08-1.04*s.step+.048*Math.sin(t*15.6);
   rotor.rotation.z+=Math.max(0,Math.min(.1,t-(last??t)))*(1.26+3*s.step);
   last=t;
 };
}
function sentinel(k,p,s){
 const {T}=k;
 const globe=k.group(0,.942,.523,0,p);
 const map=k.canvasMap(320,320,c=>{
   c.translate(160,160);
   const green=c.createRadialGradient(0,0,10,0,0,160);
   for(const [r,color] of [[0,'#2f8c65'],[.22,'#cdff88'],[.54,'#33ecc5'],[.8,'#057563'],[1,'#1e0d20']])green.addColorStop(r,color);
   c.fillStyle=green;c.fillRect(-160,-160,320,320);
   for(let i=0;i<300;i++){
     c.rotate(2*Math.PI/300);c.strokeStyle=i%2?'#15303493':'#ffffae70';
     c.lineWidth=1+(i%5)/2;
     c.beginPath();c.moveTo(22+18*Math.sin(i*2.4),0);c.lineTo(119+29*Math.cos(i*3.3),4*Math.sin(i*8));c.stroke();
   }
 });
 const g=k.geom(new T.CircleGeometry(.148,48)),v=g.attributes.position;
 for(let i=0;i<v.count;i++)v.setZ(i,i===0 ? .084 : .026);
 const iris=new T.Mesh(g,k.mat(new T.MeshBasicMaterial({map,toneMapped:false})));
 globe.add(iris);
 const gaze=k.group(0,0,.078,0,globe);
 k.ball(gaze,0,0,0,.029,.107,.021,'#100d23');
 k.ball(gaze,-.021,.047,.02,.017,.017,.007,'!#feffe0');
 k.ball(gaze,.014,.027,.022,.008,.007,.005,'!#dbffff');
 return (t,dt,camera)=>{
   const dx=camera.position.x-s.x,dz=camera.position.z-s.z;
   gaze.position.x=.053*Math.sin(Math.atan2(dx,dz));
   gaze.position.y=.014+.009*Math.sin(t*1.6);
   gaze.scale.x=1+.22*Math.sin(1.8*t);
   globe.scale.y=1-.9*Math.exp(-(((dt-.14)/.08)**2));
 };
}

const controls={
 garden:[1.218,.414,.927,.253,-.267,.083,.124,'#157459'],
 weather:[1.214,.453,.966,.286,-.253,.102,.115,'#21396a'],
 // height, depth, width, slope, stick x, first button x, spacing, label plate
 sugar:[1.122,.419,.988,.31,-.302,.117,.129,'#b63756'],
 swamp:[1.098,.475,.804,.298,-.235,.061,.114,'#ab3819'],
 specimen:[1.341,.436,1.016,.302,-.258,.067,.133,'#455265']
};
function controlDeck(k,shell,key){
 const [y,z,w,angle,x,b,spacing,color]=controls[key];
 const p=k.group(0,y,z,0,shell);
 p.rotation.x=angle;
 const metal='#bd8844',rubber='#25182a';
 k.box(p,0,-.025,0,w,.069,.349,metal);
 k.box(p,0,.003,0,w-.024,.026,.325,color);
 for(const i of [-1,1]){
   for(const j of [-1,1])k.cyl(p,i*(w/2-.037),.019,j*.139,.012,.007,'#e3c986',8);
 }
 const stickZ=key==='specimen'?.033:.001;
 k.cyl(p,x,.022,stickZ,.083,.025,rubber,28);
 k.hoop(p,x,.037,stickZ,.07,.008,metal,true);
 for(let i=0;i<3;i++){
   const bx=b+spacing*i;
   k.cyl(p,bx,.017,.012,.056,.034,rubber,20);
   k.hoop(p,bx,.036,.012,.046,.006,metal,true);
   k.ball(p,bx,.04,.012,.042,.017,.042,key==='sugar'?['#ffda67','#64f9ce','#fb3547'][i]:key==='garden'?'#ffcd41':key==='weather'?'#fff1bb':'#ff433a');
 }
 k.batch(p);
 // Separate the title glass from the sloping deck with a raised sill.
 const ledge=k.group(0,0,0,0,shell),dials=[];
 if(key==='swamp'){
   for(const side of [-1,1]){
     const gauge=k.group(.241*side,1.198,.31,0,ledge);
     k.cyl(gauge,0,0,0,.099,.03,metal,24).rotation.x=Math.PI/2;
     k.hoop(gauge,0,0,.021,.088,.012,'#e8ad6a');
     k.cyl(gauge,0,0,.018,.083,.013,'#291828',24).rotation.x=Math.PI/2;
     for(let j=-4;j<=4;j++){
       const mark=k.group(0,0,.026,0,gauge);
       mark.rotation.z=j*.54;
       k.box(mark,0,.064,0,.005,.018,.005,j===-4?'!#ff4521':'!#ffc87e');
     }
     const needle=k.group(0,0,.032,0,gauge);needle.userData.dynamic=true;dials.push(needle);
     k.box(needle,0,.024,0,.007,.077,.007,'!#ff722d');
     k.ball(gauge,0,0,.036,.013,.013,.007,metal);
   }
 }else if(key==='garden'||key==='weather'){
   const weather=key==='weather',h=weather?1.342:1.329,z=weather ? .271 : .209;
   k.box(ledge,0,h,z-.033,.748,.119,.081,metal);
   k.sign(ledge,0,h,z+.013,.712,.101,weather?'VENT BEFORE REUSE':'CHOIR ENGINE',
     weather?'#192449':'#193529','#ffe7ac');
 }else{
   const candy=key==='sugar',h=candy?1.214:1.427,d=candy ? .211 : .263;
   k.box(ledge,0,h,d-.038,.795,.147,.077,metal);
   k.sign(ledge,0,h,d+.005,.771,.128,candy?'ONE SERVING  /  TWO SPOONS':'DO NOT WAKE THE SAMPLE',
     candy?'#59172d':'#111926',candy?'#fff1bf':'#71ffeb');
 }
 k.batch(ledge);
 return dials;
}
function instrument(k,p,cast,s){
 const rail=s.route ? .66 : 1.137,trim=cast.key==='specimen'?'#bfc7c6':'#edaf63';
 k.box(p,0,1.32,.431,rail+.06,.204,.066,trim);
 k.box(p,0,1.32,.459,rail+.03,.175,.025,'#261929');
 for(const side of [-1,1]){
   for(const dy of [-.056,.056])k.ball(p,side*(rail/2),1.32+dy,.478,.012,.012,.012,trim);
 }
 if(!s.route){
   for(let j=-10;j<=10;j++)k.box(p,j*.05,1.253,.481,.006,j%5?.015:.033,.006,'!#d7bc93');
 }
 const y=s.route?1.32:1.392;
 for(let j=0;j<s.pattern.length;j++){
   const x=(j-(s.pattern.length-1)/2)*.16;
   k.hoop(p,x,y,.504,s.route ? .052 : .033,.009,trim);
   k.ball(p,x,y,.484,s.route ? .054 : .038,s.route ? .054 : .038,.012,'#120f16');
 }
 k.batch(p);
}
function barometer(k,p,s){
 const dial=k.group(0,2.602,.269,0,p);
 k.cyl(dial,0,0,0,.188,.046,'#fddeb1',32).rotation.x=Math.PI/2;
 k.hoop(dial,0,0,.031,.188,.017,'#8b5b30');
 for(let i=-8;i<=8;i++){
   const tick=k.group(0,0,.024,0,dial);tick.rotation.z=i*.226;
   k.box(tick,0,.149,0,.007,i%2 ? .019 : .036,.006,i<-4?'#e44723':'#263040');
 }
 const needle=k.group(0,0,.042,0,dial);needle.userData.dynamic=true;
 k.box(needle,0,.054,0,.014,.184,.014,'#4f162e');
 k.ball(needle,0,0,.014,.017,.017,.017,'#5e341d');
 k.batch(dial);
 const fire=k.glow(p,0,.649,.484,'#ff6926',.654);
 return (t,dt)=>{
   needle.rotation.z=1.51-1.359*s.step+.123*Math.sin(t*2.8)+.45*Math.exp(-dt*6);
   fire.scale.setScalar(.682+.091*Math.sin(17*t)+.12*s.step+.48*Math.exp(-dt*4));
 };
}
function pipeOrgan(k,p,s){
 const keys=[];
 for(let i=0;i<13;i++){
   const key=k.group((i-6)*.069,1.016,.436,0,p);
   k.box(key,0,-.047,.059,.064,.092,.191,'#ffebc2');
   if(![2,6,9,12].includes(i))k.box(key,.033,.015,.032,.04,.061,.155,'#24161c');
   keys.push(key);
 }
 const reeds=[];
 for(let i=0;i<5;i++)reeds.push(k.glow(p,(i-2)*.139,2.86-.094*Math.abs(i-2),.253,'#ffd86b',.3));
 return t=>{
   const melody=[0,4,7,12],note=melody[(s.step+3)%4];
   for(const [i,q] of keys.entries())q.rotation.x=s.step&&i===note ? .29 : .042*Math.cos(4*t+i);
   for(const [i,m] of reeds.entries())m.scale.setScalar((s.step===i ? .61 : .182)+.067*Math.cos(t*6+i));
 };
}
const mechanics={sugar:drums,swamp:propeller,specimen:sentinel,garden:pipeOrgan,weather:barometer};

export function mountCabinet(k,s,base,legacy,cast){
 k.batch(legacy);
 const shell=k.group(0,0,0,0,base);
 shell.visible=false;
 let started=false,drive;
 // Keep the original working chassis for a slow network or unavailable model.
 k.animate(base,(t,_,camera)=>{
   if(drive){drive(t,k.shot(s.id),camera);return}
   if(started||camera.position.distanceToSquared(s.point)>23**2)return;
   started=true;
   loadCartridgeAsset('./arcade/art/workshop/'+cast.key+'.glb').then(model=>{
     if(k.disposed)return;
     const body=model.clone(true);
     body.traverse(o=>{
       if(!o.isMesh)return;
       o.castShadow=o.receiveShadow=true;
       const m=o.material=k.mat(o.material.clone());
       m.roughness=.62;m.metalness=.12;
       m.color.setScalar(cast.key==='weather' ? .56 : .77);
       if(m.isMeshPhysicalMaterial)m.clearcoat=.06;
     });
     shell.add(body);
     monitor(k,shell,cast);
     const dials=controlDeck(k,shell,cast.key);
     drive=mechanics[cast.key](k,shell,s,dials);
     legacy.visible=false;shell.visible=true;s.glass=cast.crt;
   }).catch(error=>console.warn('Using original cabinet for '+s.id,error));
 },65);
 const [height,depth,width]=cast.deck;
 const panel=k.group(0,height-1.32,depth-.437,0,base);
 panel.scale.x=width;
 instrument(k,panel,cast,s);
 return panel;
}
