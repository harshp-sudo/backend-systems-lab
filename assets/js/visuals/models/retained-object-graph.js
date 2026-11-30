/** Bounded synthetic Memory Management mechanism. No production side effects. */
export const actions=[{"id": "allocate", "label": "Allocate export buffer", "action": {"type": "allocate"}}, {"id": "complete", "label": "Complete export", "action": {"type": "complete"}}, {"id": "drop-local", "label": "Drop local reference", "action": {"type": "drop-local"}}, {"id": "drop-registry", "label": "Remove registry reference", "action": {"type": "drop-registry"}}, {"id": "collect", "label": "Collect unreachable objects", "action": {"type": "collect"}}];
export const demo=["allocate", "complete", "drop-local", "collect", "drop-registry", "collect"];
export const initial=()=>({allocated:false,local:false,registry:false,complete:false,reclaimed:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='allocate'){s.allocated=true;s.local=true;s.registry=true;s.complete=false;s.reclaimed=0;}else if(action.type==='complete')s.complete=true;else if(action.type==='drop-local')s.local=false;else if(action.type==='drop-registry')s.registry=false;else if(action.type==='collect'){if(s.allocated&&!s.local&&!s.registry){s.allocated=false;s.reclaimed=64;}}else throw Error('Unknown memory action');
 return s;
}
export function describe(s){

 const metrics={retainedMiB:s.allocated?64:0,reachable:Number(s.allocated&&(s.local||s.registry)),registryReference:Number(s.registry),completed:Number(s.complete),reclaimedMiB:s.reclaimed};
 const rows=[];
 return {result:`${s.allocated?64:0} MiB buffer retained; registry reference ${s.registry?'present':'absent'}. ${s.complete?'Completed work still needs ownership cleanup.':'Work lifetime and object reachability are separate.'}`,metrics,assumptions:"One synthetic 64 MiB managed buffer has two possible references: request-local scope and a live registry. The collect action reclaims it only when both references are absent. The model does not predict GC timing, external buffers or process RSS release; real object graphs and container accounting need separate evidence.",
 view:{kind:'graph',title:'Reachability controls the retained export buffer',nodes:[{id:'local',label:'Local request scope',value:s.local?'reference present':'no reference',state:s.local?'active':'idle'},{id:'registry',label:'Live job registry',value:s.registry?'reference present':'no reference',state:s.registry?'active':'idle'},{id:'buffer',label:'Export buffer',value:s.allocated?'64 MiB retained':'0 MiB retained',state:s.allocated?'blocked':'complete'}],edges:[...(s.local?[{from:'local',to:'buffer',state:'active'}]:[]),...(s.registry?[{from:'registry',to:'buffer',state:'active'}]:[])]}};
}
