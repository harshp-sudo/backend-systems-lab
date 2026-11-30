export const actions=[
  {id:'commit-event',label:'Append a committed Transaction event',action:{type:'commit-event'}},
  {id:'consume-invoice',label:'Process next Invoice event',action:{type:'consume-invoice'}},
  {id:'consume-notification',label:'Process next Notification event',action:{type:'consume-notification'}},
  {id:'pause-notification',label:'Pause Notifications',action:{type:'pause-notification'}},
  {id:'resume-notification',label:'Resume Notifications',action:{type:'resume-notification'}}
];
export const demo=['pause-notification','commit-event','commit-event','consume-invoice','consume-invoice','consume-notification','resume-notification','consume-notification'];
export const initial=()=>({events:0,invoiceOffset:0,notificationOffset:0,paused:false,result:'The committed log has no events.'});
export function transition(state,action){
  const next={...state};
  if(action.type==='commit-event'){
    next.events=Math.min(8,next.events+1);next.result=`Committed log contains ${next.events} retained events.`;
  }else if(action.type==='consume-invoice'){
    next.invoiceOffset=Math.min(next.events,next.invoiceOffset+1);next.result=`Invoice consumer is at offset ${next.invoiceOffset}.`;
  }else if(action.type==='consume-notification'){
    if(!next.paused)next.notificationOffset=Math.min(next.events,next.notificationOffset+1);
    next.result=next.paused?'Notifications are paused; Invoice progress is independent.':`Notification consumer is at offset ${next.notificationOffset}.`;
  }else if(action.type==='pause-notification'){next.paused=true;next.result='Notifications paused without stopping the log or Invoice consumer.';}
  else if(action.type==='resume-notification'){next.paused=false;next.result='Notifications can resume from their own offset.';}
  else throw Error('Unknown consumer action');
  return next;
}
export function describe(state){
  return {result:`${state.result} Invoice lag ${state.events-state.invoiceOffset}; Notification lag ${state.events-state.notificationOffset}.`,
    assumptions:'A durable retained log with two independent consumer groups, capped at 8 events. Each Consume step represents successful processing and offset advancement. Producer outbox delivery, retries, acknowledgement failures and retention expiry require separate models.',
    metrics:{events:state.events,invoiceOffset:state.invoiceOffset,notificationOffset:state.notificationOffset,invoiceLag:state.events-state.invoiceOffset,notificationLag:state.events-state.notificationOffset},
    labels:{events:'Retained events',invoiceOffset:'Invoice offset',notificationOffset:'Notification offset',invoiceLag:'Invoice lag',notificationLag:'Notification lag'},
    view:{kind:'timeline',title:'A consumer offset belongs to its own group',unit:'events',lanes:[
      {label:'Committed log',events:[{start:0,end:state.events,label:`${state.events} retained`,state:'complete'}]},
      {label:'Invoice group',events:[{start:0,end:state.invoiceOffset,label:`${state.invoiceOffset} processed`,state:'active'}]},
      {label:`Notification group: ${state.paused?'paused':'running'}`,events:[{start:0,end:state.notificationOffset,label:`${state.notificationOffset} processed`,state:state.paused?'blocked':'active'}]}]}};
}
