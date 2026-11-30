/** Bounded synthetic Metrics & Monitoring mechanism. No production side effects. */
export const actions=[{"id": "counter-reset", "label": "Reset replica A counter", "action": {"type": "counter-reset"}}, {"id": "users", "label": "Add one thousand User label values", "action": {"type": "users"}}];
export const demo=["counter-reset", "users"];
export const initial=()=>({reset:false,users:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='counter-reset')s.reset=true;else if(action.type==='users')s.users=true;else throw Error('Unknown metric action');
 return s;
}
export function describe(s){
 const prev=s.reset?[140,230]:[100,200],now=s.reset?[5,260]:[140,230],per=now.map((v,i)=>(v>=prev[i]?v-prev[i]:v)/10);
 const metrics={currentCounterTotal:now[0]+now[1],perSeriesRate:per[0]+per[1],naiveAggregateRate:(now[0]+now[1]-prev[0]-prev[1])/10,possibleSeries:24*(s.users?1000:1),resets:Number(s.reset)};
 const rows=[['Replica A',`${prev[0]} to ${now[0]}`,`${per[0]}/s reset-aware interval rate`],['Replica B',`${prev[1]} to ${now[1]}`,`${per[1]}/s interval rate`],['Aggregate',`${per[0]+per[1]}/s correct interval sum`,`${(now[0]+now[1]-prev[0]-prev[1])/10}/s naive aggregate delta`],['Label budget',`${24*(s.users?1000:1)} possible series`,'2 services × 4 routes × 3 statuses'+(s.users?' × 1000 Users':'')]];
 return {result:`Counter total ${now[0]+now[1]} is not a rate. Per-series interval rates sum to ${per[0]+per[1]}/s; possible series ${24*(s.users?1000:1)}. Preserve type, source and bounded identity.`,metrics,assumptions:"Two fixed adjacent-sample windows are ten seconds long. A detected reset treats the new cumulative value as post-reset observed increment; events between last scrape and reset may be unknowable. This is simplified arithmetic, not PromQL rate extrapolation. Series counts are a possible Cartesian-product budget, not a claim every combination is emitted.",
 view:{kind:'grid',title:"Counter resets and label dimensions change different questions",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
