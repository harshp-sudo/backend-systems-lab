"""One owned process/server session for the explicitly requested verification profiles."""
from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import time
from urllib.parse import urljoin,urlsplit,urlunsplit
from urllib.request import urlopen

from . import baseline as bs,evidence as ev,run_owner


def preview_context(context,url=None):
    """Always fresh. Endpoint reachability/byte agreement cannot be established by cache."""
    url=url or context['args'].preview_url
    if not url:return None
    root=context['root'];parsed=urlsplit(url)
    base=urlunsplit((parsed.scheme,parsed.netloc,parsed.path if parsed.path.endswith('/') else parsed.path.rsplit('/',1)[0]+'/', '', ''))
    result={'url':url,'base':base,'owned':False,'outcome':'pending','assets':[]}
    for relative in ('index.html','app.js','assets/js/visual-widgets.js','topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html'):
        try:
            with urlopen(urljoin(base,relative),timeout=5) as response:actual=response.read()
            expected=(root/relative).read_bytes()
            result['assets'].append({'path':relative,'servedSha256':bs.sha256(actual),'currentSha256':bs.sha256(expected),'matches':actual==expected})
        except Exception as error:
            result.update(outcome='fail',reason=f'{type(error).__name__}: {error}');return result
    if not all(a['matches'] for a in result['assets']):result.update(outcome='fail',reason='Endpoint serves different/stale project bytes')
    else:result.update(outcome='pending',reason='Served bytes match; fresh real graphic/action proof awaits the visual checker')
    return result


def _execute(context):
    args=context['args'];root=context['root'];report=context['report']
    directory=args.evidence_dir;directory.mkdir(parents=True,exist_ok=True)
    recoveries=run_owner.recover(directory/'owners')
    owner=run_owner.Owner(directory/'owners');context['close']=owner.close
    report['abandonedRunRecovery']=recoveries
    if args.preview_url:
        owner.external_server(args.preview_url);report['previewContext']=preview_context(context)
    if context.get('externalBases'):
        from tools.check_topics import parse_args
        bases=context['externalBases'];report['externalContexts']=[]
        for base in bases:
            parse_args(['--all','--profile','application','--preview-url',base])
            owner.external_server(base);probe=preview_context(context,base);report['externalContexts'].append(probe)
            if probe.get('outcome')=='fail':raise RuntimeError(probe['reason'])
    else:
        from tools.check_topics import serve
        server=serve(root);bases=server.__enter__()
        original_close=context['close']
        def close():
            try:return original_close()
            finally:server.__exit__(None,None,None)
        context['close']=close
    required=set(context['requiredProfiles'])-{'intrinsic'}
    profiles=sorted(required) if args.profile=='release' else ([args.profile] if args.profile!='intrinsic' else [])
    if args.profile=='release':profiles=['content','widgets','application','compatibility']
    if context.get('executionProfiles') is not None:profiles=context['executionProfiles']
    print(f"Selected {len(context['impact']['subjects'])} catalog subjects; executing profiles: {', '.join(profiles)}",flush=True)
    run_dir=directory/'runs'/owner.nonce;run_dir.mkdir(parents=True,exist_ok=True)
    request={'root':str(root),'evidenceDir':str(directory),'runId':owner.nonce,'output':str(run_dir/'worker-result.json'),
        'profiles':profiles,'impact':context['impact'],'jobs':args.jobs,'noCache':args.no_cache,'bases':list(bases),'allWidgets':args.all or args.profile=='release',
        'preservation':context['preservation'],'rollout':context.get('rollout'),'batch':args.batch,
        'scenarioFilters':context.get('scenarioFilters'),'contentChecks':context.get('contentChecks'),
        'runFastContracts':args.profile=='release' or context['impact'].get('checkToolingChanged',False),'snapshotSemantic':context['snapshot']['semanticMetadata']['byTopic']}
    request_path=run_dir/'request.json';bs.atomic_json(request_path,request)
    worker=owner.spawn([sys.executable,'-u','-m','tools.verification.worker',str(request_path)],cwd=root)
    log=directory/'owners'/(owner.nonce+'.worker-0.log');offset=0;last_progress=time.monotonic();last_checkpoint=0
    def harvest():
        nonlocal last_checkpoint
        checkpoint=Path(request['output'])
        if not checkpoint.is_file() or checkpoint.stat().st_mtime_ns==last_checkpoint:return
        try:partial=json.loads(checkpoint.read_text())
        except (OSError,ValueError):return
        last_checkpoint=checkpoint.stat().st_mtime_ns
        for key in ('executed','reused','failed','pending','stale'):report[key]=partial.get(key,[])
        report['workerCheckpoint']=str(checkpoint);report['profileProgress']=partial.get('profiles',{})
        bs.atomic_json(args.report,report)
    try:
        while worker.poll() is None:
            harvest()
            if log.exists():
                with log.open() as stream:
                    stream.seek(offset);new=stream.read();offset=stream.tell()
                if new:print(new,end='',flush=True);last_progress=time.monotonic()
            if time.monotonic()-last_progress>=15:
                print('Verification is still running; completed jobs remain checkpointed.',flush=True);last_progress=time.monotonic()
            time.sleep(.1)
        if log.exists():
            with log.open() as stream:stream.seek(offset);tail=stream.read()
            if tail:print(tail,end='',flush=True)
        output=Path(request['output'])
        if not output.is_file():raise RuntimeError('Owned worker exited without a completion report')
        result=json.loads(output.read_text())
        for key in ('executed','reused','failed','pending','stale'):report[key]=result.get(key,[])
        report['browserLaunched']=result.get('browserLaunched',False)
        report['requiredDefinitions']=result.get('definitions',[])
        report['workerExit']=worker.returncode
        if worker.returncode or result.get('fatal'):raise RuntimeError(result.get('fatal') or 'Owned verification worker failed')
        context['workerResult']=result
        from .outputs import publish_pdfs
        report['pdfOutputs']=publish_pdfs(args.pdf_dir,result.get('executed',[])+result.get('reused',[]))
        return result
    finally:
        cleanup=owner.close(timeout=29);report['cleanup']=cleanup
        harvest()
        if cleanup['remaining']:raise RuntimeError('Task-owned resources remain after bounded shutdown')


def make_runners(context):
    result=None
    def run(profile):
        nonlocal result
        if result is None:result=_execute(context)
        return result.get('profiles',{}).get(profile,{'outcome':'pending','jobs':0,'reason':'Required profile was not executed'})
    return {name:(lambda c,name=name:run(name)) for name in ('content','widgets','application','compatibility')}


def _definition(raw):
    return ev.Definition(check_id=raw['checkId'],version=raw['contractVersion'],subject=raw['subject'],files=tuple(raw['files']),checker_files=tuple(raw['checkerModules']),
        projections=tuple(ev.Projection(p['path'],tuple(p['keys']),p.get('selector','keys')) for p in raw['projections']),dimensions=raw['dimensions'],versions=raw['versions'],
        assertions=tuple(raw['assertions']),artifacts=tuple(ev.Artifact(a['name'],a['type'],a['purpose'],tuple(a['assertions'])) for a in raw['artifacts']),cacheable=raw['cacheable'])



def expected_release_jobs(context):
    """Derive required subjects independently of the worker's reported success flags."""
    from tools import validate_content as vc
    root=context['root'];args=context['args'];rollout=context['rollout']
    index=vc.index_manifest(vc.load_json(root/'manifest.json'),root)
    nodes={i['node']['id']:i for i in index.values()}
    subjects=set(nodes) if args.release_target=='platform' else set(context['impact']['subjects'])
    required={('contracts.fast','current-contracts')}
    policy=vc.load_json(root/'tests/content/publishing.json')
    members=set(rollout['batches'][args.batch]['members']) if args.batch else set()
    for tid in subjects:
        item=nodes[tid];kind='lesson' if item['node']['kind']=='topic' else 'hub'
        required.update((kind+'.'+name,tid) for name in ('integration','print.light','print.dark'))
        source=item['path'].read_bytes()
        if 'data-visual-widget' in source.decode():required.add(('lesson.visual',tid))
        old=context['preservation']['files'].get(item['relative_path'],{})
        record=policy.get('researchRecords',{}).get(tid,policy.get('researchDirectory','research/topics')+'/'+tid+'.json')
        own={'standard':policy.get('lessonStandards',{}).get(tid),'researchPath':record,
             'researchSha256':bs.sha256((root/record).read_bytes()) if (root/record).is_file() else None}
        changed=old.get('sha256')!=bs.sha256(source) or own!=context['snapshot']['semanticMetadata']['byTopic'].get(tid)
        if kind=='lesson' and (changed or tid in members):required.update((f'lesson.{part}',tid) for part in ('sources','editorial'))
    catalog_path=root/'assets/visuals/catalog.json'
    catalog=json.loads(catalog_path.read_text()) if catalog_path.is_file() else {}
    families=set(catalog.get('families',{}))|{f for batch in rollout['batches'].values() for f in batch['families']}
    required.update(('visual.contract',family) for family in families)
    required.update(('visual.model',model) for model in catalog.get('models',{}))
    sys.path.insert(0,str(root/'tests/dashboard'))
    import application_checks,compatibility_checks
    required.update(('application.'+name,name) for name in application_checks.CURRENT_SCENARIOS)
    for name in compatibility_checks.CURRENT_SCENARIOS:
        required.add(('application.persistence-failures','persistence-failures') if name=='backup-failures' else ('compatibility.'+name,name))
    return required

def finalize_release(context):
    report=context['report'];args=context['args'];rollout=context.get('rollout');result=context.get('workerResult',{})
    if not rollout:raise bs.BaselineError('Release requires a valid canonical rollout')
    if any(r.get('outcome')=='fail' or r.get('remaining') for r in report.get('abandonedRunRecovery',[])):
        raise bs.BaselineError('Unverified abandoned-run ownership blocks release acceptance')
    if report.get('pendingProfiles') or report.get('failed') or report.get('pending') or report.get('stale'):
        report['acceptanceResult']='pending';return
    if not result.get('definitions') or result.get('executionStatus')!='complete':
        report['acceptanceResult']='pending';return
    store=ev.Store(context['root'],args.evidence_dir)
    definitions=[_definition(d) for d in result['definitions']];gate=ev.Gate(store,definitions)
    expected=expected_release_jobs(context)
    report['required']=[{'checkId':name,'subject':subject} for name,subject in sorted(expected)]
    missing=expected-{(d.check_id,d.subject) for d in definitions}
    if missing:
        report['pending'] += [{'checkId':name,'subject':subject,'reason':'Required current coverage was not executed or reused'} for name,subject in sorted(missing)]
        report['acceptanceResult']='pending';return
    required=set(gate.jobs)
    # Read every current required artifact/input once more before any acceptance pointer.
    verified_records=gate.require_current(context['root'],required)
    if context.get('rolloutDigest') != bs.sha256(args.rollout.read_bytes()):
        raise bs.BaselineError('Rollout changed during verification; re-plan before promotion')
    if args.release_target=='platform':
        if set(result.get('profiles',{}))!={'content','widgets','application','compatibility'}:
            report['acceptanceResult']='pending';return
        checked=[p for p in context['impact']['changedInputs'] if bs.relevant_path(p)]
        checkpoint=bs.checkpoint(context['root'],context['snapshot'],checked,gate,required,['platform'])
        ref=f"{bs.STATE}/checkpoints/{checkpoint['id']}.json"
        rollout['currentCheckpoint']=ref;rollout['platformReadiness']={'status':'verified','evidence':sorted(required)}
        bs.write_rollout(context['root'],args.rollout,rollout,context['preservation'])
        report.update(acceptanceResult='pass',featureResult='pending',checkpoint=ref)
    else:
        if rollout['platformReadiness']['status']!='verified':
            raise bs.BaselineError('A captured baseline is not verified platform readiness')
        if set(result.get('profiles',{}))!={'content','widgets','application','compatibility'}:
            report['acceptanceResult']='pending';return
        member_ids=(rollout['batches'][args.batch]['members'] if args.release_target=='batch' else list(rollout['lessons']))
        policy=json.loads((context['root']/'tests/content/publishing.json').read_text())
        for tid in member_ids:
            entry=rollout['lessons'][tid]
            if policy.get('lessonStandards',{}).get(tid)!='3.0.0' or entry.get('stage') not in ('verifying','accepted'):
                raise bs.BaselineError('Unfinished lesson cannot be accepted: '+tid)
            expected=f'research/topics/{tid}/v3.0.0.json'
            if policy.get('researchRecords',{}).get(tid)!=expected:
                raise bs.BaselineError('Versioned research mapping missing: '+tid)
            bs._require_reviews(entry)
            if not entry.get('preview') or not entry.get('instructions'):
                raise bs.BaselineError('Working preview and interaction instructions required: '+tid)
            check_ids={d.check_id for d in definitions if d.subject==tid}
            mandatory={'lesson.integration','lesson.visual','lesson.print.light','lesson.print.dark','lesson.sources','lesson.editorial'}
            if not mandatory<=check_ids:
                raise bs.BaselineError('Missing complete lesson acceptance coverage: '+tid)
        # Only inputs actually covered by the current proof enter the accepted overlay.
        covered={p for d in definitions for p in (*d.files,*d.checker_files)}
        covered.update(p.path for d in definitions for p in d.projections)
        checked=[p for p in context['impact']['changedInputs'] if bs.relevant_path(p) and p in covered]
        checkpoint=bs.checkpoint(context['root'],context['snapshot'],checked,gate,required,
            ['platform',args.release_target+(':'+args.batch if args.batch else '')])
        ref=f"{bs.STATE}/checkpoints/{checkpoint['id']}.json"
        for tid in member_ids:
            entry=rollout['lessons'][tid]
            own=[d for d in definitions if d.subject==tid]
            entry['evidence']=[store.plan(d)['jobKey'] for d in own]
            entry['acceptedInputDigest']=bs.sha256(bs.canonical([store.plan(d)['inputDigests'] for d in own]))
            entry['acceptance']='pass';entry['stage']='accepted'
        rollout['currentCheckpoint']=ref
        if args.release_target=='rollout':
            if any(e['stage']!='accepted' for e in rollout['lessons'].values()):
                raise bs.BaselineError('Final rollout still has unfinished lessons')
            report['featureResult']='pass'
        bs.write_rollout(context['root'],args.rollout,rollout,context['preservation'])
        report.update(acceptanceResult='pass',checkpoint=ref)
        if args.release_target=='rollout':
            from .outputs import publish_rollout_evidence
            publish_rollout_evidence(context['root'],args.rollout,rollout,verified_records,report,args.report,args.evidence_dir)
