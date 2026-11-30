export const cases=[
  {name:'Two consumers independently advance through the committed log',config:{},initial:{events:0,invoiceOffset:0,notificationOffset:0,invoiceLag:0,notificationLag:0},steps:[
    {action:'commit-event',expect:{events:1,invoiceLag:1,notificationLag:1}},
    {action:'consume-invoice',expect:{invoiceOffset:1,notificationOffset:0}},
    {action:'consume-notification',expect:{invoiceOffset:1,notificationOffset:1,notificationLag:0}}]},
  {name:'Paused notifications accumulate lag while Invoice progresses',config:{},initial:{events:0,invoiceOffset:0,notificationOffset:0,invoiceLag:0,notificationLag:0},steps:[
    {action:'pause-notification',expect:{notificationOffset:0}},
    {action:'commit-event',expect:{events:1}},
    {action:'commit-event',expect:{events:2}},
    {action:'consume-invoice',expect:{invoiceOffset:1,notificationLag:2}},
    {action:'consume-notification',expect:{notificationOffset:0,notificationLag:2}},
    {action:'consume-invoice',expect:{invoiceOffset:2,invoiceLag:0,notificationLag:2}},
    {action:'resume-notification',expect:{notificationLag:2}},
    {action:'consume-notification',expect:{notificationOffset:1,notificationLag:1}}]},
  {name:'An empty log cannot advance; reset returns all offsets to zero',config:{},initial:{events:0,invoiceOffset:0,notificationOffset:0,invoiceLag:0,notificationLag:0},steps:[
    {action:'consume-invoice',expect:{invoiceOffset:0}},
    {action:'commit-event',expect:{events:1}},
    {action:'consume-invoice',expect:{invoiceOffset:1}},
    {action:'consume-invoice',expect:{invoiceOffset:1,invoiceLag:0}}]}
];

// Independent visible labels tie the drawing to the expected domain result.
cases.forEach((vector,index)=>{vector.steps.at(-1).sceneIncludes=[["Invoice group", "1 processed", "Notification group: running"], ["Invoice group", "2 processed", "1 processed"], ["Invoice group", "1 processed"]][index];});
