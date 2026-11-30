/** Owned native controls around a trusted pure model and native scene. */
import {createScene} from './scene.js';
import {immutable} from './config.js';
const instances=new WeakMap();let liveInstances=0,liveFrames=0;
export const controlsDiagnostics=()=>({controllers:liveInstances,frames:liveFrames});

export function setupVisual(root,context,{family=null,kinds=null}={}){
  if(instances.has(root))return;
  const visual=context.visual,model=visual?.exports;
  if(!model||!['initial','transition','describe'].every(key=>typeof model[key]==='function')||!Array.isArray(model.actions))throw Error('Missing trusted visual model');
  if(family&&visual.familyId!==family)throw Error('Incompatible visual family');
  const controls=root.querySelector('[data-visual-controls]'),graphic=root.querySelector('[data-visual-graphic]'),status=root.querySelector('[data-visual-status]');
  if(!controls||!graphic||!status)throw Error('Incomplete authored visual teaching');
  let state=immutable(model.initial(visual.config)),disposed=false,frame=0,last=0,wantsPlay=false,index=0,steps=0,unsubscribe=()=>{};
  let lifecycle={visible:false,reducedMotion:true,printing:false};
  const controller=new AbortController(),actions=new Map(model.actions.map(entry=>[entry.id,entry]));
  if(actions.size!==model.actions.length||!actions.size)throw Error('Invalid reviewed actions');
  const demo=model.demo??model.actions.map(entry=>entry.id);
  if(!Array.isArray(demo)||!demo.length||demo.length>64||demo.some(id=>!actions.has(id)))throw Error('Invalid demonstration sequence');
  const scene=createScene(graphic,context),metrics=document.createElement('dl'),explanation=document.createElement('p');
  metrics.className='visual-metrics';explanation.className='visual-path';
  const buttons=new Map();controls.replaceChildren();
  status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');
  function stop(){if(frame){cancelAnimationFrame(frame);frame=0;liveFrames--;}last=0;}
  function allowed(){return !disposed&&context.isCurrent()&&lifecycle.visible&&!lifecycle.reducedMotion&&!lifecycle.printing;}
  function schedule(){if(!frame&&wantsPlay&&index<demo.length&&allowed()){frame=requestAnimationFrame(tick);liveFrames++;}}
  function tick(now){
    frame=0;liveFrames--;if(!allowed())return;
    if(!last)last=now;
    if(now-last>=700){perform(demo[index++]);last=now;}
    if(index>=demo.length){wantsPlay=false;stop();render();}
    schedule();
  }
  function render(){
    if(disposed||!context.isCurrent())return;
    const description=model.describe(state);
    if(kinds&&!kinds.includes(description.view.kind))throw Error('Scene does not fit this family');
    scene.render(description.view);metrics.replaceChildren();
    for(const [key,value]of Object.entries(description.metrics)){
      const group=document.createElement('div'),term=document.createElement('dt'),count=document.createElement('dd');
      term.textContent=description.labels?.[key]??key.replaceAll('-',' ');
      count.dataset.metric=key;count.textContent=String(value);group.append(term,count);metrics.append(group);
    }
    explanation.textContent=(description.assumptions??'Synthetic inputs; use the stated units to compare states.')+
      (lifecycle.reducedMotion?' Reduced motion is on: use the action buttons or Step.':' Step advances the same sequence as Play.');
    if(status.textContent!==description.result)status.textContent=description.result;
    root.dataset.visualStep=String(steps);
    for(const [id,button]of buttons)if(actions.has(id))button.disabled=(description.disabledActions??[]).includes(id);
    buttons.get('step').disabled=index>=demo.length;
    const play=buttons.get('play');play.disabled=lifecycle.reducedMotion||index>=demo.length;
    play.textContent=wantsPlay?'Pause':'Play';play.setAttribute('aria-pressed',String(wantsPlay));
  }
  function failure(){
    cleanup();root.dataset.visualState='error';status.textContent='This interactive view is unavailable. Use the explanation and static states below.';
  }
  function perform(id){
    if(disposed||!context.isCurrent())return;
    try{state=immutable(model.transition(state,immutable(structuredClone(actions.get(id).action))));steps++;render();}
    catch{failure();}
  }
  function button(id,label,run){
    if(buttons.has(id))throw Error('Reserved visual control name');
    const element=document.createElement('button');element.type='button';element.textContent=label;
    element.addEventListener('click',()=>{try{run();render();schedule();}catch{failure();}},{signal:controller.signal});
    buttons.set(id,element);controls.append(element);return element;
  }
  function cleanup(){
    if(disposed)return;disposed=true;wantsPlay=false;stop();controller.abort();unsubscribe();scene.cleanup();
    controls.hidden=true;controls.replaceChildren();state=null;instances.delete(root);liveInstances--;
  }
  instances.set(root,{cleanup});liveInstances++;
  context.onDispose(cleanup);context.signal.addEventListener('abort',cleanup,{once:true,signal:controller.signal});
  try{
    for(const entry of model.actions){
      const control=button(entry.id,entry.label,()=>{wantsPlay=false;stop();perform(entry.id);});
      control.dataset.visualAction=entry.id;
    }
    button('step','Step',()=>{wantsPlay=false;stop();if(index<demo.length)perform(demo[index++]);});
    button('play','Play',()=>{wantsPlay=!wantsPlay;if(!wantsPlay)stop();});
    button('reset','Reset',()=>{wantsPlay=false;stop();state=immutable(model.initial(visual.config));index=0;steps=0;});
    controls.append(metrics,explanation);controls.hidden=false;
    unsubscribe=context.subscribe(next=>{lifecycle=next;if(!allowed())stop();render();schedule();});
    render();
  }catch(error){cleanup();throw error;}
}

export function cleanupVisual(root){instances.get(root)?.cleanup();}
