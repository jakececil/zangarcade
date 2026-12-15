import * as T from './vendor/three.module.js';

// Static parts share a vertex-colour batch per 20m sector. Keep emissive
// signs and moving parts separate so they can be updated without a rebuild.
export function streetKit(world, texture, geometry) {
  let seed=82;
  const roll=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const materials=new Set(), maps=new Set(), shapes=new Map(), lights=[], animations=[], blocks=[];
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  function mat(m){materials.add(m);return m}
  function geom(g){geometry.add(g);return g}
  function shape(id,fn){if(!shapes.has(id))shapes.set(id,geom(fn()));return shapes.get(id)}
  const unit=shape('box',()=>new T.BoxGeometry());
  const ballGeo=shape('ball',()=>new T.SphereGeometry(1,12,8));
  const facet=shape('facet',()=>new T.IcosahedronGeometry(1,0));
  const plate=shape('plane',()=>new T.PlaneGeometry());
  const stone=mat(new T.MeshStandardMaterial({vertexColors:true,roughness:.84,metalness:.08}));
  const enamel=mat(new T.MeshStandardMaterial({vertexColors:true,map:texture('./art/guts-enamel.webp'),roughness:.54,metalness:.16}));
  const lamp=mat(new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}));
  const ink=new Map();
  const root=new T.Group();
  world.add(root);
  function group(x=0,y=0,z=0,yaw=0,parent=root) {
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;parent.add(g);return g;
  }
  function paint(c){
    if(typeof c!=='string')return c;
    if(!ink.has(c)){
      const m=mat(c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1),toneMapped:false}):
        new T.MeshStandardMaterial({color:c.replace(/^~/,''),roughness:.62,metalness:.12}));
      m.userData.batch=c[0]==='!'?lamp:c[0]==='~'?enamel:stone;
      ink.set(c,m);
    }
    return ink.get(c);
  }
  function part(p,g,x,y,z,w,h,d,c){
    const m=new T.Mesh(g,paint(c));m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m;
  }
  const box=(p,x,y,z,w,h,d,c)=>part(p,unit,x,y,z,w,h,d,c);
  const ball=(p,x,y,z,w,h,d,c)=>part(p,ballGeo,x,y,z,w,h,d,c);
  const rock=(p,x,y,z,w,h,d,c)=>part(p,facet,x,y,z,w,h,d,c);
  function cyl(p,x,y,z,r,h,c,n=16,taper=1) {
    return part(p,shape('c'+n+':'+taper,()=>new T.CylinderGeometry(taper,1,1,n)),x,y,z,r,h,r,c);
  }
  function hoop(p,x,y,z,r,t,c,horizontal=false) {
    const ratio=+(t/r).toFixed(3);
    const m=part(p,shape('r'+ratio,()=>new T.TorusGeometry(1,ratio,6,32)),x,y,z,r,r,r,c);
    if(horizontal)m.rotation.x=Math.PI/2;
    return m;
  }
  function line(p,a,b,r,c,n=8,taper=1) {
    const start=V(...a),end=V(...b),mid=start.clone().lerp(end,.5);
    const m=cyl(p,mid.x,mid.y,mid.z,r,start.distanceTo(end),c,n,taper);
    m.quaternion.setFromUnitVectors(V(0,1,0),end.sub(start).normalize());return m;
  }
  function tube(p,points,r,c,segments=22) {
    const path=new T.CatmullRomCurve3(points.map(a=>V(...a)));
    return part(p,geom(new T.TubeGeometry(path,segments,r,7,false)),0,0,0,1,1,1,c);
  }
  function canvasMap(w,h,draw) {
    const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
    draw(sheet.getContext('2d'),w,h);
    const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    maps.add(map);return map;
  }
  const prints=new Map();
  function picture(p,x,y,z,w,h,path,yaw=0) {
    if(!prints.has(path))prints.set(path,mat(new T.MeshBasicMaterial({map:texture(path),toneMapped:false})));
    const m=part(p,plate,x,y,z,w,h,1,prints.get(path));m.rotation.y=yaw;return m;
  }
  const labels=new Map();
  function sign(p,x,y,z,w,h,title,bg='#14212e',fg='#ffe9a7',sub='',yaw=0) {
    const ratio=Math.max(.6,Math.min(12,w/h)),key=[ratio,title,bg,fg,sub].join('|');
    if(!labels.has(key)) {
      const W=w>3?768:384,H=Math.round(W/ratio);
      const map=canvasMap(W,H,(ctx,a,b)=>{
        ctx.fillStyle=bg;ctx.fillRect(0,0,a,b);
        ctx.strokeStyle=fg;ctx.lineWidth=b*.022;
        ctx.strokeRect(b*.066,b*.066,a-b*.132,b*.868);
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=fg;ctx.font='900 '+b*(sub?.52:.70)+'px "Arial Black", Arial';
        ctx.fillText(title,a/2,b*(sub?.393:.54),a-b*.27);
        if(sub){
          ctx.font='bold '+b*.18+'px Consolas, monospace';
          ctx.fillText(sub,a/2,b*.785,a-b*.26);
        }
      });
      labels.set(key,mat(new T.MeshBasicMaterial({map,toneMapped:false})));
    }
    const m=part(p,plate,x,y,z,w,h,1,labels.get(key));m.rotation.y=yaw;return m;
  }
  const radial=canvasMap(128,128,ctx=>{
    const fade=ctx.createRadialGradient(64,64,0,64,64,64);
    for(const [n,a] of [[0,1],[.22,.7],[.58,.22],[1,0]])fade.addColorStop(n,'rgba(255,255,255,'+a+')');
    ctx.fillStyle=fade;ctx.fillRect(0,0,128,128);
  });
  const fades=new Map();
  function pool(p,x,y,z,w,d,c='#100a20',power=.68,halo=false) {
    const key=c+power+halo;
    if(!fades.has(key))fades.set(key,mat(new T.MeshBasicMaterial({map:radial,color:c,transparent:true,
      blending:halo?T.AdditiveBlending:T.NormalBlending,opacity:power,depthWrite:false, toneMapped:false})));
    const m=part(p,plate,x,y+.013,z,w,d,1,fades.get(key));m.rotation.x=-Math.PI/2;return m;
  }
  function glow(p,x,y,z,c,size=1) {
    const key='s'+c;
    if(!fades.has(key))fades.set(key,mat(new T.SpriteMaterial({map:radial,color:c,opacity:.44,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})));
    const m=new T.Sprite(fades.get(key));m.position.set(x,y,z);m.scale.setScalar(size);p.add(m);return m;
  }
  function light(x,y,z,c,power=12,distance=7){
    const l=new T.PointLight(c,power,distance,2);l.position.set(x,y,z);l.visible=false;
    world.add(l);lights.push(l);return l;
  }
  function animate(o,f,range=38) {o.userData.dynamic=true;animations.push({o,f,range});return o}
  function block(x,z,w,d){blocks.push([x,z,w/2,d/2])}
  function batch(){
    root.updateMatrixWorld(true);
    const batches=new Map(),remove=[];
    const pos=V(),normal=V(),matrix=new T.Matrix3();
    function collect(m) {
      if(m.userData.dynamic)return;
      if(!m.isMesh || !m.material.userData.batch) {for(const child of m.children)collect(child);return}
      const surface=m.material.userData.batch;
      pos.setFromMatrixPosition(m.matrixWorld);
      const id=[Math.floor(pos.x/20),Math.floor(pos.z/20),surface.id].join('/');
      if(!batches.has(id))batches.set(id,{surface,p:[],n:[],uv:[],rgb:[],indices:[]});
      const {p,n,uv,rgb,indices}=batches.get(id);
      const g=m.geometry, a=g.attributes, base=p.length/3, color=m.material.color;
      matrix.getNormalMatrix(m.matrixWorld);
      for(let i=0;i<a.position.count;i++){
        pos.fromBufferAttribute(a.position,i).applyMatrix4(m.matrixWorld);
        normal.fromBufferAttribute(a.normal,i).applyNormalMatrix(matrix);
        p.push(pos.x,pos.y,pos.z);n.push(normal.x,normal.y,normal.z);
        uv.push(a.uv.getX(i),a.uv.getY(i));
        const ao=surface===lamp?1:.83+.17*a.uv.getY(i);
        rgb.push(color.r*ao,color.g*ao,color.b*ao);
      }
      if(g.index)for(const v of g.index.array)indices.push(base+v);
      else for(let i=0;i<a.position.count;i++)indices.push(base+i);
      remove.push(m);
    }
    collect(root);
    for(const m of remove)m.removeFromParent();
    for(const {surface,p,n,uv,rgb,indices} of batches.values()){
      const g=geom(new T.BufferGeometry());
      for(const [name,data,width] of [['position',p,3],['normal',n,3],['uv',uv,2],['color',rgb,3]])
        g.setAttribute(name,new T.Float32BufferAttribute(data,width));
      g.setIndex(indices);
      const mesh=new T.Mesh(g,surface);mesh.castShadow=mesh.receiveShadow=surface!==lamp;
      root.add(mesh);
    }
    for(const a of animations)a.origin=a.o.getWorldPosition(V());
  }
  function tick(t,camera){
    for(const a of animations){
      a.o.visible=camera.position.distanceToSquared(a.origin)<a.range*a.range;
      if(a.o.visible)a.f(t,a.o);
    }
  }
  function dispose(){for(const m of materials)m.dispose();for(const m of maps)m.dispose()}
  return {T,V,world,texture,root,roll,materials,mat,geom,group,box,ball,rock,part,cyl,hoop,line,tube,
    canvasMap,picture,sign,pool,glow,light,lights,animate,block,blocks,batch,tick,dispose};
}
