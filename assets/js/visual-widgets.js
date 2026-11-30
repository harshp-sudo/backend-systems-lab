/** Optional trusted visuals. Lesson declarations never supply executable module URLs. */
import {resolveVisual,validateCatalog,immutable} from './visuals/shared/config.js';
const appBase=new URL('../../',import.meta.url);
let catalogPromise=null;
const registry = window.LabVisuals || Object.create(null);
window.LabVisuals = registry;
const sessions = new Map();
const pending = new Map();
const rootOwners = new WeakMap();
let printing = false;
const beforePrint=()=>setVisualPrinting(true),afterPrint=()=>setVisualPrinting(false);
function watchPrint(){window.addEventListener('beforeprint',beforePrint);window.addEventListener('afterprint',afterPrint);}
function unwatchPrint(){window.removeEventListener('beforeprint',beforePrint);window.removeEventListener('afterprint',afterPrint);printing=false;}
const owns = (object,key) => Object.prototype.hasOwnProperty.call(object,key);

export function visualDiagnostics(){
  const records=[...sessions.values()].flatMap(s=>[...s.records.values()]);
  return {sessions:sessions.size,instances:records.length,disposers:records.reduce((n,r)=>n+r.disposers.size,0),subscribers:records.reduce((n,r)=>n+r.subscribers.size,0),listeners:records.reduce((n,r)=>n+r.resources.listeners,0),observers:records.reduce((n,r)=>n+r.resources.observers,0)};
}
function connectedVisible(root){
  for(let node=root;node instanceof Element;node=node.parentElement){
    if(node.hidden || (node.tagName==='DETAILS'&&!node.open))return false;
  }
  return root.isConnected;
}
function snapshot(record){
  return {theme:document.documentElement.dataset.theme||'light',reducedMotion:record.media.matches,
    visible:record.intersecting&&typeof MutationObserver==='function'&&document.visibilityState==='visible'&&connectedVisible(record.root),printing};
}
function notify(record){
  if(record.disposed)return;
  const state=snapshot(record);
  for(const callback of record.subscribers){try{callback(state);}catch{ /* isolate optional visual */ }}
}
function disposeRecord(record){
  if(record.disposed)return;
  const ownsRoot=rootOwners.get(record.root)===record;
  record.disposed=true;if(ownsRoot&&record.root.dataset.visualState!=='error')record.root.dataset.visualState='disposed';record.controller.abort();
  try{if(ownsRoot)record.definition?.cleanup(record.root);}catch(error){console.warn('Optional visual cleanup failed.',error);}
  for(const dispose of record.disposers){try{dispose();}catch(error){console.warn('Optional visual disposer failed.',error);}}
  record.disposers.clear();record.subscribers.clear();
  record.session.records.delete(record.root);
  if(rootOwners.get(record.root)===record)rootOwners.delete(record.root);
}
function fallback(record,message){
  record.root.dataset.visualState='error';
  const output=record.root.querySelector('[data-visual-status]');
  if(output)output.textContent=message;
  for(const controls of record.root.querySelectorAll('[data-visual-controls]'))controls.hidden=true;
}
async function catalog(){
  if(!catalogPromise)catalogPromise=fetch(new URL('assets/visuals/catalog.json',appBase)).then(async response=>{
    if(!response.ok)throw Error('Visual catalog unavailable');
    return immutable(validateCatalog(await response.json()));
  }).catch(error=>{catalogPromise=null;throw error;});
  return catalogPromise;
}
async function trustedModule(path){
  // Paths have passed catalog validation; authored declarations never reach this API.
  if(!pending.has(path))pending.set(path,import(new URL(path,appBase).href).catch(error=>{pending.delete(path);throw error;}));
  return pending.get(path);
}
async function definition(name,descriptor){
  if(owns(registry,name)){
    const def=registry[name];
    if(typeof def?.setup!=='function'||typeof def?.cleanup!=='function')throw Error('Invalid visual definition');
    return def;
  }
  const module=await trustedModule(descriptor.module),def=module.default;
  if(typeof def?.setup!=='function'||typeof def?.cleanup!=='function')throw Error('Invalid visual definition');
  registry[name]=def;return def;
}
async function mountRoot(session,root){
  if(session.disposed||session.attempted.has(root))return;
  session.attempted.add(root);
  const record={session,root,disposed:false,definition:null,controller:new AbortController(),disposers:new Set(),subscribers:new Set(),resources:{listeners:0,observers:0},intersecting:false,media:typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:true}};
  session.records.set(root,record);rootOwners.set(root,record);root.dataset.visualState='loading';
  const isCurrent=()=>!session.disposed&&!record.disposed&&rootOwners.get(root)===record&&root.isConnected&&session.article.contains(root);
  const onDispose=fn=>{if(record.disposed){try{fn();}catch{}return ()=>{};}record.disposers.add(fn);return ()=>record.disposers.delete(fn);};
  const context={signal:record.controller.signal,isCurrent,onDispose,
    subscribe(fn){if(record.disposed)return ()=>{};record.subscribers.add(fn);fn(snapshot(record));return ()=>record.subscribers.delete(fn);}};
  try{
  const changed=()=>notify(record);
  function listen(target,type,options={}){
    if(!target?.addEventListener)return;
    target.addEventListener(type,changed,{...options,signal:context.signal});record.resources.listeners++;
    onDispose(()=>{target.removeEventListener(type,changed,options);record.resources.listeners--;});
  }
  listen(document,'visibilitychange');listen(document,'toggle',{capture:true});listen(record.media,'change');
  if(typeof IntersectionObserver==='function'){
    const observer=new IntersectionObserver(entries=>{record.intersecting=entries[0]?.isIntersecting||false;notify(record);});
    observer.observe(root);record.resources.observers++;onDispose(()=>{observer.disconnect();record.resources.observers--;});
  }
  if(typeof MutationObserver==='function'){
    const observer=new MutationObserver(changed);
    for(let ancestor=root;ancestor instanceof Element;ancestor=ancestor.parentElement)observer.observe(ancestor,{attributes:true,attributeFilter:['hidden','open','data-theme']});
    record.resources.observers++;onDispose(()=>{observer.disconnect();record.resources.observers--;});
  }
    const approved=await catalog();if(!isCurrent())return;
    const visual=resolveVisual(approved,root.dataset.visualWidget,root.dataset.visualModel??null,root.dataset.visualConfig??'{}');
    const def=await definition(visual.familyId,visual.family);
    if(!isCurrent())return;
    record.definition=def;
    const exports=await trustedModule(visual.model.module);
    if(!isCurrent())return;
    const implementation=visual.model.variant?exports.variants?.[visual.model.variant]:exports;
    if(!implementation)throw Error('Visual model variant is unavailable');
    context.visual=Object.freeze({familyId:visual.familyId,modelId:visual.modelId,config:visual.config,
      descriptor:visual.model,exports:implementation});
    await def.setup(root,context);
    if(!isCurrent()){if(!rootOwners.has(root)){try{def.cleanup(root);}catch{}}return;}
    root.dataset.visualState='ready';notify(record);
  }catch{
    if(isCurrent())fallback(record,'This interactive view is unavailable. The explanation and examples below still work.');
    disposeRecord(record);
  }
}
export async function mountVisuals(article){
  let session=sessions.get(article);
  if(!session){if(!sessions.size)watchPrint();session={article,disposed:false,records:new Map(),attempted:new WeakSet()};sessions.set(article,session);}
  await Promise.allSettled([...article.querySelectorAll('[data-visual-widget]')].map(root=>mountRoot(session,root)));
}
export function disposeVisuals(article){
  const session=sessions.get(article);if(!session)return;
  session.disposed=true;
  for(const record of [...session.records.values()])disposeRecord(record);
  sessions.delete(article);if(!sessions.size)unwatchPrint();
}
export function updateVisuals(article){
  for(const record of sessions.get(article)?.records.values()||[])notify(record);
}
export function setVisualPrinting(value){
  printing=value;
  for(const session of sessions.values())for(const record of session.records.values())notify(record);
}
