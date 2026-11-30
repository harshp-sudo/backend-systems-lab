/** Bounded synthetic Distributed Locking mechanism. No production side effects. */
export const actions=[{"id": "expire", "label": "Pause A past lease expiry", "action": {"type": "expire"}}, {"id": "acquire-b", "label": "B acquires generation 22", "action": {"type": "acquire-b"}}, {"id": "write-b", "label": "B writes with generation 22", "action": {"type": "write-b"}}, {"id": "write-a", "label": "A resumes generation 21 write", "action": {"type": "write-a"}}, {"id": "release-a", "label": "A sends delayed release", "action": {"type": "release-a"}}];
export const demo=["expire", "acquire-b", "write-b", "write-a", "release-a"];
export const initial=()=>({expired:false,owner:"A",generation:21,accepted:21,rejected:0,oldRelease:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='expire')s.expired=true;else if(action.type==='acquire-b'){if(s.expired){s.owner='B';s.generation=22;}}else if(action.type==='write-b'){if(s.owner==='B')s.accepted=22;}else if(action.type==='write-a')s.rejected=Number(s.accepted>21);else if(action.type==='release-a'){if(s.owner==='A'){s.owner='none';}else s.oldRelease=1;}else throw Error('Unknown lease action');
 return s;
}
export function describe(s){

 const metrics={leaseGeneration:s.generation,resourceGeneration:s.accepted,staleRejected:s.rejected,ownerB:Number(s.owner==="B"),oldReleaseRejected:s.oldRelease};
 const rows=[['Worker A',s.expired?'lease expired, process may resume':'holds generation 21',s.rejected?'Document rejected generation 21':'no rejection established'],['Lease service',`owner ${s.owner}, generation ${s.generation}`,s.oldRelease?'old release rejected':'owner comparison required'],['Document owner',`highest accepted ${s.accepted}`,'atomic non-regressing generation check']];
 return {result:`Lease owner ${s.owner}; Document authority ${s.accepted}. ${s.rejected?'Stale generation 21 was rejected.':'Lease expiry alone has not fenced the Document.'}`,metrics,assumptions:"A holds generation 21; B can acquire fixed generation 22 only after expiry. The Document owner atomically remembers its highest installed/accepted generation and rejects lower generations. Owner-safe release compares the acquisition identity. Same-generation duplicate effects still require operation identity; real lease timing and recovery are outside this fixed sequence.",
 view:{kind:'grid',title:"Expiry and resource-enforced fencing solve different problems",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
