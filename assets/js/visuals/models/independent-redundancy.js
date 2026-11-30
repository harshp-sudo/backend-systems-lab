/** Bounded synthetic Fault Tolerance mechanism. No production side effects. */
export const actions=[{"id": "lose-a", "label": "Fail Pricing replica A", "action": {"type": "lose-a"}}, {"id": "lose-b", "label": "Fail Pricing replica B", "action": {"type": "lose-b"}}, {"id": "lose-db", "label": "Fail shared Oracle dependency", "action": {"type": "lose-db"}}, {"id": "repair-a", "label": "Restore replica A", "action": {"type": "repair-a"}}, {"id": "repair-db", "label": "Restore Oracle dependency", "action": {"type": "repair-db"}}];
export const demo=["lose-a", "lose-db", "repair-a", "repair-db"];
export const initial=()=>({a:true,b:true,db:true});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='lose-a')s.a=false;else if(action.type==='lose-b')s.b=false;else if(action.type==='lose-db')s.db=false;else if(action.type==='repair-a')s.a=true;else if(action.type==='repair-db')s.db=true;else throw Error('Unknown fault action');
 return s;
}
export function describe(s){

 const metrics={replicas:Number(s.a)+Number(s.b),computeCapacity:(Number(s.a)+Number(s.b))*10,usefulCapacity:s.db?(Number(s.a)+Number(s.b))*10:0,sharedDependency:Number(s.db)};
 const rows=[['Pricing A',s.a?'available':'failed',s.a?'10 compute units':'0 compute units'],['Pricing B',s.b?'available':'failed',s.b?'10 compute units':'0 compute units'],['Shared Oracle',s.db?'available':'failed',s.db?'required data reachable':'both replicas lack required data'],['Fleet compute',`${(Number(s.a)+Number(s.b))*10} compute units`,'dependency health is separate'],['Fresh Quotes',`${s.db?(Number(s.a)+Number(s.b))*10:0} useful units`,'estimate/final-state rules still apply']];
 return {result:`${Number(s.a)+Number(s.b)} Pricing replicas remain; ${s.db?(Number(s.a)+Number(s.b))*10:0} useful fresh-Quote capacity remains. ${s.db?'Covered replica faults can retain service.':'The shared dependency defeats compute redundancy.'}`,metrics,assumptions:"Two Pricing replicas each supply 10 synthetic capacity units and both require the same Oracle reference path for this fresh calculated result. One replica fault is covered if the other has enough admitted capacity. Oracle redundancy, cached estimates and repair lag are intentionally outside this small model; no production capacity guarantee is made.",
 view:{kind:'grid',title:"Replica independence must match the assumed fault",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
