/** Small native SVG scenes. All labels are text nodes; all geometry is host code. */
let sequence=0,liveScenes=0,liveObservers=0;
const NS='http://www.w3.org/2000/svg';
const states=new Set(['active','idle','blocked','complete','pending','failed']);
export const sceneDiagnostics=()=>({scenes:liveScenes,sceneObservers:liveObservers});
export function svgNode(tag,attributes={},text){
  const element=document.createElementNS(NS,tag);
  for(const [key,value]of Object.entries(attributes))element.setAttribute(key,String(value));
  if(text!==undefined)element.textContent=String(text);
  return element;
}
function label(svg,text,x,y,{anchor='start',max=24,className=''}={}){
  const node=svgNode('text',{x,y,'text-anchor':anchor,class:className});
  const words=String(text).split(/\s+/),lines=[];let line='';
  for(const word of words){
    if((line+' '+word).trim().length>max&&line){lines.push(line);line='';}
    if(word.length>max){if(line){lines.push(line);line='';}for(let i=0;i<word.length;i+=max)lines.push(word.slice(i,i+max));}
    else line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);
  lines.slice(0,4).forEach((value,i)=>node.append(svgNode('tspan',{x,dy:i?'1.2em':'0'},value+(i<Math.min(4,lines.length)-1?' ':''))));
  svg.append(node);return Math.max(1,Math.min(4,lines.length))*17;
}
const stateClass=state=>'visual-state-'+(states.has(state)?state:'idle');
const bounded=values=>{if(!Array.isArray(values)||values.length>64)throw Error('Unbounded visual scene');return values;};

function graph(svg,view,width){
  const nodes=bounded(view.nodes),positions=new Map(),compact=width<560;
  const columns=compact?1:Math.min(nodes.length,3),cell=width/Math.max(1,columns);
  const nodeWidth=Math.min(cell-22,210),height=100;
  nodes.forEach((node,index)=>positions.set(node.id,{x:(index%columns)*cell+cell/2,y:52+Math.floor(index/columns)*140,node}));
  for(const edge of bounded(view.edges??[])){
    const from=positions.get(edge.from),to=positions.get(edge.to);
    if(!from||!to)throw Error('Visual edge references an unknown node');
    const vertical=from.y!==to.y;
    svg.append(svgNode('path',{d:vertical?`M ${from.x} ${from.y+height} L ${to.x} ${to.y-9}`:`M ${from.x+nodeWidth/2} ${from.y+height/2} L ${to.x-nodeWidth/2} ${to.y+height/2}`,
      class:'visual-edge '+stateClass(edge.state)}));
  }
  for(const {x,y,node}of positions.values()){
    const group=svgNode('g',{class:stateClass(node.state)});
    group.append(svgNode('rect',{x:x-nodeWidth/2,y,width:nodeWidth,height,rx:10,class:'visual-box'}));
    label(group,node.label,x,y+23,{anchor:'middle',max:Math.max(12,Math.floor(nodeWidth/8))});
    if(node.value!==undefined)label(group,node.value,x,y+65,{anchor:'middle',max:Math.floor(nodeWidth/8),className:'visual-value'});
    svg.append(group);
  }
  return 68+Math.ceil(nodes.length/Math.max(1,columns))*140;
}

function grid(svg,view,width){
  const columns=bounded(view.columns),rows=bounded(view.rows),compact=width<560;
  if(!columns.length||columns.length>8)throw Error('Invalid visual grid columns');
  let y=50;
  if(!compact){
    columns.forEach((column,index)=>label(svg,column,12+index*width/columns.length,y,{max:Math.floor(width/columns.length/8)}));y+=36;
  }
  for(const row of rows){
    const cells=bounded(row.cells);if(cells.length!==columns.length)throw Error('Visual row does not match its columns');
    const height=compact?cells.length*50+14:66,group=svgNode('g',{class:stateClass(row.state)});
    group.append(svgNode('rect',{x:4,y:y-19,width:width-8,height,rx:8,class:'visual-box'}));
    cells.forEach((value,index)=>{
      if(compact){label(group,columns[index]+':',14,y+index*50,{max:Math.floor((width-26)/8),className:'visual-column'});label(group,value,14,y+index*50+19,{max:Math.floor((width-26)/8)});}
      else label(group,value,12+index*width/columns.length,y+6,{max:Math.max(7,Math.floor(width/columns.length/8)-1)});
    });
    svg.append(group);y+=height+12;
  }
  return y+8;
}

function timeline(svg,view,width){
  const lanes=bounded(view.lanes),left=width<560?8:145,usable=width-left-18;
  const events=lanes.flatMap(lane=>bounded(lane.events));
  const extent=Math.max(1,...events.map(event=>event.end));let y=55;
  for(const lane of lanes){
    label(svg,lane.label,8,y,{max:Math.floor((width-16)/8)});y+=20;
    for(const event of lane.events){
      if(!Number.isFinite(event.start)||!Number.isFinite(event.end)||event.start<0||event.end<event.start)throw Error('Invalid timeline interval');
      const x=left+usable*event.start/extent,barWidth=Math.max(1,usable*(event.end-event.start)/extent);
      const group=svgNode('g',{class:stateClass(event.state)});
      group.append(svgNode('rect',{x,y,width:barWidth,height:20,rx:3,class:'visual-box'}));
      label(group,`${event.label}: ${event.start}–${event.end} ${view.unit??'ticks'}`,left,y+39,{max:Math.floor(usable/8)});
      svg.append(group);y+=78;
    }
    y+=10;
  }
  return y+10;
}

function chart(svg,view,width){
  const bars=bounded(view.bars),maximum=Math.max(1,view.maximum??0,...bars.map(bar=>bar.value));
  let y=55;const usable=width-24;
  for(const bar of bars){
    if(!Number.isFinite(bar.value)||bar.value<0)throw Error('Invalid visual bar value');
    label(svg,`${bar.label}: ${bar.value}${view.unit?' '+view.unit:''}`,10,y,{max:Math.floor(usable/8)});y+=30;
    const group=svgNode('g',{class:stateClass(bar.state)});
    group.append(svgNode('rect',{x:10,y,width:usable,height:22,rx:4,class:'visual-track'}),
      svgNode('rect',{x:10,y,width:usable*bar.value/maximum,height:22,rx:4,class:'visual-box'}));
    svg.append(group);y+=49;
  }
  return y+12;
}

export function createScene(mount,context){
  const id='lab-scene-'+(++sequence);let disposed=false,view=null,observer=null;
  const svg=svgNode('svg',{role:'img','aria-labelledby':id+'-title '+id+'-description'});
  mount.replaceChildren(svg);liveScenes++;
  function draw(){
    if(disposed||!view||!context.isCurrent())return;
    const width=Math.max(260,Math.round(mount.getBoundingClientRect().width)||600);
    svg.replaceChildren(svgNode('title',{id:id+'-title'},view.title),
      svgNode('desc',{id:id+'-description'},view.description??'Read the scene labels and completed result; color is supplementary.'));
    const render={graph,grid,timeline,chart}[view.kind];if(!render)throw Error('Unsupported native scene');
    const height=render(svg,view,width);
    svg.setAttribute('viewBox',`0 0 ${width} ${Math.max(140,height)}`);
    svg.style.setProperty('--visual-scene-height',Math.max(140,height)+'px');
  }
  const cleanup=()=>{if(disposed)return;disposed=true;if(observer){observer.disconnect();observer=null;liveObservers--;}
    mount.replaceChildren();view=null;liveScenes--;};
  context.onDispose(cleanup);
  if(typeof ResizeObserver==='function'){
    observer=new ResizeObserver(draw);observer.observe(mount);liveObservers++;
  }else window.addEventListener('resize',draw,{signal:context.signal});
  return {render(next){view=next;draw();},cleanup};
}
