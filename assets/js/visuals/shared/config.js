/** Validated inert parameters only. Authored declarations never become import URLs. */
export const LIMITS = Object.freeze({bytes:8192,depth:4,items:64,label:160});
const dangerous=new Set(['__proto__','constructor','prototype']);
const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const fail=message=>{throw new Error(message);};
const name=value=>{if(typeof value!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)||dangerous.has(value))fail('Invalid visual identifier');};
const integer=value=>Number.isInteger(value);
function shape(value,allowed,required=[]){
  if(!object(value)||Object.keys(value).some(key=>dangerous.has(key)||!allowed.includes(key))||required.some(key=>!own(value,key)))fail('Unsupported or missing visual properties');
}
export function assetPath(value,{caseFile=false,dependency=false}={}){
  if(typeof value!=='string'||/[\\%?#:]/.test(value)||value.split('/').some(part=>['','.','..'].includes(part)))fail('Invalid local visual path');
  if(dependency&&(value==='assets/styles/visual-widgets.css'||/^assets\/visuals\/(?:[a-z0-9-]+\/)*[a-z0-9.-]+\.json$/.test(value)))return value;
  const pattern=caseFile?/^tests\/dashboard\/visual-cases\/(?:[a-z0-9-]+\/)+[a-z0-9-]+\.mjs$/:/^assets\/js\/visuals\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:js|mjs)$/;
  if(!pattern.test(value))fail('Visual path is outside approved assets');
  return value;
}
function matches(value,type){
  return ({object:()=>object(value),array:()=>Array.isArray(value),string:()=>typeof value==='string',
    boolean:()=>typeof value==='boolean',number:()=>typeof value==='number'&&Number.isFinite(value),
    integer:()=>integer(value),null:()=>value===null})[type]?.()??false;
}
function bounded(value,depth=0){
  if(object(value)||Array.isArray(value)){
    if(++depth>LIMITS.depth)fail('Visual configuration exceeds four container levels');
    if(Array.isArray(value)&&value.length>LIMITS.items)fail('Visual array exceeds 64 entries');
    if(object(value)&&Object.keys(value).some(key=>dangerous.has(key)||[...key].length>LIMITS.label))fail('Unsafe configuration key');
    Object.values(value).forEach(child=>bounded(child,depth));
  }else if(typeof value==='string'){
    const chars=[...value];
    if(chars.length>LIMITS.label||chars.some(c=>c.codePointAt(0)>=0xd800&&c.codePointAt(0)<=0xdfff))fail('Invalid or oversized visual label');
  }else if(value!==null&&typeof value!=='boolean'&&!(typeof value==='number'&&Number.isFinite(value)))fail('Invalid configuration value');
}
export function validateSchema(schema,depth=0){
  const kinds={object:['properties','required','additionalProperties'],array:['items','minItems','maxItems'],string:['minLength','maxLength'],number:['minimum','maximum'],integer:['minimum','maximum'],boolean:[],null:[]};
  if(depth>16||!object(schema)||typeof schema.type!=='string'||!own(kinds,schema.type))fail('Configuration schema needs one supported strict type');
  const type=schema.type;
  shape(schema,['type','enum',...kinds[type]],['type']);
  if(type==='object'){
    const properties=schema.properties??{};
    if(schema.additionalProperties!==false||!object(properties))fail('Configuration objects must be closed');
    for(const [key,child]of Object.entries(properties)){
      if(dangerous.has(key)||[...key].length>160)fail('Unsafe schema property');
      validateSchema(child,depth+1);
    }
    const required=schema.required??[];
    if(!Array.isArray(required)||required.some(key=>typeof key!=='string'||!own(properties,key))||new Set(required).size!==required.length)fail('Invalid required properties');
  }else if(type==='array'){
    if(!own(schema,'items')||!own(schema,'maxItems'))fail('Configuration arrays need bounded items');
    validateSchema(schema.items,depth+1);
  }
  for(const [lower,upper,cap]of [['minItems','maxItems',64],['minLength','maxLength',160]]){
    for(const key of [lower,upper])if(own(schema,key)&&(!integer(schema[key])||schema[key]<0||schema[key]>cap))fail('Invalid configuration size bound');
    if((schema[lower]??0)>(schema[upper]??cap))fail('Inverted configuration size bounds');
  }
  for(const key of ['minimum','maximum'])if(own(schema,key)&&!(typeof schema[key]==='number'&&Number.isFinite(schema[key])))fail('Invalid numeric bound');
  if((schema.minimum??-Infinity)>(schema.maximum??Infinity))fail('Inverted numeric bounds');
  if(own(schema,'enum')){
    if(['object','array'].includes(type)||!Array.isArray(schema.enum)||!schema.enum.length||schema.enum.length>64||schema.enum.some(value=>!matches(value,type)))fail('Invalid primitive enum');
    schema.enum.forEach(value=>bounded(value));
  }
}
export function validateCatalog(catalog){
  shape(catalog,['schemaVersion','contractVersion','families','models'],['schemaVersion','contractVersion','families','models']);
  if(catalog.schemaVersion!==1||catalog.contractVersion!==1)fail('Unsupported visual catalog version');
  const {families,models}=catalog;
  if(!object(families)||!Object.keys(families).length||!object(models)||!Object.keys(models).length)fail('Visual catalog requires families and models');
  for(const [entries,isModel]of [[families,false],[models,true]])for(const [id,entry]of Object.entries(entries)){
    name(id);
    const required=['module','revision','dependencies',...(isModel?['family','configSchema','acceptanceCase']:[])];
    shape(entry,[...required,...(isModel?['variant','legacy']:['defaultModel'])],required);
    assetPath(entry.module);
    if(!integer(entry.revision)||entry.revision<1)fail('Visual revision must be a positive integer');
    if(!Array.isArray(entry.dependencies)||new Set(entry.dependencies).size!==entry.dependencies.length)fail('Invalid visual dependencies');
    entry.dependencies.forEach(path=>assetPath(path,{dependency:true}));
    if(isModel){
      if(typeof entry.family!=='string'||!own(families,entry.family))fail('Unknown model family');
      validateSchema(entry.configSchema);
      if(entry.configSchema.type!=='object')fail('Visual configuration root must be an object');
      assetPath(entry.acceptanceCase,{caseFile:true});
      if(own(entry,'variant'))name(entry.variant);
      if(own(entry,'legacy')&&(entry.legacy!==true||id!=='cache-flow'||entry.family!=='cache-flow'||entry.module!=='assets/js/visuals/cache-flow.js'))fail('Legacy behavior belongs only to cache-flow');
    }
  }
  for(const [id,family]of Object.entries(families))if(own(family,'defaultModel')&&
    (typeof family.defaultModel!=='string'||!own(models,family.defaultModel)||models[family.defaultModel].family!==id))fail('Invalid explicit visual default');
  return catalog;
}
function validateValue(value,schema){
  if(!matches(value,schema.type))fail('Configuration type mismatch');
  if(own(schema,'enum')&&!schema.enum.some(option=>option===value))fail('Configuration value outside enum');
  if(schema.type==='object'){
    const properties=schema.properties??{};
    if(Object.keys(value).some(key=>!own(properties,key))||(schema.required??[]).some(key=>!own(value,key)))fail('Unknown or missing configuration property');
    for(const [key,child]of Object.entries(value))validateValue(child,properties[key]);
  }else if(schema.type==='array'){
    if(value.length<(schema.minItems??0)||value.length>schema.maxItems)fail('Configuration array bound');
    value.forEach(child=>validateValue(child,schema.items));
  }else if(schema.type==='string'){
    if([...value].length<(schema.minLength??0)||[...value].length>(schema.maxLength??160))fail('Configuration string bound');
  }else if(['number','integer'].includes(schema.type)){
    if(value<(schema.minimum??-Infinity)||value>(schema.maximum??Infinity))fail('Configuration numeric bound');
  }
}
export function immutable(value){
  if(value!==null&&typeof value==='object'&&!Object.isFrozen(value)){
    Object.values(value).forEach(immutable);Object.freeze(value);
  }
  return value;
}
export function resolveVisual(catalog,familyId,modelId=null,raw='{}'){
  validateCatalog(catalog);name(familyId);
  if(!own(catalog.families,familyId))fail('Unknown visual family');
  const family=catalog.families[familyId];
  if(modelId===null||modelId===undefined)modelId=family.defaultModel;
  name(modelId);
  if(!own(catalog.models,modelId)||catalog.models[modelId].family!==familyId)fail('Unknown or incompatible visual model');
  if(typeof raw!=='string'||new TextEncoder().encode(raw).length>LIMITS.bytes)fail('Visual configuration exceeds 8 KiB');
  const config=JSON.parse(raw),model=catalog.models[modelId];
  if(!object(config))fail('Visual configuration must be an object');
  bounded(config);validateValue(config,model.configSchema);
  return {familyId,modelId,family,model,config:immutable(config)};
}
