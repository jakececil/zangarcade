// A tidal commons built out of things that no longer have a warranty.
export function trashland(k,neighbor){
 const {T,V,group,box,ball,rock,cyl,hoop,tube,line,pool,sign,picture,mat,geom,glow,block,light,animate,roll}=k;
 const P=Math.PI, gold='#ffc451', moss='#6c9c52', rust='#a44f32', green='#215759', dark='#313440', ivory='#ffdeb0';
 const r=group(0,3.5,0);
 const water=new T.Mesh(geom(new T.PlaneGeometry(180,89)),mat(new T.ShaderMaterial({
   uniforms:{t:{value:0}},vertexShader:`varying vec3 point;
   void main(){vec4 w=modelMatrix*vec4(position,1.);point=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`uniform float t;varying vec3 point;
   void main(){
     vec2 p=point.xz;vec3 v=normalize(cameraPosition-point);
     float a=sin(p.x*2.3+sin(p.y*2.8+t)+t*.7);
     float b=sin(p.y*5.3+1.1*a-t*1.2)+.52*cos(10.*p.y+a+t);
     vec3 n=normalize(vec3(a*.076,1.,b*.12));
     float f=pow(1.-abs(dot(v,n)),3.);
     vec3 col=mix(vec3(.025,.144,.142),vec3(.43,.44,.31),f);
     col+=vec3(.28,.33,.21)*smoothstep(1.33,1.49,b)*(.5+.5*a);
     vec3 refl=reflect(-v,n);col+=vec3(1.,.59,.23)*pow(max(dot(refl,normalize(vec3(-.46,.24,-1.))),0.),32.);
     col=mix(col,vec3(.88,.54,.33),smoothstep(19.,80.,distance(point,cameraPosition)));
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
   }`
 })));
 water.rotation.x=-P/2;water.position.set(0,-.84,-74);r.add(water);
 animate(water,t=>water.material.uniforms.t.value=t,125);
 for(let i=0;i<5;i++){
   const a=i*2*P/5;
   const wall=group(Math.sin(a)*100,0,-50+Math.cos(a)*100,P+a,r);
   if(i!==0){
     const horizon=picture(wall,0,6,0,148,36,'./art/district-trashland.webp');
     horizon.material.transparent=true;
     horizon.material.depthWrite=false;
     horizon.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= 1. - smoothstep(.44,.76,vMapUv.y);')};
   }
 }
 // The printed houses have visible extrusion courses, old washer door windows
 // and bottle-cap roofs. One press is still making somebody's upper floor.
 function pod(x,z,y,heading,color,n=1){
   const p=group(x,y,z,heading,r);
   if(y===0){block(x,z,4.66,4.66);pool(p,0,0,0,7.4,6.7)}
   if(y>0){
     cyl(p,0,-.11,0,2.31,.32,'#603d39',24);
     for(const a of [-1,1])for(const b of [-1,1])cyl(p,1.39*a,-.43,1.39*b,.12,1.17,rust);
   }
   cyl(p,0,1.61,0,2.18,3.16,color,24,.9);
   for(let i=0;i<13;i++)cyl(p,0,.18+i*.24,0,2.26-i*.018,.134,color,24);
   cyl(p,0,3.24,0,2.47,.31,green,24);
   cyl(p,0,3.68,0,2.39,.69,color,24,.35);
   cyl(p,0,4.02,0,.71,.19,rust,16);
   for(let j=-1;j<=1;j++){
     const q=group(0,0,0,j*1.14,p);
     cyl(q,0,1.7,2.13,.695,.17,dark,24).rotation.x=P/2;
     hoop(q,0,1.7,2.24,.648,.085,ivory);
     cyl(q,0,1.7,2.248,.549,.03,'!#ffa947',24).rotation.x=P/2;
     for(const s of [-1,1])box(q,s*.15,1.7,2.28,.059,1.15,.05,green);
   }
   sign(p,0,.62,2.33,1.34,.36,'PET / '+String(n).padStart(2,'0'),ivory,green);
   tube(p,[[-1.68,0,1.47],[-1.68,3.3,1.29],[-1.68,4.8,.8],[-1.31,4.87,.62]],.12,rust);
   for(const j of [-1,1])line(p,[1.58+j*.19,.09,1.66],[1.58+j*.19,3.14,1.66],.043,green);
   for(let i=0;i<6;i++)box(p,1.58,.34+i*.51,1.63,.56,.092,.25,green);
 }
 for(const [i,x] of [-28,-13,1,12,29].entries()){
   pod(x,-33.08,0,P,[rust,'#56b4a2','#efa555','#ea8861','#82b4aa'][i],i+1);
   if(i%2===0)pod(x,-33.08,4,P-.5,'#e1a86b',i+7);
 }
 pod(9,-40,0,.8,'#64a998',17);
 for(let i=0;i<16;i++){
   const x=-47+i*6.3;
   if(i%3===0)pod(x,-100-roll()*5,-1,roll(),i%2?rust:gold,i+16);
   for(let j=0;j<3;j++)rock(r,x+roll()*4,-1.2,-103-roll()*7,8,1.4+roll()*6,7,j%2?'#6c6662':'#7c7850');
 }
 for(let i=0;i<22;i++){
   const x=-32+i*3,z=-29.91;
   if(Math.abs(Math.abs(x)-18)<4)continue;
   box(r,x,1.24,z,2.88,2.5,.38,'~'+[rust,green,ivory][i%3]);
   for(let j=0;j<7;j++)box(r,x-1.27+j*.41,1.26,z-.23,.073,2.47,.14,'#835c48');
 }
 for(const s of [-1,1]){
   sign(r,18*s,3.28,-30.18,6.8,1,'↓  ENAMEL MARKET',dark,ivory,'ZANG   /   LAST TRAIN NEVER',P);
   sign(r,18*s,3.38,-30.55,6.8,1.19,'TRASHLAND',green,ivory,s<0?'←   SORTING WORKS    /    QUAY':'WETLANDS    /    PIT LANE   →');
   for(const a of [-1,1])cyl(r,s*18+a*3.23,1.86,-30.35,.098,4.04,rust);
 }
 // The coastal compactor has a feed crane, press housing and stockpiled bales.
 const crane=group(-31,0,-46,0,r);
 for(let j=0;j<2;j++){
   for(const side of [-1,1])line(crane,[side*1.26,-1,j*2],[side*.56,9,j*2],.16,rust);
   for(let i=0;i<5;i++)line(crane,[(-1)**i,1.8*i,j*2],[(-1)**(i+1),1.8*i+1.8,j*2],.087,gold);
 }
 box(crane,0,9,1,3,1.93,3,'~#efa646');box(crane,0,9.2,2.52,2.58,1,.11,dark);
 box(crane,4,10,1,16,.36,.57,rust);
 line(crane,[0,13,1],[12,10,1],.055,dark);line(crane,[0,13,1],[-4,10,1],.055,dark);
 cyl(crane,0,11,1,.17,4,rust);cyl(crane,11.5,7.2,1,.04,5.6,dark);
 const bales=mat(new T.MeshStandardMaterial({map:k.texture('./art/landfill/bale.webp'),color:'#eab993'}));
 bales.map.colorSpace=T.SRGBColorSpace;
 box(crane,11.52,3.72,1,1.77,1.52,1.6,bales);
 for(let i=0;i<19;i++)box(r,-39+roll(),.69+1.38*Math.floor(i/7),-40-i%7*1.54,1.8,1.37,1.5,bales);
 for(let i=0;i<12;i++){
   const x=-18+.41*i;
   cyl(r,x,1.47,-40.85,.26,3.15,i%3?rust:green,10);
   if(i%2)hoop(r,x,2,-40.51,.44,.103,dark);
 }
 for(let i=0;i<9;i++){
   const x=-10.2+i*.85,h=2.4+Math.sin(i*.91)*1.62;
   cyl(r,x,h/2,-41.58,.23,h,i%2?gold:green);
   cyl(r,x,h,-41.58,.27,.12,ivory);
   cyl(r,x,h+.063,-41.58,.185,.04,dark);
   block(x,-41.58,.48,.48);
 }
 function tree(x,z,h){
   const p=group(x,-1,z,roll()*P,r);
   for(let j=0;j<5;j++){
     const a=j*1.26,dx=Math.cos(a),dz=Math.sin(a);
     tube(p,[[dx*1.63,0,dz*1.63],[dx*.29,1.65,dz*.32],[-.12,h*.6,0],[dx*1.72,h*.89,dz*1.78]],.16+roll()*.15,'#514237',10);
     for(let i=0;i<4;i++)rock(p,dx*1.89+roll(),h*.91+roll()*1.47,dz*1.89,2.36,1.53,2.36,['#3d6461','#4c774a','#95ae45','#789643'][i]);
     line(p,[dx*2.52,h*.85,dz*2.45],[dx*2.52,h*.47-roll(),dz*2.45],.068,'#78914e');
   }
 }
 for(const [x,z] of [[-15,-49],[-8,-54],[5,-52],[15,-44],[12,-64],[19,-69],[35,-52],[33,-46],[-36,-55],[-18,-65],[-5,-72],[3,-74],[26,-73],[-19,-53],[8,-44],[39,-66],[-17,-72],[-36,-69]])tree(x,z,5+roll()*6);
 for(let i=0;i<245;i++){
   const x=roll()*74-37,z=-44-roll()*30;
   const p=group(x,-.828,z,roll()*P,r);
   cyl(p,0,0,0,.32+roll()*.59,.058,moss,9);
   if(i%3===0)for(let j=0;j<6;j++)rock(p,.16*Math.sin(j),.155,.16*Math.cos(j),.135,.225,.138,j%2?'#ffb5a0':'#ff7b8c').rotation.z=Math.sin(j)*.6;
 }
 for(let i=0;i<156;i++){
   const x=roll()*72-36,z=-43-roll()*28;
   if((x>-6&&x<10&&z<-54&&z>-68)||(x>18&&x<33&&z<-51&&z>-66)||(x<-19&&x>-33&&z<-56&&z>-67)||Math.abs(z+60)<2.5||Math.abs(z+48)<2.8||(z<-61&&x>-15&&x<-6)||(x>30&&z<-54&&z>-64)||Math.abs(x+2)<3||Math.abs(Math.abs(x)-27)<3.9)continue;
   for(let j=0;j<13;j++){
     const dx=x+roll()*1.68,dz=z+roll(),h=roll()*1.8+.43;
     line(r,[dx,-.97,dz],[dx+roll()*.39,h-.85,dz],.097,j%2?moss:'#baba5c',5,.02);
   }
 }
 for(const [x,z] of [[-2,-43],[27,-44],[-27,-54],[6,-60],[17,-58]]){
   for(const a of [-1,1])cyl(r,x+a*1.88,1.8,z,.112,4.18,rust);
   for(let j=0;j<7;j++){
     const y=3.15+.055*(j-3)**2;
     ball(r,x-1.83+j*.61,y,z,.135,.22,.135,'!#ffe38a');
     if(j%2)glow(r,x-1.83+j*.61,y,z,gold,1.3);
   }
   tube(r,[[x-1.89,3.84,z],[x,3.36,z],[x+1.89,3.84,z]],.035,dark);light(x,3.19,z,gold,13);
 }
 sign(r,-2,2.67,-43,3.68,.57,'↑   GONGFROG',green,ivory);
 sign(r,27,2.72,-44,3.68,.58,'↑   SWAMP ROCKET',rust,ivory);
 sign(r,-27,2.74,-54,3.55,.56,'SCRAPLIGHT QUAY',green,ivory);
 // Lighthouse built from cut chemical tanks.
 for(let j=0;j<7;j++)cyl(r,-29,1.25+j*2.31,-68,2.91-j*.21,2.31,j%2?ivory:rust,18,.93);
 cyl(r,-29,16.25,-68,2.15,.36,dark);cyl(r,-29,17.26,-68,1.27,1.85,'!#ffe188');
 cyl(r,-29,18.8,-68,1.8,1.54,green,18,.1);
 const beacon=group(-29,17.3,-68,0,r);
 const beam=mat(new T.MeshBasicMaterial({color:'#ffe5a6',transparent:true,opacity:.14,depthWrite:false}));
 line(beacon,[0,0,0],[28,-7,0],.62,beam,14,5);animate(beacon,t=>{
   const age=k.shot('lighthouse-keeper');
   beacon.rotation.y=t*.69+Math.min(1,age)*P;
   beam.opacity=.14+.31*Math.max(0,1-age);
 },86);
 // A frog shrine made from a salvaged pressure dome, headlamps and a cymbal.
 const shrine=group(2,0,-67,0,r);
 for(const s of [-1,1]){
   cyl(shrine,s*3.62,3.12,0,.31,6.68,rust);
   for(let j=0;j<3;j++)cyl(shrine,s*3.62,.4+2.5*j,0,.37,.19,gold);
   ball(shrine,s*1.78,1.34,0,1.12,1.34,1.41,moss);
 }
 for(let j=0;j<3;j++)tube(shrine,[[-5.45+j*.47,6.68+.45*j,0],[-3.1,6.11+.45*j,0],[0,6+.45*j,0],[3.1,6.11+.45*j,0],[5.45-j*.47,6.68+.45*j,0]],.24,j===1?gold:green);
 ball(shrine,0,3.81,0,2.32,1.36,1.31,moss);
 for(const s of [-1,1]){
   ball(shrine,s*.38,4.07,1.271,.093,.065,.054,green);
   for(let i=0;i<3;i++){
     const dx=1.53+i*.23;
     line(shrine,[s*1.72,1.06,1],[s*dx,.58,1.77],.135,moss);
     ball(shrine,s*dx,.58,1.77,.183,.148,.161,gold);
     ball(shrine,s*(1.22+i*.19),4.12+i*.084,1.1-i*.12,.079,.061,.058,ivory);
   }
   // Bell ropes anchored in the reclaimed pagoda roof.
   for(let i=0;i<3;i++){
     const dx=s*(2.46+.61*i),y=4.25+.4*i;
     cyl(shrine,dx,(y+6.45)/2,0,.031,6.45-y,rust);
     cyl(shrine,dx,y,0,.28,.44,gold,12,.5);
     ball(shrine,dx,y-.24,0,.072,.082,.072,rust);
   }
 }
 for(let i=0;i<25;i++){
   const a=i*2*P/25;
   ball(shrine,1.25*Math.sin(a),2.1+1.25*Math.cos(a),1.435,.055,.055,.079,gold);
 }
 for(const s of [-1,1]){
   ball(shrine,s*1.31,4.87,.21,.74,.84,.79,moss);
   ball(shrine,s*1.31,4.93,.65,.53,.58,.52,'!#ffc64b');
   ball(shrine,s*1.31,4.96,1.075,.31,.34,.13,dark);
   ball(shrine,s*1.22,5.09,1.19,.096,.095,.046,'!#fffada');
 }
 tube(shrine,[[-1.44,3.85,1.09],[0,3.49,1.38],[1.44,3.85,1.09]],.089,dark);
 cyl(shrine,0,2.1,1.26,1.48,.23,'#bc7331',36).rotation.x=P/2;
 for(const q of [.5,1.14,1.39])hoop(shrine,0,2.1,1.44,q,.067,gold);
 ball(shrine,0,2.1,1.47,.46,.46,.24,gold);light(2,5.3,-64.1,gold,31,9);
 for(let i=0;i<3;i++){
   const hull=group(20+i*5.1,0,-68-i%2,-.35+i*.29,r);
   ball(hull,0,0,0,1.02,.63,2.69,[gold,rust,green][i]);
   ball(hull,0,.32,0,.81,.34,1.72,dark);
   for(const s of [-1,1]){
     line(hull,[s*.78,.52,-1.34],[s*.78,.52,-2.7],.19,'#84533c');
     hoop(hull,s*.78,.52,-2.7,.23,.073,ivory);
   }
   box(hull,0,.72,-.02,.82,.58,.37,ivory).rotation.x=-.25;
   animate(hull,t=>{hull.position.y=-.52+.064*Math.sin(t*2+i);hull.rotation.z=.059*Math.sin(t+i)});
 }
 for(const a of [-1,1])cyl(r,25+a*5,2.46,-64.75,.11,5.16,rust);
 sign(r,25,4.26,-64.74,10.28,1.22,'S W A M P    R O C K E T',gold,dark,'SCRAP CLASS     /     NO FACTORY HULLS');
 for(let j=0;j<16;j++)box(r,20.5+j*.61,3.42,-64.76,.61,.37,.045,j%2?dark:ivory);
 neighbor(4.28,-61.93,-.7,'Bell','The fastest route up the ramp is to do absolutely nothing. That’s why they call it Express.',moss,false);
 neighbor(30.5,-56,-1,'Skiff','My first boat was a hotel bathtub. It still fills from the bottom.','#eda442',false);
 neighbor(-16,-38,.2,'Nib','One fridge door buys a month here. Two, if the magnet still works.','#cc684c');
}
