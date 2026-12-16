import {castings,mountCabinet} from './cabinet-workshop.js?v=workshop1';
import {fitMachine} from './machine-shop.js?v=workshop1';
import {floorAt} from './district-layout.js?v=workshop1';
import {loadCartridgeAsset} from './cartridge-assets.js';

// Face the incoming visitor. A route lists actual foot switches in order.
// A meter lists the centre of each success interval in machine coordinates.
const venues=[
 ['sugar-drum',-5,1,1,'Stop the sugar drums','A solo sundae comes with two spoons. The second is for tomorrow.',[.3,.69,.5]],
 ['little-company',5,1,-1,'Deliver three orders','Unit 604 orders one dinner and two doorbells. Ring neither.',[[8,4],[11,8],[8.7,10]]],
 ['the-weather-engine',0,-10,0,'Balance the steam','Down here you can rent a rainbow. Up there they ration rain.',[.65,.35]],
 ['cats-cradle',-47,-15,0,'Weave the threads','The last fitting room big enough for two was split for profit.',[[-45,-12],[-49,-8],[-45,-6]]],
 ['parasol',-27,-13,0,'Walk the shade','Shade by the minute. The sun belongs to our parent company.',[[-24,-10],[-28,-6],[-23,-3]]],
 ['blamball',25,-13,0,'Sink two free throws','The Moth Club posts your ranking on your apartment window.',[.5,.65]],
 ['triple-giblet',13,1,0,'Bounce across the marks','Sprango gets paid by the bruise.',[[15,3],[18,7],[20,3]]],
 ['jumbo-mini-golf',28,9,2,'Set putt power','Contract 18. The last hole returns your ball to orbit.',[.26,.57,.78]],
 ['trashland-pinball',-21,-40,0,'Prime the plunger','The left flipper was a doorbell. A whole family lived behind it.',[.32,.76]],
 ['garden-song',-7,-40,0,'Play the root organ','These pipes grew towards the noise from the apartments.',[[-10,-37],[-6,-34],[-3,-37],[-10,-37]]],
 ['riverbed',61,-72,0,'Lead the fry upstream','A warm current runs uphill from the Works.',[[62,-68],[57,-63],[54,-69]]],
 ['lighthouse-keeper',-27,-64,0,'Catch the beam','That lamp was a scanner at the old checkout. It still counts boats.',[.75,.25]],
 ['gongfrog',2,-64,0,'Open Express, then strike the gong','A pearl for the gate. A second for the frog. Don’t wake the axolotl.',[.7,.48]],
 ['swamp-rocket',29,-61,0,'Run the buoy circuit','This hull was a bath. We kept the plug for emergencies.',[[26,-56],[21.5,-58],[23,-62],[28,-63]],11],
 ['undergrowth-advance',-48,36,0,'Follow the moth','Keep to the lamps. The roots think a still visitor is furniture.',[[-45,39],[-51,43],[-54,39]]],
 ['gut-punch-specimen-run',40,36,0,'Seal the sample','Seal it while it sleeps. You can hear it rehearsing your voice.',[.49,.27,.71]],
 ['gut-punch-lower-management',0,78,2,'Clock in five keepers','They stopped hiring managers. Now we grow one per shift.',[[-7,75],[-12,71],[0,69],[11,71],[7,75]]]
];
export const streetIds=new Set(venues.map(v=>v[0]));
export function streetGames(k,games){
 const {T,V,group,box,cyl,ball,sign,hoop,glow,light,pool,block,picture}=k;
 const sites=[], pads=[], residents=[];
 const dark='#16202c',milk='#fff2ce',gold='#ffc656',on='#bcff75';
 let found=new Set(),active,seconds=0,lastPad,disposed=false;
 const hits=new Map();
 k.shot=id=>seconds-(hits.get(id)??-10);
 function resident(x,y,z,name,speech,verb='Talk to ',trigger){
   residents.push({id:'talk:'+residents.length,point:V(x,y,z),label:verb+name,trigger,speech:name+'  /  '+speech});
 }
 for(const [id,x,z,quarter,task,lore,pattern,limit] of venues){
   const game=games.find(g=>g.id===id);
   if(!game)continue;
   const y=floorAt(x,z), yaw=quarter*Math.PI/2, sx=Math.sin(yaw),sz=Math.cos(yaw);
   const cast=castings[id],base=group(x,y,z,yaw);
   const p=cast?group(0,0,0,0,base):base, pin=id.includes('pinball')||id==='gongfrog';
   const tint=game.shellColors.top, body=game.shellColors.plastic;
   const route=Array.isArray(pattern[0]),point=V(x+sx*.54,y+1.25,z+sz*.54);
   const s={id,game,limit,task,lore,pattern,route,point,p,x,y,z,yaw,step:0,ready:false,lights:[],pads:[],
     arrival:id==='gongfrog'?[.2,-55.8,-.165,.115]:id==='swamp-rocket'?[25.2,-53.8,-.46,.006]:[x+sx*4.4,z+sz*4.4,yaw,.046]};
   sites.push(s);
   fitMachine(k,s,pin);
   const width=cast?.width??1.26;
   block(x,z,quarter%2?1.26:width,quarter%2?width:1.26);
   if(pin)block(x,z+.88,1.2,1.25);
   pool(base,0,0,.25,3.2,2.6);
   box(p,0,.13,0,1.3,.26,1.12,dark);
   box(p,0,1.08,-.12,1.13,2,.82,'~'+body);
   for(const i of [-1,1]){
     box(p,i*.58,1.19,-.065,.095,2.18,.94,body);
     box(p,i*.58,1.4,.415,.052,1.72,.033,'!'+tint);
     // Physical side panels double as route markers in the narrow alleys.
     picture(p,i*.633,1.47,-.064,.81,1.04,'../'+game.cover,i*Math.PI/2);
     for(let n=0;n<4;n++)box(p,i*.635,.44+n*.085,-.064,.022,.038,.61,dark);
     sign(p,i*.636,.822,-.064,.82,.18,i===-1?'FRONT  →':'←  FRONT',dark,tint,'',i*Math.PI/2);
     if(y<0){
       k.tube(p,[[i*.4,.06,-.35],[i*.92,.54,-.24],[i*.73,1.56,-.42],[i*.93,2.53,-.34],[i*.38,2.68,-.18]],.103,'#923e5e');
       ball(p,i*.81,2.29,-.29,.21,.35,.19,'!'+tint);
     }else if(y>0){
       box(p,i*.652,1.45,-.48,.115,2.19,.103,'#8a553a');
       for(let j=0;j<4;j++)ball(p,i*.667,.53+j*.53,.417,.047,.047,.047,milk);
     }
   }
   box(p,0,1.58,.295,1.1,1.02,.12,dark);
   picture(p,0,1.59,.36,.78,.95,'../'+game.cover);
   box(p,0,2.33,0,1.42,.45,1.1,dark);
   sign(p,0,2.34,.57,1.38,.38,game.title.replace('Gut Punch: ','').toUpperCase(),tint,dark);
   box(p,0,.945,.36,1.25,.14,.53,dark);
   if(pin){
     for(const a of [-1,1])box(p,a*.5,.48,1.33,.08,.96,.09,'#be9353');
     box(p,0,.91,1,1.21,.25,1.29,body);
     picture(p,0,1.041,1,1.04,1.14,'../'+game.cover).rotation.x=-Math.PI/2;
     for(const a of [-1,1]){
       box(p,.57*a,1.07,1,.045,.09,1.29,milk);
       box(p,.18*a,1.08,1.41,.31,.05,.064,'!'+gold).rotation.y=a*.42;
       for(const z of [.83,1.18])cyl(p,.36*a,1.08,z,.086,.065,'!'+tint);
     }
     s.point.z+=.79;
   }else{
     cyl(p,-.33,1.12,.48,.027,.24,milk);
     ball(p,-.33,1.235,.48,.076,.076,.076,'#fe4360');
     for(let j=0;j<3;j++)cyl(p,.06+j*.147,1.065,.5,.05,.05,'!'+(j===0?gold:tint));
     box(p,0,.56,.34,.74,.24,.12,dark);
     box(p,0,.56,.41,.45,.056,.02,'!'+gold);
   }
   if(y>0&&!pin){
     for(let j=-4;j<=4;j++){
       const metal=box(p,j*.195,2.93,-.07,.19,.084,1.53,j%2?'#a54c33':'#ca8553');
       metal.rotation.x=.17;
     }
     for(const a of [-1,1])cyl(p,a*.64,2.68,-.41,.054,.68,dark);
   }
   const panel=cast?mountCabinet(k,s,base,p,cast):p;
   s.p=base;
   for(let j=0;j<pattern.length;j++) {
     const radius=cast?(route ? .044 : .026):.06;
     const lens=ball(panel,(j-(pattern.length-1)/2)*.16,cast?(route?1.32:1.392):2.65,cast ? .501 : .36,radius,radius,radius,'!'+gold);
     lens.userData.dynamic=true;s.lights.push(lens);
   }
   light(x+sx*1.25,y+2.3,z+sz*1.25,tint,5.3,4.8);
   if(route){
     const seen=new Map();
     for(const [px,pz] of pattern){
       const key=px+','+pz;
       if(!seen.has(key)){
         const py=floorAt(px,pz),pad=group(px,py+.032,pz);
         cyl(pad,0,0,0,.89,.06,dark,24);
         cyl(pad,0,.035,0,.69,.024,body,24);
         const ring=hoop(pad,0,.06,0,.76,.065,'!'+tint,true);
         ring.userData.dynamic=true;
         const letter=String(seen.size+1);
         sign(pad,0,.057,0,.76,.68,letter,dark,milk).rotation.x=-Math.PI/2;
         const beacon=glow(pad,0,.36,0,on,1.27);
         seen.set(key,{px,pz,py,ring,beacon,s,letter});pads.push(seen.get(key));
       }
       s.pads.push(seen.get(key));
     }
   }else{
     if(!cast)box(panel,0,1.32,.437,1.1,.18,.068,dark);
     s.band=box(panel,0,1.32,.485,.27,cast ? .084 : .103,.03,'!'+on);s.band.userData.dynamic=true;
     s.needle=box(panel,0,1.32,.515,cast ? .021 : .036,cast ? .147 : .208,.025,'!#fff7ea');s.needle.userData.dynamic=true;
   }
   if(id==='gongfrog'){
     // Drive the diverter and the pearl directly from the two meter hits.
     const track=[[.48,1.23,1.49],[.48,1.34,.95],[.39,1.49,.64],[-.04,1.6,.66],[-.39,1.42,.89],[-.38,1.22,1.31]];
     s.rail=new T.CatmullRomCurve3(track.map(a=>V(...a)));
     for(const dir of [-1,1])k.tube(p,track.map(([x,y,z])=>[x+dir*.068,y-.063,z]),.014,'#e6c28a');
     s.pearl=ball(p,.48,1.23,1.49,.081,.081,.081,'!#fff5c3');s.pearl.userData.dynamic=true;
     s.gate=box(p,.46,1.33,1,.18,.044,.046,'!#ff6366');s.gate.userData.dynamic=true;
     s.ripple=hoop(p,0,2.18,-1.52,1.63,.042,'!#fffaa1');
     s.ripple.userData.dynamic=true;s.ripple.visible=false;
   }
   s.prize=group(0,1.52,pin?1.18:cast?1.04:.77,0,base);s.prize.userData.dynamic=true;s.prize.visible=false;
   s.stub=box(s.prize,0,0,0,.56,.37,.078,body);
   s.print=picture(s.prize,0,0,.042,.48,.31,'../'+game.cartLabel);
   glow(s.prize,0,0,-.08,gold,1.7);
 }
 function unlock(s){
   s.ready=true;s.issued=seconds;s.prize.visible=true;
   if(s.game.cartridgeModel)loadCartridgeAsset(s.game.cartridgeModel).then(asset=>{
     if(disposed)return;
     const mesh=asset.clone(true);mesh.scale.setScalar(1.42);s.prize.add(mesh);s.stub.visible=s.print.visible=false;
   }).catch(()=>{});
 }
 function action(s){
   if(found.has(s.id))return 'Inspect '+s.game.title;
   if(s.ready)return 'Take '+s.game.title;
   if(s.route)return 'Read route  ·  '+s.game.title;
   return s.id==='gongfrog'?(s.step?'Strike gong':'Open Express'):s.task;
 }
 const hint=s=>s.route?'Step on '+s.pads.map(a=>a.letter).join(' → ')+(s.limit?' in '+s.limit+' s':'')+'. Follow the green rings.':
    'Hit the green zone when the white line crosses it.';
 function use(id){
   const local=residents.find(r=>r.id===id);
   if(local)return local.trigger?.()??{text:local.speech};
   const s=sites.find(s=>id==='play:'+s.id);
   if(!s)return;
   if(found.has(s.id))return {inspect:s.game};
   if(s.ready)return {take:s.game};
   if(s.route)return {text:s.lore+' '+hint(s)};
   if(seconds < (s.cooldown||0))return;
   s.cooldown=seconds+.30;
   if(Math.abs(s.phase-s.pattern[s.step])>.144)return {text:'Missed. '+hint(s),note:118};
   hits.set(s.id,seconds);
   s.step++;
   if(s.step===s.pattern.length)unlock(s);
   return {text:s.ready?s.lore+'  Take your cartridge.':(s.id==='gongfrog'?'Express open. Strike the gong on green.':s.step+' / '+s.pattern.length+' locked. '+hint(s)),note:s.ready?784:523};
 }
 function tick(dt,camera,notify){
   seconds+=dt;
   const pos=camera.position;
   let nearby,closest=8.25;
   for(const s of sites){
     const distance=s.point.distanceTo(pos);
     if(distance<closest&&(distance<4.8||s.route||s.id==='gongfrog')){
       closest=distance;nearby=s;
     }
     if(s.limit&&s.step&&!s.ready&&seconds-s.start>s.limit){
       s.step=0;if(active===s)notify('Time up. Cross buoy 1 to start again.',110);
     }
   }
   const pad=pads.find(a=>Math.abs(a.py+1.62-pos.y)<.5 && Math.hypot(pos.x-a.px,pos.z-a.pz)<.92);
   if(dt&&pad!==lastPad){
     lastPad=pad;
     if(pad&&!found.has(pad.s.id)&&!pad.s.ready){
       const s=active=pad.s;
       if(s.pads[s.step]===pad){
         if(!s.step)s.start=seconds;
         s.step++;
         if(s.step===s.pattern.length){
           unlock(s);notify(s.game.title+'  /  Cartridge ready. Return to the machine.',784);
         }else notify(s.task+'  /  '+s.step+' of '+s.pattern.length+'. Next is '+s.pads[s.step].letter+'.',260*Math.pow(2,s.step/5));
       }else notify(s.task+'  /  Look for green '+s.pads[s.step].letter+'.',138);
     }
   }
   if(active&&active.point.distanceTo(pos)>(active.route && active.step ? (active.id==='gut-punch-lower-management'?17:12) : 8.25))active=undefined;
   if(!active||!active.step||active.ready||found.has(active.id)||closest<2.9)active=nearby;
   for(const s of sites){
     if(s.point.distanceToSquared(pos)>43*43)continue;
     const done=found.has(s.id);
     for(const [j,l] of s.lights.entries())l.material=kPaint(done?'#79b2b1':j<s.step?on:gold);
     s.prize.visible=s.ready&&!done;
     if(s.prize.visible){
       const progress=Math.min(1,(seconds-s.issued)*2.4);
       s.prize.position.y=1.52+.07*Math.sin(seconds*3)-.44*(1-progress)**2;
       s.prize.rotation.y=(progress-1)*Math.PI*2;
     }
     if(s.pearl){
       const u=s.step===1?.28+.72*s.phase:.305*s.phase;
       if(Number.isFinite(u))s.rail.getPoint(u,s.pearl.position);
       s.gate.rotation.y=s.step?1.46:0;
       s.gate.material=kPaint(s.step?on:'#ff6366');
       s.ripple.visible=s.ready&&!done;
       if(s.ripple.visible)s.ripple.scale.setScalar(1.72+.45*Math.sin((seconds-s.issued)*5.4));
     }
     if(s.route){
       for(const a of s.pads){
         const next=!done&&a===s.pads[s.step];
         a.ring.material=kPaint(next?on:done||s.pads.slice(0,s.step).includes(a)?'#5fd5e6':'#f59368');
         a.beacon.visible=next;
       }
     }else{
       s.band.visible=s.needle.visible=!s.ready&&!done;
       s.phase=.5+.48*Math.sin(seconds*(1.69+s.step*.2)+s.x);
       s.needle.position.x=s.phase-.5;s.band.position.x=(s.pattern[s.step]??.5)-.5;
     }
   }
 }
 const colors=new Map();
 function kPaint(c){if(!colors.has(c))colors.set(c,k.mat(new T.MeshBasicMaterial({color:c,toneMapped:false})));return colors.get(c)}
 function status(){
   const s=active;if(!s||found.has(s.id))return '';
   if(s.ready)return s.game.title+'  /  Take the cartridge at the cabinet.';
   const timer=s.limit&&s.step?' · '+Math.ceil(s.limit-seconds+s.start)+'s':'';
   return s.task+'  '+s.step+'/'+s.pattern.length+timer+'   ·   '+hint(s);
 }
 return {sites,resident,use,tick,status,dispose(){disposed=true},
   targets(pos){return [...residents,...sites.filter(s=>{
     const dx=pos.x-s.x,dz=pos.z-s.z;
     return Math.abs(dx)<4 && Math.abs(dz)<4 && dx*Math.sin(s.yaw)+dz*Math.cos(s.yaw)>.64;
   }).map(s=>({id:'play:'+s.id,point:s.point,label:action(s)}))]},
   setFound(ids){found=ids;for(const s of sites)if(found.has(s.id))s.prize.visible=false}
 };
}
