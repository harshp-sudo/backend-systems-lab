/** Bounded synthetic Performance Monitoring mechanism. No production side effects. */
export const actions=[{"id": "provider", "label": "Select provider-wait trace", "action": {"type": "provider"}}, {"id": "cpu", "label": "Select CPU-pressure trace", "action": {"type": "cpu"}}, {"id": "errors", "label": "Inject three errors", "action": {"type": "errors"}}];
export const demo=["provider", "cpu", "errors"];
export const initial=()=>({mode:"baseline",errors:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='provider')s.mode='provider';else if(action.type==='cpu')s.mode='cpu';else if(action.type==='errors')s.errors=3;else throw Error('Unknown monitoring action');
 return s;
}
export function describe(s){
 const wait=s.mode==='provider'?350:50,queue=s.mode==='cpu'?250:0,cpu=s.mode==='cpu'?90:30,latency=50+wait+queue;
 const metrics={offered:10,errors:s.errors,providerWaitMs:wait,queueMs:queue,latencyMs:latency,cpuPercent:cpu};
 const rows=[['Quote outcomes',`${s.errors} errors / 10 offered`,`${latency} ms traced latency`],['Dependency path',`${wait} ms provider wait`,'one explicit trace boundary'],['Resource signals',`${cpu}% CPU`,`${queue} ms queueing`]];
 return {result:`Known trace: ${latency} ms, ${wait} ms provider wait, ${queue} ms queue; CPU ${cpu}%; ${s.errors}/10 errors. Choose evidence for the mechanism, then verify the same user outcome.`,metrics,assumptions:"One constructed ten-request window accompanies an illustrative Quote trace. Baseline duration is 50 ms local work plus 50 ms provider wait. Provider mode adds 300 ms wait; CPU mode adds 250 ms queue and 90% CPU. These known teaching inputs suggest hypotheses, not proof that all similar production symptoms share a cause.",
 view:{kind:'grid',title:"Request outcomes and resource evidence must be read together",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
