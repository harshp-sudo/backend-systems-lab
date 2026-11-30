/** Independent bounded slot fixture: the third reservation must be rejected. */
import {setupVisual,cleanupVisual,controlsDiagnostics} from '../../../assets/js/visuals/shared/controls.js';
import {sceneDiagnostics} from '../../../assets/js/visuals/shared/scene.js';
const model={
  initial:()=>({active:0,rejected:0}),
  transition:(s,a)=>a.type==='reserve'?{active:Math.min(2,s.active+1),rejected:s.rejected+(s.active===2?1:0)}:{...s,active:Math.max(0,s.active-1)},
  actions:[{id:'reserve',label:'Reserve a slot',action:{type:'reserve'}},{id:'release',label:'Release a slot',action:{type:'release'}}],
  demo:['reserve','reserve','reserve','release'],
  describe:s=>({result:`${s.active} of 2 slots occupied; ${s.rejected} reservations rejected.`,
    metrics:{active:s.active,free:2-s.active,rejected:s.rejected},
    view:{kind:'grid',title:'Two finite slots',columns:['Slot','Occupancy'],rows:[0,1].map(i=>({id:String(i),cells:[String(i+1),i<s.active?'occupied':'free'],state:i<s.active?'active':'idle'}))}})
};
let current=null;
export function mount(root){
  const signal=new AbortController(),disposers=new Set(),subscriptions=new Set();let disposed=false;
  let state={visible:true,reducedMotion:true,printing:false,theme:'light'};
  const context={signal:signal.signal,isCurrent:()=>!disposed,onDispose:fn=>{disposers.add(fn);return()=>disposers.delete(fn)},
    subscribe:fn=>{subscriptions.add(fn);fn(state);return()=>subscriptions.delete(fn)},
    visual:{familyId:'fixture',modelId:'two-slots',config:{},exports:model}};
  setupVisual(root,context);
  current={update:next=>{state={...state,...next};subscriptions.forEach(fn=>fn(state))},
    dispose:()=>{if(disposed)return;disposed=true;cleanupVisual(root);signal.abort();for(const fn of disposers)fn();disposers.clear();subscriptions.clear()}};
  return current;
}
export function diagnostics(){return {...controlsDiagnostics(),...sceneDiagnostics()};}
