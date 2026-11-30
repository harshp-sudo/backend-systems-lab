/** Independently authored result vectors; never derive expectations from the model. */
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {immutable,resolveVisual,validateCatalog} from '../../assets/js/visuals/shared/config.js';

export function assertMetrics(description,expected,label){
  assert.equal(typeof description.result,'string',`${label}: accessible completed result`);
  assert.ok(description.result.length>15,`${label}: useful explanation`);
  assert.ok(description.view&&['graph','grid','timeline','chart'].includes(description.view.kind),`${label}: semantic scene`);
  assert.ok(expected&&Object.keys(expected).length,`${label}: independently expected metrics`);
  for(const [key,value]of Object.entries(expected))assert.deepEqual(description.metrics[key],value,`${label}: ${key}`);
}

export async function runModelVectors(root,descriptor,{catalog=null,modelId=null}={}){
  const file=path=>pathToFileURL(resolve(root,path)).href;
  const vectors=await import(file(descriptor.acceptanceCase));
  assert.ok(Array.isArray(vectors.cases)&&vectors.cases.length>=3,'Normal, edge and reset vectors are required');
  const original={Date:globalThis.Date,random:Math.random,fetch:globalThis.fetch};
  const forbidden=()=>{throw Error('Pure models cannot read clocks, random values or the network');};
  let rows=[];
  try{
    globalThis.Date=class{constructor(){forbidden()}static now(){forbidden()}};
    Math.random=forbidden;globalThis.fetch=forbidden;
    const exports=await import(file(descriptor.module));
    const model=descriptor.variant?exports.variants?.[descriptor.variant]:exports;
    for(const key of ['initial','transition','describe'])assert.equal(typeof model?.[key],'function',`Missing pure ${key}`);
    assert.ok(Array.isArray(model.actions)&&model.actions.length,'Reviewed learner actions are required');
    const actions=new Map(model.actions.map(entry=>[entry.id,entry]));
    assert.equal(actions.size,model.actions.length,'Action IDs must be unique');
    for(const entry of actions.values()){
      assert.match(entry.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(entry.label?.length>2&&entry.action?.type,'Native controls need names and explicit actions');
    }
    for(const vector of vectors.cases){
      assert.ok(vector.name&&vector.config&&Array.isArray(vector.steps));
      const config=immutable(structuredClone(vector.config));
      if(catalog)resolveVisual(catalog,descriptor.family,modelId,JSON.stringify(config));
      let state=immutable(model.initial(config));
      const initial=structuredClone(state);
      assert.deepEqual(model.initial(config),initial,'Initial state must be deterministic');
      assertMetrics(model.describe(state),vector.initial,vector.name+' initial');
      for(const [index,step]of vector.steps.entries()){
        assert.ok(actions.has(step.action),`Unregistered action ${step.action}`);
        const action=immutable(structuredClone(actions.get(step.action).action));
        const before=structuredClone(state);
        const next=model.transition(state,action);
        assert.notEqual(next,state,'Transitions return new state');
        assert.deepEqual(state,before,'Transition must not mutate the input');
        assert.deepEqual(model.transition(state,action),next,'Transition must be deterministic');
        state=immutable(next);
        const description=model.describe(state);
        assert.deepEqual(model.describe(state),description,'Description must be deterministic');
        assertMetrics(description,step.expect,`${vector.name} step ${index}`);
        if(step.resultIncludes)assert.ok(description.result.includes(step.resultIncludes),step.resultIncludes);
      }
      assert.deepEqual(model.initial(config),initial,'Reset returns the actual original model state');
      rows.push({name:vector.name,steps:vector.steps.length,reset:true,final:model.describe(state).metrics});
    }
  }finally{globalThis.Date=original.Date;Math.random=original.random;globalThis.fetch=original.fetch;}
  return rows;
}

export function checkedCatalog(data){return validateCatalog(data);}
