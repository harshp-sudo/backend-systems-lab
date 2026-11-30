export const cases=[
  {name:'Exclusive and inclusive CPU attribution change after a new profile',config:{},initial:{collected:false,cpuSamples:'not collected',taxExclusive:'not collected',calculateInclusive:'not collected',waitIntervals:'not collected'},steps:[
    {action:'collect-profile',expect:{collected:true,cpuSamples:10,taxExclusive:6,calculateInclusive:8,waitIntervals:8}},
    {action:'optimize-tax',expect:{collected:false,cpuSamples:'not collected'}},
    {action:'collect-profile',expect:{collected:true,cpuSamples:6,taxExclusive:2,calculateInclusive:4,waitIntervals:8}}]},
  {name:'Longer off-CPU waits do not create CPU samples',config:{},initial:{collected:false,cpuSamples:'not collected',taxExclusive:'not collected',calculateInclusive:'not collected',waitIntervals:'not collected'},steps:[
    {action:'extend-wait',expect:{collected:false}},
    {action:'collect-profile',expect:{cpuSamples:10,taxExclusive:6,calculateInclusive:8,waitIntervals:12}},
    {action:'extend-wait',expect:{collected:false}},
    {action:'collect-profile',expect:{cpuSamples:10,waitIntervals:16}}]},
  {name:'A collected idle interval is zero; a missing profile remains unknown',config:{},initial:{collected:false,cpuSamples:'not collected',taxExclusive:'not collected',calculateInclusive:'not collected',waitIntervals:'not collected'},steps:[
    {action:'capture-idle',expect:{collected:true,cpuSamples:0,taxExclusive:0,calculateInclusive:0,waitIntervals:8}},
    {action:'clear-profile',expect:{collected:false,cpuSamples:'not collected',waitIntervals:'not collected'}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["taxRules — exclusive: 2 samples", "calculate — inclusive: 4 samples"], ["taxRules — exclusive: 6 samples"], ["CPU attribution", "not collected"]][index];});
