/** Bounded synthetic Rolling Deployments mechanism. No production side effects. */
export const actions=[{"id": "create", "label": "Create one replacement", "action": {"type": "create"}}, {"id": "ready", "label": "Mark replacements ready", "action": {"type": "ready"}}, {"id": "retire", "label": "Retire one old replica", "action": {"type": "retire"}}, {"id": "zero-surge", "label": "Set surge budget to zero", "action": {"type": "zero-surge"}}, {"id": "unavailable", "label": "Allow one unavailable replica", "action": {"type": "unavailable"}}, {"id": "incompatible", "label": "Select incompatible candidate", "action": {"type": "incompatible"}}];
export const demo=["create", "retire", "ready", "retire"];
export const initial=()=>({old:4,new:0,newReady:0,terminating:0,surge:1,unavailable:0,compatible:true});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='create'){if(s.old+s.new<4+s.surge&&s.new<4)s.new++;}else if(action.type==='ready'){if(s.compatible)s.newReady=s.new;}else if(action.type==='retire'){if(s.compatible&&s.old>0&&s.old+s.newReady-1>=4-s.unavailable){s.old--;s.terminating++;}}else if(action.type==='zero-surge')s.surge=0;else if(action.type==='unavailable')s.unavailable=1;else if(action.type==='incompatible'){s.compatible=false;s.newReady=0;}else throw Error('Unknown rolling action');
 return s;
}
export function describe(s){

 const metrics={old:s.old,new:s.new,newReady:s.newReady,ready:s.old+s.newReady,terminating:s.terminating,physical:s.old+s.new+s.terminating,minimumReady:4-s.unavailable};
 const rows=[['Old Quote replicas',`${s.old} ready`,`${s.terminating} terminating`],['New Quote replicas',`${s.newReady} / ${s.new} ready`,s.compatible?'format compatible':'format incompatible'],['Rollout budget',`surge ${s.surge}, unavailable ${s.unavailable}`,`${s.old+s.newReady} ready; minimum ${4-s.unavailable}`],['Physical overlap',`${s.old+s.new+s.terminating} processes`,'terminating work still occupies resources']];
 return {result:`Ready ${s.old+s.newReady}, required ${4-s.unavailable}; physical processes ${s.old+s.new+s.terminating}. ${s.compatible?'Readiness and budgets govern safe replacement.':'Incompatible mixed-version progress is blocked.'}`,metrics,assumptions:"Four desired replicas use integer budgets, initially surge one/unavailable zero. Replacement scheduling is assumed feasible when budget allows; readiness is explicit. Retired replicas remain terminating for this scene, so physical occupancy can exceed desired plus current non-terminating surge. The model blocks incompatible safe progress and does not simulate a full Deployment controller.",
 view:{kind:'grid',title:"Ready capacity differs from desired and physical process counts",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
