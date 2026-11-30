/** Bounded synthetic Database Query Optimization mechanism. No production side effects. */
export const actions=[{"id": "index", "label": "Use organization/date index", "action": {"type": "index"}}, {"id": "project", "label": "Request only two fields", "action": {"type": "project"}}, {"id": "broad", "label": "Run authorized cross-organization admin report", "action": {"type": "broad"}}, {"id": "join", "label": "Include two fees per Transaction", "action": {"type": "join"}}];
export const demo=["index", "project", "join", "broad"];
export const initial=()=>({indexed:false,fields:6,broad:false,joined:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='index')s.indexed=true;else if(action.type==='project')s.fields=2;else if(action.type==='broad')s.broad=true;else if(action.type==='join')s.joined=true;else throw Error('Unknown plan action');
 return s;
}
export function describe(s){
 const data=Array.from({length:24},(_,i)=>({id:i+1,org:i%3===0?'A':i%3===1?'B':'C'}));const selected=data.filter(t=>s.broad||t.org==='A').sort((a,b)=>b.id-a.id).slice(0,s.broad?24:3);const returned=selected.length*(s.joined?2:1);const examined=s.indexed?selected.length:24;
 const metrics={examined,selected:selected.length,resultRows:returned,transferredFields:returned*s.fields,indexWriteUnits:Number(s.indexed),rowFetchWork:examined*(s.indexed?2:1)};
 const rows=[['Authorization scope',s.broad?'authorized cross-organization admin':'authorized Organization A page','scope must be established before query execution'],['Access path',s.indexed?'organization/date index':'full scan',`${examined} rows examined`],['Parent identities',selected.slice(0,3).map(t=>'T'+t.id).join(', '),`${selected.length} selected Transactions`],['Transfer',`${returned} result rows`,`${returned*s.fields} fields`],['Index writes',`${Number(s.indexed)} extra unit / write`,s.joined?'two fees duplicate parent fields':'no joined duplication']];
 return {result:`${selected.length} selected Transactions, ${examined} rows examined, ${returned*s.fields} fields transferred. ${s.indexed?'Index maintenance adds a synthetic write cost.':'The scan visits all 24 bounded records.'}`,metrics,assumptions:"Twenty-four fixed Transactions alternate among Organizations A/B/C; a recent page selects A’s latest three IDs (22,19,16). A preordered index may visit just selected entries; broad report selects all 24. Indexed row fetches cost two synthetic work units versus one per scan row. A two-fee join doubles parent rows. These are explicit work units, not engine timings. The broad mode is a separately authorized cross-organization administrative report, not a relaxation of the normal Organization A access predicate. Authorization is an explicit precondition, never an optimization.",
 view:{kind:'grid',title:"Preserve selected Transaction identities while changing work",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
