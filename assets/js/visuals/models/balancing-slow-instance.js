/** Bounded synthetic Load Balancing mechanism. No production side effects. */
export const actions=[{"id": "round-robin", "label": "Route trace by round-robin", "action": {"type": "round-robin"}}, {"id": "least-inflight", "label": "Route trace by least outstanding work", "action": {"type": "least-inflight"}}, {"id": "drain-a", "label": "Drain target A", "action": {"type": "drain-a"}}, {"id": "restore-targets", "label": "Restore target eligibility", "action": {"type": "restore-targets"}}];
export const demo=["round-robin", "least-inflight", "drain-a", "round-robin"];
export const initial=()=>({policy:"none",eligibleA:true,loads:[0,0],assigned:[0,0]});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='drain-a')s.eligibleA=false;else if(action.type==='restore-targets')s.eligibleA=true;else if(['round-robin','least-inflight'].includes(action.type)){s.policy=action.type;s.loads=[0,0];s.assigned=[0,0];const jobs=[8,1,1,1];jobs.forEach((cost,i)=>{let target=!s.eligibleA?1:action.type==='round-robin'?i%2:(s.loads[0]<=s.loads[1]?0:1);s.loads[target]+=cost;s.assigned[target]++;});}else throw Error('Unknown routing action');
 return s;
}
export function describe(s){

 const metrics={workA:s.loads[0],workB:s.loads[1],assignedA:s.assigned[0],assignedB:s.assigned[1],imbalance:Math.abs(s.loads[0]-s.loads[1]),eligible:Number(s.eligibleA)+1};
 const policy=s.policy==='least-inflight'?'least outstanding work':s.policy;
 return {result:`Policy ${policy}: A holds ${s.loads[0]} work units, B holds ${s.loads[1]}; imbalance ${Math.abs(s.loads[0]-s.loads[1])}. Draining changes only future selections.`,metrics,assumptions:"Four requests arrive before any completes, costing 8, 1, 1 and 1 synthetic work units. The simplified least outstanding work proxy uses outstanding work units, not an implementation of NGINX least_conn. Draining preserves already assigned work; actions route a fresh trace.",
 view:{kind:'graph',title:"The same Quote trace produces different assignments",nodes:[
 {id:'a',label:`Target A: ${s.eligibleA?'eligible':'draining'}`,value:`${s.assigned[0]} requests / ${s.loads[0]} work units`,state:s.eligibleA?'active':'blocked'},
 {id:'selector',label:`Policy: ${policy}`,value:'trace costs 8, 1, 1, 1',state:'active'},
 {id:'b',label:'Target B: eligible',value:`${s.assigned[1]} requests / ${s.loads[1]} work units`,state:'active'}],edges:[
 {from:'selector',to:'a',state:s.eligibleA?'active':'blocked'},{from:'selector',to:'b',state:'active'}]}};
}
