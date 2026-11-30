/** Bounded synthetic Fault Isolation mechanism. No production side effects. */
export const actions=[{"id": "provider-fault", "label": "Fail vehicle-provider pool", "action": {"type": "provider-fault"}}, {"id": "provider-repair", "label": "Restore vehicle-provider pool", "action": {"type": "provider-repair"}}, {"id": "oracle-fault", "label": "Fail shared Oracle", "action": {"type": "oracle-fault"}}, {"id": "oracle-repair", "label": "Restore Oracle", "action": {"type": "oracle-repair"}}];
export const demo=["provider-fault", "provider-repair", "oracle-fault", "oracle-repair"];
export const initial=()=>({provider:true,oracle:true});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='provider-fault')s.provider=false;else if(action.type==='provider-repair')s.provider=true;else if(action.type==='oracle-fault')s.oracle=false;else if(action.type==='oracle-repair')s.oracle=true;else throw Error('Unknown isolation action');
 return s;
}
export function describe(s){

 const metrics={vehicleUseful:s.provider&&s.oracle?2:0,quoteUseful:s.oracle?4:0,physicalSlots:6,sharedDependency:Number(s.oracle)};
 const rows=[['Vehicle-provider compartment',s.provider?'pool available':'pool failed',`${s.provider&&s.oracle?2:0} useful slots`],['Quote compartment','pool available',`${s.oracle?4:0} useful slots`],['Shared Oracle',s.oracle?'available':'failed','crosses both compartments']];
 return {result:`Vehicle useful slots ${s.provider&&s.oracle?2:0}; Quote useful slots ${s.oracle?4:0}. ${s.oracle?'The provider pool fault is locally contained.':'The shared dependency crosses the isolation boundary.'}`,metrics,assumptions:"Two independent local pools have two vehicle-adapter slots and four Quote slots. This selected operation in each still needs one shared Oracle reference path. Provider-pool failure does not consume Quote slots; Oracle loss prevents useful work in both. No estimate fallback, real host failure or performance guarantee is simulated.",
 view:{kind:'grid',title:"A contained local fault and a correlated dependency fault differ",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
