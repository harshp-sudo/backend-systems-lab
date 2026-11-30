/** Bounded synthetic Stress Testing mechanism. No production side effects. */
export const actions=[{"id": "overload", "label": "Apply one overload interval", "action": {"type": "overload"}}, {"id": "recover", "label": "Recover at normal demand", "action": {"type": "recover"}}, {"id": "pause", "label": "Pause new demand for one interval", "action": {"type": "pause"}}];
export const demo=["overload", "overload", "overload", "recover", "pause"];
export const initial=()=>({queue:0,completed:0,rejected:0,intervals:0});
export function transition(state,action){
 const s=structuredClone(state);
 const demand=action.type==='overload'?6:action.type==='recover'?2:action.type==='pause'?0:null;if(demand===null)throw Error('Unknown stress action');if(s.intervals<12){const available=s.queue+demand,done=Math.min(4,available),left=available-done;s.completed+=done;s.queue=Math.min(12,left);s.rejected+=Math.max(0,left-12);s.intervals++;}
 return s;
}
export function describe(s){

 const metrics={backlog:s.queue,completed:s.completed,rejected:s.rejected,intervals:s.intervals,capacity:4};
 const rows=[['Quote capacity','4 completions / interval',`${s.completed} completed total`],['Accepted waiting work',`${s.queue} / 12 queued`,'normal-demand recovery has 2 spare slots'],['Overload outcome',`${s.rejected} rejected`,`${s.intervals} bounded intervals observed`]];
 return {result:`Backlog ${s.queue}/12; ${s.rejected} rejected; ${s.completed} completed. Capacity remains four per interval, and new normal demand consumes two of those slots.`,metrics,assumptions:"Equivalent synthetic jobs use a four-completion interval capacity. Overload offers six, normal offers two and paused offers zero. Waiting is bounded at twelve after service; excess is rejected before acceptance. At most twelve intervals are modeled; no retries or failures alter the arithmetic.",
 view:{kind:'grid',title:"Recovery needs capacity left after new admitted work",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
