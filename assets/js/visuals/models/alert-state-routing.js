/** Bounded synthetic Alerting & Incident Management mechanism. No production side effects. */
export const actions=[{"id": "breach", "label": "Observe one sustained-breach interval", "action": {"type": "breach"}}, {"id": "ungroup", "label": "Disable notification grouping", "action": {"type": "ungroup"}}, {"id": "notify", "label": "Deliver routed notification", "action": {"type": "notify"}}, {"id": "ack", "label": "Acknowledge and assign owner", "action": {"type": "ack"}}, {"id": "missing", "label": "Remove current measurements", "action": {"type": "missing"}}, {"id": "recover", "label": "Verify fresh Quote recovery", "action": {"type": "recover"}}];
export const demo=["breach", "breach", "notify", "ack", "missing", "recover"];
export const initial=()=>({breaches:0,firing:false,grouped:true,notifications:0,owner:false,unknown:false,recovered:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='breach'){s.unknown=false;s.recovered=false;s.breaches=Math.min(2,s.breaches+1);s.firing=s.breaches>=2;}else if(action.type==='ungroup')s.grouped=false;else if(action.type==='notify'){if(s.firing&&!s.unknown)s.notifications=s.grouped?1:3;}else if(action.type==='ack'){if(s.notifications)s.owner=true;}else if(action.type==='missing')s.unknown=true;else if(action.type==='recover'){s.unknown=false;s.firing=false;s.breaches=0;s.recovered=true;}else throw Error('Unknown alert action');
 return s;
}
export function describe(s){

 const metrics={firing:Number(s.firing),state:s.unknown?"unknown":s.firing?"firing":s.breaches?"pending":"healthy",notifications:s.notifications,owner:Number(s.owner),recovered:Number(s.recovered)};
 const rows=[['Quote symptom rule',s.unknown?'current state unknown':s.firing?'firing':s.breaches?'pending':'healthy',s.unknown?'last known firing is not a fresh health claim':`${s.breaches} breach intervals`],['Notification routing',s.grouped?'grouped by service/incident':'three instance notifications',`${s.notifications} notifications in last delivery`],['Incident ownership',s.owner?'owner assigned':'unassigned',s.recovered?'fresh recovery verified':'recovery not verified']];
 return {result:`Rule ${s.unknown?'unknown':s.firing?'firing':s.breaches?'pending':'healthy'}; last delivery ${s.notifications}; owner ${s.owner?'assigned':'unassigned'}; recovery ${s.recovered?'verified':'not verified'}. Delivery and acknowledgment do not repair the Quote path.`,metrics,assumptions:"Three synthetic instance symptoms share one incident. Two explicit breach intervals fire the rule. Grouping changes one notification versus three; delivery records the last routed set, not a real pager send. Missing measurements make current state unknown while retaining last-known firing. The recovery action supplies independent fresh healthy user evidence.",
 view:{kind:'grid',title:"Firing, notification, ownership and recovery differ",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
