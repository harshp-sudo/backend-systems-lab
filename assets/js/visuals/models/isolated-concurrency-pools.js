/** Bounded synthetic Bulkhead Pattern mechanism. No production side effects. */
export const actions=[{"id": "vehicle", "label": "Admit slow vehicle call", "action": {"type": "vehicle"}}, {"id": "quote", "label": "Admit Quote work", "action": {"type": "quote"}}, {"id": "timeout", "label": "Caller stops waiting", "action": {"type": "timeout"}}, {"id": "finish-vehicle", "label": "Complete one vehicle call", "action": {"type": "finish-vehicle"}}, {"id": "finish-quote", "label": "Complete one Quote", "action": {"type": "finish-quote"}}];
export const demo=["vehicle", "vehicle", "vehicle", "quote", "quote", "quote", "timeout", "finish-vehicle", "quote"];
export const initial=()=>({vehicle:0,quote:0,rejected:0,abandoned:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(['vehicle','quote'].includes(action.type)){const k=action.type,limit=k==='vehicle'?2:3;if(s[k]<limit&&s.vehicle+s.quote<4)s[k]++;else s.rejected=Math.min(9,s.rejected+1);}else if(action.type==='timeout'){if(s.vehicle)s.abandoned=1;}else if(action.type==='finish-vehicle'){s.vehicle=Math.max(0,s.vehicle-1);s.abandoned=0;}else if(action.type==='finish-quote')s.quote=Math.max(0,s.quote-1);else throw Error('Unknown bulkhead action');
 return s;
}
export function describe(s){

 const metrics={vehicleActive:s.vehicle,quoteActive:s.quote,total:s.vehicle+s.quote,rejected:s.rejected,abandoned:s.abandoned};
 const rows=[['Vehicle-provider pool',`${s.vehicle} / 2 active`,s.abandoned?'caller left; work still occupies slot':'bounded slow dependency'],['Quote pool',`${s.quote} / 3 active`,'separate critical-work budget'],['Global process',`${s.vehicle+s.quote} / 4 active`,`${s.rejected} rejected admissions`]];
 return {result:`Vehicle ${s.vehicle}/2, Quote ${s.quote}/3, total ${s.vehicle+s.quote}/4; ${s.rejected} admissions rejected. A caller timeout does not complete the provider call.`,metrics,assumptions:"A fixed sequential accounting model reserves at most two vehicle calls and three Quote operations, with a stricter global cap of four. No in-memory waiting queue is allowed. Rejections saturate at nine. Real concurrent admission/release must be atomic; local limits do not establish the fleet-wide Oracle budget. The timeout action marks one active vehicle call as abandoned; Complete one vehicle call deliberately finishes that marked call first, so clearing the flag follows its actual completion.",
 view:{kind:'grid',title:"Isolated pools still share an overall finite budget",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
