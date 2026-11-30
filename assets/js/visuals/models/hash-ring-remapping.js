/** Bounded synthetic Consistent Hashing mechanism. No production side effects. */
export const actions=[{"id": "add-token", "label": "Insert D at token 60", "action": {"type": "add-token"}}, {"id": "virtual-tokens", "label": "Give D tokens 20 and 60", "action": {"type": "virtual-tokens"}}, {"id": "remove-d", "label": "Remove D tokens", "action": {"type": "remove-d"}}];
export const demo=["add-token", "virtual-tokens", "remove-d"];
export const initial=()=>({mode:"base"});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='add-token')s.mode='single';else if(action.type==='virtual-tokens')s.mode='virtual';else if(action.type==='remove-d')s.mode='base';else throw Error('Unknown ring action');
 return s;
}
export function describe(s){
 const keys=[5,15,35,45,55,65,75,95];const base=[[10,'A'],[40,'B'],[80,'C']];const ring=[...base,...(s.mode==='single'?[[60,'D']]:s.mode==='virtual'?[[20,'D'],[60,'D']]:[])].sort((a,b)=>a[0]-b[0]);const owner=(k,r)=>(r.find(t=>t[0]>=k)??r[0])[1];const owners=keys.map(k=>owner(k,ring));const counts=[...new Set(ring.map(t=>t[1]))].map(n=>owners.filter(o=>o===n).length);
 const metrics={tokens:ring.length,owners:counts.length,remapped:keys.filter(k=>owner(k,ring)!==owner(k,base)).length,maxKeys:Math.max(...counts)};
 const rows=keys.map((k,i)=>[`Key ${k}`,`Owner ${owners[i]}`,owners[i]===owner(k,base)?'unchanged':'moved to D']);
 return {result:`${keys.filter(k=>owner(k,ring)!==owner(k,base)).length} of 8 keys change owner; the largest owner holds ${Math.max(...counts)} sampled keys. Placement alone copies no data.`,metrics,assumptions:"Ring positions are fixed in 0–99. Base tokens A10, B40 and C80 use clockwise successor ownership. Eight hand-picked keys illustrate ownership, not random-distribution guarantees. D may hold one token or two virtual tokens; no replication or migration is simulated.",
 view:{kind:'grid',title:"Fixed-position keys move only across edited ring intervals",columns:["Fixed key position", "Clockwise successor", "Compared with base map"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
