export const cases=[
  {name:'Normalized reference lookup versus a prepared Quote document',config:{},initial:{readWork:0,updateWrites:0,projectionLag:0,staleReads:0},steps:[
    {action:'read-quote',expect:{readWork:2}},
    {action:'use-projection',expect:{readWork:2}},
    {action:'read-quote',expect:{readWork:3,staleReads:0}}]},
  {name:'An asynchronous document projection can lag its source',config:{},initial:{readWork:0,updateWrites:0,projectionLag:0,staleReads:0},steps:[
    {action:'use-projection',expect:{readWork:0}},
    {action:'rename-organization',expect:{updateWrites:1,projectionLag:1}},
    {action:'read-quote',expect:{readWork:1,staleReads:1}},
    {action:'refresh-projection',expect:{updateWrites:3,projectionLag:0}},
    {action:'read-quote',expect:{readWork:2,staleReads:1}}]},
  {name:'The normalized read observes the source without rewriting two copies',config:{},initial:{readWork:0,updateWrites:0,projectionLag:0,staleReads:0},steps:[
    {action:'rename-organization',expect:{updateWrites:1,projectionLag:1}},
    {action:'read-quote',expect:{readWork:2,staleReads:0}},
    {action:'refresh-projection',expect:{updateWrites:3,projectionLag:0}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Quote 1 projection", "Organization v1"], ["Quote 1 projection", "Organization v2"], ["Organization source", "Organization v2"]][index];});
