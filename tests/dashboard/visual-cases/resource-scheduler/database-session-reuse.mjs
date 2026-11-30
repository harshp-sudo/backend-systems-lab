export const cases=[
  {name:'Sequential queries reuse one open session',config:{},initial:{opens:0,active:0,idle:0,waiting:0,timedOut:0,completed:0},steps:[
    {action:'submit-query',expect:{opens:1,active:1,idle:0}},
    {action:'finish-query',expect:{opens:1,active:0,idle:1,completed:1}},
    {action:'submit-query',expect:{opens:1,active:1,idle:0}}]},
  {name:'Two sessions cap active work; release serves a waiting query',config:{},initial:{opens:0,active:0,idle:0,waiting:0,timedOut:0,completed:0},steps:[
    {action:'submit-query',expect:{opens:1,active:1}},
    {action:'submit-query',expect:{opens:2,active:2}},
    {action:'submit-query',expect:{opens:2,active:2,waiting:1}},
    {action:'finish-query',expect:{opens:2,active:2,waiting:0,completed:1}}]},
  {name:'Checkout timeout removes a waiter, not an executing query',config:{},initial:{opens:0,active:0,idle:0,waiting:0,timedOut:0,completed:0},steps:[
    {action:'submit-query',expect:{active:1}},
    {action:'submit-query',expect:{active:2}},
    {action:'submit-query',expect:{waiting:1}},
    {action:'advance-time',expect:{active:2,waiting:1,timedOut:0}},
    {action:'advance-time',expect:{active:2,waiting:0,timedOut:1}},
    {action:'finish-query',expect:{active:1,idle:1,completed:1}},
    {action:'finish-query',expect:{active:0,idle:2,completed:2}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Session 1", "Query 2", "executing"], ["Session 1", "Query 3", "executing"], ["Session 1", "Session 2", "idle / reusable"]][index];});
