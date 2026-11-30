export const cases=[
  {name:'Expand, coexist, backfill and retire old readers before contraction',config:{},initial:{oldApps:1,newApps:0,backfilled:0,oldColumn:true,compatible:true,blocked:0},steps:[
    {action:'expand-schema',expect:{oldColumn:true,compatible:true}},
    {action:'deploy-new',expect:{oldApps:1,newApps:1,compatible:true}},
    {action:'backfill',expect:{backfilled:2}},
    {action:'retire-old',expect:{oldApps:0,newApps:1}},
    {action:'contract-schema',expect:{oldColumn:false,backfilled:2,compatible:true,blocked:0}}]},
  {name:'Unsafe contraction and rollback after old-column removal are blocked',config:{},initial:{oldApps:1,newApps:0,backfilled:0,oldColumn:true,compatible:true,blocked:0},steps:[
    {action:'contract-schema',expect:{oldColumn:true,blocked:1}},
    {action:'expand-schema',expect:{oldColumn:true}},
    {action:'deploy-new',expect:{newApps:1}},
    {action:'retire-old',expect:{oldApps:0}},
    {action:'contract-schema',expect:{oldColumn:true,blocked:2}},
    {action:'backfill',expect:{backfilled:2}},
    {action:'contract-schema',expect:{oldColumn:false,compatible:true}},
    {action:'rollback-new',expect:{oldApps:0,newApps:1,blocked:3,compatible:true}}]},
  {name:'Rollback remains compatible during the expanded window',config:{},initial:{oldApps:1,newApps:0,backfilled:0,oldColumn:true,compatible:true,blocked:0},steps:[
    {action:'expand-schema',expect:{oldColumn:true}},
    {action:'deploy-new',expect:{oldApps:1,newApps:1}},
    {action:'backfill',expect:{backfilled:2}},
    {action:'rollback-new',expect:{oldApps:1,newApps:0,oldColumn:true,compatible:true}},
    {action:'contract-schema',expect:{oldColumn:true,blocked:1}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Schema", "removed", "2 / 2 filled"], ["Schema", "removed", "1 new instances"], ["Schema", "present", "1 old instances"]][index];});
