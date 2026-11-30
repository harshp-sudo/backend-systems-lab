/** Bounded synthetic Disaster Recovery & Backup Strategies mechanism. No production side effects. */
export const actions=[{"id": "lose", "label": "Lose primary region", "action": {"type": "lose"}}, {"id": "recent", "label": "Select 11:55 recovery point", "action": {"type": "recent"}}, {"id": "old", "label": "Select 11:42 recovery point", "action": {"type": "old"}}, {"id": "gap", "label": "Remove required later log segment", "action": {"type": "gap"}}, {"id": "keys", "label": "Lose recovery key access", "action": {"type": "keys"}}, {"id": "restore", "label": "Restore and verify selected point", "action": {"type": "restore"}}];
export const demo=["lose", "recent", "gap", "restore", "old", "restore"];
export const initial=()=>({lost:false,target:42,gap:false,keys:true,verified:false});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='lose'){s.lost=true;s.verified=false;}else if(action.type==='recent'){s.target=55;s.verified=false;}else if(action.type==='old'){s.target=42;s.verified=false;}else if(action.type==='gap'){s.gap=true;s.verified=false;}else if(action.type==='keys'){s.keys=false;s.verified=false;}else if(action.type==='restore')s.verified=Boolean(s.lost&&s.keys&&(!s.gap||s.target===42));else throw Error('Unknown recovery action');
 return s;
}
export function describe(s){
 const usable=s.keys&&(!s.gap||s.target===42),loss=60-s.target;
 const metrics={primaryLost:Number(s.lost),selectedMinute:s.target,dataLossMinutes:loss,chainUsable:Number(usable),restoreVerified:Number(s.verified),planningRecoveryMinutes:145,rpoMet:Number(loss<=15&&s.verified)};
 const rows=[['Incident clock','12:00 failure',`selected 11:${s.target}`],['Backup + log chain',s.gap?'later segment missing':'required history present',usable?'selected chain usable':'selected restore blocked'],['Recovery key',s.keys?'access available':'access missing','must survive the relevant authority failure'],['Verified outcome',s.verified?'restore verified':'restore not verified',`${loss} minute data-loss window`],['Serial planning path','145 minutes','100 transfer + 10 detection + 20 provisioning + 15 verification']];
 return {result:`Selected 11:${s.target}: ${loss} minute loss window; restore ${s.verified?'verified':'not verified'}. ${usable?'The selected prerequisite chain is usable.':'A missing prerequisite blocks the claimed point.'} Planning recovery is 145 minutes, not a measured drill.`,metrics,assumptions:"Failure time is fixed at 12:00; an intact base/history reaches 11:42, while a later required log segment extends it to 11:55. Removing that later segment leaves only the older chain valid. Key access is required for either. The 600 GB/100 MB/s decimal transfer plus serial stages is 145 planning minutes; product-specific recovery semantics and actual verification need real drills.",
 view:{kind:'grid',title:"Recovery point, prerequisite chain and recovery time differ",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
