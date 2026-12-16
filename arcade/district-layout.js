// All positions are metres, +Z south. Adjacent edges are walkable along
// their entire overlap. Both the renderer and the collision pass use this list.
export const districts = [];
function deck(id,name,x0,x1,z0,z1,north,south,style) {
  districts.push({id,name,x0,x1,z0,z1,north,south,style});
}
deck('market','Enamel Market',-8,8,-16,12,0,0,'city');
deck('west','Private Shopping',-31,-8,-16,12,0,0,'city');
deck('east','Moth Club',8,31,-16,12,0,0,'city');
for (const x of [-18,18]) {
  deck('rise'+x,x<0?'Picker’s Rise':'Freight Ramp',x-3,x+3,-30,-16,3.5,0,'rise');
  deck('drop'+x,x<0?'Intake No. 1':'Intake No. 2',x-3,x+3,12,34,0,-9,'drop');
  deck('well'+x,'The Peristaltic',x-2.5,x+2.5,57,67,-9,-12,'deep');
}
deck('print','Trashland  /  Print Row',-32,32,-42,-30,3.5,3.5,'yard');
deck('quay','Scraplight Quay',-30,-24,-57,-42,3.5,3.5,'dock');
deck('beam','The Keeper’s End',-32,-20,-66,-57,3.5,3.5,'dock');
deck('span','Bottle Bridge',-20,-4,-62,-58,3.5,3.5,'dock');
deck('lily','Gongfrog  /  Lily Court',-4,9,-67,-55,3.5,3.5,'dock');
deck('root','Singing Walk',-4,0,-55,-42,3.5,3.5,'dock');
deck('bend','The Dogleg',9,20,-60,-56,3.5,3.5,'dock');
deck('swamp','Swamp Rocket  /  Pit Lane',20,32,-65,-53,3.5,3.5,'dock');
deck('spur','Pontoon No. 7',25,29,-53,-42,3.5,3.5,'dock');
deck('cut','Net Exchange',0,25,-50,-46,3.5,3.5,'dock');
deck('gut','Gut Punch  /  Nursery',-28,0,34,57,-9,-9,'gut');
deck('specimen','Gut Punch  /  Dispatch',0,28,34,57,-9,-9,'gut');
deck('boss','Gut Punch  /  Lower Management',-25,25,67,80,-12,-12,'gut');
// Side streets open through the backs of the original blocks. Rooms meet at
// thresholds, so a visitor can walk through a shop and leave by another door.
function flat(id,name,a,b,c,d,y=0,style='city'){deck(id,name,a,b,c,d,y,y,style)}
flat('spin','Spin District',-70,-43,-18,-5);
flat('arc','Arcade Steps',-43,-31,-13,-7);
flat('lace','Lace Alley',-48,-42,-5,1);
flat('rinse','Rinse Lane',-70,-62,-5,6);
flat('suds','Spin Cycle  /  All-night Laundry',-62,-48,-5,6);
flat('post','Post Office  /  Dead Letters',-48,-35,1,14);
flat('stamp','Stamp Street',-35,-31,8,12);
flat('naps','Eight Minute Hotel',-70,-48,6,19);
flat('booth','Wake-up Call',-78,-70,9,15);
flat('seat','Cinema for One',-79,-70,-16,-6);
flat('sun','East Exchange',31,44,-12,-6);
flat('night','Night Orchard',44,70,-17,-1);
flat('atrium','Cloud Arcade',44,53,-1,9);
flat('baths','Steam Club',58,76,-1,14);
flat('towel','Towel Exchange',53,58,3,7);
flat('balcony','Pollen Gallery',70,78,-11,-1);
flat('garden','Rain Court',36,58,9,19);
flat('spoke','Orbit Walk',31,36,6,12);
flat('bendE','Orbit Walk',36,42,4,9);
deck('climbL','The Wash Line',-63,-57,-32,-18,3.5,0,'rise');
deck('climbR','Glasshouse Hill',48,54,-32,-17,3.5,0,'rise');
deck('bile','Laundry Return',-61,-55,19,34,0,-9,'drop');
deck('sump','Hot Spring  /  Outflow',63,69,14,34,0,-9,'drop');

const island=(id,name,x0,x1,z0,z1,s='dock')=>flat(id,name,x0,x1,z0,z1,3.5,s);
island('westPier','Tumbler Wharf',-47,-32,-39,-34);
island('melt','Crate Kiln',-68,-47,-47,-32,'yard');
island('mill','Salvage Mill',-62,-56,-56,-47);
island('float','Float Parade',-51,-47,-56,-47);
island('kiln','Kiln Yard',-47,-41,-51,-39,'yard');
island('hifi','Hi-Fi  /  Community Radio',-69,-45,-69,-56,'yard');
island('cable','Cable Ferry',-45,-32,-64,-60);
island('can','East Canning',32,48,-38,-33);
island('fern','The Bottle Garden',48,72,-49,-32,'yard');
island('stem','Seed Library',42,48,-51,-41);
island('pipe','Green Pipe',51,56,-59,-49);
island('pail','Bucket Run',66,70,-62,-49);
island('pit','Swamp Rocket  /  Launch apron',20,32,-66.6,-65);
island('slip','Swamp Rocket  /  Slip 07',22.25,24.35,-72.5,-66.6);
island('tide','Tide Tables',32,44,-61,-56);
island('fins','Fin Market',44,66,-74,-59);
island('catch','Catch of the Day',44,49,-59,-51);
island('tub','Dredge Dock',66,77,-73,-62,'yard');
island('hook','Hook Lane',-56,-50,-85,-69);
island('gully','The Narrows',-50,-16,-85,-80);
island('nest','Nest Island',-16,6,-91,-76,'yard');
island('weir','The Spillway',6,32,-84,-79);
island('marsh','Paddle Marsh',32,57,-89,-79);
island('net','Knot Lane',48,54,-79,-74);
island('house','Dead Air',-69,-56,-88,-78);
island('cross','Bell Rope',-13,-8,-76,-62);

const lab=(id,name,a,b,c,d,y=-9)=>flat(id,name,a,b,c,d,y,'gut');
// The west organ wraps a quiet core. Three choices across the east wing.
lab('left','Afferent  /  West',-43,-28,36,42);
lab('lobe','Molt Ward',-73,-43,34,46);
lab('throat','Hush Valve',-64,-58,46,55);
lab('gland','Memory Gland',-77,-64,49,64);
lab('choir','Choir Pit',-58,-44,49,62);
lab('drain','Tear Duct',-44,-28,50,56);
lab('duct','Ear Canal',-49,-44,46,49);
lab('sip','Sip Station',-64,-58,59,64);
lab('vest','The Vestibule',-44,-32,56,64);
deck('turn','Recovery  /  Lower',-40,-34,64,74,-9,-12,'deep');
deck('down','Sluice No. 9',-73,-67,64,75,-9,-12,'deep');
lab('right','Efferent  /  East',28,46,48,54);
lab('pod','Osmosis Lab',33,50,34,43);
lab('eye','Focusing Chamber',46,60,43,58);
lab('rim','Retina',50,60,35,40);
lab('lung','Respiration',60,76,34,49);
lab('anvil','The Anvil',28,33,36,41);
lab('flow','Side Stream',66,72,49,58);
lab('bellows','The Bellows',54,78,58,66);
lab('ducts','Short Breath',36,46,54,62);
deck('link','Ciliary Canal',39,45,62,74,-9,-12,'deep');
deck('slip','Quiet Descent',62,68,66,77,-9,-12,'deep');
const low=(id,name,a,b,c,d)=>lab(id,name,a,b,c,d,-12);
low('union','Night Shift Union',-77,-54,75,91);
low('molar','Molar Passage',-54,-43,81,87);
low('teeth','Loose Teeth',-43,-32,74,88);
low('rootLab','Root Office',-32,-25,74,79);
low('rightHall','The Printer',25,38,69,76);
low('clerk','Duplicate Records',38,52,74,87);
low('read','Reading Room',52,61,79,85);
low('sleep','Dormant Stock',61,73,77,94);
low('hall','Internal Mail',-8,8,80,90);
low('loop','Sorting Loop',8,45,87,93);
low('fax','Fax Garden',-39,-8,88,95);
deck('finalL','Glass Descent',-33,-27,95,106,-12,-16,'deep');
deck('finalR','Salt Descent',19,25,93,106,-12,-16,'deep');
lab('deepest','Brine Chapel',-37,-14,106,122,-16);
lab('hymn','The Hymn',-14,3,109,115,-16);
lab('silent','The Quiet Engine',3,32,106,122,-16);
lab('echo','Echo Passage',-20,12,122,128,-16);
lab('reverb','Reverb',-6,-1,115,122,-16);
export const excursions={
 slip:['Swamp Rocket • Slip 07',22.66,-68.21,-1.166,-.375],
 crab:['Badge Crab',12,34.89,Math.PI,.201], moon:['Spare Moon',-6.8,37.85,Math.PI,.214],
 exchange:['Civic Exchange',-45.36,-5.57,.814,.523], pour:['Second Pour',-12.12,-40.95,3.029,.428],
 jelly:['Rent Jelly',-12,34.8,Math.PI,.221], moth:['Plug Moth',-10,44.7,Math.PI,.197],
 laundry:['Spin Cycle',-55,4,0,.06], hotel:['Eight Minute Hotel',-61,15.7,-.908,.126], orchard:['Night Orchard',47,-8,-1.57,.11],
 baths:['Steam Club',66,11,0,.09], radio:['Community Radio',-55,-57,0,.13], nursery:['Bottle Garden',51,-35,-.89,.13],
 nest:['Nest Island',-7,-78,0,.1], choir:['Choir Pit',-45.25,55.5,1.57,.162], lens:['Focusing Chamber',48,51,-1.57,.09],
 records:['Duplicate Records',40,83,-.93,.12], chapel:['Brine Chapel',-29.5,107.4,Math.PI,.17], quiet:['Quiet Engine',6,114,-1.57,.18]
};
export const arrivals = {
  ...Object.fromEntries(Object.entries(excursions).map(([id,[name,...point]])=>[id,point])),
  corridor:[0,10.2,0,.045], market:[.35,7,0,.075], trashland:[-19.2,-35.65,-1.26,.04],
  works:[-17.8,35,-2.22,.056], 'gut-punch':[-17.8,35,-2.22,.056], swamp:[22,-55,-.51,.01],
  depths:[-17,70,-1.84,.04]
};
const PI=Math.PI;
export function districtDoors(games) {
  return [['home',0,12,PI],['zonk',-31,5,PI/2],['landfill',-30,-42,0],['kingfisher',-8,57,PI]]
    .map(([id,x,z,yaw])=>{
      const cell=cellAt(x,z), y=levelAt(cell,z);
      const nx=-Math.sin(yaw), nz=-Math.cos(yaw);
      return {id:id==='home'?id:'door:'+id, game:games.find(g=>g.id===id),cell,x,y,z,nx,nz,yaw,
        arrival:{x:x-nx*1.75,z:z-nz*1.75,yaw:yaw+Math.PI}};
    });
}
// Preserve declaration order on shared edges, including negative coordinates.
const sectors=new Map();
const sector=(x,z)=>Math.floor(x/10)+Math.floor(z/10)*65536;
for(const d of districts){
  for(let x=Math.floor(d.x0/10)*10;x<=d.x1;x+=10)
    for(let z=Math.floor(d.z0/10)*10;z<=d.z1;z+=10){
      const id=sector(x,z);
      if(!sectors.has(id))sectors.set(id,[]);
      sectors.get(id).push(d);
    }
}
export const cellAt=(x,z)=>sectors.get(sector(x,z))?.find(c=>x>=c.x0 && x<=c.x1 && z>=c.z0 && z<=c.z1);
export const levelAt=(c,z)=>c.north+(c.south-c.north)*(z-c.z0)/(c.z1-c.z0);
export const floorAt=(x,z)=>levelAt(cellAt(x,z),z);
export function edges(c) {
  const result=[];
  for(const side of ['x0','x1','z0','z1']){
    const axis=side[0], span=axis==='x'?'z':'x', opposite=axis+(side[1]==='0'?1:0);
    const lo=c[span+'0'],hi=c[span+'1'];
    const joins=districts.filter(o=>o[opposite]===c[side]&&o[span+'1']>lo&&o[span+'0']<hi);
    let a=lo;
    for(const o of joins.sort((u,v)=>u[span+'0']-v[span+'0'])){
      const b=o[span+'0'];
      if(b>a) result.push([side,a,b]);
      a=Math.max(a,o[span+'1']);
    }
    if(a<hi)result.push([side,a,hi]);
  }
  return result;
}
const footprint = [[0,0],[1,0],[-1,0],[0,1],[0,-1],[.71,.71],[.71,-.71],[-.71,.71],[-.71,-.71]];
export function canWalkDistrict(x,z,blocks) {
  if (blocks.some(([bx,bz,rx,rz])=>Math.abs(x-bx)<rx+.26 && Math.abs(z-bz)<rz+.26)) return false;
  return footprint.every(([dx,dz])=>Boolean(cellAt(x+dx*.27,z+dz*.27)));
}
export function crossingPortal(doors,from,x,z) {
  return doors.find(d=>d.cell===cellAt(from.x,from.z)
    && (d.x-from.x)*d.nx+(d.z-from.z)*d.nz>=.36 && (d.x-x)*d.nx+(d.z-z)*d.nz<.36
    && Math.abs((x-d.x)*d.nz-(z-d.z)*d.nx)<1.08);
}
