// A specimen is drawn in a unit cylinder, local +Z facing the inspection plate.
// The tank owns scale, buoyancy and orientation. All geometry travels with it.
export const ledger=[
 ['Rent Jelly','It pays by the litre. This morning it folded itself in half.'],
 ['Spare Moon','Turns silver on the night shift. Still causes tides in the sinks upstairs.'],
 ['Plug Moth','The wing pattern matches an outlet that was discontinued in ZANG in 1974.'],
 ['Ringworm','Each loop is a birthday. It ate the middle of last year.'],
 ['Badge Crab','It uses the claw with the highest clearance.'],
 ['Bell Pear','The fruit rings just before a visitor enters. They have yet to find the tree.'],
 ['Mirror Fry','The smaller fish keeps swimming through a reflection of the larger one.'],
 ['Eye Brake','This one can stop an escalator by staring at it.'],
 ['Six Pens','We put a form in last night. By morning all six had resigned.'],
 ['Wage Snail','The interest on the shell is greater than the cost of the snail.'],
 ['Filing Angel','It has filed its own wings under miscellaneous.'],
 ['Night Watch','Open eyes indicate sleep. Do not disturb it by looking back.'],
 ['Little Ladder','Found climbing out of an empty timesheet.'],
 ['Office Palm','Holds every key. Only opens the lunchroom.'],
 ['Pocket Whale','Where its heart should be there is a coin return.'],
 ['Penny Fern','Its newest leaf bears a portrait of the gardener.'],
 ['Soprano','It sings the note missing from the pipe above your apartment.'],
 ['Fermata','It is holding its breath until the others finish.'],
 ['Bass','Resonates in a register only felt by the building.'],
 ['Double Iris','Its two pupils see different days of the week.'],
 ['Wind Sock','Swallows stale air and returns the smell of a place you miss.'],
 ['Staple Deer','The antlers grow a matching pair in the next room.'],
 ['Copy Cat','There were two. Both insist they are the carbon copy.'],
 ['Cork Star','The ocean used to come this far down. This is the stopper.'],
 ['Salt Bride','The dress grows another layer every time the tide turns.'],
 ['Choir of One','Inside this tank the same voice arrives twelve years apart.']
];
export function specimen(k,p,id){
 const {ball,hoop,line,tube,cyl,rock}=k;
 const pi=Math.PI,ink='#221630',ivory='#ffdfa4',turq='#44ffcf',red='#ff5481',gold='#ffaf44',blue='#96baff',lilac='#cc7af8';
 const c=[turq,red,blue,lilac,gold][id%5],d=[lilac,blue,gold,turq,red][id%5];
 const B=(x,y,z,a,b,h,color=c)=>ball(p,x,y,z,a,b,h,color);
 const R=(x,y,z,a,b,color=d,flat=false)=>hoop(p,x,y,z,a,b,color,flat);
 const L=(a,b,r,color=d,ratio=1)=>line(p,a,b,r,color,9,ratio);
 const T=(points,r,color=c)=>tube(p,points,r,color,14);
 const eye=(x,y,z,s=.13)=>{
   B(x,y,z,s,s*1.1,s,ivory);B(x,y,z+s*.6,s*.72,s*.94,s*.47,ink);
   B(x+s*.24,y+s*.43,z+s,s*.23,s*.23,s*.15,'!#fffbe8');
 };
 function fan(n,f){for(let i=0;i<n;i++){const a=i*2*pi/n;f(Math.sin(a),Math.cos(a),a,i)}}
 function pair(fn){fn(-1);fn(1)}
 const stem=(x,y,z)=>L([0,-.69,0],[x,y,z],.055,turq);
 switch(id){
 case 0:
   B(0,.27,0,.65,.63,.62);R(0,.09,0,.62,.063,red,true);eye(0,.27,.53,.29);
   fan(8,(a,b,q)=>T([[a*.42,.01,b*.42],[a*.58,-.36,b*.49],[a*.27+.11,-.74,b*.31],[a*.49,-1.19,b*.55]],.054,d));break;
 case 1:
   B(0,0,0,.59,.59,.59,ivory);R(0,0,0,.82,.051,'!'+gold).rotation.x=1.19;
   fan(5,(a,b)=>B(a*.41,b*.41,.45,.104,.104,.055,c));eye(0,0,.57,.2);B(.63,.63,0,.17,.17,.17);break;
 case 2:
   B(0,0,0,.17,.79,.21,ink);
   pair(s=>{for(const j of [-1,1]){
     B(s*.47,j*.33,0,.295,.536,.148,j>0?gold:red).rotation.z=-s*j*.54;
     eye(s*.49,j*.39,.13,.142);
   }L([s*.06,.55,0],[s*.39,1,0],.032);B(s*.39,1,0,.07,.07,.07,'!'+gold)});break;
 case 3:
   for(let i=0;i<7;i++)R(.15*Math.sin(i),.87-.29*i,0,.26+.053*i,.105,i%2?c:ivory,true).rotation.y=.19*Math.cos(i);
   pair(s=>eye(s*.136,.92,.23));break;
 case 4:
   B(0,0,0,.54,.39,.41);
   pair(s=>{eye(.22*s,.32,.29);for(let j=0;j<3;j++)T([[s*.3,0,0],[s*.74,-.03-j*.13,0],[s*.59,-.46-j*.18,.1]],.051);
    L([s*.38,0,0],[s*.63,.61,0],.078);B(s*.63,.64,0,.217,.29,.18,red);
    L([s*.71,.79,0],[s*.73,1.09,0],.11,red,.13);
   });break;
 case 5:
   B(0,-.15,0,.7,.66,.62);B(0,.34,0,.39,.58,.38);stem(.14,1,0);B(.36,.91,0,.36,.13,.11,gold).rotation.z=.37;
   R(0,-.42,0,.69,.068,gold,true);eye(0,.04,.55,.18);B(0,-.94,0,.18,.2,.18,d);break;
 case 6:
   pair(s=>{B(0,s*.38,0,.48,.29,.24,s>0?gold:turq);eye(s*.31,s*.38,.136,.108);
    pair(j=>B(-s*.57,s*.38+j*.12,0,.234,.11,.09,s>0?red:blue).rotation.z=-s*j*.64)});break;
 case 7:
   R(0,0,0,.63,.12,ivory);eye(0,0,0,.47);
   fan(15,(a,b)=>L([a*.65,b*.65,0],[a*.93,b*.93,0],.07,c,.23));break;
 case 8:
   fan(6,(a,b,q,i)=>{L([a*.46,-.66,b*.46],[a*.31,.69,b*.31],.105,i%2?c:d);
     L([a*.31,.69,b*.31],[a*.26,1,b*.26],.103,ivory,.04);eye(a*.46,-.67,b*.46,.1)});
   R(0,0,0,.45,.072,gold,true);break;
 case 9:
   B(0,-.55,0,.79,.25,.37,red);
   for(let i=0;i<4;i++)R(-.09,.12,i*.072,.58-i*.14,.105,i%2?turq:ivory);
   for(let j=0;j<2;j++){L([.54,-.45,0],[.54+.2*j,.07+j*.18,0],.052);eye(.54+.2*j,.07+j*.18,0,.117)}break;
 case 10:
   R(0,.82,0,.45,.031,'!'+gold,true);B(0,0,0,.23,.49,.19);eye(0,.16,.134,.16);
   pair(s=>{for(let j=0;j<6;j++)B(s*(.28+.083*j),-.45+.148*j,0,.106,.56,.08,j%2?ivory:d).rotation.z=-s*.47});break;
 case 11:
   B(0,0,0,.69,.83,.5,ink);
   for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)eye(i*.33,(j-1)*.37,.46-.06*Math.abs(i),.136);break;
 case 12:
   for(let i=0;i<11;i++){
     const a=i*.58,u=Math.sin(a)*.53,v=Math.cos(a)*.53,y=i*.18-.9;
     L([u,y,v],[-u,y,-v],.039,ivory);pair(s=>B(s*u,y,s*v,.106,.106,.106,s>0?c:d));
   }break;
 case 13:
   B(0,-.29,0,.53,.5,.3);eye(0,-.32,.26,.19);
   for(let i=-2;i<=2;i++)T([[i*.17,-.27,0],[i*.24,.38,.12],[i*.33,.97-i*i*.07,0]],.114,i%2?c:d);
   R(0,-.8,0,.29,.08,gold,true);break;
 case 14:
   B(0,0,0,.71,.53,.61,blue);B(0,-.16,.24,.63,.44,.43,ivory);
   pair(s=>{eye(s*.37,.07,.52,.105);B(s*.62,-.25,0,.16,.37,.19,blue).rotation.z=s*.72});
   B(0,-.21,.68,.23,.047,.04,ink);T([[0,.45,0],[0,.89,0],[.21,.83,0]],.037,turq);break;
 case 15:
   stem(0,.95,0);for(let i=0;i<8;i++){
     const s=i%2?1:-1;B(.32*s,i*.196-.65,0,.4,.155,.077,i%2?turq:gold).rotation.z=s*.54;
   }eye(0,.94,0,.12);break;
 case 16:
   cyl(p,0,-.19,0,.61,1.22,c,24,.34);R(0,-.8,0,.61,.067,ivory,true);B(0,.54,0,.38,.39,.38);
   eye(0,.63,.34,.19);B(0,.28,.37,.12,.16,.039,ink);
   pair(s=>T([[s*.21,.22,0],[s*.59,.44,0],[s*.72,.92,.1]],.086,ivory));break;
 case 17:
   B(0,0,0,.69,.73,.68,gold);
   pair(s=>{B(s*.34,.69,0,.122,.39,.15,red).rotation.z=-s*.45;eye(s*.27,.14,.6,.15)});
   B(0,-.22,.633,.2,.031,.046,ink);R(0,-.79,0,.36,.037,'!'+c,true);break;
 case 18:
   for(let i=-2;i<=2;i++){
     const y=1-.14*i*i;
     cyl(p,i*.29,0,0,.12,y*1.72,i%2?gold:c,14);
     R(i*.29,y*.86,0,.124,.042,ivory,true);eye(i*.29,-y*.44,.1,.098);
   }break;
 case 19:
   pair(s=>{R(0,s*.41,0,.389,.091,gold);eye(0,s*.41,0,.283)});
   fan(16,(a,b)=>B(.62*a,.84*b,0,.054,.072,.063,'!'+turq));break;
 case 20:
   for(let j=0;j<8;j++){
     const a=j*.7,r=.48-j*.046;
     R(Math.cos(a)*.29,.79-j*.215,Math.sin(a)*.28,r,.117,j%2?red:ivory,true).rotation.y=.4*Math.cos(a);
   }
   eye(.279,.84,.42,.162);break;
 case 21:
   B(0,-.23,0,.46,.68,.41);B(0,-.52,.36,.29,.24,.27,ivory);
   pair(s=>{eye(s*.224,-.21,.34,.1);T([[s*.24,.12,0],[s*.47,.52,0],[s*.62,1.07,0]],.065,gold);
     for(let j=0;j<3;j++)L([s*(.37+j*.096),.39+j*.18,0],[s*(.62+j*.11),.57+j*.18,.11],.057,gold,.22)});break;
 case 22:
   B(0,.22,0,.61,.46,.49,lilac);B(0,-.42,0,.48,.52,.43,ivory);
   pair(s=>{rock(p,.39*s,.67,0,.28,.42,.21,lilac);eye(s*.263,.23,.43,.133);B(.44*s,-.39,.25,.17,.28,.17,lilac)});
   T([[0,-.73,0],[.66,-.84,-.1],[.73,-.32,-.28]],.104,red);break;
 case 23:
   fan(5,(a,b,theta)=>{B(a*.44,b*.44,0,.178,.526,.2,gold).rotation.z=-theta;
     eye(a*.71,b*.71,.15,.082)});B(0,0,0,.37,.39,.32,c);R(0,0,.28,.22,.05,red);break;
 case 24:
   B(0,.54,0,.31,.34,.25,ivory);eye(0,.52,.23,.135);
   for(let i=0;i<5;i++)cyl(p,0,.12-i*.19,0,.44+i*.11,.35,i%2?lilac:ivory,12,.46);
   fan(9,(a,b)=>B(a*.34,.77,b*.27,.091,.23,.092,'!'+gold));break;
 case 25:
   fan(12,(a,b,q,i)=>{const z=Math.sin(3*q)*.27;
     B(a*.57,b*.65,z,.169,.21,.17,i%2?red:blue);eye(a*.58,b*.68,z+.12,.072);
     L([0,0,0],[a*.57,b*.65,z],.035,ivory)});
   B(0,0,0,.26,.33,.24,'!'+gold);break;
 default: throw Error('Missing specimen model '+id);
 }
}
