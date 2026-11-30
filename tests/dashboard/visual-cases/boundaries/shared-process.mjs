export const cases=[
  {name:'Report load competes with quoting; scaling copies the deployment',config:{},initial:{replicas:1,reportWork:0,quoteQueued:0},steps:[
    {action:'add-report',expect:{replicas:1,reportWork:6,quoteQueued:2}},
    {action:'scale-out',expect:{replicas:2,reportWork:6,quoteQueued:0}}]},
  {name:'Report demand can exceed two whole deployments',config:{},initial:{replicas:1,reportWork:0,quoteQueued:0},steps:[
    {action:'add-report',expect:{reportWork:6,quoteQueued:2}},
    {action:'add-report',expect:{reportWork:12,quoteQueued:4}},
    {action:'add-report',expect:{reportWork:18,quoteQueued:4}},
    {action:'scale-out',expect:{replicas:2,reportWork:18,quoteQueued:3}}]},
  {name:'Finishing the report restores the shared budget; reset removes copies',config:{},initial:{replicas:1,reportWork:0,quoteQueued:0},steps:[
    {action:'add-report',expect:{quoteQueued:2}},
    {action:'finish-report',expect:{reportWork:0,quoteQueued:0}},
    {action:'finish-report',expect:{reportWork:0,quoteQueued:0}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["0 of 4 queued", "2 copies · 20 units"], ["3 of 4 queued", "18 work units"], ["0 work units", "0 of 4 queued"]][index];});
