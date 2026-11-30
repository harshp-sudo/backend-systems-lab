/** Bounded synthetic Canary Deployment mechanism. No production side effects. */
export const actions=[{"id": "bad", "label": "Inject candidate-only failures", "action": {"type": "bad"}}, {"id": "volume", "label": "Add representative volume", "action": {"type": "volume"}}, {"id": "missing", "label": "Remove candidate telemetry", "action": {"type": "missing"}}, {"id": "evaluate", "label": "Evaluate promotion evidence", "action": {"type": "evaluate"}}];
export const demo=["bad", "evaluate", "volume", "evaluate", "missing", "evaluate"];
export const initial=()=>({bad:false,n:5,observed:true,gate:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='bad'){s.bad=true;s.gate=0;}else if(action.type==='volume'){s.n=50;s.gate=0;}else if(action.type==='missing'){s.observed=false;s.gate=0;}else if(action.type==='evaluate')s.gate=!s.observed||s.n<20?0:s.bad?-1:1;else throw Error('Unknown canary action');
 return s;
}
export function describe(s){

 const metrics={candidateRequests:s.observed?s.n:"unknown",candidateErrorPercent:s.observed?(s.bad?20:0):"unknown",globalErrorPercent:s.observed?(s.bad?1:0):"unknown",gateCode:s.gate,observed:Number(s.observed)};
 const rows=[['Candidate cohort',s.observed?`${s.n} requests, ${s.bad?20:0}% errors`:'telemetry missing','5% of routed workload'],['Global aggregation',s.observed?`${s.bad?1:0}% errors`:'unknown','control can dilute candidate harm'],['Promotion gate',s.gate===1?'pass':s.gate===-1?'stop':'pause for evidence','requires observed sample at least 20']];
 return {result:`Candidate ${s.observed?(s.bad?'20% errors':'0% errors'):'unknown'}; global ${s.observed?(s.bad?'1%':'0%'):'unknown'}. Gate ${s.gate===1?'passes':s.gate===-1?'stops':'pauses'} under the explicit bounded policy.`,metrics,assumptions:"A fixed 5% candidate cohort has five or fifty representative requests with control healthy. Injected failures are exactly 20% of candidate requests, adding one percentage point globally. The teaching gate requires at least twenty observed candidate requests and error rate at most 5%; it is not a statistical confidence proof or recommended production threshold.",
 view:{kind:'grid',title:"A healthy global average can hide a broken candidate",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
