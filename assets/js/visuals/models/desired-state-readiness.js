/** Bounded synthetic Kubernetes mechanism. No production side effects. */
export const actions=[{"id": "delete", "label": "Delete one existing Pod", "action": {"type": "delete"}}, {"id": "reconcile", "label": "Reconcile desired count", "action": {"type": "reconcile"}}, {"id": "schedule", "label": "Schedule pending Pods", "action": {"type": "schedule"}}, {"id": "start", "label": "Start scheduled containers", "action": {"type": "start"}}, {"id": "ready", "label": "Mark running Pods ready", "action": {"type": "ready"}}, {"id": "block", "label": "Block replacement placement", "action": {"type": "block"}}, {"id": "unblock", "label": "Restore eligible placement", "action": {"type": "unblock"}}];
export const demo=["delete", "reconcile", "schedule", "start", "ready"];
export const initial=()=>({present:3,scheduled:3,running:3,ready:3,blocked:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='delete'){s.present=Math.max(0,s.present-1);s.scheduled=Math.min(s.scheduled,s.present);s.running=Math.min(s.running,s.scheduled);s.ready=Math.min(s.ready,s.running);}else if(action.type==='reconcile')s.present=3;else if(action.type==='schedule'){if(!s.blocked)s.scheduled=s.present;}else if(action.type==='start')s.running=s.scheduled;else if(action.type==='ready')s.ready=s.running;else if(action.type==='block')s.blocked=true;else if(action.type==='unblock')s.blocked=false;else throw Error('Unknown Kubernetes action');
 return s;
}
export function describe(s){

 const metrics={desired:3,present:s.present,scheduled:s.scheduled,running:s.running,endpoints:s.ready,pending:s.present-s.scheduled};
 const rows=[['Controller intent','3 desired',`${s.present} Pod objects present`],['Scheduler',`${s.scheduled} placed`,s.blocked?'replacement placement blocked':`${s.present-s.scheduled} pending`],['Kubelet/runtime',`${s.running} containers running`,'start follows placement'],['Service eligibility',`${s.ready} ready endpoints`,'readiness follows actual serving ability']];
 return {result:`Desired 3; present ${s.present}; scheduled ${s.scheduled}; running ${s.running}; ready endpoints ${s.ready}. Reconciliation progresses through distinct owners and conditions.`,metrics,assumptions:"Three fixed interchangeable Quote replicas have no persistent-volume complications. Counts satisfy present ≥ scheduled ≥ running ≥ ready. The placement block affects only new scheduling; existing Pods keep running. Readiness is an explicit logical action, not proof of complete business correctness or instantaneous network propagation.",
 view:{kind:'grid',title:"A desired replica is not yet a ready Service endpoint",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
