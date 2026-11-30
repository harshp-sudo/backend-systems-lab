/** Bounded synthetic Health Checks mechanism. No production side effects. */
export const actions=[{"id": "started", "label": "Complete startup", "action": {"type": "started"}}, {"id": "dependency", "label": "Lose Oracle readiness", "action": {"type": "dependency"}}, {"id": "restore", "label": "Restore Oracle readiness", "action": {"type": "restore"}}, {"id": "hang", "label": "Hang local progress", "action": {"type": "hang"}}, {"id": "restart", "label": "Restart local process", "action": {"type": "restart"}}];
export const demo=["started", "dependency", "hang", "restart"];
export const initial=()=>({startup:false,dependency:true,live:true});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='started'){if(s.live)s.startup=true;}else if(action.type==='dependency')s.dependency=false;else if(action.type==='restore')s.dependency=true;else if(action.type==='hang')s.live=false;else if(action.type==='restart'){s.live=true;s.startup=false;}else throw Error('Unknown probe action');
 return s;
}
export function describe(s){

 const metrics={startup:Number(s.startup),ready:Number(s.startup&&s.dependency&&s.live),live:Number(s.live),restartNeeded:Number(s.startup&&!s.live)};
 const rows=[['Startup probe',s.startup?'completed':'still starting','gates normal liveness/readiness evaluation'],['Readiness',s.startup&&s.dependency&&s.live?'accept traffic':'withdraw traffic',s.dependency?'Oracle path available':'Oracle path unavailable'],['Liveness',s.live?'local progress available':'local progress hung',s.startup&&!s.live?'restart local process':'restart not requested']];
 return {result:`Startup ${s.startup?'complete':'pending'}; readiness ${s.startup&&s.dependency&&s.live?'true':'false'}; local liveness ${s.live?'true':'false'}. Probe actions must match what their evidence establishes.`,metrics,assumptions:"A logical Pricing process starts alive before warmup completes. Startup gating is explicit; no timing thresholds are simulated. Readiness requires this example’s Oracle path, while liveness observes only local progress. A modeled post-startup local hang is restartable; shared Oracle failure is not repaired by local restart.",
 view:{kind:'grid',title:"Probe signals answer different controller questions",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
