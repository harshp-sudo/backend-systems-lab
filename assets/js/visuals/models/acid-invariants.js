/** One atomic aggregate and its audit invariant, with a durable commit boundary. */
export const actions=[
  {id:'begin',label:'Begin an Offer transaction',action:{type:'begin'}},
  {id:'stage-offer',label:'Stage the Offer',action:{type:'stage-offer'}},
  {id:'stage-audit',label:'Stage its audit entry',action:{type:'stage-audit'}},
  {id:'read-committed',label:'Read from another session',action:{type:'read-committed'}},
  {id:'commit',label:'Validate and commit',action:{type:'commit'}},
  {id:'fail-transaction',label:'Fail before commit',action:{type:'fail-transaction'}},
  {id:'concurrent-writer',label:'Commit a competing version',action:{type:'concurrent-writer'}},
  {id:'crash-recover',label:'Crash and recover the process',action:{type:'crash-recover'}}
];
export const demo=['begin','stage-offer','read-committed','commit','stage-audit','commit','crash-recover'];
export const initial=()=>({offers:0,audits:0,commits:0,rejected:0,conflicts:0,observedOffers:0,version:0,durable:{offers:0,audits:0},pending:null,result:'No Offer has been committed.'});
export function transition(state,action){
  const next=structuredClone(state);
  if(action.type==='begin'){
    if(!next.pending){next.pending={offer:0,audit:0,baseVersion:next.version};next.result='A private transaction workspace is open.';}
    else next.result='Finish or fail the existing transaction first.';
  }else if(action.type==='stage-offer'||action.type==='stage-audit'){
    if(next.pending){next.pending[action.type==='stage-offer'?'offer':'audit']=1;next.result='The staged change remains private until commit.';}
    else next.result='Begin a transaction before staging a change.';
  }else if(action.type==='read-committed'){
    next.observedOffers=next.offers;next.result=`The other session observes ${next.offers} committed Offers, not staged writes.`;
  }else if(action.type==='commit'){
    if(!next.pending)next.result='There is no transaction to commit.';
    else if(next.pending.baseVersion!==next.version){next.conflicts++;next.pending=null;next.result='Expected-version conflict: abort and retry the complete business operation.';}
    else if(next.pending.offer!==1||next.pending.audit!==1){next.rejected++;next.result='Invariant rejected: this save requires both an Offer and its audit entry.';}
    else {
      next.offers++;next.audits++;next.version++;next.commits++;
      next.durable={offers:next.offers,audits:next.audits};next.pending=null;
      next.result='Both changes are visible atomically; the modeled durable log is flushed before acknowledgement.';
    }
  }else if(action.type==='fail-transaction'){next.pending=null;next.result='Uncommitted changes were discarded together.';}
  else if(action.type==='concurrent-writer'){
    next.offers++;next.audits++;next.version++;next.commits++;next.durable={offers:next.offers,audits:next.audits};next.result='A competing writer committed a newer version with its audit entry.';
  }else if(action.type==='crash-recover'){
    next.pending=null;next.offers=next.durable.offers;next.audits=next.durable.audits;next.result='Process recovery restored acknowledged changes; uncommitted work is gone.';
  }else throw Error('Unknown transaction action');
  return next;
}
export function describe(state){
  return {result:state.result+' Visible Offers and audit entries: '+state.offers+' / '+state.audits+'.',
    assumptions:'The application enforces one audit entry per saved Offer. A single aggregate uses an expected-version check; this does not simulate every isolation anomaly. Acknowledged log records survive a process crash; media loss and replication policy require separate durability design.',
    metrics:{offers:state.offers,audits:state.audits,commits:state.commits,rejected:state.rejected,conflicts:state.conflicts,observedOffers:state.observedOffers},
    labels:{offers:'Visible Offers',audits:'Visible audit entries',commits:'Durable commits',rejected:'Invariant rejections',conflicts:'Version conflicts',observedOffers:'Other session observed'},
    view:{kind:'grid',title:'Staged, committed and durable effects are separate',columns:['Boundary','Offers','Audit entries'],rows:[
      {id:'private',cells:['Private transaction',state.pending?.offer??0,state.pending?.audit??0],state:state.pending?'pending':'idle'},
      {id:'visible',cells:['Committed readers',state.offers,state.audits],state:'active'},
      {id:'durable',cells:['Flushed log',state.durable.offers,state.durable.audits],state:'complete'}]}};
}
