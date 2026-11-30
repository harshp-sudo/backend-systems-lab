/** Bounded synthetic Eventual Consistency mechanism. No production side effects. */
export const actions=[{"id": "pause", "label": "Pause propagation", "action": {"type": "pause"}}, {"id": "edit-a", "label": "A changes fee preference", "action": {"type": "edit-a"}}, {"id": "edit-b", "label": "B changes term preference", "action": {"type": "edit-b"}}, {"id": "whole-object", "label": "Resolve as whole-object winner", "action": {"type": "whole-object"}}, {"id": "merge-fields", "label": "Heal with field merge", "action": {"type": "merge-fields"}}, {"id": "resume", "label": "Resume propagation", "action": {"type": "resume"}}];
export const demo=["pause", "edit-a", "edit-b", "whole-object", "merge-fields"];
export const initial=()=>({paused:false,a:{fee:1,term:36},b:{fee:1,term:36},editedA:false,editedB:false,lost:0,rule:"no conflict"});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='pause')s.paused=true;else if(action.type==='edit-a'){s.editedA=true;s.a.fee=2;if(!s.paused)s.b.fee=2;}else if(action.type==='edit-b'){s.editedB=true;s.b.term=48;if(!s.paused)s.a.term=48;}else if(action.type==='whole-object'){s.a={...s.b};s.lost=Number(s.editedA&&s.a.fee!==2)+Number(s.editedB&&s.a.term!==48);s.rule='B whole-object winner';}else if(action.type==='merge-fields'){s.paused=false;s.a={fee:s.editedA?2:1,term:s.editedB?48:36};s.b={...s.a};s.lost=0;s.rule='explicit independent-field merge';}else if(action.type==='resume'){s.paused=false;s.b={...s.a};s.lost=Number(s.editedA&&s.a.fee!==2)+Number(s.editedB&&s.a.term!==48);s.rule='A authoritative copy';}else throw Error('Unknown convergence action');
 return s;
}
export function describe(s){

 const metrics={paused:Number(s.paused),aFee:s.a.fee,bFee:s.b.fee,aTerm:s.a.term,bTerm:s.b.term,converged:Number(s.a.fee===s.b.fee&&s.a.term===s.b.term),lostEdits:s.lost};
 const rows=[['Region A',`fee ${s.a.fee}, term ${s.a.term}`,s.paused?'propagation paused':'delivery enabled'],['Region B',`fee ${s.b.fee}, term ${s.b.term}`,s.rule],['Decision',s.a.fee===s.b.fee&&s.a.term===s.b.term?'converged':'diverged',s.lost?'known edit lost':'inspect merge semantics']];
 return {result:`A holds fee ${s.a.fee}/term ${s.a.term}; B holds fee ${s.b.fee}/term ${s.b.term}. ${s.lost?'Agreement lost a known edit.':'Convergence depends on delivery and the stated merge rule.'}`,metrics,assumptions:"This fixed preference example has independent fee-display and term-display fields, so field merging is allowed. Whole-object B-wins intentionally loses A’s fee edit. The merge button replays the two known independent edits; it is not a generic CRDT, pricing approval or wall-clock conflict resolver. No freshness deadline follows from eventual convergence.",
 view:{kind:'grid',title:"Agreement and preservation of intended edits are different",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
