/** Bounded synthetic Asynchronous Processing mechanism. No production side effects. */
export const actions=[{"id": "local", "label": "Accept in memory", "action": {"type": "local"}}, {"id": "durable", "label": "Accept durable job", "action": {"type": "durable"}}, {"id": "crash", "label": "Crash request process", "action": {"type": "crash"}}, {"id": "fail", "label": "Worker fails", "action": {"type": "fail"}}, {"id": "complete", "label": "Complete same job", "action": {"type": "complete"}}];
export const demo=["local", "crash", "durable", "crash", "fail", "complete"];
export const initial=()=>({accepted:0,durable:0,present:0,failed:0,completed:0,lost:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='local'){if(!s.durable&&!s.completed){s.accepted=1;s.present=1;}}else if(action.type==='durable'){s.accepted=1;s.durable=1;s.present=1;s.lost=0;}else if(action.type==='crash'){if(s.present&&!s.durable&&!s.completed){s.present=0;s.lost=1;}}else if(action.type==='fail'){if(s.present&&!s.completed)s.failed=1;}else if(action.type==='complete'){if(s.present){s.completed=1;s.failed=0;}}else throw Error('Unknown job action');
 return s;
}
export function describe(s){

 const metrics={accepted:s.accepted,durable:s.durable,failed:s.failed,completed:s.completed,lost:s.lost};
 const rows=[['API response',s.accepted?'accepted':'not accepted','acceptance is not completion'],['IntegrationJob',s.lost?'lost':s.completed?'completed':s.failed?'failed':s.present?'pending':'absent',s.durable?'durable owner':'process-local owner'],['Document result',s.completed?'one completed result':'no completed result','fixed same-job identity']];
 return {result:`Request ${s.accepted?'accepted':'not accepted'}; job ${s.lost?'lost':s.completed?'completed':s.failed?'failed':s.present?'pending':'absent'}. Only completed work supplies the Document result.`,metrics,assumptions:"One fixed Document job has a stable identity. In-memory acceptance is deliberately unsafe for a promised later result; a process crash loses that pending work. Durable acceptance represents persisted state/queue responsibility, not a specific broker API. Retrying and completing use the same job identity; provider side effects are outside the model.",
 view:{kind:'grid',title:"Acceptance and completed business work occur at different moments",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
