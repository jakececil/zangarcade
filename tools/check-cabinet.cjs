// Start a local preview and run with Playwright. Add --touch for Swamp Rocket.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.argv.slice(2).find(a=>a.startsWith('http'))||'http://127.0.0.1:8786/zangarcade/';
const mobile=process.argv.includes('--touch');
const state=p=>p.evaluate(async()=> (await import(document.querySelector('script[type=module]').src)).room.getState());
async function walk(p,x,z) {
 return p.evaluate(async({x,z})=>{
  const {room:r}=await import(document.querySelector('script[type=module]').src);
  const start=performance.now();
  while(performance.now()-start<8500){
    const {camera:c}=r.getState();
    const dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz);
    if(d<.15){r.move(0,0);return c}
    const cos=Math.cos(c.yaw),sin=Math.sin(c.yaw),fac=1/Math.max(.34,d);
    r.move((dx*cos-dz*sin)*fac,(-dx*sin-dz*cos)*fac);
    await new Promise(requestAnimationFrame);
  }
  r.move(0,0);throw Error('Walk failed to '+x+','+z+' at '+JSON.stringify(r.getState()));
 },{x,z});
}
async function face(p,x,z,pitch=-.14){
 await p.evaluate(async({x,z,pitch})=>{
   const {room:r}=await import(document.querySelector('script[type=module]').src);
   const c=r.getState().camera;r.look((c.yaw-Math.atan2(c.x-x,c.z-z))/.003,(c.pitch-pitch)/.003);
 },{x,z,pitch});await p.waitForTimeout(100);
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined});
 const p=await browser.newPage({viewport:mobile?{width:412,height:852}:{width:1366,height:800},isMobile:mobile,hasTouch:mobile});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const click=sel=>mobile?p.locator(sel).tap():p.locator(sel).click();
 const action=()=>mobile?click('#interact'):p.keyboard.press('e');
 try{
 const game=mobile?'swamp-rocket':'sugar-drum';
 await p.goto(base+'arcade/?room='+game);
 await p.locator('#enter-room').click();
 await p.waitForSelector('body[data-mode=room]');
 if(mobile){
   for(const a of [[26,-56],[21.5,-58],[23,-62],[28,-63],[27.1,-61.2],[27.1,-58.7],[29,-58.7]])await walk(p,...a);
   await face(p,29,-61);await p.waitForTimeout(260);
 }else{
   await walk(p,-2.47,1);await face(p,-5,1,-.143);
   for(let i=0;i<72;i++){
     const {target}=await state(p);assert.equal(target?.id,'play:'+game);
     if(target.label.startsWith('Play'))break;
     await action();await p.waitForTimeout(135);
   }
 }
 const before=await state(p);
 console.log('Before',before.target,before.carried);
 assert.match(before.target.label,/^Play/);assert(!before.carried);
 if(!mobile){
   await p.route('**/play.html?*',async r=>{await new Promise(done=>setTimeout(done,2300));await r.continue().catch(()=>{})},{times:1});
   await action();await p.waitForSelector('body[data-mode=play]');await click('#lower-handheld');await p.waitForSelector('body[data-mode=room]');
   await p.waitForTimeout(2700);console.log('Cancelled',(await state(p)).target);
   assert(!(await state(p)).carried);await click('#inventory-toggle');assert.match(await p.locator('#inventory-count').innerText(),/0 of 20/);await click('#inventory-close');await p.waitForTimeout(160);
 }
 await action();await p.waitForSelector('body[data-mode=play]');await p.waitForTimeout(450);
 assert.equal((await state(p)).cabinet,game);
 const frame=p.frameLocator('#handheld-screen');
 await frame.locator('body[data-play-state=running]').waitFor({timeout:21500});
 await p.waitForFunction(()=>document.getElementById('player-state').textContent.includes('Exit to collect'));
 assert(!(await state(p)).carried);
 await p.waitForTimeout(600);
 const playerUrl=await p.locator('#handheld-screen').getAttribute('src');
 if(mobile)await click('#lower-handheld');else await p.keyboard.press('Escape');
 await p.waitForSelector('body[data-mode=room]');assert((await state(p)).delivering);
 const after=await state(p);console.log('Awarded',after.carried,after.target,after.camera);
 assert.equal(after.carried,game);assert.deepEqual(after.camera,before.camera);
 await click('#inventory-toggle');assert.match(await p.locator('#inventory-count').innerText(),/1 of 20/);await click('#inventory-close');
 await p.waitForTimeout(480);await click('#raise-handheld');await p.waitForSelector('body[data-mode=play]');
 await frame.locator('body[data-play-state=running]').waitFor({timeout:3000});assert.equal(await p.locator('#handheld-screen').getAttribute('src'),playerUrl);
 assert(!(await state(p)).cabinet);
 await click('#lower-handheld');await p.waitForSelector('body[data-mode=room]');
 await action();await p.waitForSelector('body[data-mode=play]');await p.waitForTimeout(250);
 assert.match(await p.locator('#player-state').innerText(),/Free play/);await click('#lower-handheld');await p.waitForSelector('body[data-mode=room]');
 assert(!(await state(p)).delivering);
 await p.reload();
 await p.locator('#enter-room').click();
 await click('#inventory-toggle');
 assert.match(await p.locator('#inventory-count').innerText(),/1 of 20/);
 console.log(game,'cabinet, reward, resume, replay and saved collection passed');assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
