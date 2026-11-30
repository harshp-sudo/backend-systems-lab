/** Bounded synthetic Distributed Transactions mechanism. No production side effects. */
export const actions=[{"id": "save", "label": "Commit Transaction version 8", "action": {"type": "save"}}, {"id": "fail-job", "label": "Fail IntegrationJob registration", "action": {"type": "fail-job"}}, {"id": "register-job", "label": "Register the same IntegrationJob", "action": {"type": "register-job"}}, {"id": "check", "label": "Check completion contract", "action": {"type": "check"}}];
export const demo=["save", "fail-job", "check", "register-job", "check"];
export const initial=()=>({version:7,job:0,failed:0,complete:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='save')s.version=8;else if(action.type==='fail-job')s.failed=1;else if(action.type==='register-job'){if(s.version===8){s.job=1;s.failed=0;}}else if(action.type==='check')s.complete=Number(s.version===8&&s.job===1);else throw Error('Unknown transaction action');
 return s;
}
export function describe(s){

 const metrics={transactionVersion:s.version,jobRegistered:s.job,partial:Number(s.version===8&&!s.job),completed:s.complete};
 const rows=[['Transaction Store',`version ${s.version}`,'local commit boundary'],['Integration owner',s.job?'job registered':s.failed?'registration failed':'no job','separate local commit boundary'],['Business outcome',s.complete?'complete':'pending',s.version===8&&!s.job?'partial state visible':'inspect both outcomes']];
 return {result:`Transaction version ${s.version}; IntegrationJob ${s.job?'registered':'missing'}; workflow ${s.complete?'complete':'pending'}. Two local owners do not become one atomic commit by sharing a request.`,metrics,assumptions:"One Transaction and one required IntegrationJob use separate local commit boundaries. Job registration is duplicate-safe by a fixed identity and requires version 8. The model illustrates the gap and forward recovery, not an implemented distributed transaction or atomic visibility protocol.",
 view:{kind:'grid',title:"A cross-owner completion promise spans two durable boundaries",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
