import {action as a,model,node as n,graph,grid} from './lane-b-native.js';
export const variants={};
variants['resource-and-conditional-write']=model(
 {version:8,editorA:8,editorB:8,writes:0,conflicts:0,status:0},
 [a('save-first','Save first editor’s Transaction'),a('save-stale','Submit second editor’s old version'),a('refresh-second','Refresh second editor'),a('save-second','Save second editor’s Transaction')],
 (s,e)=>{if(e.type==='refresh-second'){s.editorB=s.version;s.status=0;return;}
   const expected=e.type==='save-first'?s.editorA:s.editorB;
   if(expected!==s.version){s.conflicts=Math.min(20,s.conflicts+1);s.status=412;}
   else{s.version=Math.min(30,s.version+1);s.writes=Math.min(20,s.writes+1);s.status=200;}},
 s=>({result:s.status===412?'412 precondition failed: the Transaction remains at its newer version; refresh and reconcile before another edit.':`Transaction version ${s.version}: ${s.writes} accepted writes. Each editor must submit the version actually read.`,
 metrics:{...s},assumptions:'One authorized Organization, one representation and an atomic strong-validator check plus write. This prevents lost updates; it does not deduplicate business intent.',
 view:graph('Two editors, one authoritative Transaction',[n('a','Editor A',`Read version ${s.editorA}`),n('tx','Transaction Store',`Version ${s.version}`,'complete'),n('b','Editor B',`Read version ${s.editorB}`),n('out','Write result',s.status===412?'412 precondition failed':s.status===200?'200 saved':'No write pending',s.status===412?'blocked':'idle')],[['a','tx'],['b','tx'],['tx','out']])}),
 ['save-first','save-stale','refresh-second','save-second']);
variants['field-selection-resolvers']=model(
 {nested:false,batched:false},[a('select-customer','Select nested customer display names'),a('enable-batching','Use request-scoped customer batching'),a('select-summary','Select Quote summary only'),a('disable-batching','Use one customer call per Quote')],
 (s,e)=>{if(e.type==='select-customer')s.nested=true;if(e.type==='select-summary')s.nested=false;if(e.type==='enable-batching')s.batched=true;if(e.type==='disable-batching')s.batched=false;},
 s=>{const calls=1+(s.nested?(s.batched?1:3):0);return {result:`Three Quotes return ${s.nested?'id, totalCents and customer.displayName':'id and totalCents'} using ${calls} backend calls. Selecting fewer fields and batching selected fields solve different costs.`,
 metrics:{selectedFields:s.nested?3:2,backendCalls:calls,quotes:3},assumptions:'Three synthetic Quotes with three distinct Customers; one bounded list fetch and either three customer lookups or one authorized request-scoped batch. Resolver invocation count is not backend-call count.',
 view:grid('Quote selection and resolver work',['Layer','Visible work'],[[['Selected fields',s.nested?'id, totalCents, customer.displayName':'id, totalCents'],'active'],[['Execution',s.batched?'Request-scoped batching':'Per-Quote customer fetches'],'idle'],[['Backend',`${calls} calls`],'complete']])};},
 ['select-customer','enable-batching','select-summary']);
variants['rpc-deadline-stream']=model(
 {time:0,deadline:3,nextDeadline:3,mode:'none',status:'idle',received:0,effects:0,serverStopped:false,ignoredCancels:0},
 [a('start-stream','Start typed Quote stream'),a('start-unary','Start unary Quote RPC'),a('short-deadline','Use one-tick deadline for the next call'),a('advance-time','Advance one simulated tick'),a('cancel-call','Cancel the client call'),a('observe-cancel','Let handler observe cancellation')],
 (s,e)=>{if(e.type.startsWith('start-')){s.mode=e.type==='start-stream'?'Streaming':'Unary';s.deadline=s.nextDeadline;s.status='running';s.time=0;s.received=0;s.effects=0;s.serverStopped=false;s.ignoredCancels=0;}
   else if(e.type==='short-deadline')s.nextDeadline=1;
   else if(e.type==='cancel-call'){if(s.status==='running')s.status='cancelled';else s.ignoredCancels=Math.min(20,s.ignoredCancels+1);}
   else if(e.type==='observe-cancel'&&['cancelled','deadline'].includes(s.status))s.serverStopped=true;
   else if(e.type==='advance-time'&&s.mode!=='none'){
     s.time=Math.min(9,s.time+1);
     if(!s.serverStopped&&s.time>=2)s.effects=1;
     if(s.status==='running'){
       if(s.time>=s.deadline)s.status='deadline';
       else{if(s.mode==='Streaming')s.received=Math.min(2,s.received+1);else if(s.time>=2)s.received=1;if(s.time>=2)s.status='complete';}
     }
   }},
 s=>({result:`${s.mode} call is ${s.status}; ${s.received} messages received and ${s.effects} saved Quote result. Cancellation stops interest, while already committed work remains committed.`,
 metrics:{time:s.time,deadline:s.deadline,nextDeadline:s.nextDeadline,received:s.received,effects:s.effects,status:s.status,serverStopped:s.serverStopped,ignoredCancels:s.ignoredCancels},
 assumptions:'Two ordered synthetic stream messages, completion at tick 2, exclusive deadline check, one saved Quote result. Select the next call budget before starting; an active deadline is immutable. No network, real timer or actual financial calculation. The handler must observe cancellation to stop spawned work.',
 view:graph('RPC budget and durable server result',[n('c','Typed client',s.mode),n('b','Active call budget',`${s.deadline} ticks; ${s.status}`,['deadline','cancelled'].includes(s.status)?'blocked':'active'),n('m','Ordered replies',`${s.received} messages`),n('s','Pricing Service',s.serverStopped?'Server stopped':`${s.effects} saved Quote`,'complete'),n('t','Simulated time',`Tick ${s.time}`),n('next','Next call budget',`${s.nextDeadline} ticks; ${s.ignoredCancels} late cancels ignored`)],[['c','b'],['b','s'],['s','m']])}),
 ['start-stream','advance-time','advance-time','cancel-call']);
variants['soap-contract-fault']=model(
 {validBody:true,understood:true,calls:0,fault:'none'},
 [a('send-envelope','Send example Calculation Engine envelope'),a('invalid-body','Omit required amount'),a('unknown-header','Add unknown mandatory header'),a('repair-contract','Restore reviewed contract')],
 (s,e)=>{if(e.type==='invalid-body')s.validBody=false;
   else if(e.type==='unknown-header')s.understood=false;
   else if(e.type==='repair-contract'){s.validBody=true;s.understood=true;s.fault='none';}
   else if(e.type==='send-envelope'){s.fault=!s.understood?'MustUnderstand':!s.validBody?'Sender':'none';if(s.fault==='none')s.calls=Math.min(20,s.calls+1);}},
 s=>({result:s.fault==='none'?`${s.calls} calculation calls reached the adapter under the reviewed SOAP 1.2 contract.`:`SOAP ${s.fault} fault: ${s.calls} calculation calls reached the adapter. Correct this contract failure before retrying.`,
 metrics:{...s},assumptions:'Symbolic SOAP 1.2 processing, fixed valid version/binding. Body shape is checked by the application contract. No XML or extensions are executed; a valid shape does not imply a lender approval.',
 view:graph('Calculation Engine contract gates',[n('e','SOAP 1.2 body',s.validBody?'Amount 3000000 cents':'Amount missing',s.validBody?'complete':'failed'),n('h','Targeted Header',s.understood?'Mandatory header understood':'Unknown mandatory header',s.understood?'complete':'blocked'),n('c','Calculation Engine',`${s.calls} calculation calls`),n('f','Reply',s.fault==='none'?'No fault':s.fault,s.fault==='none'?'idle':'failed')],[['e','h'],['h','c'],['c','f']])}),
 ['send-envelope','unknown-header','send-envelope','repair-contract','invalid-body','send-envelope']);
variants['duplex-session-reconnect']=model(
 {connected:true,latest:0,applied:0,clientMessages:0,buffered:0,refreshRequired:false},
 [a('client-edit','Send Transaction edit from browser'),a('server-update','Publish a server Transaction update'),a('disconnect','Disconnect the live session'),a('reconnect','Reconnect and request application replay'),a('refresh-snapshot','Fetch authoritative Transaction snapshot')],
 (s,e)=>{if(e.type==='disconnect')s.connected=false;
   else if(e.type==='reconnect'){s.connected=true;if(!s.refreshRequired){s.applied=s.latest;s.buffered=0;}}
   else if(e.type==='refresh-snapshot'){s.applied=s.latest;s.buffered=0;s.refreshRequired=false;}
   else if(e.type==='server-update'||e.type==='client-edit'&&s.connected){
     if(e.type==='client-edit')s.clientMessages=Math.min(20,s.clientMessages+1);
     s.latest=Math.min(20,s.latest+1);
     if(s.connected&&!s.refreshRequired)s.applied=s.latest;
     else{if(s.latest-s.applied>2)s.refreshRequired=true;s.buffered=Math.min(2,s.latest-s.applied);}
   }},
 s=>({result:`${s.connected?'Connected':'Disconnected'}: Transaction version ${s.latest}, browser applied ${s.applied}. ${s.refreshRequired?'Retained updates cannot cover the gap; refresh the authoritative snapshot.':'Application replay covers only the retained window.'}`,
 metrics:{...s},assumptions:'Authorized Transaction subscription, two-update synthetic replay window, ordered durable versions, immediate delivery while connected. Reconnect recovery is application behavior; WebSocket itself supplies no retained history.',
 view:graph('Two-way session with bounded recovery',[n('b','Browser',`Applied ${s.applied}`),n('g','Push Gateway',s.connected?'Connected':'Disconnected',s.connected?'active':'blocked'),n('t','Transaction Service',`Version ${s.latest}`),n('q','Recovery buffer',s.refreshRequired?'Refresh required':`${s.buffered} retained`,s.refreshRequired?'failed':'idle'),n('c','Browser commands',`${s.clientMessages} client command` )],[['b','g'],['g','b'],['g','t'],['t','q']])}),
 ['client-edit','disconnect','server-update','reconnect']);
variants['event-stream-resume']=model(
 {connected:true,head:0,lastApplied:0,retainedFrom:1,refreshRequired:false},
 [a('emit-progress','Publish document-job progress event'),a('disconnect','Disconnect EventSource'),a('resume-stream','Reconnect with Last-Event-ID'),a('refresh-status','Fetch authoritative job status')],
 (s,e)=>{if(e.type==='disconnect')s.connected=false;
   else if(e.type==='emit-progress'){s.head=Math.min(20,s.head+1);s.retainedFrom=Math.max(1,s.head-1);if(s.connected&&!s.refreshRequired)s.lastApplied=s.head;}
   else if(e.type==='resume-stream'){s.connected=true;s.refreshRequired=s.lastApplied<s.retainedFrom-1;if(!s.refreshRequired)s.lastApplied=s.head;}
   else if(e.type==='refresh-status'){s.lastApplied=s.head;s.refreshRequired=false;}},
 s=>({result:`One-way progress stream: last applied event ${s.lastApplied}, latest ${s.head}. ${s.refreshRequired?'The cursor is outside retention: fetch authoritative job status.':'The server can replay retained events after the authorized cursor.'}`,
 metrics:{...s},assumptions:'Two retained progress events, monotonic example IDs and an application replay endpoint. EventSource reconnection sends a cursor; it does not create retention or persist a cursor across a new page.',
 view:graph('Document-job SSE cursor and retention',[n('p','Worker progress',`Event ${s.head}`),n('r','Server event history',`Retained from ${s.retainedFrom}`),n('s','EventSource',s.connected?'Connected':'Disconnected',s.connected?'active':'blocked'),n('c','Client checkpoint',s.refreshRequired?'Refresh required':`Cursor ${s.lastApplied}`,s.refreshRequired?'failed':'complete')],[['p','r'],['r','s'],['s','c']])}),
 ['emit-progress','disconnect','emit-progress','resume-stream']);
variants['held-request-turnover']=model(
 {time:0,started:0,held:false,head:0,cursor:0,requests:0,responses:0,overlapBlocked:0},
 [a('open-poll','Open or reissue the long poll'),a('publish-event','Publish a document-ready event'),a('advance-time','Advance one simulated tick')],
 (s,e)=>{if(e.type==='open-poll'){if(s.held)s.overlapBlocked=Math.min(20,s.overlapBlocked+1);else{s.requests=Math.min(20,s.requests+1);s.started=s.time;s.held=true;if(s.head>s.cursor){s.cursor=s.head;s.responses=Math.min(20,s.responses+1);s.held=false;}}}
   else if(e.type==='publish-event'){s.head=Math.min(20,s.head+1);if(s.held){s.cursor=s.head;s.responses=Math.min(20,s.responses+1);s.held=false;}}
   else if(e.type==='advance-time'){s.time=Math.min(50,s.time+1);if(s.held&&s.time-s.started>=2){s.held=false;s.responses=Math.min(20,s.responses+1);}}},
 s=>({result:`Tick ${s.time}: ${s.requests} requests, ${s.responses} completed responses and ${s.head-s.cursor} queued events. ${s.held?'One request is waiting.':'An event arriving now must wait for the next poll.'}`,
 metrics:{time:s.time,requests:s.requests,responses:s.responses,queued:s.head-s.cursor,held:s.held,overlapBlocked:s.overlapBlocked},
 assumptions:'One subscription, two-tick server wait, retained document notifications and a one-outstanding-poll policy. Empty timeout is normal; HTTP connection reuse and intermediary timeout settings are outside this bounded model.',
 view:graph('Long-poll turnover and the reissue gap',[n('t','Simulated time',`Tick ${s.time}`),n('h','HTTP request',s.held?'Request held':'No held request',s.held?'active':'idle'),n('q','Notification log',`${s.head-s.cursor} queued`),n('r','Completed requests',`${s.responses} responses`,'complete'),n('o','Overlap policy',`${s.overlapBlocked} overlap rejected`,s.overlapBlocked?'blocked':'idle')],[['h','q'],['q','r']])}),
 ['open-poll','advance-time','advance-time','publish-event','open-poll']);
