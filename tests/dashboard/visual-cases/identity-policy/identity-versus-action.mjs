export const cases=[
  {name:'Verified identity plus Organization membership permits a Transaction read',config:{},initial:{identityVerified:false,allowed:0,denied:0,responseStatus:0},steps:[
    {action:'authenticate-known',expect:{identityVerified:true,responseStatus:0}},
    {action:'request-own',expect:{allowed:1,denied:0,responseStatus:200}}]},
  {name:'The same authenticated User cannot read another Organization',config:{},initial:{identityVerified:false,allowed:0,denied:0,responseStatus:0},steps:[
    {action:'authenticate-known',expect:{identityVerified:true}},
    {action:'request-other',expect:{identityVerified:true,allowed:0,denied:1,responseStatus:403}},
    {action:'request-own',expect:{allowed:1,denied:1,responseStatus:200}}]},
  {name:'No identity gives 401; revoked action permission gives 403 even in the right Organization',config:{},initial:{identityVerified:false,allowed:0,denied:0,responseStatus:0},steps:[
    {action:'request-own',expect:{identityVerified:false,denied:1,responseStatus:401}},
    {action:'authenticate-known',expect:{identityVerified:true}},
    {action:'revoke-permission',expect:{allowed:0}},
    {action:'request-own',expect:{allowed:0,denied:2,responseStatus:403}},
    {action:'logout',expect:{identityVerified:false}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["identity verified", "Organization A", "200"], ["identity verified", "Organization A", "200"], ["not authenticated", "removed", "403"]][index];});
