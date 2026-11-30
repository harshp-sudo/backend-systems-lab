/** Bounded synthetic Strong Consistency mechanism. No production side effects. */
export const actions=[{"id": "write", "label": "Complete Offer version 8", "action": {"type": "write"}}, {"id": "delay", "label": "Isolate reader B", "action": {"type": "delay"}}, {"id": "read", "label": "Read with current-value contract", "action": {"type": "read"}}, {"id": "unsafe-read", "label": "Try stale display response", "action": {"type": "unsafe-read"}}, {"id": "reconnect", "label": "Reconnect reader B", "action": {"type": "reconnect"}}];
export const demo=["write", "delay", "read", "unsafe-read", "reconnect", "read"];
export const initial=()=>({version:7,replica:7,isolated:false,returned:7,refused:0,violations:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='write'){s.version=8;if(!s.isolated)s.replica=8;}else if(action.type==='delay')s.isolated=true;else if(action.type==='read'){if(s.isolated){s.refused=1;s.returned=0;}else{s.replica=s.version;s.returned=s.version;s.refused=0;}}else if(action.type==='unsafe-read'){s.returned=7;s.refused=0;s.violations=Math.max(s.violations,Number(s.version>7));}else if(action.type==='reconnect'){s.isolated=false;s.replica=s.version;}else throw Error('Unknown history action');
 return s;
}
export function describe(s){

 const metrics={committedVersion:s.version,replicaVersion:s.replica,returnedVersion:s.returned,refused:s.refused,violations:s.violations};
 const rows=[['Transaction authority',`version ${s.version}`,'completed write constrains later reads'],['Reader B',s.isolated?'isolated':'connected',`local version ${s.replica}`],['Last response',s.returned?`version ${s.returned}`:'refused',s.violations?'invalid current-read history':s.refused?'no unsupported value returned':'respects this history']];
 return {result:`Committed version ${s.version}; last response ${s.returned||'refused'}. ${s.violations?'The forced version-7 response violates the current-read contract after version 8 completed.':'The current-read path returns authority or refuses when isolated.'}`,metrics,assumptions:"One Transaction/Offer object begins at version 7; the write action completes version 8 before later reads begin. Isolated B deliberately refuses the current-read path. The forced stale display action demonstrates an invalid history, not an accepted implementation. Zero returnedVersion means no value returned. Atomic reserve-if-free and multi-object transactions remain separate.",
 view:{kind:'grid',title:"Completed Offer writes constrain later current reads",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
