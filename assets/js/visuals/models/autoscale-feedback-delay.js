/** Bounded synthetic Horizontal Pod Autoscaling mechanism. No production side effects. */
export const actions=[{"id": "demand", "label": "Raise CPU demand to three", "action": {"type": "demand"}}, {"id": "evaluate", "label": "Evaluate HPA recommendation", "action": {"type": "evaluate"}}, {"id": "warmup", "label": "Advance one warmup interval", "action": {"type": "warmup"}}, {"id": "request", "label": "Halve CPU requests", "action": {"type": "request"}}];
export const demo=["demand", "evaluate", "warmup", "warmup", "warmup", "warmup"];
export const initial=()=>({demand:1,request:1,desired:2,ready:2});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='demand')s.demand=3;else if(action.type==='request')s.request=0.5;else if(action.type==='evaluate')s.desired=Math.max(2,Math.min(6,Math.ceil(s.demand/(s.request*.5))));else if(action.type==='warmup'){if(s.ready<s.desired)s.ready++;}else throw Error('Unknown autoscale action');
 return s;
}
export function describe(s){
 const utilization=s.demand/(s.ready*s.request)*100;
 const metrics={cpuDemand:s.demand,cpuRequest:s.request,utilizationPercent:Math.round(utilization),desired:s.desired,ready:s.ready,pending:s.desired-s.ready,oracleSessions:s.ready*12,overBudget:Number(s.ready*12>48)};
 const rows=[['Pricing CPU',`${s.demand} demand / ${s.request} request each`,`${Math.round(utilization)}% observed utilization`],['Controller intent',`${s.desired} desired`,'50% target; bounds 2 to 6'],['Serving capacity',`${s.ready} ready`,`${s.desired-s.ready} awaiting warmup`],['Oracle pools',`${s.ready*12} / 48 potential sessions`,s.ready*12>48?'over budget':'within budget']];
 return {result:`Desired ${s.desired}; ready ${s.ready}; CPU utilization ${Math.round(utilization)}%. Potential Oracle sessions ${s.ready*12}/48. New capacity is delayed and its dependency claim remains explicit.`,metrics,assumptions:"This Kubernetes alternative uses one balanced CPU-bound Pricing workload with fresh metrics, 50% request-normalized target and bounds 2–6. Each explicit warmup interval makes at most one requested replica ready. Each ready replica may claim twelve Oracle sessions against an illustrative 48 allocation. Real HPA tolerance, metric gaps, startup treatment and scale-down stabilization are intentionally not implemented.",
 view:{kind:'grid',title:"HPA desired replicas and ready capacity evolve separately",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
