export const cases=[
  {name:'A browser copy follows the client, not the service instance',config:{},initial:{requests:0,originReads:0,copies:0,invalidatedCopies:0},steps:[
    {action:'read-a1',expect:{requests:1,originReads:1,copies:1}},
    {action:'read-a2',expect:{requests:2,originReads:1,copies:1}},
    {action:'read-b1',expect:{requests:3,originReads:2,copies:2}}]},
  {name:'A service-local copy follows the instance, not the client',config:{},initial:{requests:0,originReads:0,copies:0,invalidatedCopies:0},steps:[
    {action:'use-local',expect:{originReads:0,copies:0}},
    {action:'read-a1',expect:{originReads:1,copies:1}},
    {action:'read-b1',expect:{originReads:1,copies:1}},
    {action:'read-a2',expect:{originReads:2,copies:2}}]},
  {name:'Invalidating one browser leaves the other browser copy; reset empties both',config:{},initial:{requests:0,originReads:0,copies:0,invalidatedCopies:0},steps:[
    {action:'read-a1',expect:{originReads:1,copies:1}},
    {action:'read-b1',expect:{originReads:2,copies:2}},
    {action:'invalidate-last',expect:{originReads:2,copies:1,invalidatedCopies:1}},
    {action:'read-a1',expect:{originReads:2,copies:1}},
    {action:'read-b1',expect:{originReads:3,copies:2}}]},
  {name:'A shared copy serves both clients and both instances',config:{},initial:{requests:0,originReads:0,copies:0,invalidatedCopies:0},steps:[
    {action:'use-shared',expect:{originReads:0,copies:0}},
    {action:'read-a1',expect:{originReads:1,copies:1}},
    {action:'read-b1',expect:{originReads:1,copies:1}},
    {action:'read-a2',expect:{originReads:1,copies:1}},
    {action:'invalidate-last',expect:{copies:0,invalidatedCopies:1}},
    {action:'read-b1',expect:{originReads:2,copies:1}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Client A browser", "Client B browser", "2 reads"], ["Service instance 1", "Service instance 2", "2 reads"], ["Client B browser", "3 reads"], ["Shared cache", "2 reads"]][index];});
