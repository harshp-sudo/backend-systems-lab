/** Bounded synthetic Saga Pattern mechanism. No production side effects. */
export const actions=[{"id": "reserve", "label": "Reserve Vehicle", "action": {"type": "reserve"}}, {"id": "notify", "label": "Send provisional notification", "action": {"type": "notify"}}, {"id": "fail-transfer", "label": "Fail document transfer", "action": {"type": "fail-transfer"}}, {"id": "fail-compensate", "label": "Fail reservation release", "action": {"type": "fail-compensate"}}, {"id": "compensate", "label": "Complete reservation release", "action": {"type": "compensate"}}];
export const demo=["reserve", "notify", "fail-transfer", "fail-compensate", "compensate"];
export const initial=()=>({reserved:0,observed:0,failed:0,pending:0,released:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='reserve'){if(!s.failed&&!s.released)s.reserved=1;}else if(action.type==='notify'){if(s.reserved)s.observed=1;}else if(action.type==='fail-transfer'){if(s.reserved){s.failed=1;s.pending=1;}}else if(action.type==='fail-compensate'){if(s.failed)s.pending=1;}else if(action.type==='compensate'){if(s.pending){s.reserved=0;s.released=1;s.pending=0;}}else throw Error('Unknown saga action');
 return s;
}
export function describe(s){

 const metrics={reserved:s.reserved,observedEffects:s.observed,compensationPending:s.pending,released:s.released};
 const rows=[['Vehicle reservation',s.reserved?'held':s.released?'released':'not started','local committed effect'],['Document transfer',s.failed?'failed':'not attempted',s.pending?'recovery obligation pending':'inspect workflow state'],['Notification',s.observed?'already observed':'not sent','release cannot unsend it']];
 return {result:`Vehicle ${s.reserved?'reserved':s.released?'released':'not reserved'}; compensation ${s.pending?'pending':'not pending'}; ${s.observed} notification already observed. Corrections do not erase history.`,metrics,assumptions:"A fixed Vehicle reservation is compensable until document transfer completes. The example models a failed transfer and release only; the provisional notification is externally observed and cannot be erased. Each action uses one stable step identity. This does not implement provider authorization/refund semantics.",
 view:{kind:'grid',title:"A compensation is new work with visible obligations",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
