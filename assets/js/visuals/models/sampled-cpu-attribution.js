/** Deterministic weighted stack samples, distinct from off-CPU wait observations. */
export const actions=[
  {id:'collect-profile',label:'Collect the selected CPU profile',action:{type:'collect-profile'}},
  {id:'optimize-tax',label:'Select the optimized tax function',action:{type:'optimize-tax'}},
  {id:'extend-wait',label:'Add 4 off-CPU wait intervals',action:{type:'extend-wait'}},
  {id:'capture-idle',label:'Capture a zero-CPU idle interval',action:{type:'capture-idle'}},
  {id:'clear-profile',label:'Clear the collected profile',action:{type:'clear-profile'}}
];
export const demo=['collect-profile','optimize-tax','collect-profile','extend-wait','collect-profile'];
export const initial=()=>({optimized:false,extraWait:0,profile:null,result:'No CPU profile has been collected; missing data is not zero.'});
export function transition(state,action){
  const next=structuredClone(state);
  if(action.type==='collect-profile'){
    next.profile={stacks:[
      {frames:['handleQuote','calculate','taxRules'],count:next.optimized?2:6},
      {frames:['handleQuote','calculate','financeMath'],count:2},
      {frames:['handleQuote','serialize'],count:2}],wait:8+next.extraWait};
    next.result='A new profile reports inclusive callers and exclusive running leaf functions.';
  }else if(action.type==='optimize-tax'){
    next.optimized=true;next.profile=null;next.result='The selected implementation changed. Collect again before drawing a performance conclusion.';
  }else if(action.type==='extend-wait'){
    next.extraWait=Math.min(16,next.extraWait+4);next.profile=null;next.result='The workload now waits longer off CPU. Collect again to separate waiting from computation.';
  }else if(action.type==='capture-idle'){
    next.profile={stacks:[],wait:8};next.result='This collected idle interval contains zero CPU samples, distinct from a missing profile.';
  }else if(action.type==='clear-profile'){next.profile=null;next.result='Profile cleared; CPU attribution is now unknown, not healthy zero.';}
  else throw Error('Unknown profiling action');
  return next;
}
export function describe(state){
  const profile=state.profile;
  const inclusive=name=>profile.stacks.filter(stack=>stack.frames.includes(name)).reduce((count,stack)=>count+stack.count,0);
  const exclusive=name=>profile.stacks.filter(stack=>stack.frames.at(-1)===name).reduce((count,stack)=>count+stack.count,0);
  const metrics={collected:!!profile,cpuSamples:profile?inclusive('handleQuote'):'not collected',
    taxExclusive:profile?exclusive('taxRules'):'not collected',calculateInclusive:profile?inclusive('calculate'):'not collected',waitIntervals:profile?profile.wait:'not collected'};
  return {result:state.result+(profile?` CPU samples: ${metrics.cpuSamples}; off-CPU wait observations: ${metrics.waitIntervals}.`:''),
    assumptions:'Synthetic weighted samples for one equivalent Quote workload. Exclusive counts belong to the leaf; inclusive counts include descendants and overlap. Off-CPU observations are separate instrumentation. These fixtures are not measured production speedups or proof that a sample count equals elapsed time.',
    metrics,labels:{collected:'Profile available',cpuSamples:'On-CPU samples',taxExclusive:'Tax exclusive samples',calculateInclusive:'Calculate inclusive samples',waitIntervals:'Off-CPU observations'},
    view:profile?{kind:'chart',title:'Inclusive counts overlap; exclusive counts identify running leaves',unit:'samples',maximum:Math.max(1,metrics.cpuSamples),bars:[
      {label:'taxRules — exclusive',value:exclusive('taxRules'),state:'active'},
      {label:'financeMath — exclusive',value:exclusive('financeMath'),state:'idle'},
      {label:'serialize — exclusive',value:exclusive('serialize'),state:'idle'},
      {label:'calculate — inclusive',value:inclusive('calculate'),state:'complete'}]}:
      {kind:'grid',title:'No collected profile',columns:['Observation','Availability'],rows:[
        {id:'cpu',cells:['CPU attribution','not collected'],state:'pending'},
        {id:'wait',cells:['Off-CPU waits','not collected'],state:'pending'}]}};
}
