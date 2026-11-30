/** Bounded synthetic Centralized Logging mechanism. No production side effects. */
export const actions=[{"id": "pause", "label": "Pause log sink", "action": {"type": "pause"}}, {"id": "emit", "label": "Emit two correlated job logs", "action": {"type": "emit"}}, {"id": "restore", "label": "Restore log sink", "action": {"type": "restore"}}, {"id": "flush", "label": "Ship buffered records", "action": {"type": "flush"}}];
export const demo=["pause", "emit", "emit", "restore", "flush"];
export const initial=()=>({sink:true,generated:0,buffer:[],shipped:0,lost:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='pause')s.sink=false;else if(action.type==='restore')s.sink=true;else if(action.type==='emit'){for(let i=0;i<2&&s.generated<8;i++){s.generated++;if(s.sink)s.shipped++;else if(s.buffer.length<3)s.buffer.push(s.generated);else s.lost++;}}else if(action.type==='flush'){if(s.sink){s.shipped+=s.buffer.length;s.buffer=[];}}else throw Error('Unknown logging action');
 return s;
}
export function describe(s){

 const metrics={generated:s.generated,buffered:s.buffer.length,shipped:s.shipped,lost:s.lost,sinkAvailable:Number(s.sink)};
 const rows=[['IntegrationJob job-17',`${s.generated} generated`,`${s.shipped} shipped`],['Volatile log buffer',`${s.buffer.length} / 3 retained`,s.buffer.length?s.buffer.map(n=>'event-'+n).join(', '):'empty'],['Log sink',s.sink?'available':'unavailable',`${s.lost} records lost by overflow`]];
 return {result:`Generated ${s.generated} = shipped ${s.shipped} + buffered ${s.buffer.length} + lost ${s.lost}. Restoring the sink cannot recreate dropped records or make diagnostic logging a durable audit.`,metrics,assumptions:"At most eight numbered synthetic events share IntegrationJob job-17. When the sink is unavailable, a volatile three-record buffer drops newest overflow; flush retries only retained records. Real exporters may duplicate uncertain deliveries and have different persistence/retry rules. No customer data, network logging or audit system is involved.",
 view:{kind:'grid',title:"Log generation, buffering, delivery and loss are separate",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
