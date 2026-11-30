/** Bounded synthetic OpenTelemetry mechanism. No production side effects. */
export const actions=[{"id": "emit", "label": "Emit two Quote signals", "action": {"type": "emit"}}, {"id": "processor", "label": "Disable optional enrichment processor", "action": {"type": "processor"}}, {"id": "exporter", "label": "Break exporter delivery", "action": {"type": "exporter"}}, {"id": "collector", "label": "Pause Collector reception", "action": {"type": "collector"}}, {"id": "restore", "label": "Restore transport stages", "action": {"type": "restore"}}, {"id": "flush", "label": "Retry retained telemetry", "action": {"type": "flush"}}];
export const demo=["processor", "emit", "exporter", "emit", "emit", "restore", "flush"];
export const initial=()=>({processor:true,exporter:true,collector:true,generated:0,received:0,enriched:0,sdk:0,buffer:0,exported:0,lost:0});
export function transition(state,action){
 const s=structuredClone(state);
 const receive=n=>{s.received+=n;if(s.processor)s.enriched+=n;if(s.exporter)s.exported+=n;else{const keep=Math.min(n,3-s.buffer);s.buffer+=keep;s.lost+=n-keep;}};if(action.type==='processor')s.processor=false;else if(action.type==='exporter')s.exporter=false;else if(action.type==='collector')s.collector=false;else if(action.type==='restore'){s.exporter=true;s.collector=true;}else if(action.type==='emit'){const n=Math.min(2,8-s.generated);s.generated+=n;if(s.collector)receive(n);else{const keep=Math.min(n,2-s.sdk);s.sdk+=keep;s.lost+=n-keep;}}else if(action.type==='flush'){if(s.collector){const n=s.sdk;s.sdk=0;receive(n);}if(s.exporter){s.exported+=s.buffer;s.buffer=0;}}else throw Error('Unknown telemetry action');
 return s;
}
export function describe(s){

 const metrics={generated:s.generated,received:s.received,enriched:s.enriched,sdkBuffered:s.sdk,collectorBuffered:s.buffer,exported:s.exported,lost:s.lost};
 const rows=[['Quote instrumentation',`${s.generated} generated`,`${s.sdk} / 2 SDK buffered`],['Collector receiver',s.collector?'receiving':'paused',`${s.received} received`],['Optional processor',s.processor?'enabled':'not enabled',`${s.enriched} enriched`],['Exporter',s.exporter?'delivery available':'delivery broken',`${s.buffer} / 3 Collector buffered`],['Transport result',`${s.exported} exported`,`${s.lost} dropped by finite policy`]];
 return {result:`Generated ${s.generated}; exported ${s.exported}; queued ${s.sdk+s.buffer}; lost ${s.lost}. Optional enrichment processed ${s.enriched}. Exported transport is not a backend retention/query guarantee.`,metrics,assumptions:"At most eight synthetic signals traverse an SDK buffer of two and Collector export buffer of three. Overflow drops newest. The optional processor only enriches, so disabling it does not drop data. Restore repairs transport but not processor configuration; retry flushes retained records. No backend durability, sampling or actual SDK behavior is simulated.",
 view:{kind:'grid',title:"Instrumentation, processing and export can fail independently",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
