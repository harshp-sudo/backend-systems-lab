/** Bounded synthetic Blue-Green Deployment mechanism. No production side effects. */
export const actions=[{"id": "warm", "label": "Warm green release", "action": {"type": "warm"}}, {"id": "cutover", "label": "Switch new traffic to green", "action": {"type": "cutover"}}, {"id": "drain", "label": "Drain blue connections", "action": {"type": "drain"}}, {"id": "format", "label": "Write incompatible format two", "action": {"type": "format"}}, {"id": "reverse", "label": "Reverse traffic to blue", "action": {"type": "reverse"}}];
export const demo=["warm", "cutover", "drain", "format", "reverse"];
export const initial=()=>({greenReady:false,route:"blue",blueConnections:2,format:1,blocked:0});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='warm')s.greenReady=true;else if(action.type==='cutover'){if(s.greenReady){s.route='green';s.blocked=0;}else s.blocked=1;}else if(action.type==='drain'){if(s.route==='green')s.blueConnections=0;}else if(action.type==='format'){if(s.route==='green')s.format=2;}else if(action.type==='reverse'){if(s.format===1){s.route='blue';s.blocked=0;}else s.blocked=1;}else throw Error('Unknown color action');
 return s;
}
export function describe(s){

 const metrics={greenReady:Number(s.greenReady),greenTraffic:s.route==="green"?100:0,blueConnections:s.blueConnections,dataFormat:s.format,blocked:s.blocked};
 const rows=[['New Quote traffic',s.route,'selection affects new requests'],['Blue release',`${s.blueConnections} old connections`,'drain is separate'],['Shared Transaction format',`format ${s.format}`,s.format===1?'both versions compatible':'blue cannot read this format'],['Release decision',s.blocked?'blocked':'permitted','traffic reversal does not undo writes']];
 return {result:`New traffic: ${s.route}; blue connections: ${s.blueConnections}; data format ${s.format}. ${s.blocked?'The requested transition is blocked by readiness or compatibility.':'Keep actual data and old-connection outcomes separate from routing.'}`,metrics,assumptions:"Two fixed Quote releases share Transaction data. Blue reads format 1 only; green reads both. Green must be explicitly warmed before receiving new traffic. Two initial blue connections drain separately. The format-write action is deliberately incompatible and only runs on green; actual releases should stage compatible expansion/contraction.",
 view:{kind:'grid',title:"Traffic cutover, old connections and data compatibility differ",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
