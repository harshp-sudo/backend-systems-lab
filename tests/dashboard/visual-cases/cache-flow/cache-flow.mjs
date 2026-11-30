// Original API assertions remain in test_visual_widgets.mjs; this is the reviewed scene intent.
export const cases=[
  {name:'Cold miss then scoped fresh hit',config:{},initial:{requests:0,origin:0},steps:[
    {action:'request-and-finish',expect:{requests:1,origin:1,outcome:'cold miss'}},
    {action:'request-and-finish',expect:{requests:2,origin:1,outcome:'usable hit'}}]},
  {name:'Expiry needs another origin read',config:{},initial:{requests:0,origin:0},steps:[
    {action:'request-and-finish',expect:{requests:1,origin:1}},
    {action:'advance-31-seconds',expect:{origin:1}},
    {action:'request-and-finish',expect:{requests:2,origin:2,outcome:'expired miss'}}]},
  {name:'Unavailable cache bypass and reset',config:{},initial:{requests:0,origin:0},steps:[
    {action:'disable-cache',expect:{requests:0,origin:0}},
    {action:'request-and-finish',expect:{requests:1,origin:1,outcome:'cache unavailable'}},
    {action:'reset',expect:{requests:0,origin:0}}]}
];
