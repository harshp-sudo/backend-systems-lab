/** Bounded synthetic Two-Phase Commit (2PC) mechanism. No production side effects. */
export const actions=[{"id": "prepare", "label": "Prepare both participants", "action": {"type": "prepare"}}, {"id": "crash", "label": "Lose coordinator", "action": {"type": "crash"}}, {"id": "recover", "label": "Recover coordinator log", "action": {"type": "recover"}}, {"id": "commit", "label": "Record durable commit", "action": {"type": "commit"}}, {"id": "deliver", "label": "Deliver recorded decision", "action": {"type": "deliver"}}, {"id": "abort", "label": "Required participant votes no", "action": {"type": "abort"}}];
export const demo=["prepare", "crash", "recover", "commit", "deliver"];
export const initial=()=>({a:"active",b:"active",coordinator:true,decision:"none"});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='prepare'){if(s.decision==='none'&&s.coordinator){s.a='prepared';s.b='prepared';}}else if(action.type==='crash')s.coordinator=false;else if(action.type==='recover')s.coordinator=true;else if(action.type==='commit'){if(s.coordinator&&s.a==='prepared'&&s.b==='prepared'&&s.decision==='none')s.decision='commit';}else if(action.type==='deliver'){if(s.coordinator&&s.decision!=='none'){s.a=s.decision==='commit'?'committed':'aborted';s.b=s.a;}}else if(action.type==='abort'){if(s.coordinator&&s.decision==='none'&&s.a==='active'&&s.b==='active'){s.decision='abort';s.b='aborted';}}else throw Error('Unknown 2PC action');
 return s;
}
export function describe(s){

 const metrics={prepared:Number(s.a==="prepared")+Number(s.b==="prepared"),committed:Number(s.a==="committed")+Number(s.b==="committed"),coordinator:Number(s.coordinator),decisionKnown:Number(s.decision!=="none")};
 const rows=[['Transaction participant',s.a,s.a==='prepared'?'holds required resources':'local state'],['IntegrationJob participant',s.b,s.b==='prepared'?'holds required resources':'local state'],['Coordinator',s.coordinator?'reachable':'unavailable',`durable decision: ${s.decision}`]];
 return {result:`Participants: ${s.a} / ${s.b}; durable decision ${s.decision}. ${!s.coordinator&&s.a==='prepared'?'Prepared uncertainty remains; a timeout is not abort.':'Only the recorded decision may be delivered.'}`,metrics,assumptions:"Two supported transactional participants share one fixed transaction ID. Prepare and the coordinator decision are durable logical states. Coordinator loss removes communication, not its retained log. Local lock costs, log replication and transaction isolation are outside this bounded illustration.",
 view:{kind:'grid',title:"Prepared uncertainty survives coordinator communication loss",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
