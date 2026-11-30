/** Bounded synthetic Retry & Backoff Strategies mechanism. No production side effects. */
export const actions=[{"id": "synchronized", "label": "Plan synchronized retries", "action": {"type": "synchronized"}}, {"id": "jittered", "label": "Plan staggered retries", "action": {"type": "jittered"}}, {"id": "two-tokens", "label": "Limit extra attempts to two", "action": {"type": "two-tokens"}}, {"id": "short-deadline", "label": "Shorten deadline to tick 2", "action": {"type": "short-deadline"}}];
export const demo=["synchronized", "jittered", "two-tokens", "short-deadline"];
export const initial=()=>({mode:"none",budget:3,deadline:4});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='synchronized')s.mode='sync';else if(action.type==='jittered')s.mode='jitter';else if(action.type==='two-tokens')s.budget=2;else if(action.type==='short-deadline')s.deadline=2;else throw Error('Unknown retry action');
 return s;
}
export function describe(s){
 const raw=s.mode==='sync'?[2,2,2]:s.mode==='jitter'?[1,2,3]:[];const times=raw.filter(t=>t+1<=s.deadline).slice(0,s.budget);const peak=Math.max(0,...[1,2,3].map(t=>times.filter(v=>v===t).length));
 const metrics={extraAttempts:times.length,totalAttempts:3+times.length,peakRetries:peak,deadline:s.deadline,retryBudget:s.budget};
 const rows=[1,2,3].map(t=>[`Tick ${t}`,`${times.filter(v=>v===t).length} retries`,t+1<=s.deadline?'one-tick attempt fits':'attempt cannot fit deadline']);
 return {result:`${times.length} extra attempts; ${3+times.length} total including originals; peak retry arrivals ${peak} in one tick. Jitter changes timing; budgets and deadlines bound extra work.`,metrics,assumptions:"Three original attempts already failed. A deterministic stagger 1/2/3 represents one jitter outcome; synchronized retries use tick 2. Each retry needs one remaining tick; initial deadline is 4 and three extra-attempt tokens are available. Only one retry round is modeled, with a safe fixed intent; this is not randomness or a production retry policy.",
 view:{kind:'grid',title:"Spread retries, then enforce the deadline and token budget",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
