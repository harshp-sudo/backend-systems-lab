/** Bounded synthetic Thread Pools mechanism. No production side effects. */
export const actions=[{"id": "burst", "label": "Submit six document jobs", "action": {"type": "burst"}}, {"id": "workers", "label": "Add two workers", "action": {"type": "workers"}}, {"id": "interval", "label": "Complete one CPU interval", "action": {"type": "interval"}}];
export const demo=["burst", "workers", "interval"];
export const initial=()=>({workers:2,active:0,queued:0,rejected:0,completed:0,submitted:false,ticks:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='burst'){if(!s.submitted){s.submitted=true;for(let i=0;i<6;i++){if(s.active<s.workers)s.active++;else if(s.queued<2)s.queued++;else s.rejected++;}}}else if(action.type==='workers'){s.workers=4;while(s.queued&&s.active<s.workers){s.queued--;s.active++;}}else if(action.type==='interval'){const done=Math.min(2,s.active);s.active-=done;s.completed+=done;s.ticks=Math.min(9,s.ticks+1);while(s.queued&&s.active<s.workers){s.queued--;s.active++;}}else throw Error('Unknown worker action');
 return s;
}
export function describe(s){

 const metrics={workers:s.workers,active:s.active,queued:s.queued,rejected:s.rejected,completed:s.completed,cpuCapacity:2};
 const rows=[['Document workers',`${s.active} / ${s.workers} active`,'execution slots are reused'],['Waiting room',`${s.queued} / 2 queued`,`${s.rejected} rejected`],['CPU allocation','2 jobs per interval',`${s.completed} completed`]];
 return {result:`${s.active} active, ${s.queued} queued, ${s.rejected} rejected; ${s.completed} completed. Worker count ${s.workers} does not change the assumed two-core service ceiling.`,metrics,assumptions:"One fixed six-job burst contains equal CPU-bound document tasks requiring one core-interval each. The service has two cores, initially two workers and two waiting slots; adding workers selects four. A repeated burst does not submit another experiment. No I/O waits or real thread scheduling are simulated.",
 view:{kind:'grid',title:"Workers, queue space and CPU capacity are separate limits",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
