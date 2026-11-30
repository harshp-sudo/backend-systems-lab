#!/usr/bin/env python3
"""Check current topic publishing: whole-catalog static checks, scoped browser/PDF checks."""
import argparse
import asyncio
import functools
import importlib.util
import importlib.metadata
import json
import subprocess
import sys
import threading
import time
import traceback
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from types import SimpleNamespace
from urllib.parse import unquote
from urllib.request import urlopen

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from tools import validate_content as vc

ACCEPTANCE_INPUTS = ('tools/validate_content.py','tools/check_topics.py','tests/dashboard/check_dashboard.py',
    'tests/dashboard/check_visual_widgets.py','tests/dashboard/test_visual_widgets.mjs',
    'tests/dashboard/fixtures/visual-widgets.html','tests/dashboard/requirements.txt',
    'tests/content/publishing.json','.specify/memory/constitution.md','.specify/memory/anchor-system.md')

RUNTIME = ('index.html', 'app.js', 'styles.css', 'tailwind.config.cjs', '.nojekyll')


def runtime_files(root):
    return sorted(set(RUNTIME) | {str(p.relative_to(root)) for p in (root/'assets').rglob('*') if p.is_file()})


def changed_paths(root):
    """Include staged, unstaged and untracked content, even before the first commit."""
    paths = set()
    for command in [
        ['git', 'diff', '--name-only', '-z'],
        ['git', 'diff', '--cached', '--name-only', '-z'],
        ['git', 'ls-files', '--others', '--exclude-standard', '-z'],
    ]:
        result = subprocess.run(command, cwd=root, capture_output=True)
        if result.returncode:
            raise vc.ValidationError('Change discovery needs a Git checkout; use --paths or --all instead')
        paths.update(p for p in result.stdout.decode('utf-8').split('\0') if p)
    return sorted(paths)


def select_nodes(index, paths, *, all_nodes=False, research_records=None):
    """A topic selects itself and ancestor hubs; shared runtime selects the catalog."""
    runtime = any(p in RUNTIME or p.startswith('assets/') for p in paths)
    standards = any(p in ACCEPTANCE_INPUTS for p in paths)
    selected = set(index) if all_nodes or runtime or standards else set()
    explicit = set(paths)
    for route, item in index.items():
        record_suffix = '/'+item['node']['id']+'.json'
        if (item['relative_path'] in explicit or (research_records or {}).get(item['node']['id']) in explicit
                or any(p.endswith(record_suffix) for p in paths)):
            selected.add(route)
            selected.update('/'+'/'.join(n['slug'] for n in item['ancestors'][:i]) for i in range(1,len(item['ancestors'])))
    return [i for route,i in index.items() if route in selected], runtime


def apply_catalog_delta(index, selected, baseline, root):
    """Manifest-only moves, titles, new entries and hub child changes also need rendering."""
    before = vc.index_manifest(baseline,root,baseline)
    ids = {item['node']['id']:item for item in before.values()}
    routes = {item['route'] for item in selected}
    for route,item in index.items():
        old = ids.get(item['node']['id'])
        if old is None or signature(old) != signature(item):
            routes.add(route)
            routes.update('/'+'/'.join(n['slug'] for n in item['ancestors'][:i]) for i in range(1,len(item['ancestors'])))
    return [i for route,i in index.items() if route in routes]


def signature(item):
    return {'node':item['node'], 'route':item['route'], 'ancestors':[
        {k:n[k] for k in ('id','slug','title')} for n in item['ancestors'][:-1]]}


@contextmanager
def serve(root):
    """Serve the same checkout at / and /backend-lab/, owning ports and cleanup."""
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *_): pass
        def translate_path(self, path):
            if unquote(path.split('?',1)[0]).startswith('/backend-lab/'):
                path = path[len('/backend-lab'):]
            return super().translate_path(path)
    server = ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
    thread = threading.Thread(target=server.serve_forever,daemon=True);thread.start()
    base = f'http://127.0.0.1:{server.server_port}/'
    try:
        for url in (base+'manifest.json',base+'backend-lab/manifest.json'):
            with urlopen(url,timeout=5) as response:
                if response.status != 200: raise RuntimeError('Local server did not become ready')
        yield base,base+'backend-lab/'
    finally:
        server.shutdown();server.server_close();thread.join(timeout=5)


def atomic_json(path, value):
    path.parent.mkdir(parents=True,exist_ok=True)
    tmp = path.with_suffix(path.suffix+'.tmp')
    tmp.write_text(json.dumps(value,indent=2,ensure_ascii=False)+'\n');tmp.replace(path)


def fingerprint(root, item, browser):
    # No global manifest hash: an unrelated new topic does not invalidate this lesson.
    files = runtime_files(root) + list(ACCEPTANCE_INPUTS)
    config = vc.load_json(root/'tests/content/publishing.json')
    record = config.get('researchRecords',{}).get(item['node']['id'],config['researchDirectory']+'/'+item['node']['id']+'.json')
    files += [item['relative_path']]
    if item['node']['kind']=='topic': files.append(record)
    return vc.sha256(json.dumps({'contract':config['recallProfile'],'researchPresentation':config['researchPresentation'],'node':signature(item),'browser':browser,
        'files':{p:vc.sha256((root/p).read_bytes()) for p in files}},sort_keys=True).encode())


def reusable(row, key):
    if not isinstance(row,dict) or row.get('status')!='pass' or row.get('fingerprint')!=key: return False
    outputs = row.get('outputs',[])
    if (not isinstance(outputs,list) or len(outputs)!=2 or any(not isinstance(o,dict) for o in outputs)
            or {o.get('theme') for o in outputs} != {'light','dark'}): return False
    try:
        return all(Path(o['pdf']).is_file() and vc.sha256(Path(o['pdf']).read_bytes())==o['sha256'] for o in outputs)
    except (OSError,KeyError,TypeError): return False


def load_browser_checks():
    path = Path(__file__).resolve().parents[1]/'tests/dashboard/check_dashboard.py'
    spec = importlib.util.spec_from_file_location('dashboard_checks',path)
    module = importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    return module


async def render_node(browser, checks, item, bases, inventory):
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'tests/dashboard'))
    from content_checks import render_node as scoped_render
    return await scoped_render(browser, checks, item, bases, inventory)


async def bounded_checks(items, worker, limit):
    """Bound page memory; cancel unfinished siblings when one required check fails."""
    gate=asyncio.Semaphore(limit)
    async def one(item):
        async with gate:return await worker(item)
    tasks=[asyncio.create_task(one(item)) for item in items]
    try:return await asyncio.gather(*tasks)
    except BaseException:
        for task in tasks:task.cancel()
        await asyncio.gather(*tasks,return_exceptions=True)
        raise


async def browser_run(args, root, selected, report, previous):
    checks=load_browser_checks()
    from playwright.async_api import async_playwright
    version=importlib.metadata.version('playwright')
    report['playwright']=version
    report['jobs']=args.jobs
    if 'playwright=='+version not in (root/'tests/dashboard/requirements.txt').read_text().splitlines():
        raise vc.ValidationError('Install the pinned Playwright version from tests/dashboard/requirements.txt')
    inventory=checks.current_inventory(root)
    with serve(root) as bases:
        async with async_playwright() as playwright:
            browser=await playwright.chromium.launch(headless=True,args=['--no-sandbox'])
            try:
                report['browser']=browser.version
                async def verify_item(item):
                    key=fingerprint(root,item,{'chromium':browser.version,'playwright':version})
                    old=next((r for r in previous.get('nodes',[]) if r.get('nodeId')==item['node']['id']),{})
                    if not args.no_cache and reusable(old,key):
                        row={**old,'reused':True};report['nodes'].append(row)
                        print('Reused:',item['relative_path'],flush=True)
                    else:
                        started=time.monotonic()
                        row={'nodeId':item['node']['id'],'path':item['relative_path'],'fingerprint':key,'status':'pending','phase':'browser','reused':False}
                        report['nodes'].append(row)
                        atomic_json(args.report,report)
                        row['browserCases']=await render_node(browser,checks,item,bases,inventory)
                        row['phase']='print'
                        atomic_json(args.report,report)
                        pdfs=await checks.print_articles(browser,SimpleNamespace(base_url=bases[0],pdf_dir=args.pdf_dir,node_ids={item['node']['id']},inventory=inventory),root)
                        row['outputs']=[{**entry,'sha256':vc.sha256(Path(entry['pdf']).read_bytes())} for entry in pdfs['checks']]
                        row['status']='pass'
                        row['phase']='complete'
                        row['seconds']=round(time.monotonic()-started,2)
                        print('Verified:',item['relative_path'],flush=True)
                    atomic_json(args.report,report)
                await bounded_checks(selected,verify_item,args.jobs)
            finally:
                await browser.close()


def parse_args(argv=None):
    from urllib.parse import urlsplit
    import ipaddress
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo-root',type=Path,default=Path('.'))
    selection=parser.add_mutually_exclusive_group()
    selection.add_argument('--paths',nargs='+')
    selection.add_argument('--changed',action='store_true')
    selection.add_argument('--all',action='store_true')
    selection.add_argument('--batch')
    parser.add_argument('--capture-baseline',type=Path)
    parser.add_argument('--baseline-state',type=Path)
    parser.add_argument('--baseline',type=Path)
    parser.add_argument('--rollout',type=Path)
    parser.add_argument('--profile',choices=['intrinsic','content','widgets','application','compatibility','release'])
    parser.add_argument('--release-target',choices=['platform','batch','rollout'])
    parser.add_argument('--impact-only',action='store_true')
    parser.add_argument('--evidence-dir',type=Path)
    parser.add_argument('--report',type=Path,default=Path('.cache/topic-checks/report.json'))
    parser.add_argument('--pdf-dir',type=Path)
    parser.add_argument('--jobs',type=int,choices=[1,2])
    parser.add_argument('--no-cache',action='store_true')
    parser.add_argument('--preview-url')
    parser.add_argument('--static-only',action='store_true')
    args=parser.parse_args(argv)
    if args.capture_baseline:
        incompatible=(args.paths,args.changed,args.all,args.batch,args.baseline_state,args.baseline,args.rollout,args.profile,
                      args.release_target,args.impact_only,args.static_only,args.preview_url,args.no_cache,args.pdf_dir,args.jobs,args.evidence_dir)
        if any(incompatible):parser.error('--capture-baseline is standalone; only --repo-root and --report may accompany it')
    elif not any((args.paths,args.changed,args.all,args.batch)):
        parser.error('Choose --paths, --changed, --all or --batch')
    if args.batch and not args.rollout:parser.error('--batch requires --rollout')
    args.profile=args.profile or 'content'
    if args.release_target and args.profile!='release':parser.error('--release-target requires --profile release')
    if args.profile=='release':
        args.release_target=args.release_target or ('batch' if args.batch else 'rollout')
        if args.release_target=='batch' and not args.batch:parser.error('Batch release requires --batch')
        if args.release_target=='rollout' and not args.all:parser.error('Rollout release requires --all')
        if args.release_target=='platform' and not args.all:parser.error('Platform readiness requires --all')
        if not args.rollout:parser.error('Release requires --rollout')
    if args.preview_url:
        parsed=urlsplit(args.preview_url)
        try:loopback=parsed.hostname=='localhost' or ipaddress.ip_address(parsed.hostname or '').is_loopback
        except ValueError:loopback=False
        if parsed.scheme!='http' or not loopback or parsed.username or parsed.password:parser.error('--preview-url must be loopback HTTP without credentials')
    args.jobs=args.jobs or 2
    args.evidence_dir=args.evidence_dir or Path('.cache/topic-checks/v2')
    args.pdf_dir=args.pdf_dir or Path('.cache/topic-checks/pdfs')
    return args


def result_exit(report):
    if report.get('executionStatus')=='interrupted':return 130
    if report.get('scopeResult')=='fail' or report.get('acceptanceResult')=='fail':return 1
    if report.get('scopeResult')=='pass' and report.get('acceptanceResult')=='pass':return 0
    return 2


def execute_profile(profile,context,runners):
    required=set(context['requiredProfiles'])-{'intrinsic'}
    allowed=set(context.get('executionProfiles') or ()) if context.get('executionProfiles') is not None else (required if profile=='release' else ({profile} & required if profile!='intrinsic' else set()))
    # Explicit focus also checks a requested capability even if the diff has no subjects;
    # the runner must declare empty/pending coverage honestly rather than launch another suite.
    if profile not in ('release','intrinsic'):allowed.add(profile)
    outcomes={}
    for name in ('content','widgets','application','compatibility'):
        if name not in allowed:continue
        if name not in runners:
            outcomes[name]={'outcome':'pending','reason':'Capability is not implemented','jobs':[]}
        else:outcomes[name]=runners[name](context)
    pending=(required-set(outcomes)) | {k for k,v in outcomes.items() if v.get('outcome')=='pending'}
    failed=any(v.get('outcome')=='fail' for v in outcomes.values())
    return {'scopeResult':'fail' if failed else ('pending' if any(v.get('outcome')=='pending' for v in outcomes.values()) else 'pass'),
            'acceptanceResult':'pending','pendingProfiles':sorted(pending),'profiles':outcomes}


def main(argv=None, *, external_bases=None, execution_profiles=None, scenario_filters=None, content_checks=None):
    from tools.verification import baseline as bs,impact
    args=parse_args(argv);root=args.repo_root.resolve();args.report=args.report.resolve()
    args.evidence_dir=args.evidence_dir.resolve();args.pdf_dir=args.pdf_dir.resolve()
    started=time.monotonic();context=None
    report={'executionStatus':'running','result':'pending','scopeResult':'pending','acceptanceResult':'pending','featureResult':'pending',
            'profile':args.profile,'releaseTarget':args.release_target,'nodes':[],'selected':[],'required':[],'executed':[],'reused':[],'failed':[],'pending':[],'stale':[],'diagnostic':args.no_cache}
    atomic_json(args.report,report)
    try:
        if args.capture_baseline:
            snapshot=bs.capture(root,args.capture_baseline.resolve())
            report.update(executionStatus='complete',scopeResult='pass',result='captured',snapshotId=snapshot['id'],snapshot=str(args.capture_baseline.resolve()),capabilities=[])
            report['captureOnly']=True
        else:
            config=vc.load_json(root/'tests/content/publishing.json')
            old_manifest=vc.load_json(args.baseline.resolve()) if args.baseline else None
            report['intrinsic']=vc.validate(root,config,old_manifest)
            if report['intrinsic']['result']!='pass':raise vc.ValidationError('Whole-catalog intrinsic checks failed; see report')
            rollout=None;preservation=None;accepted=None
            if args.rollout:
                rollout=vc.load_json(args.rollout.resolve())
                if not args.baseline_state and not rollout.get('currentCheckpoint'):
                    raise bs.BaselineError('No accepted checkpoint; supply --baseline-state to validate the captured starting context')
                rollout,preservation,accepted=bs.load_rollout(root,args.rollout.resolve())
            if args.baseline_state:
                snapshot=bs.load_snapshot(root,args.baseline_state.resolve())
            elif accepted:
                snapshot=accepted
            else:
                # Compatibility mode has no accepted runtime starting point. Capture current
                # relevant bytes honestly; Git changes/explicit paths still drive scope below.
                snapshot=bs.build_snapshot(root)
                report['baselineStatus']='capture-only current bytes; no validated runtime checkpoint'
                if old_manifest:
                    old_index=vc.index_manifest(old_manifest,root,old_manifest)
                    snapshot['catalog']={i['node']['id']:{'id':i['node']['id'],'kind':i['node']['kind'],'title':i['node']['title'],'path':i['relative_path'],'route':i['route'],'context':[{'id':n['id'],'title':n['title'],'slug':n['slug']} for n in i['ancestors']]} for i in old_index.values()}
            paths=changed_paths(root) if args.changed else (args.paths or [])
            if not args.baseline_state and not accepted:
                try:paths=sorted(set(paths)|set(changed_paths(root)))
                except vc.ValidationError:
                    if args.changed:raise
            selected=impact.plan(root,snapshot,paths=paths,all_nodes=args.all,batch=args.batch,rollout=rollout)
            report.update(impact=selected,selected=selected['paths'],broaderApplicationRegressionRequired=selected['broadRuntime'],historyStatus='pass' if old_manifest or preservation or args.baseline_state else 'pending: no original identity snapshot')
            context={'root':root,'args':args,'report':report,'impact':selected,'requiredProfiles':selected['requiredProfiles'],
                     'snapshot':snapshot,'preservation':preservation or snapshot,'rollout':rollout,'accepted':accepted,
                     'rolloutDigest':bs.sha256(args.rollout.read_bytes()) if args.rollout else None,'externalBases':external_bases,'executionProfiles':execution_profiles,'scenarioFilters':scenario_filters,'contentChecks':content_checks}
            if args.static_only or args.impact_only:
                report.update(executionStatus='complete',scopeResult='pass',result='pending',reason='Intrinsic/impact scope passed; unexecuted acceptance remains pending')
                report['pending']=selected['requiredProfiles']
            else:
                from tools.verification import runner
                execution=execute_profile(args.profile,context,runner.make_runners(context))
                report.update(execution);report['executionStatus']='complete'
                if args.profile=='release':runner.finalize_release(context)
                report['result']='fail' if report['scopeResult']=='fail' else ('pass' if report['acceptanceResult']=='pass' else 'pending')
    except KeyboardInterrupt:
        report.update(executionStatus='interrupted',scopeResult='pending',result='pending',reason='Interrupted; incomplete work remains pending')
    except Exception as error:
        report.update(executionStatus='complete',scopeResult='fail',result='fail',reason=f'{type(error).__name__}: {error}',traceback=traceback.format_exc(limit=5))
        print(report['reason'],file=sys.stderr)
    finally:
        if context and context.get('close'):
            report['cleanup']=context['close']()
            if report['cleanup'].get('outcome')!='pass':report.update(scopeResult='fail',result='fail')
        report['seconds']=round(time.monotonic()-started,3);atomic_json(args.report,report)
    print(f"{report['result']}: {args.report}")
    if report.get('captureOnly') and report['scopeResult']=='pass':return 0
    if args.static_only and report.get('intrinsic',{}).get('result')=='pass' and report['scopeResult']=='pass':return 0
    return result_exit(report)


if __name__=='__main__':raise SystemExit(main())
