/** Bounded synthetic Circuit Breaker Pattern mechanism. No production side effects. */
export const actions=[{"id": "fail", "label": "Try a failing provider call", "action": {"type": "fail"}}, {"id": "call", "label": "Try a provider request", "action": {"type": "call"}}, {"id": "cooldown", "label": "Advance simulated cooldown", "action": {"type": "cooldown"}}, {"id": "probe-success", "label": "Complete successful probe", "action": {"type": "probe-success"}}, {"id": "probe-failure", "label": "Complete failed probe", "action": {"type": "probe-failure"}}];
export const demo=["fail", "fail", "call", "cooldown", "probe-success"];
export const initial=()=>({mode:"closed",failures:0,attempts:0,rejected:0,probe:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='fail'){if(s.mode==='closed'){s.attempts=Math.min(9,s.attempts+1);s.failures=Math.min(2,s.failures+1);if(s.failures===2)s.mode='open';}else s.rejected=Math.min(9,s.rejected+1);}else if(action.type==='call'){if(s.mode==='open'||s.probe)s.rejected=Math.min(9,s.rejected+1);else if(s.mode==='half-open'){s.attempts=Math.min(9,s.attempts+1);s.probe=1;}else s.attempts=Math.min(9,s.attempts+1);}else if(action.type==='cooldown'){if(s.mode==='open'){s.mode='half-open';s.probe=0;}}else if(['probe-success','probe-failure'].includes(action.type)){if(s.mode==='half-open'){if(!s.probe)s.attempts=Math.min(9,s.attempts+1);s.probe=0;s.mode=action.type==='probe-success'?'closed':'open';if(s.mode==='closed')s.failures=0;}}else throw Error('Unknown breaker action');
 return s;
}
export function describe(s){

 const metrics={open:Number(s.mode==="open"),halfOpen:Number(s.mode==="half-open"),attempts:s.attempts,shortCircuits:s.rejected,inflightProbe:s.probe};
 const rows=[['Vehicle provider circuit',s.mode,`${s.failures} completed failures`],['Provider attempts',String(s.attempts),s.probe?'one probe in flight':'no probe in flight'],['Skipped attempts',String(s.rejected),'honest unavailable/estimate policy']];
 return {result:`Circuit ${s.mode}; ${s.attempts} provider attempts, ${s.rejected} short-circuits. ${s.mode==='half-open'?'Only a bounded recovery probe is permitted.':'A breaker does not supply provider capacity or cancel existing work.'}`,metrics,assumptions:"A fixed two-completed-failure threshold opens this synthetic local breaker. One explicit cooldown action permits half-open, with at most one in-flight probe. Counters saturate at nine to keep the example bounded. These are teaching settings, not library defaults; probe completion can model an immediate probe if none was separately started.",
 view:{kind:'grid',title:"Failure evidence and bounded recovery change admission",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
