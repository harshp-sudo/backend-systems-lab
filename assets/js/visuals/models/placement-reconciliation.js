/** Bounded synthetic Container Orchestration mechanism. No production side effects. */
export const actions=[{"id": "lose", "label": "Lose worker node A", "action": {"type": "lose"}}, {"id": "reconcile", "label": "Reconcile worker placement", "action": {"type": "reconcile"}}, {"id": "eligible", "label": "Make node C eligible", "action": {"type": "eligible"}}];
export const demo=["lose", "reconcile", "eligible", "reconcile"];
export const initial=()=>({aUp:true,cEligible:false,a:2,b:1,c:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='lose'){s.aUp=false;s.a=0;}else if(action.type==='eligible')s.cEligible=true;else if(action.type==='reconcile'){let remaining=3-s.a-s.b-s.c;const addB=Math.min(remaining,2-s.b);s.b+=addB;remaining-=addB;if(s.cEligible)s.c+=Math.min(remaining,2-s.c);}else throw Error('Unknown placement action');
 return s;
}
export function describe(s){
 const ready=s.a+s.b+s.c;
 const metrics={desired:3,ready,pending:3-ready,nodeAWorkers:s.a,nodeBWorkers:s.b,nodeCWorkers:s.c};
 const rows=[['Node A',s.aUp?'available':'lost',`${s.a} workers / 2 slots`],['Node B','eligible',`${s.b} workers / 2 slots`],['Node C',s.cEligible?'eligible':'ineligible',`${s.c} workers / 2 slots`],['Controller','3 desired',`${3-ready} replacements pending`]];
 return {result:`${ready} of 3 workers placed; ${3-ready} replacements pending. ${s.cEligible?'C provides eligible capacity.':'An ineligible empty node does not satisfy the placement contract.'}`,metrics,labels:{ready:'Placed workers'},assumptions:"Three equal synthetic workers start A2/B1. Each node has two slots; C is initially ineligible and A’s loss is treated as confirmed for placement. Reconciliation fills B then eligible C. Fencing old workers, task recovery, startup and readiness are deliberately separate guarantees; no real cluster or ECS task changes occur.",
 view:{kind:'grid',title:"Desired count survives node loss; feasible placement may not",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
