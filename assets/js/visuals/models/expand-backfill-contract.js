export const actions=[
  {id:'expand-schema',label:'Expand with a nullable replacement field',action:{type:'expand-schema'}},
  {id:'deploy-new',label:'Deploy compatible new application',action:{type:'deploy-new'}},
  {id:'backfill',label:'Backfill both Customer rows',action:{type:'backfill'}},
  {id:'retire-old',label:'Retire the old application',action:{type:'retire-old'}},
  {id:'contract-schema',label:'Try removing the old field',action:{type:'contract-schema'}},
  {id:'rollback-new',label:'Try rolling back to the old application',action:{type:'rollback-new'}}
];
export const demo=['expand-schema','deploy-new','contract-schema','backfill','retire-old','contract-schema','rollback-new'];
export const initial=()=>({expanded:false,oldColumn:true,oldApps:1,newApps:0,backfilled:0,blocked:0,result:'Old readers use the existing Customer name field.'});
export function transition(state,action){
  const next={...state};
  function block(reason){next.blocked++;next.result=reason;}
  if(action.type==='expand-schema'){
    next.expanded=true;next.result='Replacement field is nullable; existing readers remain compatible.';
  }else if(action.type==='deploy-new'){
    if(!next.expanded)block('Expand the schema before deploying code that writes the new field.');
    else{next.newApps=1;next.result='New code reads the replacement or falls back to the old field; writes maintain both during coexistence.';}
  }else if(action.type==='backfill'){
    if(!next.expanded)block('There is no replacement field to backfill yet.');
    else{next.backfilled=2;next.result='Both existing Customer rows now have replacement values.';}
  }else if(action.type==='retire-old'){
    if(!next.newApps)block('Keep a serving application while retiring old readers.');
    else{next.oldApps=0;next.result='Old application instances have drained; external readers must also be checked before contraction.';}
  }else if(action.type==='contract-schema'){
    if(next.oldApps||!next.newApps||next.backfilled!==2)block('Blocked: retire old readers, keep new readers and finish backfill first.');
    else{next.oldColumn=false;next.result='The old field is removed; rolling back to old-only readers is no longer safe.';}
  }else if(action.type==='rollback-new'){
    if(!next.oldColumn)block('Rollback blocked: old code requires the field that contraction removed. Use a compatible forward repair or restore the schema safely.');
    else{next.newApps=0;next.oldApps=1;next.result='Rollback is compatible while the original field remains.';}
  }else throw Error('Unknown schema rollout action');
  return next;
}
export function describe(state){
  const compatible=(!state.oldApps||state.oldColumn)&&(!state.newApps||(state.expanded&&(state.oldColumn||state.backfilled===2)));
  return {result:state.result+` Active old/new instances: ${state.oldApps}/${state.newApps}; rows backfilled: ${state.backfilled}/2.`,
    assumptions:'Two fixed Customer rows; compatible new code uses fallback reads and dual writes during coexistence. Backfill is idempotent here. Real rollouts must handle concurrent writes, all external readers, verification, backups, locking and database-specific DDL behavior.',
    metrics:{oldApps:state.oldApps,newApps:state.newApps,backfilled:state.backfilled,oldColumn:state.oldColumn,compatible,blocked:state.blocked},
    labels:{oldApps:'Old instances',newApps:'New instances',backfilled:'Rows backfilled',oldColumn:'Old field exists',compatible:'Readers compatible',blocked:'Unsafe actions blocked'},
    view:{kind:'grid',title:'Keep the compatibility window open until all readers and data are ready',columns:['Boundary','Old name field','Replacement field'],rows:[
      {id:'schema',cells:['Schema',state.oldColumn?'present':'removed',state.expanded?'nullable field present':'not present'],state:compatible?'complete':'blocked'},
      {id:'apps',cells:['Readers',`${state.oldApps} old instances`,`${state.newApps} new instances`],state:'active'},
      {id:'data',cells:['Existing Customer rows',state.oldColumn?'2 values':'removed',`${state.backfilled} / 2 filled`],state:state.backfilled===2?'complete':'pending'}]}};
}
