/** Shared data-only helpers. Mechanism-specific state and reducers live in each reviewed model. */
export const action=(id,label,parameters={})=>({id,label,action:{type:id,...parameters}});
export function model(seed,actions,reduce,describe,demo=actions.map(item=>item.id)){
  return {actions,demo,initial:()=>structuredClone(seed),transition(state,event){
    if(!actions.some(item=>item.action.type===event.type))throw Error('Unknown reviewed action');
    const next=structuredClone(state);reduce(next,event);return next;
  },describe};
}
export const node=(id,label,value,state='idle')=>({id,label,value:String(value),state});
export const graph=(title,nodes,edges=[])=>({kind:'graph',title,nodes,edges:edges.map(([from,to,state='active'])=>({from,to,state}))});
export const grid=(title,columns,rows)=>({kind:'grid',title,columns,rows:rows.map(([cells,state='idle'])=>({cells:cells.map(String),state}))});
