export const cases=[
  {name:'Burst uses three tokens; a later tick admits another request',config:{},initial:{aTokens:3,bTokens:3,admitted:0,rejected:0,retryAfter:0},steps:[
    {action:'burst-a',expect:{aTokens:0,bTokens:3,admitted:3,rejected:1,retryAfter:1}},
    {action:'advance-time',expect:{aTokens:1,bTokens:3,retryAfter:0}},
    {action:'request-a',expect:{aTokens:0,admitted:4,rejected:1,retryAfter:1}}]},
  {name:'Organization A cannot consume Organization B’s budget',config:{},initial:{aTokens:3,bTokens:3,admitted:0,rejected:0,retryAfter:0},steps:[
    {action:'burst-a',expect:{aTokens:0,bTokens:3,admitted:3,rejected:1}},
    {action:'request-b',expect:{aTokens:0,bTokens:2,admitted:4,rejected:1,retryAfter:0}},
    {action:'request-a',expect:{aTokens:0,bTokens:2,admitted:4,rejected:2,retryAfter:1}}]},
  {name:'Refill is capped; idle time does not create unlimited credit',config:{},initial:{aTokens:3,bTokens:3,admitted:0,rejected:0,retryAfter:0},steps:[
    {action:'request-b',expect:{bTokens:2,admitted:1}},
    {action:'advance-time',expect:{aTokens:3,bTokens:3}},
    {action:'advance-time',expect:{aTokens:3,bTokens:3}},
    {action:'burst-a',expect:{aTokens:0,admitted:4,rejected:1}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Organization A: 0 tokens", "Organization B: 3 tokens"], ["Organization A: 0 tokens", "Organization B: 2 tokens"], ["Organization A: 0 tokens", "Organization B: 3 tokens"]][index];});
