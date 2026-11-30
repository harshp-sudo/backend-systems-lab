/** Bounded synthetic Docker & Containerization mechanism. No production side effects. */
export const actions=[{"id": "second", "label": "Start second container", "action": {"type": "second"}}, {"id": "write", "label": "Write file in selected storage", "action": {"type": "write"}}, {"id": "volume", "label": "Attach external volume", "action": {"type": "volume"}}, {"id": "recreate", "label": "Recreate container A", "action": {"type": "recreate"}}];
export const demo=["second", "write", "recreate", "volume", "write", "recreate"];
export const initial=()=>({second:false,local:0,mounted:false,volume:0,generation:1});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='second')s.second=true;else if(action.type==='write'){if(s.mounted)s.volume=1;else s.local=1;}else if(action.type==='volume')s.mounted=true;else if(action.type==='recreate'){s.generation=Math.min(3,s.generation+1);s.local=0;}else throw Error('Unknown container action');
 return s;
}
export function describe(s){

 const metrics={instances:s.second?2:1,imageRevision:1,instanceGeneration:s.generation,localFile:s.local,volumeFile:s.volume,visibleFile:s.mounted?s.volume:s.local};
 const rows=[['Immutable image','pricing:A1','same digest for both instances'],['Container A',`instance generation ${s.generation}`,s.mounted?`volume file ${s.volume}`:`local file ${s.local}`],['Container B',s.second?'running pricing:A1':'not started','separate writable layer'],['External volume',s.mounted?'mounted':'not mounted',`${s.volume} retained files`]];
 return {result:`Image pricing:A1; container A generation ${s.generation}; visible file ${s.mounted?s.volume:s.local}. Replacing an instance removes its writable layer, while an explicitly mounted volume has a separate lifetime.`,metrics,assumptions:"One fixed image digest starts one or two synthetic Linux containers. Only container A writes at the selected path. Attaching an initially empty external volume does not copy its previous local file. Recreate preserves the attached volume but drops A’s writable layer; host loss, volume backup and kernel isolation require separate guarantees. Real platform Documents belong in S3.",
 view:{kind:'grid',title:"Image identity, instance lifetime and persistent storage differ",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
