/** Bounded synthetic CAP Theorem mechanism. No production side effects. */
export const actions=[{"id": "partition", "label": "Partition regions A and B", "action": {"type": "partition"}}, {"id": "write-disable", "label": "A completes disable", "action": {"type": "write-disable"}}, {"id": "read-local", "label": "B returns local value", "action": {"type": "read-local"}}, {"id": "read-authority", "label": "B requires current authority", "action": {"type": "read-authority"}}, {"id": "heal", "label": "Heal and synchronize", "action": {"type": "heal"}}];
export const demo=["partition", "write-disable", "read-local", "read-authority", "heal"];
export const initial=()=>({split:false,a:0,b:0,completed:0,violations:0,refused:0,last:"No operation yet"});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='partition')s.split=true;else if(action.type==='write-disable'){s.a=1;if(!s.split)s.b=1;s.completed=1;s.last='A acknowledged disabled';}else if(action.type==='read-local'){s.violations=Math.max(s.violations,Number(s.completed===1&&s.b===0));s.last=s.b?'B returned disabled':'B returned enabled';}else if(action.type==='read-authority'){if(s.split){s.refused=1;s.last='B refuses current read';}else{s.b=s.a;s.last=s.b?'B returned disabled':'B returned enabled';}}else if(action.type==='heal'){s.split=false;s.b=s.a;s.last='Propagation resumed';}else throw Error('Unknown CAP action');
 return s;
}
export function describe(s){

 const metrics={partitioned:Number(s.split),aDisabled:s.a,bDisabled:s.b,violations:s.violations,refused:s.refused};
 const rows=[['Region A',s.a?'disabled':'enabled',s.completed?'disable acknowledged':'initial value'],['Region B',s.b?'disabled':'enabled',s.last],['Link',s.split?'partitioned':'connected',s.violations?'history violated linearizability':s.refused?'read availability sacrificed':'no conflicting read observed']];
 return {result:`${s.last}. Observed stale-after-completion reads: ${s.violations}; refused current reads: ${s.refused}. Healing cannot erase a response already exposed.`,metrics,assumptions:"Two crash-free regions share one disable register. Disable completes at A before a later read begins at B. A partition blocks all cross-region messages. Returning the register value is the modeled successful read; a refusal protects safety but is not CAP read availability. No real access permission is changed.",
 view:{kind:'grid',title:"A completed disable constrains B’s later read",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
