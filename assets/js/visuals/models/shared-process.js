/** Synthetic scheduling budget, not a latency benchmark or a database scaling claim. */
export const actions=[
  {id:'add-report',label:'Add report work',action:{type:'add-report'}},
  {id:'finish-report',label:'Finish one report',action:{type:'finish-report'}},
  {id:'scale-out',label:'Copy the deployment',action:{type:'scale-out'}}
];
export const demo=['add-report','add-report','scale-out','finish-report'];
export const initial=()=>({reports:0,replicas:1});
export function transition(state,action){
  const next={...state};
  if(action.type==='add-report')next.reports=Math.min(4,next.reports+1);
  else if(action.type==='finish-report')next.reports=Math.max(0,next.reports-1);
  else if(action.type==='scale-out')next.replicas=Math.min(3,next.replicas+1);
  else throw Error('Unknown process-budget action');
  return next;
}
export function describe(state){
  const capacity=10*state.replicas,reportWork=state.reports*6;
  const quoteQueued=4-Math.min(4,Math.max(0,Math.floor((capacity-reportWork)/2)));
  return {result:`${quoteQueued} of 4 quotes wait: report work uses ${reportWork} of ${capacity} shared work units. Every replica contains both modules.`,
    assumptions:'One simulated interval: each replica supplies 10 units, each report needs 6 and each Quote needs 2. Work is evenly distributable; the database is outside this budget.',
    metrics:{replicas:state.replicas,reportWork,quoteQueued},labels:{replicas:'Whole deployments',reportWork:'Report work units',quoteQueued:'Quotes queued'},
    view:{kind:'graph',title:'One deployment boundary; two competing workloads',nodes:[
      {id:'quote',label:'Quote module',value:`${quoteQueued} of 4 queued`,state:quoteQueued?'blocked':'complete'},
      {id:'process',label:'Shared process budget',value:`${state.replicas} copies · ${capacity} units`,state:'active'},
      {id:'reports',label:'Reporting module',value:`${reportWork} work units`,state:reportWork?'active':'idle'}],
      edges:[{from:'quote',to:'process'},{from:'process',to:'reports'}]}};
}
