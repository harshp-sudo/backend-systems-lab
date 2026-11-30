export const actions=[
  {id:'lookup-organization',label:'Read Organization A',action:{type:'lookup-organization'}},
  {id:'global-query',label:'Query every Organization',action:{type:'global-query'}},
  {id:'hot-organization',label:'Increase Organization A traffic',action:{type:'hot-organization'}},
  {id:'normal-traffic',label:'Restore normal traffic',action:{type:'normal-traffic'}},
  {id:'add-shard',label:'Provision an empty shard',action:{type:'add-shard'}},
  {id:'move-hot-key',label:'Move Organization A intact',action:{type:'move-hot-key'}}
];
export const demo=['lookup-organization','hot-organization','add-shard','move-hot-key','global-query'];
export const initial=()=>({shards:2,organizationShard:0,loadA:4,loadB:4,fanout:0,targets:[],result:'Organization keys have explicit owners.'});
export function transition(state,action){
  const next={...state};
  if(action.type==='lookup-organization'){next.fanout=1;next.targets=[next.organizationShard];next.result=`Organization A routes only to shard ${next.organizationShard}.`;}
  else if(action.type==='global-query'){next.fanout=next.shards;next.targets=Array.from({length:next.shards},(_,i)=>i);next.result=`This scatter query visits all ${next.shards} configured shards.`;}
  else if(action.type==='hot-organization'){next.loadA=18;next.result='One Organization now exceeds a shard budget.';}
  else if(action.type==='normal-traffic'){next.loadA=4;next.result='Organization A demand returned to 4 work units.';}
  else if(action.type==='add-shard'){next.shards=3;next.fanout=0;next.targets=[];next.result='An empty shard adds capacity but changes no key ownership. Run a query to inspect its targets.';}
  else if(action.type==='move-hot-key'){
    if(next.shards===3){next.organizationShard=2;next.fanout=0;next.targets=[];next.result='Organization A moved intact; its load was not split. Run a query against the new ownership.';}
    else next.result='Provision the destination shard before this simplified move.';
  }else throw Error('Unknown shard action');
  return next;
}
export function describe(state){
  const loads=Array.from({length:state.shards},(_,index)=>(state.organizationShard===index?state.loadA:0)+(index===1?state.loadB:0));
  return {result:`${state.result} Hottest load: ${Math.max(...loads)} units; ${loads.filter(load=>load>10).length} shards exceed 10 units.`,
    assumptions:'Organization is the whole shard key. Each shard handles 10 synthetic units per interval; moving a key is modeled as a completed metadata operation, not a live migration protocol. The global-query example visits empty configured shards too.',
    metrics:{shards:state.shards,hottestLoad:Math.max(...loads),overloaded:loads.filter(load=>load>10).length,fanout:state.fanout},
    labels:{shards:'Shards',hottestLoad:'Largest shard load',overloaded:'Over budget',fanout:'Last query fan-out'},
    view:{kind:'grid',title:'Ownership, load and query targets are different questions',columns:['Shard','Organization keys','Work / budget','Last query'],rows:loads.map((load,index)=>({id:String(index),cells:[`Shard ${index}`,[state.organizationShard===index?'A':'',index===1?'B':''].filter(Boolean).join(', ')||'empty',`${load} / 10`,state.targets.includes(index)?'queried':'not queried'],state:load>10?'blocked':state.targets.includes(index)?'active':'idle'}))}};
}
