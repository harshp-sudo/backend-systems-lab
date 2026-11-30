/** Bounded synthetic Load Testing mechanism. No production side effects. */
export const actions=[{"id": "run", "label": "Run three-interval window", "action": {"type": "run"}}, {"id": "high", "label": "Set six arrivals per interval", "action": {"type": "high"}}, {"id": "generator", "label": "Limit generator to three", "action": {"type": "generator"}}];
export const demo=["run", "high", "run", "generator", "run"];
export const initial=()=>({rate:2,generator:6,ran:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='run')s.ran=true;else if(action.type==='high'){s.rate=6;s.ran=false;}else if(action.type==='generator'){s.generator=3;s.ran=false;}else throw Error('Unknown load action');
 return s;
}
export function describe(s){
 let q=[],latencies=[],delivered=0;if(s.ran){for(let t=1;t<=3;t++){const n=Math.min(s.rate,s.generator);delivered+=n;q.push(...Array(n).fill(t));for(let i=0;i<4&&q.length;i++)latencies.push(t-q.shift()+1);}}const sorted=[...latencies].sort((a,b)=>a-b),intended=s.ran?s.rate*3:0,p95=sorted.length?sorted[Math.ceil(sorted.length*.95)-1]:0;
 const metrics={intended,delivered,missed:intended-delivered,completed:latencies.length,queued:q.length,p95Intervals:p95};
 const rows=[['Generator',`${delivered} / ${intended} delivered`,`${intended-delivered} intended arrivals missed`],['Quote service',`${latencies.length} completed`,`${q.length} queued after window`],['Completed population',`p95 ${p95} intervals`,'queued requests not yet in completed latency']];
 return {result:`${delivered} of ${intended} intended Quote arrivals delivered; ${latencies.length} completed, ${q.length} queued. Completed p95 ${p95} intervals must be read with the unfinished and missed populations.`,metrics,assumptions:"Three fixed intervals, four FIFO completions per interval, initially empty queue. Normal/high open arrivals are two/six; the optional generator cap is three. Each completed request takes at least one interval; nearest-rank p95 covers completed requests only. This deterministic queue model is not measured production throughput.",
 view:{kind:'grid',title:"Delivered workload is part of the load-test result",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
