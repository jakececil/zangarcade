import {loadCartridgeAsset} from './cartridge-assets.js';

const specimens={
 1:{parts:[],assemble:spareMoon},
 4:{parts:['crab'],assemble:badgeCrab},
 0:{parts:['jelly','arm'],assemble:jellyfish},
 2:{parts:['moth'],assemble:plugMoth}
};

// Retain the small procedural animals in the distance. The two large tanks
// share the same scan interaction and still work offline without the models.
export function livingCulture(k,baby,id,x,z){
 const recipe=specimens[id];
 if(!recipe)return;
 const original=[...baby.children],detail=k.group(0,0,0,0,baby);
 detail.visible=false;
 let pending=false,move,scanned=false,signal=-5;
 return {
   scan(){scanned=true},
   tick(t,camera){
     const near=(x-camera.position.x)**2+(z-camera.position.z)**2<19**2;
     if(near&&!pending){
       pending=true;
       Promise.all(recipe.parts.map(key=>loadCartridgeAsset('./arcade/art/workshop/'+key+'.glb')))
       .then(parts=>{
         if(!k.disposed)move=recipe.assemble(k,detail,...parts);
       }).catch(error=>console.warn('Using original tank organism',error));
     }
     if(!move)return;
     if(near!==detail.visible){
       detail.visible=near;
       for(const part of original)part.visible=!near;
     }
     if(near){
       if(scanned){signal=t;scanned=false}
       const age=t-signal;
       move(t,t===0?0:Math.min(1,age*9)*Math.exp(-age*1.65));
     }
   }
 };
}

// The bulbs sit inside the tank, just a few centimetres from the animal.
function wetSkin(k,source){
 const m=k.mat(source.clone());
 m.color.setScalar(.44);
 m.emissiveIntensity=.8;
 m.roughness=.67;m.metalness=.035;
 if(m.isMeshPhysicalMaterial)m.clearcoat=.04;
 m.side=k.T.DoubleSide;
 return m;
}
function bodyMesh(k,source){
 const animal=source.clone(true);
 animal.traverse(o=>{if(o.isMesh)o.material=wetSkin(k,o.material)});
 return animal;
}
const joints=10,length=1.27;
function weightArm(k,mesh){
 const {T}=k;
 const g=k.geom(mesh.geometry.clone()),v=g.attributes.position;
 const indices=new Uint16Array(4*v.count),weights=new Float32Array(4*v.count);
 // Blend adjacent joints by distance down the stalk. The reconstructed
 // suction cups and frill are part of the same continuous skin.
 for(let i=0;i<v.count;i++){
   const at=T.MathUtils.clamp(-v.getY(i)*joints/length,0,joints);
   const a=Math.min(joints-1,Math.floor(at)),b=at-a;
   indices[i*4]=a;indices[i*4+1]=a+1;
   weights[i*4]=1-b;weights[i*4+1]=b;
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
 g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
 return g;
}
function jellyfish(k,p,bell,limb){
 const {T}=k;
 const mantle=bodyMesh(k,bell);p.add(mantle);
 const tilt=k.V(1,0,0);
 const source=limb.getObjectByProperty('isMesh',true),g=weightArm(k,source);
 const arms=[],material=wetSkin(k,source.material);
 for(let i=0;i<8;i++){
   const a=(i+.5)*Math.PI/4;
   const socket=k.group(Math.sin(a)*.414,.137,Math.cos(a)*.414,a,p);
   const skin=new T.SkinnedMesh(g,material);
   skin.name='Rent Jelly / arm '+(i+1);
   const bones=[];
   for(let j=0;j<=joints;j++){
     const bone=new T.Bone();bone.name=skin.name+' / '+j;
     if(j)bone.position.y=-length/joints;
     (j?bones[j-1]:skin).add(bone);
     bones.push(bone);
   }
   skin.updateMatrixWorld(true);
   skin.bind(new T.Skeleton(bones));
   // The whole animal is culled as a unit by the tank.
   skin.frustumCulled=false;
   socket.add(skin);
   socket.scale.y=i%2 ? .81 : .98;
   arms.push({socket,bones,a});
 }
 return (t,startle)=>{
   const beat=t*2.7,stroke=Math.sin(beat)+.23*Math.sin(2*beat);
   const flare=1+stroke*.052+startle*.13;
   mantle.scale.set(flare,1-.073*stroke-.16*startle,flare);
   mantle.rotation.x=.355+.068*Math.cos(beat)+.07*startle;
   mantle.position.y=.537+.034*Math.cos(beat)-.1*startle;
   for(const {socket,bones,a} of arms){
     socket.position.set(.388*flare*Math.sin(a),-.373+.028*stroke,.388*flare*Math.cos(a));
     socket.position.applyAxisAngle(tilt,mantle.rotation.x).add(mantle.position);
     for(const [j,b] of bones.entries()){
       const u=j/joints,phase=beat-u*5.1+.68*Math.cos(a*3);
       const waving=Math.sin(phase)+.43*Math.sin(phase*1.53+a);
       // Negative local pitch sweeps outwards, then a small delayed curl
       // reverses the tips. The cross-wave travels around the bell.
       b.rotation.x=(j===0?-.169-.079*Math.sin(a):.027)+(.065+u*.081)*waving
         +startle*(u-.34)*.46;
       b.rotation.z=.081*Math.sin(t*2.04+a*2-u*4.6)+.056*u*Math.sin(6*t+a-u*8);
       b.rotation.y=.034*Math.cos(a+phase);
     }
   }
 };
}

function wingEnamel(k){
 const {T}=k;
 const map=k.canvasMap(512,320,(c,w,h)=>{
   const wash=c.createLinearGradient(0,0,w,0);
   for(const [u,color] of [[0,'#451c41'],[.34,'#a83c3f'],[.6,'#ffb541'],[.83,'#f6c257'],[1,'#582549']])
     wash.addColorStop(u,color);
   c.fillStyle=wash;c.fillRect(0,0,w,h);
   function vein(color,width,points){
     c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';
     c.beginPath();c.moveTo(...points[0]);
     for(const xy of points.slice(1))c.lineTo(...xy);
     c.stroke();
   }
   for(const side of [0,1]){
     const y=side*h,dir=side?-1:1;
     for(const [n,col] of [[43,'#19172f'],[32,'#48dbbf'],[27,'#162037'],[10,'#c0443a']])
       vein(col,n,[[0,y],[w,y]]);
     for(let i=0;i<6;i++){
       const x=90+i*71;
       const points=[[12,160],[x*.56,y+dir*113],[x*.71,y+dir*113],[x,y+dir*23]];
       vein('#732639',8,points);vein('#fee288',2,points);
     }
   }
   // The eyespot is a ceramic two-pin outlet.
   function spot(x,y,rx,ry,col){
     c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
   }
   for(const [r,col] of [[114,'#9d2939'],[105,'#ffe69c'],[96,'#213047'],[83,'#22d8ce'],[75,'#18223e'],[61,'#fbe487']])
     spot(340,157,r*.82,r,col);
   c.fillStyle='#281536';
   for(const x of [320,360])c.fillRect(x-8,129,16,52);
   for(let j=0;j<4;j++)spot(444,85+j*49,9,14,'#fff0ae');
   for(let j=0;j<4500;j++){
     const x=(j*37.08)%w,y=(j*77.35+15*Math.sin(j))%h;
     c.fillStyle=j%2?'#ffffff35':'#3a123222';c.fillRect(x,y,3,2);
   }
 });
 return k.mat(new T.MeshStandardMaterial({side:T.DoubleSide,map,emissiveMap:map,
   emissive:0xffffff,emissiveIntensity:.47,roughness:.42,metalness:.16}));
}
function plugMoth(k,p,body){
 const {T}=k;
 const animal=bodyMesh(k,body);p.add(animal);
 // A sealed brass cap sits inside the perforated crown.
 k.ball(animal,0,.281,-.018,.33,.247,.301,'#cc8225');
 const bulb=k.ball(animal,0,-.606,0,.067,.078,.071,'!#bffff2');
 bulb.userData.dynamic=true;
 const lenses=[];
 for(const side of [-1,1]){
   const eye=k.group(side*.188,.252,.261,side*.43,animal);
   eye.rotation.x=-.12;lenses.push(eye);
   k.ball(eye,0,0,0,.112,.128,.079,'#23103b');
   k.hoop(eye,0,0,.053,.087,.009,'!#22b2bd').scale.y*=1.12;
   k.hoop(eye,0,0,.074,.058,.006,'!#69f8ff');
   k.ball(eye,-.024,.026,.08,.015,.018,.01,'!#e4ffff');
   k.ball(eye,.024,-.022,.08,.008,.008,.007,'!#d2c7fb');
   k.batch(eye);eye.userData.dynamic=true;
 }
 const enamel=wingEnamel(k),wings=[];
 for(const side of [-1,1]){
   for(const rear of [0,1]){
     const pivot=k.group(side*.19,rear?-.116:.09,-.148,0,p);
     const g=k.geom(new T.PlaneGeometry(1,1,30,10));
     const pos=g.attributes.position,uv=g.attributes.uv;
     for(let i=0;i<pos.count;i++){
       const u=uv.getX(i),v=uv.getY(i)*2-1;
       const edge=Math.pow(Math.max(0,Math.sin(u*Math.PI)),.47)*(.54+.86*u);
       const scallop=1-.045*Math.cos(10*u*Math.PI)*Math.max(0,-v);
       const rib=rear?-.402*u:.4*u+.064*Math.sin(u*Math.PI);
       const span=rear ? .584 : .809,chord=rear ? .222 : .273;
       pos.setXYZ(i,side*u*span,rib+chord*v*edge*scallop,.049*(1-v*v)*edge);
     }
     g.computeVertexNormals();
     const wing=new T.Mesh(g,enamel);wing.name=rear?'Trailing wing':'Leading wing';pivot.add(wing);
     wings.push({pivot,pos,uv,rest:pos.array.slice(),rear,side});
   }
   for(let j=0;j<3;j++){
     const y=.028-.124*j;
     k.tube(p,[[side*.216,y,.07],[side*.322,y-.051,.195],[side*.26,y-.113,.26]],.021,'#913348',9);
     k.ball(p,side*.258,y-.11,.26,.032,.028,.039,'#fdb355');
   }
 }
 k.batch(p);
 return (t,startle)=>{
   const cycle=t*5.84+.67*Math.sin(t*1.92);
   for(const {pivot,pos,uv,rest,rear,side} of wings){
     const phase=cycle-.86*rear+.067*side;
     pivot.rotation.y=side*(.26+.52*Math.sin(phase)+startle*.44);
     pivot.rotation.z=side*(.106*Math.cos(phase)+startle*.29-.08*rear);
     for(let i=0;i<pos.count;i++){
       const u=uv.getX(i),v=uv.getY(i);
       pos.setZ(i,rest[i*3+2]+.159*u*u*Math.sin(phase+1.76-u*1.3)
         +.06*(1-v)*u*Math.sin(phase*2-u*2.1));
     }
     pos.needsUpdate=true;
     pivot.children[0].geometry.computeVertexNormals();
   }
   for(const eye of lenses)eye.scale.y=1-.85*Math.pow(Math.max(0,Math.cos(t*1.36+2.2)),128)-.12*startle;
   bulb.scale.setScalar(.081+.009*Math.sin(cycle)+.024*startle);
   animal.rotation.x=.265+.048*Math.sin(cycle-.8)+.25*startle;
   animal.rotation.y=.084*Math.sin(1.82*t);
 };
}

function badgeCrab(k,p,shell){
 const {group,ball,line,hoop,sign,box}=k;
 const body=bodyMesh(k,shell),rust='#ba3929',orange='#f57e3d',cream='#ffdc8c',seal='#40172a';
 p.add(body);body.position.y=.022;
 body.traverse(o=>{if(o.isMesh){
   o.material.color.setScalar(.75);
   o.material.emissiveIntensity=1.46;
 }});
 const legs=[],pincers=[],eyes=[];
 for(const side of [-1,1]){
   const eye=group(side*.231,-.022,.455,side*.204,body);
   ball(eye,0,0,.007,.097,.104,.078,'#220e20');
   hoop(eye,0,0,.041,.085,.008,'#ffc264');
   ball(eye,-.031,.033,.078,.022,.026,.015,'!#ffefd4');
   ball(eye,.017,.044,.082,.009,.011,.009,'!#fff7e7');
   k.batch(eye);eyes.push(eye);
 }
 for(const side of [-1,1]){
   for(let i=0;i<4;i++){
     const limb=group(side*(.42-.026*Math.abs(i-1.5)),-.129,.283-i*.198,side*(i-1.5)*.403,p);
     limb.name='Walking leg';
     const joint=group(side*.305,-.099,0,0,limb);
     line(limb,[0,0,0],[side*.305,-.099,0],.067,rust,12,1.166);
     ball(limb,side*.144,-.037,0,.094,.076,.083,orange);
     ball(joint,0,0,0,.087,.096,.092,cream);
     line(joint,[0,0,0],[side*.057,-.292,.061],.067,orange,12,.69);
     line(joint,[side*.057,-.292,.061],[-side*.068,-.442,.146],.05,rust,12,.149);
     for(let j=0;j<3;j++)ball(joint,side*(.047+.017*j),-.062-j*.082,.063,.023,.039,.037,cream);
     k.batch(joint);joint.userData.dynamic=true;
     k.batch(limb);
     legs.push({limb,joint,i,side});
   }
   const arm=group(side*.371,-.163,.167,0,p);
   arm.name='Clearance claw';
   line(arm,[0,0,0],[side*.206,-.18,.202],.086,rust,12,1.09);
   ball(arm,side*.206,-.18,.202,.106,.103,.122,orange);
   line(arm,[side*.206,-.18,.202],[side*.281,.121,.266],.083,cream,10,1.09);
   const hand=group(side*.282,.22,.269,0,arm);
   hand.scale.setScalar(side===-1 ? .866 : 1.066);
   ball(hand,0,0,0,.186,.209,.154,rust);
   ball(hand,0,.06,.037,.162,.186,.14,orange);
   for(let j=0;j<4;j++)ball(hand,side*.127,-.051+j*.04,.111,.025,.026,.023,cream);
   const thumb=group(-side*.049,.092,0,0,hand);
   for(const s of [-1,1]){
     const finger=s===1?hand:thumb;
     const base=s===1 ? .088 : 0;
     const x=s*side;
     k.tube(finger,[[x*.058,base,.013],[x*.116,base+.147,.01],[x*.087,base+.26,.035],[x*.037,base+.307,.076]],.068,rust,10);
     line(finger,[x*.077,base+.237,.048],[x*.009,base+.367,.1],.065,cream,10,.12);
   }
   if(side===1){
     hoop(hand,0,-.164,.036,.126,.02,'#d7ad51',true);
     box(hand,0,-.122,.19,.261,.158,.032,'#ffe3a4');
     sign(hand,0,-.12,.21,.245,.145,'A+',seal,'#fff2bd');
   }
   k.batch(thumb);thumb.userData.dynamic=true;k.batch(hand);hand.userData.dynamic=true;k.batch(arm);
   pincers.push({arm,hand,thumb,side});
 }
 p.rotation.x=.273;
 return (t,alert)=>{
   const hurry=t*4.8;
   for(const eye of eyes)eye.scale.y=1-.76*Math.max(0,Math.cos(t*1.96))**94;
   p.rotation.y=.156*Math.sin(1.46*t);
   body.rotation.z=.037*Math.sin(hurry);
   body.position.y=.023+.019*Math.sin(hurry*2)+alert*.091;
   for(const {limb,joint,i,side} of legs){
     const phase=hurry+i*1.557+side*1.6;
     limb.rotation.z=side*(.24*Math.sin(phase)-.163*alert);
     joint.rotation.x=.24*Math.cos(phase)+.47*alert;
   }
   for(const {arm,hand,thumb,side} of pincers){
     arm.rotation.x=-.218-.22*Math.cos(t*1.62+side)-alert*.41;
     arm.rotation.z=side*(.126*Math.sin(2.18*t)+alert*.557);
     hand.rotation.z=-side*(.255+.166*Math.sin(t*2.6));
     thumb.rotation.z=side*(.23+.292*Math.sin(t*3.51+side)+alert*.351);
   }
 };
}

// Spare Moon's star charts and craters are part of the shell itself.
function spareMoon(k,p){
 const {T,group,ball,hoop}=k;
 const g=k.geom(new T.SphereGeometry(.629,108,72)),pos=g.attributes.position;
 const craters=[];
 for(let i=0;i<71;i++){
   const y=(i+.5)/35.5-1,r=Math.sqrt(1-y*y);
   const point=k.V(r*Math.sin(i*2.39996),y,r*Math.cos(i*2.39996));
   if(point.z<.71)craters.push([point,.071+.126*(.5+.5*Math.cos(7.31*i))]);
 }
 const v=k.V(),rgb=new Float32Array(pos.count*3);
 for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).normalize();
   let h=.629,shade=1;
   for(const [center,r] of craters){
     const dist=center.distanceTo(v)/r;
     if(dist>1.36)continue;
     const edge=Math.exp(-((dist-1)**2)*48);
     h+=r*(edge*.113-.192*Math.max(0,1-dist*dist));
     shade*=1+edge*.235-.48*Math.max(0,1-dist**2);
   }
   const tone=shade*(.815+.107*Math.sin(32*v.y+v.x*18+Math.sin(v.z*8)*4)+.055*Math.sin(v.x*56));
   pos.setXYZ(i,v.x*h,v.y*h,v.z*h);
   rgb.set([tone,tone*.771,tone*.584],i*3);
 }
 g.setAttribute('color',new T.BufferAttribute(rgb,3));
 g.computeVertexNormals();
 const mat=k.mat(new T.MeshStandardMaterial({vertexColors:true,metalness:.19,roughness:.58,emissive:'#503034'}));
 p.add(new T.Mesh(g,mat));
 const orbit=group(0,0,0,0,p),eye=group(0,.069,.536,0,p);
 orbit.name='Spare Moon / orbit';
 hoop(orbit,0,0,0,.836,.023,'!#ffbf54');
 hoop(orbit,0,0,0,.919,.013,'#d49544');
 for(let j=0;j<48;j++){
   const a=j*Math.PI/24,u=.88*Math.sin(a),v=.88*Math.cos(a);
   k.box(orbit,u,v,0,.017,j%6 ? .021 : .086,.021,'!#ffdc89').rotation.z=-a;
 }
 for(const s of [-1,1]){
   const rock=group(s*.871,0,0,0,orbit);
   const size=s>0 ? .151 : .085;
   ball(rock,0,0,0,size,size,size,s>0?'#da6743':'!#a6eeff');
   if(s>0)hoop(rock,0,0,0,.185,.014,'#ffd574').rotation.x=1.095;
 }
 k.batch(orbit);
 ball(eye,0,0,0,.363,.352,.162,'#421c3b');
 hoop(eye,0,0,.052,.366,.045,'#d29248');
 hoop(eye,0,0,.092,.304,.025,'!#fff7b2');
 ball(eye,0,0,.083,.282,.266,.112,'#ffedcd');
 const iris=group(0,0,.18,0,eye);
 ball(iris,0,0,0,.182,.182,.074,'#282038');
 hoop(iris,0,0,.038,.151,.019,'!#f97b54');
 ball(iris,-.061,.077,.07,.038,.039,.018,'!#ffffff');
 ball(iris,.04,.051,.071,.017,.017,.012,'!#ffffff');
 k.batch(iris);iris.userData.dynamic=true;
 k.batch(eye);
 k.tube(p,[[-.078,-.347,.523],[0,-.31,.534],[.078,-.347,.523]],.024,'#402232');
 p.rotation.x=.239;
 return (t,alert)=>{
   orbit.rotation.set(1.16+.55*alert,.4*Math.sin(t*.784),t*.73);
   eye.scale.y=1-.846*Math.max(0,Math.cos(1.641*t))**66;
   iris.position.x=.064*Math.sin(t*1.181);
   iris.position.y=.044*Math.cos(t*1.181);
   mat.color.setRGB(1,.84+alert*.23,.684+alert*.838);
 };
}
