/** Bounded synthetic Horizontal vs Vertical Scaling mechanism. No production side effects. */
export const actions=[{"id": "larger-worker", "label": "Double worker size", "action": {"type": "larger-worker"}}, {"id": "more-instances", "label": "Add Pricing instances", "action": {"type": "more-instances"}}, {"id": "heavy-matrix", "label": "Try a large scenario matrix", "action": {"type": "heavy-matrix"}}, {"id": "restore-demand", "label": "Restore small scenario matrices", "action": {"type": "restore-demand"}}];
export const demo=["heavy-matrix", "more-instances", "larger-worker"];
export const initial=()=>({instances:2,size:1,matrix:1});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='larger-worker')s.size=2;else if(action.type==='more-instances')s.instances=4;else if(action.type==='heavy-matrix')s.matrix=2;else if(action.type==='restore-demand')s.matrix=1;else throw Error('Unknown capacity action');
 return s;
}
export function describe(s){

 const metrics={instances:s.instances,perInstance:s.size,totalCapacity:s.instances*s.size,dbSessions:s.instances*12,documentFits:Number(s.size>=s.matrix)};
 const rows=[['Pricing fleet',`${s.instances} instances`,`${s.instances*s.size} compute units`],['One worker',`${s.size} memory units`,s.size>=s.matrix?'matrix fits':'matrix cannot fit'],['Oracle pool budget',`${s.instances*12} / 36 sessions`,s.instances*12>36?'over budget':'within budget']];
 return {result:`The fleet has ${s.instances*s.size} compute units; this matrix ${s.size>=s.matrix?'fits':'does not fit'} one worker. Potential Oracle sessions: ${s.instances*12} of 36.`,metrics,assumptions:"Two initial Pricing workers each have one compute/memory unit and a 12-session pool. Four instances are the bounded scale-out choice. Oracle has a synthetic 36-session allocation. A matrix cannot split across workers; throughput is not predicted.",
 view:{kind:'grid',title:"Capacity shape and shared sessions change separately",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
