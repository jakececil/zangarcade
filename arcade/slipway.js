// Scrap-class racers. +Z is the bow. The old bath is the cockpit, the
// pontoon seams use irrigation hose, and the outriggers are clipped barrels.
export function slipway(k,street){
 const {T,group,box,ball,cyl,line,hoop,tube,sign,block,glow,animate}=k;
 const P=Math.PI,ink='#242036',tyre='#291d26',vanilla='#ffe1ac',bronze='#ae5c30',steel='#90afab',gold='#ffb431';
 const slip=group(0,3.5,0);
 let last=0,started=-99;
 function racer(x,z,yaw,body,trim,number,size){
   const p=group(x,-.699,z,yaw,slip);
   p.name='Tub '+number;
   p.scale.setScalar(size);
   // Loft the chine from transom to raised, pointed bow.
   const sections=[[-2.58,.78,.26],[-2.36,.967,.32],[-1.64,1.075,.36],[-.85,1.09,.39],
     [.29,1.062,.39],[1.04,1.018,.37],[1.75,.922,.32],[2.43,.593,.253],[2.965,.18,.276],[3.011,.033,.268]];
   function band(points,color){
     const g=k.geom(new T.BufferGeometry()),pos=[],uv=[],idx=[];
     for(const [i,[z,w,h]] of sections.entries()){
       for(const [j,[a,b]] of points.entries()){
         pos.push(w*a,h+b,z);uv.push(j/(points.length-1),i/4);
         if(i&&j){
           const q=i*points.length+j,r=q-points.length;
           idx.push(r-1,q,r,q,r-1,q-1);
         }
       }
     }
     g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
     g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
     g.setIndex(idx);g.computeVertexNormals();
     k.part(p,g,0,0,0,1,1,1,color);
   }
   band([[-1,0],[-.66,.047],[0,.08],[.66,.047],[1,0]],body);
   band([[-.59,.058],[-.54,.065]],vanilla);band([[-.49,.068],[-.32,.074]],trim);
   band([[.37,.073],[.52,.067]],trim);
   for(const a of [-1,1]){
     const ribbon=(rows,c)=>band(a===1?rows:rows.map(([x,y])=>[-x,y]).reverse(),c);
     ribbon([[1,0],[1.016,-.167]],vanilla);
     ribbon([[1.016,-.167],[.978,-.283],[.79,-.57],[.08,-.88]],body);
     tube(p,sections.map(([aZ,w,h])=>[a*w,h+.012,aZ]),.045,tyre,25);
     tube(p,sections.map(([aZ,w,h])=>[a*w,h-.178,aZ]),.023,bronze,25);
     for(let j=0;j<8;j++){
       const [u,w,h]=sections[j];
       ball(p,a*w*1.015,h-.079,u,.026,.026,.026,ink);
     }
     // Riveted fuel drum with struts and a salvaged fan duct.
     const can=group(1.028*a,.338,-1.33,0,p);
     for(const j of [-.71,.57])line(can,[-a*.337,.041,j],[-a*.049,.285,j],.073,steel);
     cyl(can,0,.19,0,.267,1.91,trim,24).rotation.x=P/2;
     for(const j of [-.91,-.61,.41,.77,.94])hoop(can,0,.19,j,.264,.031,tyre);
     ball(can,0,.193,.94,.254,.252,.181,vanilla);
     cyl(can,0,.19,-.97,.231,.08,ink).rotation.x=P/2;
     for(let j=-3;j<=3;j++)box(can,0,.19+j*.056,-1.016,.414-Math.abs(j)*.034,.027,.057,steel);
     for(let j=0;j<3;j++){
       const y=.36+j*.036;
       tube(can,[[-.128*a,y,-.14+j*.229],[-.076*a,y+.268,-.06+j*.229],[0,y+.355,-.206+j*.229]],.089,bronze,9);
       cyl(can,0,y+.365,-.285+j*.229,.074,.142,tyre).rotation.x=P/2;
       hoop(can,0,y+.365,-.35+j*.229,.073,.017,vanilla);
     }
     const disc=group(a*1.317,.531,-1.334,a*P/2,p);
     cyl(disc,0,0,0,.267,.063,ink,24).rotation.x=P/2;
     hoop(disc,0,0,.044,.226,.018,vanilla);
     sign(disc,0,0,.044,.331,.23,number,ink,vanilla);
     line(p,[a*.812,.309,-1.97],[a*.726,1.192,-2.232],.068,bronze);
     box(p,a*.739,1.17,-2.239,.075,.442,.766,trim).rotation.x=.14;
     // Foredeck grab rails, bumper cleats and two headlamps.
     tube(p,[[a*.92,.371,1.039],[a*.91,.574,1.146],[a*.81,.53,1.77],[a*.536,.45,2.33],[a*.428,.27,2.532]],.032,steel,14);
     cyl(p,a*.695,.371,1.86,.13,.19,ink,18).rotation.x=P/2;
     ball(p,a*.695,.37,1.963,.107,.104,.049,'!#ffe487');
   }
   box(p,0,.047,-2.551,1.529,.478,.103,ink);
   box(p,0,1.264,-2.272,1.541,.125,.535,body).rotation.x=.158;
   box(p,0,1.337,-2.397,1.522,.04,.124,vanilla);
   // The tub's rolled rim surrounds the vinyl seat and steering column.
   ball(p,0,.418,-.116,.782,.223,1.175,vanilla);
   ball(p,0,.475,-.139,.713,.241,1.096,ink);
   box(p,0,.712,-.657,.777,.292,.6,'#8b3932');
   const back=group(0,.943,-.91,0,p);back.rotation.x=-.239;
   box(back,0,0,0,.803,.737,.242,'#8b3932');
   for(let i=-2;i<=2;i++)ball(back,i*.145,0,.126,.083,.337,.077,'#c8583c');
   ball(back,0,.416,0,.342,.147,.144,vanilla);
   const dashboard=group(0,.728,.625,0,p);dashboard.rotation.x=-.47;
   box(dashboard,0,0,0,1.16,.323,.113,tyre);
   for(let i=-2;i<=2;i++)hoop(dashboard,i*.172,.053,-.059,.072,.012,gold);
   line(p,[0,.642,.591],[0,.99,.104],.042,bronze);
   const wheel=group(0,.989,.106,0,p);wheel.rotation.x=.596;
   hoop(wheel,0,0,0,.277,.036,vanilla);
   for(let j=0;j<3;j++)line(wheel,[0,0,0],[.265*Math.sin(j*2.094),.265*Math.cos(j*2.094),0],.02,steel);
   ball(wheel,0,0,0,.068,.068,.068,body);
   const hood=group(0,.453,1.724,0,p);hood.rotation.x=-1.43;
   cyl(hood,0,0,0,.498,.028,vanilla,28).rotation.x=P/2;
   sign(hood,0,0,.024,.712,.511,number,vanilla,ink);
   tube(p,[[-.818,.421,.52],[-.65,.994,.795],[0,1.039,.923],[.65,.994,.795],[.818,.421,.52]],.041,steel,18);
   const cowl=group(0,.776,.873,0,p);cowl.rotation.x=.37;
   box(cowl,0,0,0,1.271,.441,.058,'#286071');
   box(cowl,0,.164,.043,1.24,.037,.019,'#a2edda');
   // A bicycle flag identifies each salvager from shore.
   const flag=group(.479,0,-1.813,0,p);
   cyl(flag,0,1.411,0,.025,2.212,vanilla,8);
   ball(flag,0,2.524,0,.067,.067,.067,'!'+gold);
   box(flag,0,2.23,-.366,.041,.41,.73,trim);
   sign(flag,-.023,2.226,-.355,.647,.35,number,trim,ink,'',-P/2);
   for(let i=0;i<5;i++)for(let j=0;j<2;j++)box(flag,.024,2.13+j*.193,-.078-i*.143,.032,.191,.141,(j+i)%2?ink:vanilla);
   box(p,0,.714,-1.797,.722,.803,.612,tyre);
   for(let i=0;i<7;i++)box(p,0,.847+i*.057,-1.798,.877,.035,.717,steel);
   cyl(p,0,1.271,-1.798,.412,.18,trim,24);
   k.batch(p);
   const flywheel=group(0,1.375,-1.798,0,p);
   for(let j=0;j<5;j++){
     const arm=group(0,0,0,j*P*.4,flywheel);
     ball(arm,0,0,.172,.067,.03,.169,ink);
   }
   k.batch(flywheel);
   animate(p,t=>{
     last=t;
     const v=number==='07'?Math.max(0,1-(t-started)/3.36):0;
     const u=t*1.706+x;
     p.position.y=-.707+.047*Math.sin(u)+.036*v*Math.sin(t*48);
     p.rotation.z=.046*Math.cos(u+.25)+.025*v*Math.sin(t*57);
     p.rotation.x=.027*Math.cos(u*.83)-.076*v;
     flywheel.rotation.y=t*1.43+28*(1-v)**2;
     p.position.z=z+.042*Math.sin(u*.715)+.157*v;
   },51);
 }
 racer(26.48,-69.93,-.242,'#218e87','#ff7937','07',1);
 racer(20.251,-69.782,.148,'#aa372d','#ffc84d','12',.804);
 racer(31.33,-69.64,.317,'#dd8740','#55ccad','38',.833);
 for(const x of [22.36,24.21])for(const z of [-72.26,-67.15]){
   cyl(slip,x,-.452,z,.161,2.79,bronze,12);
   for(let i=0;i<4;i++)hoop(slip,x,.453+i*.083,z,.164,.041,vanilla,true);
   hoop(slip,x,.037,z,.42,.151,tyre).rotation.y=P/2;
   block(x,z,.333,.333);
 }
 for(const a of [-1,1]){
   const z=a>0?-67.15:-72.26;
   tube(slip,[[24.21,.553,z],[24.85,.014,z-a*.121],[25.64,-.343,z-a*.681]],.041,vanilla,12);
 }
 for(let i=0;i<15;i++){
   const ring=hoop(slip,26.994,-.797,-73.24,.148,.015,'!#ffe8b3',true);
   animate(ring,t=>{
     const v=Math.max(0,1-(t-started)/3.36),u=(t*1.62+i*.183)%1;
     ring.visible=v>0;
     ring.position.set(26.86+Math.sin(i*2.4)*(.49+u),-.806,-72.8-u*2.84);
     ring.scale.setScalar((.18+.164*u)*(1-u)*v);
   },20);
 }
 const starter=group(24.188,0,-71.23,-P/2,slip);
 block(24.188,-71.23,.401,.849);
 box(starter,0,.561,0,.627,1.122,.348,'#d85b31');
 sign(starter,0,.799,.183,.594,.374,'07',ink,vanilla,'PUMP START');
 cyl(starter,0,1.137,0,.163,.117,ink);
 ball(starter,0,1.218,0,.128,.093,.128,'!#ff5c29');
 glow(starter,0,1.234,0,'#ff6137',.613);
 street.resident(23.93,4.68,-71.23,'Swamp Rocket 07','', 'Rev ',()=>{
   started=last;
   return {text:'TUB 07  /  Three washer motors. One bath. Still has the plug.',note:113};
 });
}
