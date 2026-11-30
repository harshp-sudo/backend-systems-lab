/** Bounded synthetic Rate Limiting & Throttling mechanism. No production side effects. */
export const actions=[{"id": "slow", "label": "Slow provider to two seconds", "action": {"type": "slow"}}, {"id": "gate", "label": "Enable five-slot concurrency gate", "action": {"type": "gate"}}, {"id": "fast", "label": "Restore 0.2-second provider", "action": {"type": "fast"}}];
export const demo=["slow", "gate", "fast"];
export const initial=()=>({duration:0.2,gate:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='slow')s.duration=2;else if(action.type==='gate')s.gate=true;else if(action.type==='fast')s.duration=0.2;else throw Error('Unknown admission action');
 return s;
}
export function describe(s){
 const offered=10*s.duration,admitted=s.gate?Math.min(10,5/s.duration):10;
 const metrics={arrivalRate:10,serviceSeconds:s.duration,meanActiveDemand:offered,activeBound:s.gate?Math.min(5,offered):offered,sustainableAdmittedRate:admitted,excessRate:10-admitted};
 const rows=[['Arrival policy','10 requests / second','unchanged caller rate'],['Provider occupancy',`${s.duration} seconds`,`${offered} mean active demand`],['Concurrency gate',s.gate?'5 slots enabled':'not enabled',`${admitted}/s sustainable admission`],['Excess',`${10-admitted}/s`,'needs honest refusal/deferment, not hidden infinite queue']];
 return {result:`At 10/s and ${s.duration} seconds, mean offered occupancy is ${offered}. ${s.gate?`Five slots support ${admitted}/s under this stable model.`:'The arrival rate alone does not cap active work.'}`,metrics,assumptions:"A stable mean-flow illustration uses L=λW with ten arrivals per second and 0.2/2-second mean occupancy. A five-slot gate has no hidden waiting queue; excess demand needs an explicit refusal/deferment policy. This is average planning arithmetic, not a transient trace or tail-latency guarantee.",
 view:{kind:'grid',title:"Arrival rate and active occupancy answer different questions",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
