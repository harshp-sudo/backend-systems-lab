/** Bounded synthetic Leader Election mechanism. No production side effects. */
export const actions=[{"id": "partition", "label": "Isolate controller A", "action": {"type": "partition"}}, {"id": "elect", "label": "B requests majority election", "action": {"type": "elect"}}, {"id": "install", "label": "Install elected epoch at job owner", "action": {"type": "install"}}, {"id": "old-command", "label": "Send A’s delayed instruction", "action": {"type": "old-command"}}, {"id": "heal", "label": "Reconnect controller A", "action": {"type": "heal"}}];
export const demo=["partition", "elect", "install", "old-command", "heal"];
export const initial=()=>({split:false,term:1,leader:"A",resourceEpoch:1,rejected:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='partition')s.split=true;else if(action.type==='elect'){if(s.split){s.term=2;s.leader='B';}}else if(action.type==='install')s.resourceEpoch=s.term;else if(action.type==='old-command')s.rejected=Number(s.resourceEpoch>1);else if(action.type==='heal')s.split=false;else throw Error('Unknown election action');
 return s;
}
export function describe(s){

 const metrics={term:s.term,votes:s.split?2:3,resourceEpoch:s.resourceEpoch,oldRejected:s.rejected,isolatedA:Number(s.split)};
 const rows=[['Controller A',s.split?'isolated, believes term 1':`connected, observes term ${s.term}`,'self-belief is not write authority'],['Majority B + C',`${s.split?2:3} reachable voters`,`leader ${s.leader}, term ${s.term}`],['IntegrationJob owner',`epoch ${s.resourceEpoch}`,s.rejected?'rejected old instruction':'no obsolete rejection yet']];
 return {result:`Leader ${s.leader} in term ${s.term}; job owner enforces epoch ${s.resourceEpoch}. ${s.rejected?'A’s obsolete instruction was rejected.':'Election alone has not demonstrated rejection of delayed work.'}`,metrics,assumptions:"Three fixed voting members use a simplified majority election with B and C reachable after A isolates. Their logs are assumed eligible and vote state durable. Only terms 1 and 2 are modeled. The job owner atomically enforces an installed epoch; this is not a full Raft implementation or an exactly-once external effect guarantee.",
 view:{kind:'grid',title:"Election and effect-boundary authority are separate",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
