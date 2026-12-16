import * as T from './vendor/three.module.js';
import {districts,districtDoors,edges,levelAt,floorAt} from './district-layout.js?v=ship1';
import {streetKit} from './street-kit.js?v=ship1';
import {streetGames} from './street-games.js?v=ship1';
import {enamelMarket} from './market.js?v=ship1';
import {trashland} from './trashland.js?v=ship1';
import {tidalIslands} from './tidal-islands.js?v=ship1';
import {nightLife} from './night-life.js?v=ship1';
import {gutPunch} from './works.js?v=ship1';

export function buildDistrict({world,games,texture,geometry}) {
  const k=streetKit(world,texture,geometry);
  const {V,group,geom,mat,box,cyl,ball,sign,pool,light,glow,animate,block,roll}=k;
  const doors=districtDoors(games),street=streetGames(k,games);
  const ambient=new T.HemisphereLight('#ffdbf5','#a9808c',1.3);
  const sun=new T.DirectionalLight('#ffca92',2.25);
  sun.castShadow=true;
  const touch=matchMedia('(pointer:coarse)').matches;
  sun.shadow.mapSize.setScalar(touch?1024:2048);
  Object.assign(sun.shadow.camera,{left:-42,right:42,bottom:-38,top:38,near:.1,far:155});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.044;sun.shadow.bias=-.00015;
  sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true;
  world.add(sun,sun.target,ambient);
  const skyColor=new T.Color('#ffc597');
  const sky=new T.Mesh(geom(new T.SphereGeometry(150,40,24)),mat(new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 ray;
    void main(){
      vec3 p=normalize(ray);
      vec3 c=mix(vec3(1.,.63,.33),vec3(.93,.32,.33),smoothstep(-.07,.19,p.y));
      c=mix(c,vec3(.29,.23,.51),smoothstep(.11,.52,p.y));
      c=mix(c,vec3(.055,.11,.25),smoothstep(.42,.97,p.y));
      float d=distance(p,normalize(vec3(-.46,.24,-1.)));
      c+=vec3(.91,.55,.24)*exp(-d*5.);
      c=mix(c,vec3(1.,.95,.77),1.-smoothstep(.086,.088,d));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
  })));
  sky.renderOrder=-10;world.add(sky);

  // Textured, inclined decks. Surface and collision interpolate the same ends.
  for(const c of districts) {
    const x=(c.x0+c.x1)/2,z=(c.z0+c.z1)/2,y=(c.north+c.south)/2;
    const w=c.x1-c.x0,d=c.z1-c.z0,h=c.south-c.north,len=Math.hypot(h,d);
    const low=['gut','drop','deep'].includes(c.style),wood=c.style==='dock';
    const base=group(x,y,z);base.rotation.x=-Math.atan2(h,d);
    const tile=texture('./art/'+(wood?'replast':low?'cast-charcoal':c.style==='yard'?'landfill/concrete':'terrazzo')+'.webp');
    const g=geom(new T.PlaneGeometry(w,len));
    const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(1,Math.round(w/3.3)),uv.getY(i)*Math.max(1,Math.round(len/3.3)));
    const floor=new T.Mesh(g,mat(new T.MeshStandardMaterial({color:low?'#7da9c2':c.style==='yard'?'#d7cab1':wood?'#e3c6a4':'#c6bbdc',
      map:tile,bumpMap:tile,bumpScale:.012,roughness:low?.24:.4,metalness:.19})));
    floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;base.add(floor);
    box(base,0,-.23,0,w,.42,len,low?'#232036':'#46354b');
    if(wood){
      for(let i=-len/2+.55;i<len/2;i+=2.5)
        box(base,0,-.33,i,w+.09,.32,.28,'#476655');
    }else if(low){
      for(let i=-w/2+1.5;i<w/2;i+=1.5)box(base,i,.002,0,.017,.004,len,'#3a3244');
      for(let i=-len/2+1.5;i<len/2;i+=1.5)box(base,0,.002,i,w,.004,.018,'#383442');
    }
    if(h){
      for(const s of [-1,1])for(const off of [.27,.42])
        box(base,s*(w/2-off),.012,0,.066,.017,len,low?'!#4dfdda':'!#ffc858');
      for(let i=-len/2+1;i<len/2;i+=3)for(const s of [-1,1])
        box(base,.31*s,.017,i,.73,.012,.095,low?'!#7de8bd':'!#ffe692').rotation.y=s*(low?.49:-.49);
    }
    if(low){
      box(base,0,h?5.4:9.6,0,w,.35,len+1,'~#382034');
      if(h)for(let i=-len/2;i<len/2;i+=2){
        box(base,0,4.34,i,w,.43,.46,'#663449');
        box(base,0,4.1,i,2.3,.043,.12,'!#65fdde');
      }
    }
    for(const [side,a,b] of edges(c)){
      const X=side[0]==='x',edge=c[side],half=(a+b)/2;
      const angle=X?(side[1]==='0'?Math.PI/2:-Math.PI/2):side[1]==='0'?0:Math.PI;
      const ex=X?edge:half,ez=X?half:edge;
      const p=group(ex,levelAt(c,ez),ez,angle);
      const sl=X?-Math.sin(angle)*h/d:0;
      p.rotation.order='YXZ';p.rotation.z=Math.atan(sl);
      const L=(b-a)*Math.hypot(1,sl);
      if(low || c.style==='city'|| c.style==='rise'){
        const tall=low?(h?6:10):c.style==='rise'?2.7:6.6;
        box(p,0,tall/2-.15,-.24,L+.15,tall+.38,.48,low?'~#663145':c.style==='rise'?'~#ab7260':'~#50405c');
        if(L>1.6){
          const ny=Math.max(1,Math.round(tall/3.6));
          k.skin(p,0,tall*.5,.012,L,tall,low?'septum':'grille',Math.max(1,Math.round(L/3.55)),ny,low?'#97697e':'#d4d1df');
        }
        box(p,0,.15,.04,L,.26,.13,'#241f35');
        box(p,0,tall-.2,.02,L,.096,.08,low?'!#ec7f96':'!#ff9b5a');
        for(let i=-L/2+.4;i<L/2;i+=3.3){
          box(p,i,tall*.51,.04,.16,tall,.16,low?'#533348':'#262943');
          box(p,i,2,.13,.053,2.65,.03,low?'!#7fefc7':'!#ffad67');
        }
      }else if(c.id==='slip'&&X){
        box(p,0,.049,0,L,.157,.217,'#69513a');
        for(let i=-L/2+.16;i<L/2;i+=.42)box(p,i,.133,0,.255,.026,.187,'#ffac52');
      }else{
        for(let i=-L/2+.18;i<L/2;i+=2.45){
          if(c.id==='print'&&ex+Math.cos(angle)*i<-28.6&&ez===-42)continue;
          cyl(p,i,.025,0,.099,1.68,'#614a43',9);cyl(p,i,.88,0,.11,.078,'!#ffbf64',9);
        }
        if(!(c.id==='print'&&ez===-42&&ex<-28)){
          for(let j of [.38,.74])box(p,0,j,0,L,.055,.069,'#734e34');
        }
      }
    }
  }
  for(const d of doors) {
    d.point=V(d.x,d.y+1.42,d.z);
    const p=group(d.x,d.y,d.z,d.yaw), home=d.id==='home',wharf=d.game?.id==='landfill';
    const accent=home?'#ffe394':wharf?'#ffad54':'#61ffd6';
    box(p,0,1.7,.16,3.8,3.55,.35,'#101725');
    for(let j=0;j<2;j++)box(p,j*1.4-.7,1.42,.38,1.37,2.79,.09,'~#463b4e');
    for(const a of [-1,1]) {
      box(p,a*1.5,1.46,.45,.14,2.92,.23,'!'+accent);
      box(p,a*.16,1.3,.456,.068,.64,.09,'#f7b867');
      box(p,a*.72,2.13,.454,1.12,.44,.05,'#0a121b');
      for(let i=0;i<4;i++)box(p,a*.72,1.97+.092*i,.49,1.08,.026,.02,'#637282');
    }
    sign(p,0,3.28,.48,3.64,.86,home?'ZANG   /   604':d.game.title.toUpperCase(),'#221e38',accent,
      home?'PRIVATE RESIDENCE':wharf?'COASTAL SORTING WORKS':d.game.id==='zonk'?'24 HOUR CALL CENTRE':'FRESHWATER OBSERVATORY');
    light(d.x-d.nx*1.5,d.y+3,d.z-d.nz*1.5,accent,12);
  }
  function neighbor(x,z,yaw,name,text,color,ears=true){
    const y=floorAt(x,z),p=group(x,y,z,yaw);
    street.resident(x,y+1.18,z,name,text);block(x,z,.78,.68);pool(p,0,0,0,1.88,1.2);
    for(const s of [-1,1]){
      ball(p,s*.185,.15,.06,.165,.15,.23,'#242035');
      ball(p,s*.348,.55,.045,.115,.19,.128,color).rotation.z=s*.37;
    }
    ball(p,0,.54,0,.35,.43,.32,color);
    ball(p,0,.54,.12,.286,.358,.24,'#f5ddab');
    const head=group(0,1.1,0,0,p);
    ball(head,0,0,0,.52,.402,.43,color);
    for(const s of [-1,1]){
      if(ears)ball(head,s*.266,.404,0,.119,.29,.11,color).rotation.z=-s*.32;
      else ball(head,s*.284,.228,.16,.192,.215,.2,color);
      ball(head,s*.21,.048,.345,.113,.126,.088,'#1b1625');
      ball(head,s*.21+.022,.097,.41,.032,.033,.03,'!#fff2ce');
    }
    ball(head,0,-.076,.425,.067,.039,.028,'#432036');
    cyl(head,0,-.38,0,.35,.103,'#ffcc53');
    animate(head,t=>{head.position.y=1.11+.035*Math.sin(2.8*t+x);head.rotation.y=.32*Math.sin(1.2*t+z)},22);
  }
  // The machines advertise local services, including solitude by the can.
  for(const [i,name,text] of [
    [0,'FIZZ','The can is yours. The deposit belongs to whoever finds it in Trashland.'],
    [1,'MISO','You are the fastest soup buyer on this block for the third night running.'],
    [2,'QUIET','Six minutes of silence. Your neighbours will hear a short advertisement.']
  ])street.resident(12+i*1.82,1.33,-5.44,name,text,'Sample ');
  enamelMarket(k,neighbor);
  trashland(k,neighbor,street);
  gutPunch(k,neighbor,street);
  nightLife(k,neighbor,street);
  tidalIslands(k,neighbor,street);
  k.batch();
  let lastHint,shadowZone;
  const dusk=new T.Color('#ba8293'),haze=new T.Color('#f5be91'),dark=new T.Color('#112a37');
  const tint=new T.Color('#ffebfa'),cold=new T.Color('#8bc8d1');
  function atmosphere(c,camera,fog){
    const {y,z}=camera.position;
    const deep=T.MathUtils.smoothstep(1.62-y,0,7),out=T.MathUtils.smoothstep(y,1.62,5.1);
    fog.color.copy(dusk).lerp(haze,out).lerp(dark,deep);
    fog.near=7+out*7-deep*2;fog.far=57+out*28-deep*18;
    skyColor.copy(fog.color);
    sky.visible=deep<.94;sky.position.copy(camera.position);
    sun.intensity=2.05+1.15*out-deep*1.87;
    ambient.intensity=1.61+.1*out-.07*deep;
    ambient.color.copy(tint).lerp(cold,deep);
    const cx=Math.round(camera.position.x/33)*33,cz=Math.round(z/30)*30,zone=cx+'/'+cz;
    if(zone!==shadowZone){
      shadowZone=zone;sun.target.position.set(cx,y-1.62,cz);sun.position.set(cx-32,48,cz-23);
      sun.shadow.needsUpdate=true;
    }
  }
  function tickStreet(time,dt,camera,reduced,notify){
    k.tick(reduced?0:time,camera);
    street.tick(dt,camera,notify);
    const hint=street.status();
    if(hint!==lastHint){notify(hint,null,true);lastHint=hint}
  }
  return {doors,street,blocks:k.blocks,lights:k.lights,ambient,sun,skyColor,atmosphere,tickStreet,
    disposeStreet(){k.dispose();sun.shadow.dispose()}};
}
