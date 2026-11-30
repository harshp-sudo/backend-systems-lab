/** Access-pattern costs compare representations, not universal SQL/NoSQL capabilities. */
export const actions=[
  {id:'read-quote',label:'Read one Quote',action:{type:'read-quote'}},
  {id:'use-normalized',label:'Use normalized references',action:{type:'use-normalized'}},
  {id:'use-projection',label:'Use a Quote document projection',action:{type:'use-projection'}},
  {id:'rename-organization',label:'Rename the Organization',action:{type:'rename-organization'}},
  {id:'refresh-projection',label:'Refresh both Quote documents',action:{type:'refresh-projection'}}
];
export const demo=['read-quote','use-projection','rename-organization','read-quote','refresh-projection','read-quote'];
export const initial=()=>({projection:false,sourceVersion:1,projectionVersion:1,readWork:0,updateWrites:0,staleReads:0});
export function transition(state,action){
  const next={...state};
  if(action.type==='read-quote'){
    next.readWork+=next.projection?1:2;
    if(next.projection&&next.projectionVersion<next.sourceVersion)next.staleReads++;
  }else if(action.type==='use-normalized')next.projection=false;
  else if(action.type==='use-projection')next.projection=true;
  else if(action.type==='rename-organization'){next.sourceVersion++;next.updateWrites++;}
  else if(action.type==='refresh-projection'){
    if(next.projectionVersion!==next.sourceVersion){next.updateWrites+=2;next.projectionVersion=next.sourceVersion;}
  }else throw Error('Unknown representation action');
  return next;
}
export function describe(state){
  const lag=state.sourceVersion-state.projectionVersion;
  return {result:`The ${state.projection?'document projection':'normalized reference'} read uses ${state.projection?1:2} logical records. Projection lag is ${lag} source revisions; ${state.staleReads} reads have used an older copied name.`,
    assumptions:'Two Quotes reference one Organization. A normalized read touches a Quote and its indexed Organization; a prepared document touches one record. These are logical record counts, not disk I/O or latency. SQL and NoSQL systems can support multiple representations.',
    metrics:{readWork:state.readWork,updateWrites:state.updateWrites,projectionLag:lag,staleReads:state.staleReads},
    labels:{readWork:'Logical records read',updateWrites:'Records written',projectionLag:'Revisions behind',staleReads:'Older-copy reads'},
    view:{kind:'grid',title:state.projection?'Read the copied Organization name':'Read the referenced Organization',
      columns:['Record','Organization name','Source revision'],rows:[
        {id:'source',cells:['Organization source','Organization v'+state.sourceVersion,state.sourceVersion],state:state.projection?'idle':'active'},
        ...[1,2].map(id=>({id:'quote-'+id,cells:['Quote '+id+' projection','Organization v'+state.projectionVersion,state.projectionVersion],state:lag?'pending':state.projection?'active':'idle'}))]}};
}
