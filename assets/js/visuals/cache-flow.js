/** Deterministic teaching model: no business requests, clocks, or storage. */
const SCOPE='organization-example:vehicle-example:representation-v1';
export function createModel(){return {ttl:30,nowSeconds:0,scope:SCOPE,cacheAvailable:true,entry:null,requests:0,origin:0,pending:null,outcome:'Ready',path:[],cursor:-1};}
export function reset(model){Object.assign(model,createModel());}
export function request(model){
  if(model.pending)return;
  model.requests++;
  const usable=model.entry?.scope===model.scope&&model.nowSeconds<model.entry.expiresAt;
  const kind=!model.cacheAvailable?'cache unavailable':usable?'usable hit':model.entry?'expired miss':'cold miss';
  const path=kind==='usable hit'?['lookup','hit','response']:kind==='cache unavailable'?['lookup failure','bounded origin','degraded response']:['lookup',kind,'origin','populate','response'];
  model.pending={kind,path,cursor:0,originCounted:false};model.path=path;model.cursor=0;
}
export function advance(model){if(!model.pending)model.nowSeconds+=31;}
export function next(model){
  const p=model.pending;if(!p)return;
  p.cursor++;model.cursor=p.cursor;
  const stage=p.path[p.cursor];
  if((stage==='origin'||stage==='bounded origin')&&!p.originCounted){model.origin++;p.originCounted=true;}
  if(stage==='populate')model.entry={scope:model.scope,fetchedAt:model.nowSeconds,expiresAt:model.nowSeconds+model.ttl,value:'Illustrative vehicle facts'};
  if(p.cursor>=p.path.length-1){model.outcome=p.kind;model.pending=null;}
}
export function finish(model){while(model.pending)next(model);}
const instances=new WeakMap();let sequence=0;
const NS='http://www.w3.org/2000/svg';
function svgNode(tag,attrs={},text){const node=document.createElementNS(NS,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));if(text)node.textContent=text;return node;}
function setup(root,context){
  if(instances.has(root))return;
  const controls=root.querySelector('[data-visual-controls]'),graphic=root.querySelector('[data-visual-graphic]'),status=root.querySelector('[data-visual-status]');
  if(!controls||!graphic||!status)throw Error('Incomplete cache visual declaration');
  const model=createModel(),buttons={};let frame=0,last=0,wantsPlay=false,disposed=false,lifecycle={visible:false,reducedMotion:true,printing:false};
  const id='cache-flow-'+(++sequence);
  const svg=svgNode('svg',{viewBox:'0 0 660 230',role:'img','aria-labelledby':id+'-title '+id+'-description'});
  svg.append(svgNode('title',{id:id+'-title'},'Vehicle data: nearby reusable copy and authoritative provider'),svgNode('desc',{id:id+'-description'},'A usable cache hit avoids the provider. A miss, expired copy or unavailable cache needs a bounded origin read. The path and counts also appear as text.'));
  const boxes=[],edges=[];let compact=false;
  for(const [i,label] of ['Aggregation Service','Reusable cache','Vehicle Data Provider'].entries()){
    const group=svgNode('g');group.append(svgNode('rect',{x:15+i*220,y:55,width:190,height:70,rx:12,class:'visual-box'}),svgNode('text',{x:110+i*220,y:96,'text-anchor':'middle'},label));boxes.push(group);svg.append(group);
    if(i<2){const edge=svgNode('path',{class:'visual-edge'});edges.push(edge);svg.append(edge);}
  }
  const marker=svgNode('circle',{cx:110,cy:150,r:8,class:'visual-marker'});svg.append(marker);
  const scope=svgNode('text',{x:330,y:205,'text-anchor':'middle'},'Same organization · vehicle · representation');svg.append(scope);graphic.replaceChildren(svg);
  const metrics=document.createElement('div');metrics.className='visual-metrics';
  for(const [key,label] of [['requests','Requests'],['origin','Origin reads'],['time','Simulated seconds']]){const item=document.createElement('span');item.append(label+': ');const value=document.createElement('strong');value.dataset.count=key;item.append(value);metrics.append(item);}
  const pathText=document.createElement('p');pathText.className='visual-path';pathText.dataset.visualPath='';controls.replaceChildren();
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
  function allowed(){return !disposed&&context.isCurrent()&&lifecycle.visible&&!lifecycle.reducedMotion&&!lifecycle.printing;}
  function schedule(){if(!frame&&wantsPlay&&model.pending&&allowed())frame=requestAnimationFrame(tick);}
  function tick(time){frame=0;if(!allowed())return;if(!last)last=time;if(time-last>=550){next(model);last=time;render();}schedule();}
  function render(){
    if(disposed||!context.isCurrent())return;
    for(const [key,value] of [['requests',model.requests],['origin',model.origin],['time',model.nowSeconds]])metrics.querySelector(`[data-count="${key}"]`).textContent=String(value);
    const remaining=model.entry?Math.max(0,model.entry.expiresAt-model.nowSeconds):0;
    root.dataset.cacheOutcome=model.pending?'pending':model.outcome;
    pathText.textContent=(model.path.length?model.path.join(' → '):'Choose Request data, then Step or Play.')+` Copy: ${!model.entry?'empty':remaining?`fresh for ${remaining} s`:'expired'}. TTL: 30 simulated seconds.`;
    const stage=model.pending?.path[model.cursor];
    const active=stage==='origin'||stage==='bounded origin'?2:stage&&!stage.includes('response')?1:0;
    marker.setAttribute('cx',String(compact?235:110+active*220));marker.setAttribute('cy',String(compact?55+active*85:150));
    boxes.forEach((box,index)=>box.classList.toggle('visual-active',Boolean(model.pending&&index===active)));
    buttons.request.disabled=Boolean(model.pending);buttons.advance.disabled=Boolean(model.pending);availability.disabled=Boolean(model.pending);
    buttons.step.disabled=!model.pending;buttons.play.disabled=!model.pending||lifecycle.reducedMotion;
    buttons.play.textContent=wantsPlay?'Pause':'Play';buttons.play.setAttribute('aria-pressed',String(wantsPlay));
    if(!model.pending){wantsPlay=false;stop();buttons.play.textContent='Play';buttons.play.setAttribute('aria-pressed','false');const result=model.outcome==='Ready'?'Ready: request the same vehicle data to explore reuse.':`${model.outcome}: ${model.outcome==='usable hit'?'the scoped fresh copy avoided origin work.':model.outcome==='cache unavailable'?'one bounded origin read; no cache fill. This does not make unlimited bypass safe.':'origin data was read once and a fresh scoped copy stored.'}`;if(status.textContent!==result)status.textContent=result;}
  }
  function button(key,label,action){const el=document.createElement('button');el.type='button';el.textContent=label;el.addEventListener('click',()=>{action();render();schedule();},{signal:context.signal});controls.append(el);buttons[key]=el;return el;}
  button('request','Request data',()=>request(model));
  button('step','Step',()=>{wantsPlay=false;stop();finish(model);});
  button('play','Play',()=>{wantsPlay=!wantsPlay;if(!wantsPlay)stop();});
  button('advance','Advance time',()=>advance(model));
  button('reset','Reset',()=>{wantsPlay=false;stop();reset(model);availability.checked=true;});
  const label=document.createElement('label'),availability=document.createElement('input');availability.type='checkbox';availability.checked=true;availability.id=id+'-available';label.htmlFor=availability.id;label.append(availability,' Cache available');controls.append(label);
  availability.addEventListener('change',()=>{model.cacheAvailable=availability.checked;render();},{signal:context.signal});
  controls.append(metrics,pathText);controls.hidden=false;
  function layout(){
    compact=root.getBoundingClientRect().width<500;
    svg.setAttribute('viewBox',compact?'0 0 260 330':'0 0 660 230');
    boxes.forEach((box,i)=>{
      const rect=box.querySelector('rect'),text=box.querySelector('text');
      rect.setAttribute('x',String(compact?20:15+i*220));rect.setAttribute('y',String(compact?20+i*85:55));
      text.setAttribute('x',String(compact?115:110+i*220));text.setAttribute('y',String(compact?61+i*85:96));
    });
    edges.forEach((edge,i)=>edge.setAttribute('d',compact?`M 115 ${90+i*85} L 115 ${105+i*85}`:`M ${205+i*220} 90 L ${232+i*220} 90`));
    scope.setAttribute('x',compact?'130':'330');scope.setAttribute('y',compact?'315':'205');
    scope.textContent=compact?'Organization + vehicle + version':'Same organization · vehicle · representation';render();
  }
  if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(layout);observer.observe(root);context.onDispose(()=>observer.disconnect());}
  else window.addEventListener('resize',layout,{signal:context.signal});
  layout();
  const unsubscribe=context.subscribe(value=>{lifecycle=value;if(!allowed())stop();render();schedule();});
  const cleanup=()=>{if(disposed)return;disposed=true;stop();unsubscribe();controls.hidden=true;graphic.replaceChildren();instances.delete(root);};
  instances.set(root,{cleanup});context.onDispose(cleanup);render();
}
function cleanup(root){instances.get(root)?.cleanup();}
export default {setup,cleanup};
