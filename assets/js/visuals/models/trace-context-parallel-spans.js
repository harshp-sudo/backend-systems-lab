/** Bounded synthetic Distributed Tracing mechanism. No production side effects. */
export const actions=[{"id": "http", "label": "Omit Pricing HTTP context", "action": {"type": "http"}}, {"id": "queue", "label": "Omit Document queue context", "action": {"type": "queue"}}, {"id": "restore", "label": "Restore both context carriers", "action": {"type": "restore"}}];
export const demo=["http", "queue", "restore"];
export const initial=()=>({http:true,queue:true});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='http')s.http=false;else if(action.type==='queue')s.queue=false;else if(action.type==='restore'){s.http=true;s.queue=true;}else throw Error('Unknown tracing action');
 return s;
}
export function describe(s){

 const metrics={criticalPathMs:140,summedWorkMs:220,relatedOperations:1+Number(s.http)+Number(s.queue),orphans:Number(!s.http)+Number(!s.queue),laterJobMs:60};
 const rows=[];
 return {result:`Quote response is 140 ms; parallel child plus local work sums to 220 ms. ${1+Number(s.http)+Number(s.queue)} child or linked operations are related to the Quote root; ${Number(!s.http)+Number(!s.queue)} are orphaned. Later Document work is outside the response.`,metrics,labels:{relatedOperations:'Related child/linked operations'},assumptions:"Vehicle and Pricing calls start together at 0 and last 80/100 ms; forty serial milliseconds follow the slower call. A later Document job runs 200–260 ms and is represented by a causal link. relatedOperations counts the Vehicle/Pricing children and later Document link, excluding the Quote root itself. Context removal changes observability relationships only, not execution. Sampling, clock skew and exporter loss are separate limitations.",
 view:{kind:'timeline',title:'Quote fan-out and later Document link',unit:'ms',lanes:[{label:'Vehicle child of Quote',events:[{start:0,end:80,label:'Vehicle read',state:'complete'}]},{label:s.http?'Pricing child of Quote':'Pricing orphan: context missing',events:[{start:0,end:100,label:'Pricing calculation',state:s.http?'complete':'blocked'}]},{label:'Quote serial completion',events:[{start:100,end:140,label:'Assemble Quote response',state:'complete'}]},{label:s.queue?'Document job linked to Quote':'Document orphan: queue context missing',events:[{start:200,end:260,label:'Later job',state:s.queue?'complete':'blocked'}]}]}};
}
