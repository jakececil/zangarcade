/* Run against a local HTTP preview with Node and Playwright available.
   node tools/check-neighborhood.cjs http://127.0.0.1:8786/zangarcade/ */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.argv[2]||'http://127.0.0.1:8786/zangarcade/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined});
 const p=await browser.newPage();
 try{
 await p.goto(base+'catalog.json');
 const result=await p.evaluate(async()=>{
 const T=await import('./arcade/vendor/three.module.js');
 const {buildDistrict}=await import('./arcade/district-architecture.js?v=workshop1');
 const {districts,arrivals,cellAt,levelAt,canWalkDistrict}=await import('./arcade/district-layout.js?v=workshop1');
 const games=(await (await fetch('catalog.json')).json()).games;
 const world=new T.Group(),geometry=new Set(),texture=()=>new T.Texture();
 const {street,blocks,doors}=buildDistrict({world,games,texture,geometry});
 const ok=(x,z)=>canWalkDistrict(x,z,blocks);
 const visited=new Set(),q=[[0,10]],key=(x,z)=>Math.round(z*4)*1024+Math.round(x*4);
 for(let i=0;i<q.length;i++){
   const [x,z]=q[i];
   for(const [dx,dz] of [[0,.25],[0,-.25],[.25,0],[-.25,0]]){
     const u=x+dx,v=z+dz,k=key(u,v);
     if(visited.has(k)||!ok(u,v))continue;
     visited.add(k);q.push([u,v]);
   }
 }
 const errors=[];
 const check=(id,x,z)=>{
   if(!ok(x,z)||!visited.has(key(x,z)))errors.push([id,x,z,blocks.filter(([bx,bz,w,d])=>Math.abs(x-bx)<w+.26&&Math.abs(z-bz)<d+.26)]);
 };
 for(const d of districts){
   if(!q.some(([x,z])=>cellAt(x,z)===d))errors.push('disconnected '+d.id);
   if(d.north!==d.south){
     for(let z=d.z0;z<=d.z1;z+=.25){
       const x=(d.x0+d.x1)/2;
       if(!ok(x,z)){errors.push('ramp obstruction '+d.id+' at '+[x,z]);break}
     }
   }
 }
 const seen=new Set();
 for(const s of street.cultures){
   if(seen.has(s.name))errors.push('duplicate '+s.name);
   seen.add(s.name);
   const inReach=[-1,1].some(side=>{
     const dist=s.r+.11;
     for(let a=.75;a<=2.1;a+=.25)for(let j=-1;j<=1;j+=.25){
       const x=s.x+side*(a+dist)*s.dx+j*s.dz;
       const z=s.z+side*(a+dist)*s.dz-j*s.dx;
       if(ok(x,z)&&visited.has(key(x,z)))return true;
     }
     return false;
   });
   if(!inReach)errors.push('no scan position '+s.name);
 }
 for(const [i,u] of districts.entries())for(const v of districts.slice(i+1)){
   const w=Math.min(u.x1,v.x1)-Math.max(u.x0,v.x0),d=Math.min(u.z1,v.z1)-Math.max(u.z0,v.z0);
   if(w>0&&d>0)errors.push('overlap '+u.id+' '+v.id);
   if((w>0&&d===0)||(w===0&&d>0))for(const z of [Math.max(u.z0,v.z0),Math.min(u.z1,v.z1)]){
     if(Math.abs(levelAt(u,z)-levelAt(v,z))>.001)errors.push('ledge '+u.id+' '+v.id);
   }
 }
 for(const [name,[x,z]] of Object.entries(arrivals))check(name,x,z);
 for (const d of doors)check(d.id,d.arrival.x,d.arrival.z);
 const camera={position:new T.Vector3()};
 for(const s of street.sites){
   check(s.id,...s.arrival);
   check(s.id+' pickup',s.x+Math.sin(s.yaw)*2.04,s.z+Math.cos(s.yaw)*2.04);
   if(s.route){
     for(const pad of s.pads){
       check(s.id+' pad '+pad.letter,pad.px,pad.pz);camera.position.set(pad.px,pad.py+1.62,pad.pz);
       street.tick(.05,camera,()=>{});
     }
   }else{
     camera.position.copy(s.point);
     for(let i=0;i<450&&!s.ready;i++){
       street.tick(.05,camera,()=>{});
       if(!s.step && Math.abs(s.phase-s.pattern[s.step])>.2){
         street.use('play:'+s.id);if(s.step>0)errors.push('False positive');
       }else if(Math.abs(s.phase-s.pattern[s.step])<.1)street.use('play:'+s.id);
     }
   }
   if(street.use('play:'+s.id)?.take?.id!==s.id)errors.push('no reward '+s.id);
 }
 return {errors,sections:districts.length,tanks:seen.size,spots:visited.size,area:visited.size/16,games:games.length,doors:doors.length,sites:street.sites.length,pads:street.sites.flatMap(s=>s.pads).length,blocks:blocks.length};
 });
 console.log(result);assert.deepEqual(result.errors,[]);assert.equal(result.sites+result.doors-1,result.games)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
