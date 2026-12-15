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
export const arrivals = {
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
export const cellAt=(x,z)=>districts.find(c=>x>=c.x0 && x<=c.x1 && z>=c.z0 && z<=c.z1);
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
