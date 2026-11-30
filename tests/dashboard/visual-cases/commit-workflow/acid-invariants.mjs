export const cases=[
  {name:'Both Offer and audit commit; acknowledged storage survives a process crash',config:{},initial:{offers:0,audits:0,commits:0,rejected:0,conflicts:0,observedOffers:0},steps:[
    {action:'begin',expect:{offers:0,audits:0}},
    {action:'stage-offer',expect:{offers:0,audits:0}},
    {action:'stage-audit',expect:{offers:0,audits:0}},
    {action:'commit',expect:{offers:1,audits:1,commits:1}},
    {action:'crash-recover',expect:{offers:1,audits:1,commits:1}}]},
  {name:'Incomplete invariant is rejected and a failure discards staged work',config:{},initial:{offers:0,audits:0,commits:0,rejected:0,conflicts:0,observedOffers:0},steps:[
    {action:'begin',expect:{offers:0}},
    {action:'stage-offer',expect:{offers:0}},
    {action:'commit',expect:{offers:0,audits:0,rejected:1}},
    {action:'fail-transaction',expect:{offers:0,audits:0,rejected:1}},
    {action:'read-committed',expect:{observedOffers:0}}]},
  {name:'Reader cannot see staged writes; an intervening version rejects the old writer',config:{},initial:{offers:0,audits:0,commits:0,rejected:0,conflicts:0,observedOffers:0},steps:[
    {action:'begin',expect:{offers:0}},
    {action:'stage-offer',expect:{offers:0}},
    {action:'read-committed',expect:{observedOffers:0}},
    {action:'concurrent-writer',expect:{offers:1,audits:1,commits:1}},
    {action:'stage-audit',expect:{offers:1,audits:1}},
    {action:'commit',expect:{offers:1,audits:1,conflicts:1,commits:1}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Committed readers", "Flushed log"], ["Private transaction", "Committed readers"], ["Committed readers", "Flushed log"]][index];});
