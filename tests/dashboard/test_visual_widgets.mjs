import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {runModelVectors,checkedCatalog} from './visual-case-runner.mjs';
import {createModel,request,advance,finish,reset} from '../../assets/js/visuals/cache-flow.js';
let m=createModel();assert.equal(m.ttl,30);assert.equal(m.nowSeconds,0);
request(m);request(m);assert.equal(m.requests,1);finish(m);assert.equal(m.origin,1);assert.equal(m.outcome,'cold miss');
request(m);finish(m);assert.equal(m.origin,1);assert.equal(m.outcome,'usable hit');
finish(m);assert.equal(m.origin,1);
advance(m);request(m);finish(m);assert.equal(m.origin,2);assert.equal(m.outcome,'expired miss');
const entry=m.entry;m.cacheAvailable=false;request(m);finish(m);assert.equal(m.outcome,'cache unavailable');assert.equal(m.entry,entry);
reset(m);assert.equal(m.requests,0);assert.equal(m.entry,null);assert.equal(m.pending,null);assert.equal(m.cacheAvailable,true);
request(m);finish(m);m.nowSeconds=m.entry.expiresAt;request(m);finish(m);assert.equal(m.outcome,'expired miss');
m.entry.scope='other-organization';request(m);finish(m);assert.equal(m.origin,3);
request(m);reset(m);finish(m);assert.equal(m.origin,0);assert.equal(m.pending,null);
console.log('Cache model: counters, identity, expiry, unavailable cache, replay and reset pass.');

const root=fileURLToPath(new URL('../../',import.meta.url));
const args=process.argv.slice(2);
if(args.includes('--case')){
  const acceptanceCase=args[args.indexOf('--case')+1],module=args[args.indexOf('--module')+1];
  assert.ok(acceptanceCase&&module,'Fixture mode needs --case and --module');
  console.log(JSON.stringify(await runModelVectors(root,{acceptanceCase,module}),null,2));
}else{
  const catalog=checkedCatalog(JSON.parse(readFileSync(resolve(root,'assets/visuals/catalog.json'),'utf8')));
  const selected=args.includes('--model')?args[args.indexOf('--model')+1]:null;
  if(selected)assert.ok(Object.hasOwn(catalog.models,selected),'Unknown selected model');
  let tested=0;
  for(const [modelId,descriptor]of Object.entries(catalog.models)){
    if(selected&&modelId!==selected)continue;
    if(descriptor.legacy)continue; // Exact original assertions above cover the legacy API.
    const cases=await runModelVectors(root,descriptor,{catalog,modelId});
    tested++;console.log(JSON.stringify({modelId,cases}));
  }
  if(!selected)assert.ok(tested>=12,'All twelve representative model families must be present');
}
