export const actions=[
  {id:'submit-query',label:'Submit a pricing query',action:{type:'submit-query'}},
  {id:'finish-query',label:'Finish one executing query',action:{type:'finish-query'}},
  {id:'advance-time',label:'Advance one checkout tick',action:{type:'advance-time'}}
];
export const demo=['submit-query','submit-query','submit-query','advance-time','finish-query','finish-query'];
export const initial=()=>({time:0,nextQuery:1,connections:[],queue:[],timedOut:0,completed:0,refused:0,result:'The pool starts with no open sessions.'});
export function transition(state,action){
  const next=structuredClone(state);
  if(action.type==='submit-query'){
    const query=next.nextQuery++;let connection=next.connections.find(item=>item.query===null);
    if(!connection&&next.connections.length<2){connection={id:next.connections.length+1,query:null};next.connections.push(connection);}
    if(connection){connection.query=query;next.result=`Query ${query} checked out session ${connection.id}.`;}
    else if(next.queue.length<3){next.queue.push({query,deadline:next.time+2});next.result=`Query ${query} waits for a session until tick ${next.time+2}.`;}
    else{next.refused++;next.result='The bounded checkout queue is full; this query was refused, not timed out.';}
  }else if(action.type==='finish-query'){
    const connection=next.connections.find(item=>item.query!==null);
    if(connection){
      next.completed++;connection.query=next.queue.shift()?.query??null;
      next.result=connection.query===null?'Query completed; its session stays open for reuse.':'Query completed; its session was handed to the oldest waiter.';
    }else next.result='No query is executing; idle sessions remain reusable.';
  }else if(action.type==='advance-time'){
    next.time++;const expired=next.queue.filter(waiter=>waiter.deadline<=next.time).length;
    next.timedOut+=expired;next.queue=next.queue.filter(waiter=>waiter.deadline>next.time);
    next.result=`Tick ${next.time}: ${expired} checkout waits expired; executing queries were not cancelled.`;
  }else throw Error('Unknown pool action');
  return next;
}
export function describe(state){
  const active=state.connections.filter(item=>item.query!==null).length;
  return {result:`${state.result} ${active} active, ${state.connections.length-active} idle and ${state.queue.length} waiting.`,
    assumptions:'One process, at most 2 open sessions and 3 waiting checkouts. A checkout expires after 2 synthetic ticks. Queries finish only through Finish, so checkout timeout is distinct from query cancellation. Fleet-wide connection budgets and database capacity still require separate sizing.',
    metrics:{opens:state.connections.length,active,idle:state.connections.length-active,waiting:state.queue.length,timedOut:state.timedOut,completed:state.completed,refused:state.refused},
    labels:{opens:'Sessions opened',active:'Executing queries',idle:'Reusable idle sessions',waiting:'Checkout waiters',timedOut:'Checkout timeouts',completed:'Completed queries',refused:'Queue refusals'},
    view:{kind:'grid',title:'A session is a reusable finite resource',columns:['Resource','Current owner','State'],rows:[
      ...[1,2].map(id=>{const connection=state.connections.find(item=>item.id===id);return {id:String(id),cells:[`Session ${id}`,connection?.query?'Query '+connection.query:'none',!connection?'unopened':connection.query?'executing':'idle / reusable'],state:connection?.query?'active':'idle'};}),
      {id:'waiters',cells:['Checkout queue',state.queue.length?state.queue.map(item=>'Q'+item.query).join(', '):'empty',`${state.queue.length} / 3 waiting`],state:state.queue.length?'pending':'idle'}]}};
}
