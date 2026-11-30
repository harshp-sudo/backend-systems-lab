export const actions=[
  {id:'request-a',label:'Request as Organization A',action:{type:'request',tenant:'A',count:1}},
  {id:'request-b',label:'Request as Organization B',action:{type:'request',tenant:'B',count:1}},
  {id:'burst-a',label:'Burst 4 requests as Organization A',action:{type:'request',tenant:'A',count:4}},
  {id:'advance-time',label:'Refill for one simulated tick',action:{type:'advance-time'}}
];
export const demo=['burst-a','request-b','request-a','advance-time','request-a'];
export const initial=()=>({tokens:{A:3,B:3},time:0,admitted:0,rejected:0,last:'A',result:'Both Organizations begin with 3 tokens.'});
export function transition(state,action){
  const next=structuredClone(state);
  if(action.type==='advance-time'){
    next.time++;for(const tenant of ['A','B'])next.tokens[tenant]=Math.min(3,next.tokens[tenant]+1);
    next.result='One token was refilled per Organization, capped at capacity 3.';
  }else if(action.type==='request'){
    if(!['A','B'].includes(action.tenant)||![1,4].includes(action.count))throw Error('Unknown synthetic rate-limit action');
    next.last=action.tenant;let admitted=0,rejected=0;
    for(let i=0;i<action.count;i++)if(next.tokens[action.tenant]>0){next.tokens[action.tenant]--;next.admitted++;admitted++;}else{next.rejected++;rejected++;}
    next.result=`Organization ${action.tenant}: admitted ${admitted}, rejected ${rejected}. The other Organization’s budget is independent.`;
  }else throw Error('Unknown token-bucket action');
  return next;
}
export function describe(state){
  const retryAfter=state.tokens[state.last]===0?1:0;
  return {result:`${state.result} Earliest next token for ${state.last}: ${retryAfter} simulated ticks.`,
    assumptions:'Independent per-Organization token buckets: capacity 3, refill 1 token per simulated tick, cost 1 per request. Admission rate is not concurrent execution or successful completion. A distributed limiter also needs an atomic shared decision and explicit failure policy.',
    metrics:{aTokens:state.tokens.A,bTokens:state.tokens.B,admitted:state.admitted,rejected:state.rejected,retryAfter},
    labels:{aTokens:'A tokens',bTokens:'B tokens',admitted:'Requests admitted',rejected:'Requests rejected',retryAfter:'Retry ticks for last caller'},
    view:{kind:'chart',title:`Independent budgets at tick ${state.time}`,maximum:3,unit:'tokens',bars:[
      {label:'Organization A',value:state.tokens.A,state:state.tokens.A?'active':'blocked'},
      {label:'Organization B',value:state.tokens.B,state:state.tokens.B?'active':'blocked'}]}};
}
