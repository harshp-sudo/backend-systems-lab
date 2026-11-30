/** Bounded synthetic N+1 Query Problem mechanism. No production side effects. */
export const actions=[{"id": "batch", "label": "Load in two-parent batches", "action": {"type": "batch"}}, {"id": "join", "label": "Join related Offers", "action": {"type": "join"}}, {"id": "lazy", "label": "Use per-parent loading", "action": {"type": "lazy"}}, {"id": "expand", "label": "Expand to eight Transactions", "action": {"type": "expand"}}];
export const demo=["batch", "join", "expand", "lazy"];
export const initial=()=>({n:4,mode:"lazy"});
export function transition(state,action){
 const s=structuredClone(state);
 if(action.type==='batch')s.mode='batch';else if(action.type==='join')s.mode='join';else if(action.type==='lazy')s.mode='lazy';else if(action.type==='expand')s.n=8;else throw Error('Unknown relation action');
 return s;
}
export function describe(s){
 const queries=s.mode==='lazy'?1+s.n:s.mode==='batch'?1+Math.ceil(s.n/2):1;const offers=s.n*3;
 const metrics={parents:s.n,queries,offerRows:offers,repeatedParentRows:s.mode==="join"?offers:0};
 const rows=[['Authorized parent page',`${s.n} Transactions`,'selected before related expansion'],['Related loading',s.mode,`${queries} database queries`],['Offer facts',`${offers} rows`,s.mode==='join'?`${offers} repeated parent rows`:'parent facts transferred separately']];
 return {result:`${s.mode} loading uses ${queries} queries for ${s.n} Transactions and ${offers} Offers. Joins and batches preserve ownership only with the correct organization scope.`,metrics,assumptions:"Each fixed Transaction has three Offers. A select-in batch accepts at most two parent keys, so additional queries equal ceil(N/2). A joined row repeats parent fields for every Offer. Query count is not elapsed time; the example assumes the same authorized parent page and does not implement ORM snapshot or authorization logic.",
 view:{kind:'grid',title:"Count round trips and duplicated parent data separately",columns:["Component", "State", "Consequence"],rows:rows.map((r,i)=>({id:String(i),cells:r.cells??r,state:r.state??'idle'}))}};
}
