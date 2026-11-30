/** Bounded synthetic Infrastructure as Code mechanism. No production side effects. */
export const actions=[{"id": "plan", "label": "Plan current desired resources", "action": {"type": "plan"}}, {"id": "apply-fail", "label": "Apply with permission failure", "action": {"type": "apply-fail"}}, {"id": "repair", "label": "Repair provider permission", "action": {"type": "repair"}}, {"id": "apply", "label": "Apply remaining plan", "action": {"type": "apply"}}];
export const demo=["plan", "apply-fail", "repair", "plan", "apply"];
export const initial=()=>({network:false,permission:false,recorded:0,planned:0,validPlan:false,authorized:false,failed:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='plan'){s.planned=2-Number(s.network)-Number(s.permission);s.validPlan=true;}else if(action.type==='apply-fail'){if(s.validPlan&&s.planned>0&&!s.authorized&&!s.permission){s.network=true;s.recorded=Number(s.network)+Number(s.permission);s.failed=1;s.validPlan=false;}}else if(action.type==='repair'){s.authorized=true;s.validPlan=false;}else if(action.type==='apply'){if(s.validPlan&&s.authorized){s.network=true;s.permission=true;s.recorded=2;s.failed=0;s.validPlan=false;s.planned=0;}}else throw Error('Unknown IaC action');
 return s;
}
export function describe(s){

 const metrics={actualResources:Number(s.network)+Number(s.permission),recordedResources:s.recorded,plannedChanges:s.planned,failed:s.failed,planCurrent:Number(s.validPlan)};
 const rows=[['Desired Pricing resources','network + permission','2 intended resources'],['Remote reality',s.network?'network exists':'network absent',s.permission?'permission exists':'permission absent'],['Recorded state',`${s.recorded} managed resources`,'identity mapping is retained'],['Current plan',`${s.planned} proposed changes`,s.validPlan?'reviewed current inputs':'replan required']];
 return {result:`Actual ${Number(s.network)+Number(s.permission)}, recorded ${s.recorded}; plan proposes ${s.planned}. ${s.failed?'Permission failure did not undo the network.':'Inspect current effects and verify the next planned change.'}`,metrics,assumptions:"Two fixed synthetic resources are managed by one cooperating writer: network then permission. A failed permission operation leaves the successful network recorded in state. Repairing authorization enables a newly reviewed plan to finish. Real provider unknown outcomes, stale state, import, locking and secrets need their documented workflows; this is not a Terraform emulator.",
 view:{kind:'grid',title:"Partial apply leaves real effects to reconcile",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
