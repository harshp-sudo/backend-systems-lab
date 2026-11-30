export const cases=[
  {name:'Independent requests complete in one simulated tick',config:{},initial:{time:0,quotesCompleted:0,reportsCompleted:0,quotePending:0},steps:[
    {action:'send-requests',expect:{time:0,quotesCompleted:0,reportsCompleted:0,quotePending:1}},
    {action:'advance-time',expect:{time:1,quotesCompleted:1,reportsCompleted:1,quotePending:0}}]},
  {name:'A delayed Quote does not stop Reporting; later response completes',config:{},initial:{time:0,quotesCompleted:0,reportsCompleted:0,quotePending:0},steps:[
    {action:'delay-quote',expect:{time:0,quotePending:0}},
    {action:'send-requests',expect:{quotePending:1}},
    {action:'advance-time',expect:{time:1,quotesCompleted:0,reportsCompleted:1,quotePending:1}},
    {action:'advance-time',expect:{time:2,quotesCompleted:0,reportsCompleted:1,quotePending:1}},
    {action:'advance-time',expect:{time:3,quotePending:1}},
    {action:'advance-time',expect:{time:4,quotePending:1}},
    {action:'advance-time',expect:{time:5,quotesCompleted:1,reportsCompleted:1,quotePending:0}}]},
  {name:'Changing future latency cannot rewrite an in-flight request',config:{},initial:{time:0,quotesCompleted:0,reportsCompleted:0,quotePending:0},steps:[
    {action:'delay-quote',expect:{quotePending:0}},
    {action:'send-requests',expect:{quotePending:1}},
    {action:'restore-quote',expect:{quotePending:1}},
    {action:'advance-time',expect:{time:1,quotesCompleted:0,reportsCompleted:1,quotePending:1}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Quote 1: complete", "Report 1: complete"], ["Quote 1: complete", "0–5 ticks"], ["Quote 1: pending", "Report 1: complete"]][index];});
