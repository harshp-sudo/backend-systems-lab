/** Bounded synthetic CI/CD Pipelines mechanism. No production side effects. */
export const actions=[{"id": "build", "label": "Build artifact one", "action": {"type": "build"}}, {"id": "fail", "label": "Fail required check", "action": {"type": "fail"}}, {"id": "pass", "label": "Pass required check", "action": {"type": "pass"}}, {"id": "promote", "label": "Promote checked artifact", "action": {"type": "promote"}}, {"id": "rebuild", "label": "Rebuild as artifact two", "action": {"type": "rebuild"}}];
export const demo=["build", "fail", "promote", "pass", "promote", "rebuild", "promote"];
export const initial=()=>({artifact:0,gate:"unknown",deployed:0,blocked:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='build'){s.artifact=1;s.gate='unknown';}else if(action.type==='rebuild'){s.artifact=2;s.gate='unknown';}else if(action.type==='fail'){if(s.artifact)s.gate='fail';}else if(action.type==='pass'){if(s.artifact)s.gate='pass';}else if(action.type==='promote'){if(s.artifact&&s.gate==='pass'){s.deployed=s.artifact;s.blocked=0;}else s.blocked=1;}else throw Error('Unknown pipeline action');
 return s;
}
export function describe(s){

 const metrics={artifactRevision:s.artifact,checkPassed:Number(s.gate==="pass"),deployedRevision:s.deployed,promotionBlocked:s.blocked};
 const rows=[['Built Pricing artifact',s.artifact?`digest A${s.artifact}`:'none',`required check ${s.gate}`],['Production exposure',s.deployed?`digest A${s.deployed}`:'none',s.blocked?'promotion blocked':'inspect artifact identity']];
 return {result:`Built digest ${s.artifact?'A'+s.artifact:'none'}; required check ${s.gate}; deployed ${s.deployed?'A'+s.deployed:'none'}. Checks bind to the actual artifact, and rebuilding invalidates that binding.`,metrics,assumptions:"Two fixed synthetic artifact identities A1/A2 represent different bytes from one release workflow. Pass/fail is the required check result for the current artifact; rebuilding clears it. This illustrates evidence binding and promotion only, not actual GitHub environments, signatures, permissions or infrastructure deployment.",
 view:{kind:'grid',title:"Required evidence follows one immutable artifact identity",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
