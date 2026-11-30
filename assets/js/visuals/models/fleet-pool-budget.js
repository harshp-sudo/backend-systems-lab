/** Bounded synthetic Connection Pooling mechanism. No production side effects. */
export const actions=[{"id": "tasks", "label": "Scale to sixty tasks", "action": {"type": "tasks"}}, {"id": "overlap", "label": "Overlap two deployment generations", "action": {"type": "overlap"}}, {"id": "pool", "label": "Reduce pool to six", "action": {"type": "pool"}}, {"id": "workers", "label": "Use one worker per task", "action": {"type": "workers"}}];
export const demo=["tasks", "overlap", "pool", "workers"];
export const initial=()=>({pool:12,workers:4,tasks:30,overlap:1});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='tasks')s.tasks=60;else if(action.type==='overlap')s.overlap=2;else if(action.type==='pool')s.pool=6;else if(action.type==='workers')s.workers=1;else throw Error('Unknown pool-budget action');
 return s;
}
export function describe(s){
 const sessions=s.pool*s.workers*s.tasks*s.overlap;
 const metrics={sessions,overBudget:Number(sessions>3000),pool:s.pool,workers:s.workers,tasks:s.tasks,generations:s.overlap};
 const rows=[['One worker pool',`${s.pool} potential sessions`,`${s.workers} workers per task`],['Fleet',`${s.tasks} tasks`,`${s.overlap} active generations`],['Oracle allocation',`${sessions} / 3000 potential sessions`,sessions>3000?'over budget':'within budget']];
 return {result:`${s.pool} × ${s.workers} × ${s.tasks} × ${s.overlap} = ${sessions} potential sessions. ${sessions>3000?'The fleet exceeds its allocation.':'Session arithmetic fits, but execution capacity and tail waits still need measurement.'}`,metrics,assumptions:"Fixed choices follow the anchor’s maximum 60-task/4-worker/12-connection envelope. The initial fleet has 30 tasks; a full two-generation overlap is a deliberately conservative bounded example. A 3,000-session allocation is illustrative, excludes other uncounted clients by assumption and is not an Oracle capacity recommendation.",
 view:{kind:'grid',title:"Fleet multiplication dominates a locally small connection pool",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
