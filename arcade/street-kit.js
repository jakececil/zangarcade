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
  const finishes=new Map();
  // Material modules retain metre-scaled UVs when merged into the street.
  function skin(p,x,y,z,w,h,key,u=1,v=1,tint='#ffffff',yaw=0){
    if(!finishes.has(key)){
      const map=texture('./art/'+key+'.webp');
      finishes.set(key,mat(new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.036,roughness:.49,metalness:.23,vertexColors:true})));
    }
    const color=paint(tint);
    const m=part(p,plate,x,y,z,w,h,1,color);
    m.rotation.y=yaw;m.userData.skin=finishes.get(key);m.userData.tile=[u,v];return m;
  }
  const ink=new Map(), culled=[];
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
  function batch(target=root){
    target.updateWorldMatrix(true,true);
    const local=target!==root;
    const inverse=new T.Matrix4().copy(target.matrixWorld).invert(), transform=new T.Matrix4();
    const batches=new Map();
    const pos=V(),normal=V(),matrix=new T.Matrix3();
    // Count once and write directly into GPU-ready buffers. A growing map
    // should never need a second city-sized array of JavaScript numbers.
    function collect(m) {
      if(m!==target&&m.userData.dynamic)return;
      if(!m.isMesh || !m.material.userData.batch) {for(const child of m.children)collect(child);return}
      const surface=m.userData.skin||m.material.userData.batch;
      pos.setFromMatrixPosition(m.matrixWorld);
      const id=local?surface.id:[Math.floor(pos.x/20),Math.floor(pos.z/20),surface.id].join('/');
      if(!batches.has(id))batches.set(id,{surface,parts:[],count:0,indexCount:0});
      const bin=batches.get(id),a=m.geometry;
      bin.parts.push(m);
      bin.count+=a.attributes.position.count;
      bin.indexCount+=a.index?.count??a.attributes.position.count;
    }
    collect(target);
    for(const {surface,parts,count,indexCount} of batches.values()){
      const g=geom(new T.BufferGeometry());
      const attribute=(name,Type,n,normalized=false)=>{
        const array=new Type(count*n);
        g.setAttribute(name,new T.BufferAttribute(array,n,normalized));return array;
      };
      const xyz=attribute('position',Float32Array,3),uv=attribute('uv',Float32Array,2);
      const rgb=attribute('color',Uint8Array,3,true),norm=attribute('normal',Int16Array,3,true);
      const indices=count>=65535?new Uint32Array(indexCount):new Uint16Array(indexCount);
      let base=0,index=0;
      for(const m of parts){
        transform.multiplyMatrices(inverse,m.matrixWorld);
        matrix.getNormalMatrix(transform);
        const {attributes:a,index:order}=m.geometry, color=m.material.color;
        const [u,v]=m.userData.tile??[1,1];
        for(let i=0;i<a.position.count;i++){
          const j=base+i,n=j*3;
          pos.fromBufferAttribute(a.position,i).applyMatrix4(transform).toArray(xyz,n);
          normal.fromBufferAttribute(a.normal,i).applyNormalMatrix(matrix).multiplyScalar(32767).toArray(norm,n);
          uv[j*2]=a.uv.getX(i)*u;uv[j*2+1]=a.uv.getY(i)*v;
          const ao=255*(surface===lamp?1:.83+.17*a.uv.getY(i));
          rgb[n]=Math.round(color.r*ao);rgb[n+1]=Math.round(color.g*ao);rgb[n+2]=Math.round(color.b*ao);
        }
        if(order)for(const v of order.array)indices[index++]=base+v;
        else for(let i=0;i<a.position.count;i++)indices[index++]=base+i;
        base+=a.position.count;
        m.removeFromParent();
        if(m.geometry.isBufferGeometry&&m.geometry.type==='TubeGeometry')geometry.delete(m.geometry);
      }
      g.setIndex(new T.BufferAttribute(indices,1));
      const mesh=new T.Mesh(g,surface);mesh.castShadow=mesh.receiveShadow=surface!==lamp;
      target.add(mesh);
      if(local)continue;
      g.computeBoundingSphere();
      culled.push({mesh,...g.boundingSphere});
    }
    if(local)return;
    for(const a of animations)a.origin=a.o.getWorldPosition(V());
    // Suppress label, reflection and control draws on distant streets.
    function index(m){
      if(m.userData.dynamic)return;
      if(m.isSprite||m.isMesh){
        if(!m.material.vertexColors){
          const center=m.getWorldPosition(V()), radius=m.getWorldScale(V()).length();
          if(radius<30)culled.push({mesh:m,center,radius});
        }
        return;
      }
      for(const o of m.children)index(o);
    }
    index(root);
  }
  function tick(t,camera){
    const limit=camera.position.y<-4?42:camera.position.y>3?87:61;
    for(const {mesh,center,radius} of culled)mesh.visible=center.distanceToSquared(camera.position)<(limit+radius)**2;
    for(const a of animations){
      a.o.visible=camera.position.distanceToSquared(a.origin)<a.range*a.range;
      if(a.o.visible)a.f(t,a.o,camera);
    }
  }
  let disposed=false;
  function dispose(){
    disposed=true;
    root.traverse(o=>o.skeleton?.dispose());
    for(const m of materials)m.dispose();
    for(const m of maps)m.dispose();
  }
  return {T,V,world,texture,root,roll,materials,mat,geom,group,box,ball,rock,part,cyl,hoop,line,tube,
    skin,canvasMap,picture,sign,pool,glow,light,lights,animate,block,blocks,batch,tick,dispose,get disposed(){return disposed}};
}
