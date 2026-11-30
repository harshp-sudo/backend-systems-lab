/** Bounded synthetic Non-Blocking I/O mechanism. No production side effects. */
export const actions=[{"id": "deliver", "label": "Deliver provider replies", "action": {"type": "deliver"}}, {"id": "offload", "label": "Move CPU off-loop", "action": {"type": "offload"}}, {"id": "on-loop", "label": "Put CPU on event loop", "action": {"type": "on-loop"}}];
export const demo=["deliver", "offload", "deliver"];
export const initial=()=>({onLoop:true,delivered:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='deliver')s.delivered=true;else if(action.type==='offload'){s.onLoop=false;s.delivered=false;}else if(action.type==='on-loop'){s.onLoop=true;s.delivered=false;}else throw Error('Unknown loop action');
 return s;
}
export function describe(s){
 const ready=[10,20];const actual=ready.map(t=>Math.max(t,s.onLoop?30:0));
 const metrics={callbacks:s.delivered?2:0,maxCallbackDelay:s.delivered?Math.max(...actual.map((t,i)=>t-ready[i])):0,lastCallback:s.delivered?Math.max(...actual):0,loopCpu:s.onLoop?30:0};
 const rows=ready.map((t,i)=>[`Provider ${i+1}`,`ready at ${t} ms`,s.delivered?`callback at ${actual[i]} ms`:'callback pending']);
 return {result:`${s.delivered?`Callbacks execute at ${actual.join(' and ')} ms.`:'Provider callbacks have not been delivered.'} ${s.onLoop?'A 30 ms CPU callback occupies the event loop.':'CPU is modeled on a separate bounded worker; network readiness is unchanged.'}`,metrics,assumptions:"Two synthetic I/O responses become ready at 10 and 20 ms. A CPU callback occupies the single event loop from 0 through 30 ms unless explicitly offloaded. Offload transfer/scheduling costs and total worker CPU still need real measurement; this model isolates dispatcher delay only.",
 view:{kind:'grid',title:"I/O readiness and callback execution can be different times",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
