"""Owned isolated browser worker for independently selected publishing capabilities."""
import argparse
import asyncio
import importlib.metadata
import json
from pathlib import Path
import subprocess
import sys
import traceback

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT));sys.path.insert(0,str(ROOT/'tests/dashboard'))
from tools import validate_content as vc
from tools.verification import baseline as bs,evidence as ev
import application_checks as app
import compatibility_checks as compat
import content_checks as content
import print_checks as printing
import widget_checks as widgets


def input_review(job,context,kind):
    tid=job['definition']['subject'];entry=(context.get('rollout') or {}).get('lessons',{}).get(tid,{})
    review=entry.get('reviews',{}).get(kind,{})
    if review.get('outcome')!='pass' or review.get('inputDigest')!=bs.sha256(bs.canonical(job['inputDigests'])):
        return None
    return {'subject':tid,'inputDigests':job['inputDigests'],'findings':review.get('findings',[])}


async def run(request):
    from playwright.async_api import async_playwright
    root=Path(request['root']);store=ev.Store(root,request['evidenceDir'],run_id=request['runId'])
    report={'profiles':{},'executed':[],'reused':[],'failed':[],'pending':[],'stale':[],'definitions':[],'browserLaunched':False}
    output=Path(request['output']);index=vc.index_manifest(vc.load_json(root/'manifest.json'),root)
    items={i['node']['id']:i for i in index.values()};inventory=app.current_inventory(root)
    selected=[items[i] for i in request['impact']['subjects']]
    sem=asyncio.Semaphore(request['jobs']);browser=None
    async with async_playwright() as playwright:
        executable=playwright.chromium.executable_path
        version=subprocess.run([executable,'--version'],capture_output=True,text=True,check=True,timeout=10).stdout.strip().split()[-1]
        print_versions=printing.environment_versions(version)
        versions={k:v for k,v in print_versions.items() if k not in ('unicode','pdftotext')}
        async def get_browser():
            nonlocal browser
            # Jobs start through one bounded scheduler. Protect the lazy first launch.
            if browser is None:
                async with launch_lock:
                    if browser is None:
                        browser=await playwright.chromium.launch(headless=True,timeout=20000)
                        report['browserLaunched']=True
            return browser
        launch_lock=asyncio.Lock()
        async def check(profile,definition,produce):
            if not request['impact']['reuseAllowed']:
                from dataclasses import replace
                definition=replace(definition,cacheable=False)
            report['definitions'].append(definition.contract())
            async with sem:
                try:
                    result=await store.execute_async(definition,produce,no_cache=request['noCache'])
                    category='reused' if result['consumption']['reused'] else ('executed' if result['outcome']=='pass' else result['outcome'])
                    if category not in report:category='failed'
                    report[category].append({'jobKey':result['jobKey'],'profile':profile,'subject':definition.subject,'checkId':definition.check_id,'executionRunId':result['runId'],'seconds':result['seconds'],'artifacts':result['artifacts']})
                    print(('Reused' if result['consumption']['reused'] else 'Verified')+': '+definition.check_id+' '+definition.subject,flush=True)
                    bs.atomic_json(output,report)
                    return result['outcome']
                except asyncio.CancelledError:raise
                except Exception as error:
                    report['failed'].append({'profile':profile,'subject':definition.subject,'checkId':definition.check_id,'reason':f'{type(error).__name__}: {error}','traceback':traceback.format_exc(limit=20)})
                    print('Failed: '+definition.check_id+' '+definition.subject+': '+str(error),flush=True);bs.atomic_json(output,report)
                    return 'fail'
        def definition(check_id,subject,files,projections,checkers,assertions,dimensions=None):
            return ev.Definition(check_id=check_id,version='2',subject=subject,files=tuple(files),projections=tuple(projections),
                checker_files=tuple(checkers)+('tools/verification/evidence.py',),dimensions=dimensions or {'bases':['/','/backend-lab/']},versions=versions,assertions=tuple(assertions))
        try:
            if request.get('runFastContracts'):
                fast_files=[p for p in bs.relevant_paths(root) if p.startswith(('tools/','tests/','assets/js/','specs/003-')) and (root/p).is_file()]
                fast_files.append('specs/006-migrate-anchored-lessons/preservation-baseline.json')
                d=ev.Definition(check_id='contracts.fast',version='1',subject='current-contracts',files=tuple(fast_files),
                    checker_files=('tools/verification/worker.py',),versions={'python':sys.version,'node':subprocess.check_output(['node','--version'],text=True).strip()},
                    assertions=('python-content','python-compatibility','node-catalog','node-learning'),
                    artifacts=(ev.Artifact('report','application/json','fast contracts',('all-commands',)),))
                async def fast_contracts(job,out):
                    commands=[[sys.executable,'-m','unittest','discover','-s','tests/content','-q'],
                        [sys.executable,'-m','unittest','discover','-s','tests/dashboard','-p','test_verification_compatibility.py','-q'],
                        ['node','--experimental-default-type=module','tests/dashboard/test_catalog.mjs'],
                        ['node','--experimental-default-type=module','tests/dashboard/test_learning_state.mjs']]
                    rows=[]
                    for command in commands:
                        proc=await asyncio.to_thread(subprocess.run,command,cwd=root,capture_output=True,text=True,timeout=90)
                        rows.append({'command':command,'exitCode':proc.returncode,'stdout':proc.stdout,'stderr':proc.stderr})
                        assert proc.returncode==0,proc.stdout[-1000:]+proc.stderr[-2000:]
                    artifact=out/'contracts.json';bs.atomic_json(artifact,rows)
                    return {'assertions':dict.fromkeys(job['definition']['assertions'],True),'artifacts':[{'name':'report','path':str(artifact),'type':'application/json','purpose':'fast contracts','assertions':{'all-commands':True}}]}
                status=await check('intrinsic',d,fast_contracts)
                if status!='pass':
                    report['profiles']={p:{'outcome':'fail','reason':'Fast contracts failed','jobs':0} for p in request['profiles']}
                    report['executionStatus']='complete';bs.atomic_json(output,report);return report
            for profile in request['profiles']:
                outcomes=[]
                if profile=='content':
                    tasks=[]
                    for item in selected:
                        files,projections=content.subject_inputs(root,item);tid=item['node']['id']
                        d=definition(('lesson' if item['node']['kind']=='topic' else 'hub')+'.integration',tid,files,projections,
                            ('tests/dashboard/content_checks.py','tests/dashboard/browser_support.py','tools/verification/inputs.py','tools/verification/dependencies.py','tools/verification/baseline.py','tools/validate_content.py'),('identity','diagrams','all-card-controls','layouts-themes','keyboard','no-console-errors'),{'cases':content.LAYOUT_CASES})
                        async def integrate(job,out,item=item):
                            proof=await content.render_node(await get_browser(),content,item,request['bases'],inventory)
                            return {'assertions':dict.fromkeys(job['definition']['assertions'],True),'artifacts':[],'details':{'cases':proof}}
                        if request.get('contentChecks') is None or 'integration' in request['contentChecks']:tasks.append(check(profile,d,integrate))
                        for theme in ('light','dark'):
                            d=printing.definition(root,item,theme,print_versions)
                            async def pdf(job,out,item=item,theme=theme):return await printing.render_pdf(await get_browser(),root,request['bases'][0],item,theme,out,inventory)
                            if request.get('contentChecks') is None or 'print' in request['contentChecks']:tasks.append(check(profile,d,pdf))
                        old=request['preservation']['files'].get(item['relative_path'],{})
                        changed=old.get('sha256')!=vc.sha256(item['path'].read_bytes())
                        policy=vc.load_json(root/'tests/content/publishing.json')
                        record_path=policy.get('researchRecords',{}).get(tid,policy.get('researchDirectory','research/topics')+'/'+tid+'.json')
                        own_policy={'standard':policy.get('lessonStandards',{}).get(tid),'researchPath':record_path,'researchSha256':vc.sha256((root/record_path).read_bytes()) if (root/record_path).is_file() else None}
                        changed=changed or own_policy!=request.get('snapshotSemantic',{}).get(tid)
                        is_member=tid in (request.get('rollout') or {}).get('lessons',{})
                        if (request.get('contentChecks') is None or 'review' in request['contentChecks']) and item['node']['kind']=='topic' and (changed or (request.get('batch') and is_member)):
                            for kind in ('sources','editorial'):
                                d=definition('lesson.'+kind,tid,files,projections,('tools/validate_content.py','tools/verification/worker.py'),('substantive-review','exact-inputs'))
                                job=store.plan(d);review=input_review(job,request,kind)
                                if review is None:
                                    report['pending'].append({'profile':profile,'subject':tid,'checkId':d.check_id,'reason':'Current substantive input-bound '+kind+' review required','inputDigest':bs.sha256(bs.canonical(job['inputDigests']))})
                                    outcomes.append('pending')
                                else:
                                    async def reviewed(job,out,review=review):return {'assertions':{'substantive-review':True,'exact-inputs':True},'artifacts':[],'review':review}
                                    tasks.append(check(profile,d,reviewed))
                    outcomes+=await asyncio.gather(*tasks)
                    if request.get('contentChecks') is None or 'visual' in request['contentChecks']:
                        scene_tasks=[];catalog=None
                        for item in selected:
                            if item['node']['kind']!='topic' or 'data-visual-widget' not in item['path'].read_text():continue
                            if catalog is None:catalog=widgets.read_catalog(root)
                            d=widgets.lesson_definition(root,item,versions)
                            async def scene(job,out,item=item,catalog=catalog):return await widgets.run_lesson(await get_browser(),root,item,request['bases'],out,catalog)
                            scene_tasks.append(check(profile,d,scene))
                        outcomes+=await asyncio.gather(*scene_tasks)
                elif profile=='widgets':
                    catalog=widgets.read_catalog(root);models=set(request['impact'].get('models',[]));tasks=[]
                    if request.get('allWidgets') or request['impact']['broadRuntime']:models.update(catalog['models'])
                    visual_items=[]
                    for item in selected:
                        if item['node']['kind']!='topic':continue
                        declarations=[e for e in vc.parsed_article(item['path'].read_text()).root.all() if 'data-visual-widget' in e.attrs]
                        if not declarations:continue
                        visual_items.append(item)
                        for element in declarations:
                            family=catalog['families'][element.attrs['data-visual-widget']]
                            models.add(element.attrs.get('data-visual-model') or family.get('defaultModel'))
                    for model in sorted(models):
                        d=widgets.model_definition(root,catalog,model,versions)
                        async def pure(job,out,model=model):return await widgets.run_model(root,model,out)
                        tasks.append(check(profile,d,pure))
                    families={catalog['models'][model]['family'] for model in models}
                    for family in sorted(families):
                        representative=next(model for model,entry in catalog['models'].items() if entry['family']==family)
                        d=widgets.family_definition(root,catalog,family,representative,versions)
                        async def family_check(job,out,family=family,model=representative):return await widgets.run_family(await get_browser(),root,catalog,family,model,request['bases'],out)
                        tasks.append(check(profile,d,family_check))
                    for item in visual_items:
                        d=widgets.lesson_definition(root,item,versions)
                        async def scene(job,out,item=item):return await widgets.run_lesson(await get_browser(),root,item,request['bases'],out,catalog)
                        tasks.append(check(profile,d,scene))
                    outcomes+=await asyncio.gather(*tasks)
                elif profile in ('application','compatibility'):
                    from types import SimpleNamespace
                    args=SimpleNamespace(base_url=request['bases'][0],project_url=request['bases'][1],pdf_dir=None)
                    scenarios=(request.get('scenarioFilters') or {}).get(profile, app.CURRENT_SCENARIOS if profile=='application' else compat.CURRENT_SCENARIOS)
                    files=set(content.host_inputs(root));files.add('manifest.json')
                    interface_projections=[ev.Projection(n['path'],(),selector='article-controls') for n in app.representatives(root) if n['kind']=='topic']
                    files.add('specs/002-dashboard-shell/contracts/progress-backup.example.json')
                    if profile=='compatibility':files.add('assets/js/learning-state.js')
                    for scenario in scenarios:
                        scenario_files=set(files)
                        if profile=='compatibility' and scenario=='preservation':scenario_files.update(i['relative_path'] for i in items.values())
                        canonical_profile='application' if profile=='compatibility' and scenario=='backup-failures' else profile
                        canonical_scenario='persistence-failures' if profile=='compatibility' and scenario=='backup-failures' else scenario
                        d=definition(canonical_profile+'.'+canonical_scenario,canonical_scenario,scenario_files,interface_projections,('tests/dashboard/'+canonical_profile+'_checks.py','tests/dashboard/application_checks.py','tests/dashboard/check_dashboard.py','tests/dashboard/browser_support.py','tools/verification/inputs.py','tools/verification/baseline.py'),('complete-scenario',))
                        async def scenario_check(job,out,scenario=scenario,profile=profile,canonical_profile=canonical_profile,canonical_scenario=canonical_scenario):
                            if canonical_profile=='application':proof=await app.run_scenario(canonical_scenario,await get_browser(),args,root)
                            else:proof=await compat.run_scenario(scenario,None if scenario=='preservation' else await get_browser(),args,root,request['preservation'])
                            return {'assertions':{'complete-scenario':True},'artifacts':[],'details':proof}
                        outcomes.append(await check(profile,d,scenario_check))
                report['profiles'][profile]={'outcome':'fail' if 'fail' in outcomes else ('pending' if 'pending' in outcomes or 'stale' in outcomes else 'pass'),'jobs':len(outcomes)}
                bs.atomic_json(output,report)
        finally:
            if browser is not None:await browser.close()
    report['executionStatus']='complete';bs.atomic_json(output,report)
    return report


def main():
    parser=argparse.ArgumentParser();parser.add_argument('request',type=Path);args=parser.parse_args()
    request=json.loads(args.request.read_text())
    try:asyncio.run(run(request))
    except KeyboardInterrupt:raise SystemExit(130)
    except Exception as error:
        bs.atomic_json(Path(request['output']),{'executionStatus':'complete','fatal':f'{type(error).__name__}: {error}','traceback':traceback.format_exc(limit=5),'profiles':{},'failed':[{'reason':str(error)}]})
        raise

if __name__=='__main__':main()
