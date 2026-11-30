export const cases=[
  {name:'Organization lookup targets one shard; global query scatters',config:{},initial:{shards:2,hottestLoad:4,overloaded:0,fanout:0},steps:[
    {action:'lookup-organization',expect:{fanout:1},sceneIncludes:['queried','not queried']},
    {action:'global-query',expect:{fanout:2},sceneIncludes:['Last query','queried']}]},
  {name:'Adding an empty shard cannot split one hot Organization key',config:{},initial:{shards:2,hottestLoad:4,overloaded:0,fanout:0},steps:[
    {action:'hot-organization',expect:{hottestLoad:18,overloaded:1}},
    {action:'add-shard',expect:{shards:3,hottestLoad:18,overloaded:1}},
    {action:'move-hot-key',expect:{shards:3,hottestLoad:18,overloaded:1}},
    {action:'global-query',expect:{fanout:3}}]},
  {name:'Reducing hot demand clears saturation; repeated provisioning is bounded',config:{},initial:{shards:2,hottestLoad:4,overloaded:0,fanout:0},steps:[
    {action:'hot-organization',expect:{hottestLoad:18}},
    {action:'normal-traffic',expect:{hottestLoad:4,overloaded:0}},
    {action:'add-shard',expect:{shards:3}},
    {action:'add-shard',expect:{shards:3}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Shard 0", "A", "4 / 10"], ["Shard 2", "A", "18 / 10"], ["Shard 2", "empty", "0 / 10"]][index];});
