/** Bounded synthetic Graceful Shutdown mechanism. No production side effects. */
export const actions=[{"id": "shutdown", "label": "Begin shutdown", "action": {"type": "shutdown"}}, {"id": "late", "label": "Try late request", "action": {"type": "late"}}, {"id": "short", "label": "Finish short request", "action": {"type": "short"}}, {"id": "job", "label": "Complete durable job", "action": {"type": "job"}}, {"id": "deadline", "label": "Reach shutdown deadline", "action": {"type": "deadline"}}];
export const demo=["shutdown", "late", "short", "deadline"];
export const initial=()=>({admit:true,short:true,shortCompleted:0,shortStopped:0,job:true,completed:0,rejected:0,ack:0,redelivery:0,expired:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='shutdown')s.admit=false;else if(action.type==='late'){if(!s.admit)s.rejected=1;}else if(action.type==='short'){if(s.short&&!s.expired){s.short=false;s.shortCompleted=1;s.completed++;}}else if(action.type==='job'){if(s.job&&!s.expired){s.job=false;s.completed++;s.ack=1;}}else if(action.type==='deadline'){if(!s.admit){s.expired=true;if(s.job){s.job=false;s.redelivery=1;}if(s.short)s.shortStopped=1;s.short=false;}}else throw Error('Unknown shutdown action');
 return s;
}
export function describe(s){

 const metrics={admitting:Number(s.admit),inflight:Number(s.short)+Number(s.job),completed:s.completed,shortCompleted:s.shortCompleted,shortStopped:s.shortStopped,rejected:s.rejected,jobAck:s.ack,redelivery:s.redelivery};
 const rows=[['New requests',s.admit?'admission open':'admission closed',s.rejected?'late request rejected':'no late rejection yet'],['Short Quote request',s.short?'in flight':s.shortCompleted?'completed':s.shortStopped?'stopped at deadline':'not running','drain before dependency cleanup'],['Durable IntegrationJob',s.job?'in flight':s.ack?'completed and acknowledged':s.redelivery?'redelivery owed':'not completed','ack only after durable outcome']];
 return {result:`Admission ${s.admit?'open':'closed'}; ${Number(s.short)+Number(s.job)} in flight; job acknowledgment ${s.ack}; redelivery obligation ${s.redelivery}. Shutdown must preserve truthful completion.`,metrics,assumptions:"Two fixed items begin in flight: a short request and one durable job. A named deadline action represents the end of a shared grace budget. Unfinished durable work is left recoverable/redeliverable and never marked complete. The short request is stopped at deadline; unknown writes would additionally need stable identity/status reconciliation.",
 view:{kind:'grid',title:"Stop admission, drain and preserve unfinished job ownership",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
