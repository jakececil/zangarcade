// Run with Playwright against the same local HTTP preview as check-neighborhood.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined});
 const page=await browser.newPage();
 const errors=[],assets=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.url().includes('/workshop/'))assets.push(r.url().split('/').pop())});
 try{
   const base=process.argv[2]||'http://127.0.0.1:8786/zangarcade/';
   await page.goto(base+'catalog.json');
   const result=await page.evaluate(async()=>{
     const T=await import('./arcade/vendor/three.module.js');
     const {buildDistrict}=await import('./arcade/district-architecture.js?v=ship1');
     const {arrivals}=await import('./arcade/district-layout.js?v=ship1');
     const games=(await (await fetch('catalog.json')).json()).games;
     const world=new T.Group(),texture=()=>new T.Texture(),geometry=new Set();
     const {tickStreet,street,disposeStreet}=buildDistrict({world,games,texture,geometry});
     const camera=new T.PerspectiveCamera();
     const step=(t,reduced=false)=>{tickStreet(t,.025,camera,reduced,()=>{});world.updateMatrixWorld(true)};
     const waitFor=async ready=>{
       const start=performance.now();
       for(;;){
         step(1);
         if(ready())return;
         if(performance.now()-start>15000)throw Error('Geometry timeout');
         await new Promise(resolve=>setTimeout(resolve,30));
       }
     };
     const titles=[];
     for(const [id,key] of [['the-weather-engine','weather'],['garden-song','garden'],['sugar-drum','sugar'],['swamp-rocket','swamp'],['gut-punch-specimen-run','specimen']]){
       const s=street.sites.find(site=>site.id===id);
       camera.position.copy(s.point);
       const screen=()=>s.p.getObjectByName(key+' • title glass');
       await waitFor(screen);
       titles.push(screen().name);
     }
     const visible=name=>{
       const all=[];world.traverseVisible(o=>{if(o.name===name)all.push(o)});return all;
     };
     const [u,w]=arrivals.slip;
     camera.position.set(u,5.12,w);
     step(1);
     const launch=street.targets(camera.position).find(s=>s.label==='Rev Swamp Rocket 07');
     const tub=visible('Tub 07')[0];
     const pitch=tub.rotation.x;
     street.use(launch.id);
     step(1.1);
     const rev=pitch-tub.rotation.x;
     const [a,b]=arrivals.crab;
     camera.position.set(a,-7.38,b);
     await waitFor(()=>visible('Walking leg').length===8&&visible('Clearance claw').length===2);
     const claw=visible('Clearance claw')[0];
     const initial=claw.rotation.z;
     street.use(street.targets(camera.position).find(s=>s.label==='Scan Badge Crab').id);
     step(1.001); // Signal is latched at the next animation frame.
     step(1.15);
     const salute=Math.abs(initial-claw.rotation.z);
     const [x,z]=arrivals.jelly;
     camera.position.set(x,-7.38,z);
     const arms=[],wings=[];
     const collect=()=>{
       arms.length=wings.length=0;
       world.traverseVisible(o=>{
         if(o.isSkinnedMesh)arms.push(o);
         if(o.name.endsWith(' wing'))wings.push(o);
       });
       return arms.length===8&&wings.length===4;
     };
     await waitFor(()=>collect()&&visible('Spare Moon / orbit').length===1);
     const pose=()=>arms.map(o=>o.skeleton.bones.at(-1).getWorldPosition(new T.Vector3()));
     step(0,true);const still=pose();step(3,true);
     const drift=Math.max(...pose().map((p,i)=>p.distanceTo(still[i])));
     const tank=street.cultures[0];
     const v=new T.Vector3();
     const scan=street.targets(camera.position).find(s=>s.label==='Scan Rent Jelly');
     let maxRadius=0;
     for(let i=0;i<720;i++){
       if(i%79===36)street.use(scan.id);
       step(1+i*.091);
       for(const limb of arms){
         for(let j=0;j<limb.geometry.attributes.position.count;j+=73){
           limb.getVertexPosition(j,v).applyMatrix4(limb.matrixWorld);
           maxRadius=Math.max(maxRadius,Math.hypot(v.x-tank.x,v.z-tank.z));
         }
       }
     }
     const out={titles,rev,salute,arms:arms.length,rigs:new Set(arms.map(o=>o.skeleton)).size,
       wings:wings.length,bones:arms[0].skeleton.bones.length,
       minTravel:Math.min(...pose().map((p,i)=>p.distanceTo(still[i]))),drift,maxRadius,tankRadius:tank.r};
     disposeStreet();return out;
   });
   console.log(result);
   assert.equal(new Set(assets).size,9);
   assert.ok(result.rev>.046);assert.ok(result.salute>.21);
   assert.equal(result.rigs,8);assert.equal(result.bones,11);assert.equal(result.drift,0);
   assert.ok(result.minTravel>.01);assert.ok(result.maxRadius<=result.tankRadius);
   assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
