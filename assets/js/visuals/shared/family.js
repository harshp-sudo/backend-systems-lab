import {setupVisual,cleanupVisual} from './controls.js';

export function familyDefinition(name,kinds){
  const definition=Object.freeze({setup:(root,context)=>setupVisual(root,context,{family:name,kinds}),cleanup:cleanupVisual});
  if(typeof window!=='undefined'){
    window.LabVisuals??=Object.create(null);
    window.LabVisuals[name]=definition;
  }
  return definition;
}
