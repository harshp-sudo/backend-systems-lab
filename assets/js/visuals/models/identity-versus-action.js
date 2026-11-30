/** Symbolic identity only: no tokens, credentials, external providers or real records. */
export const actions=[
  {id:'authenticate-known',label:'Authenticate the known User',action:{type:'authenticate-known'}},
  {id:'request-own',label:'Read a Transaction in Organization A',action:{type:'request',organization:'A'}},
  {id:'request-other',label:'Read a Transaction in Organization B',action:{type:'request',organization:'B'}},
  {id:'revoke-permission',label:'Remove Transaction read permission',action:{type:'revoke-permission'}},
  {id:'logout',label:'Sign out',action:{type:'logout'}}
];
export const demo=['authenticate-known','request-own','request-other','revoke-permission','request-own'];
export const initial=()=>({identityVerified:false,canRead:true,organization:'A',allowed:0,denied:0,responseStatus:0,result:'No identity has been verified.'});
export function transition(state,action){
  const next={...state};
  if(action.type==='authenticate-known'){next.identityVerified=true;next.result='Identity verified. Resource access still requires a separate decision.';}
  else if(action.type==='logout'){next.identityVerified=false;next.result='Identity is no longer authenticated in this session.';}
  else if(action.type==='revoke-permission'){next.canRead=false;next.result='The User no longer has Transaction read permission.';}
  else if(action.type==='request'){
    if(!['A','B'].includes(action.organization))throw Error('Unknown symbolic Organization');
    next.organization=action.organization;
    next.responseStatus=!next.identityVerified?401:next.organization!=='A'||!next.canRead?403:200;
    if(next.responseStatus===200){next.allowed++;next.result='Permitted: verified identity, matching Organization and read permission.';}
    else{next.denied++;next.result=next.responseStatus===401?'Authentication required before deciding resource access.':next.organization!=='A'?'Denied: a known User is not a member of this Transaction’s Organization.':'Denied: Organization membership does not grant the missing action permission.';}
  }else throw Error('Unknown identity action');
  return next;
}
export function describe(state){
  return {result:state.result+' Last business response: '+(state.responseStatus||'not requested')+'.',
    assumptions:'A synthetic trusted identity belongs only to Organization A. Services enforce both Organization ownership and action permission. HTTP responses here use 401 for absent identity and 403 for a known but forbidden caller; some systems deliberately hide resource existence.',
    metrics:{identityVerified:state.identityVerified,allowed:state.allowed,denied:state.denied,responseStatus:state.responseStatus},
    labels:{identityVerified:'Identity verified',allowed:'Requests permitted',denied:'Requests denied',responseStatus:'Last response'},
    view:{kind:'graph',title:'Authentication answers who; authorization decides this action',nodes:[
      {id:'identity',label:'Known User',value:state.identityVerified?'identity verified':'not authenticated',state:state.identityVerified?'complete':'pending'},
      {id:'membership',label:'Organization membership',value:'Organization A only',state:state.organization==='A'?'active':'blocked'},
      {id:'resource',label:'Requested Transaction',value:'Organization '+state.organization,state:state.organization==='A'?'active':'blocked'},
      {id:'permission',label:'Transaction read permission',value:state.canRead?'granted':'removed',state:state.canRead?'complete':'blocked'},
      {id:'decision',label:'Resource decision',value:String(state.responseStatus||'no request'),state:state.responseStatus===200?'complete':state.responseStatus?'blocked':'idle'}],
      edges:[{from:'identity',to:'membership'},{from:'membership',to:'resource'},{from:'resource',to:'permission'},{from:'permission',to:'decision'}]}};
}
