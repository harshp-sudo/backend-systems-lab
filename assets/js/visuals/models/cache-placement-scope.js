/** One scoped vehicle representation; compare where copies live, without TTL effects. */
export const actions=[
  {id:'read-a1',label:'Client A → instance 1',action:{type:'read',client:'A',instance:1}},
  {id:'read-b1',label:'Client B → instance 1',action:{type:'read',client:'B',instance:1}},
  {id:'read-a2',label:'Client A → instance 2',action:{type:'read',client:'A',instance:2}},
  {id:'use-browser',label:'Compare browser copies',action:{type:'placement',mode:'browser'}},
  {id:'use-local',label:'Compare service-local copies',action:{type:'placement',mode:'local'}},
  {id:'use-shared',label:'Compare a shared cache',action:{type:'placement',mode:'shared'}},
  {id:'invalidate-last',label:'Invalidate the last copy',action:{type:'invalidate-last'}}
];
export const demo=['read-a1','read-a2','read-b1','invalidate-last','read-b1'];
export const initial=()=>({mode:'browser',copies:[],requests:0,originReads:0,invalidatedCopies:0,last:null,result:'Choose a client and service instance.'});
export function transition(state,action){
  const next=structuredClone(state);
  if(action.type==='placement'){
    if(!['browser','local','shared'].includes(action.mode))throw Error('Unsupported cache placement');
    return {...initial(),mode:action.mode,result:'Comparison restarted with '+action.mode+' placement.'};
  }
  if(action.type==='read'){
    if(!['A','B'].includes(action.client)||![1,2].includes(action.instance))throw Error('Unsupported client or instance');
    const key=next.mode==='browser'?'browser-'+action.client:next.mode==='local'?'instance-'+action.instance:'shared';
    const hit=next.copies.includes(key);next.requests++;next.last=key;
    if(!hit){next.originReads++;next.copies.push(key);}
    next.result=`Client ${action.client} through instance ${action.instance}: ${hit?'hit':'miss'} at ${key}.`;
  }else if(action.type==='invalidate-last'){
    next.invalidatedCopies=next.copies.includes(next.last)?1:0;
    next.copies=next.copies.filter(key=>key!==next.last);
    next.result=`Invalidated ${next.invalidatedCopies} selected copy; other locations keep theirs.`;
  }else throw Error('Unknown placement action');
  return next;
}
export function describe(state){
  const locations=[['browser-A','Client A browser'],['browser-B','Client B browser'],['instance-1','Service instance 1'],['instance-2','Service instance 2'],['shared','Shared cache']];
  return {result:`${state.result} ${state.originReads} origin reads for ${state.requests} requests.`,
    assumptions:'One Organization, vehicle and representation; all copies remain fresh. Selecting a placement starts a separate comparison. Invalidation targets only the selected copy, not a broadcast or a consistency guarantee.',
    metrics:{requests:state.requests,originReads:state.originReads,copies:state.copies.length,invalidatedCopies:state.invalidatedCopies},
    labels:{requests:'Requests',originReads:'Provider reads',copies:'Stored copies',invalidatedCopies:'Copies removed'},
    view:{kind:'graph',title:`${state.mode} placement defines the reuse boundary`,nodes:[
      ...locations.map(([id,label])=>({id,label,value:state.copies.includes(id)?'copy stored':'no copy',state:state.last===id?'active':'idle'})),
      {id:'provider',label:'Vehicle Data Provider',value:`${state.originReads} reads`,state:state.originReads?'complete':'idle'}],edges:[]}};
}
