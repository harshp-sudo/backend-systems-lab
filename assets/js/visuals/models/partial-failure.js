/** Explicit message completion times; changing latency affects future sends only. */
export const actions=[
  {id:'send-requests',label:'Send Quote and Report requests',action:{type:'send-requests'}},
  {id:'advance-time',label:'Advance one simulated tick',action:{type:'advance-time'}},
  {id:'delay-quote',label:'Delay the Quote dependency',action:{type:'delay-quote'}},
  {id:'restore-quote',label:'Restore future Quote latency',action:{type:'restore-quote'}}
];
export const demo=['delay-quote','send-requests','advance-time','advance-time','advance-time','advance-time','advance-time'];
export const initial=()=>({time:0,slow:false,jobs:[],sent:0,quotesCompleted:0,reportsCompleted:0});
export function transition(state,action){
  const next=structuredClone(state);
  if(action.type==='delay-quote')next.slow=true;
  else if(action.type==='restore-quote')next.slow=false;
  else if(action.type==='send-requests'){
    const pending=next.jobs.filter(job=>!job.done).length;
    if(pending<=6){
      next.sent++;
      next.jobs=next.jobs.filter(job=>!job.done).concat([
        {id:next.sent,kind:'Quote',start:next.time,end:next.time+(next.slow?5:1),done:false},
        {id:next.sent,kind:'Report',start:next.time,end:next.time+1,done:false}]);
    }
  }else if(action.type==='advance-time'){
    next.time++;
    for(const job of next.jobs)if(!job.done&&job.end<=next.time){
      job.done=true;next[job.kind==='Quote'?'quotesCompleted':'reportsCompleted']++;
    }
  }else throw Error('Unknown request action');
  return next;
}
export function describe(state){
  const pending=state.jobs.filter(job=>job.kind==='Quote'&&!job.done).length;
  return {result:`At tick ${state.time}, Reporting has completed ${state.reportsCompleted} requests and Quoting ${state.quotesCompleted}; ${pending} Quote responses remain pending. A slow dependency does not stop the other service.`,
    assumptions:'Independent services; a Report takes 1 synthetic tick, and a Quote takes 1 or 5. No packet loss, retries or process crash is implied. At most 8 requests are in flight.',
    metrics:{time:state.time,quotesCompleted:state.quotesCompleted,reportsCompleted:state.reportsCompleted,quotePending:pending},
    labels:{time:'Simulated ticks',quotesCompleted:'Quote completions',reportsCompleted:'Report completions',quotePending:'Quotes pending'},
    view:{kind:'timeline',title:`Independent responses; future Quote latency ${state.slow?5:1} ticks`,unit:'ticks',
      lanes:['Quote','Report'].map(kind=>({label:kind,events:state.jobs.some(job=>job.kind===kind)?state.jobs.filter(job=>job.kind===kind).map(job=>({start:job.start,end:job.end,label:`${kind} ${job.id}: ${job.done?'complete':'pending'}`,state:job.done?'complete':'pending'})):[{start:0,end:0,label:'No request sent',state:'idle'}]}))}};
}
