#!/usr/bin/env python3
"""Real-browser widget contracts; owns root/project server and all browser contexts."""
import argparse
import asyncio
import json
import sys
import subprocess
from types import SimpleNamespace
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from tools.check_topics import serve

ROOT=Path(__file__).resolve().parents[2]
PILOT='/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals'

async def exercise(page):
    root=page.locator('[data-visual-widget]').first
    await root.scroll_into_view_if_needed()
    await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='ready'")
    async def click(name):await root.get_by_role('button',name=name,exact=True).click()
    async def check(requests,origin,outcome):
        assert await root.locator('[data-count="requests"]').inner_text()==str(requests)
        assert await root.locator('[data-count="origin"]').inner_text()==str(origin)
        assert outcome in await root.locator('[data-visual-status]').inner_text()
    await click('Request data');await click('Step');await check(1,1,'miss')
    await click('Request data');await click('Step');await check(2,1,'hit')
    await click('Reset');await click('Request data');await click('Step');await click('Advance time');await click('Request data');await click('Step');await check(2,2,'expired')
    await click('Reset');await root.get_by_label('Cache available').uncheck();await click('Request data');await click('Step');await check(1,1,'unavailable')

async def integrated(page,base):
    await page.goto(base+'#'+PILOT)
    await page.locator('article.kb-topic').wait_for()
    await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='ready'",timeout=12000)
    root=page.locator('[data-visual-widget]')
    await root.scroll_into_view_if_needed()
    await page.evaluate("window.probeRoot=document.querySelector('[data-visual-widget]')")
    await exercise(page)
    state=await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')
    for _ in range(3):
        await page.locator('#theme-toggle').click()
    assert await page.evaluate("probeRoot===document.querySelector('[data-visual-widget]')")
    state=await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')
    await root.get_by_role('button',name='Reset',exact=True).click()
    await root.get_by_role('button',name='Request data',exact=True).click()
    await page.evaluate("location.hash+='?section=big-picture'")
    await page.wait_for_timeout(100)
    assert await page.evaluate("probeRoot===document.querySelector('[data-visual-widget]')")
    await root.scroll_into_view_if_needed()
    await root.get_by_role('button',name='Step',exact=True).click()
    assert await root.locator('[data-count="requests"]').inner_text()=='1'
    assert await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')==state
    module="await import(new URL('./assets/js/visual-widgets.js',document.baseURI))"
    expected_resources=await page.evaluate(f"async()=>({module}).visualDiagnostics()")
    for i in range(20):
        await page.evaluate("location.hash='#/'")
        await page.locator('.home-view').wait_for()
        assert await page.evaluate(f"async()=>Object.values(({module}).visualDiagnostics()).every(n=>n===0)")
        await page.evaluate("location.hash='#"+PILOT+"'")
        await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='ready'")
        assert await page.evaluate(f"async()=>({module}).visualDiagnostics()")==expected_resources
    actual=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')
    original=seed_state()
    for key,old in original['topics'].items():
        assert all(actual['topics'][key][field]==old[field] for field in ['status','confidence','review'])
    async with page.expect_download() as download:
        await page.locator('#export-progress').click()
    payload=json.loads(Path(await (await download.value).path()).read_text());assert payload['state']==actual
    from check_dashboard import import_payload
    await import_payload(page,payload)
    assert await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')==actual
    for route in ['/system-design','/system-design/backend-architecture/core-system-topologies/distributed-system-fundamentals']:
        await page.evaluate('(route)=>location.hash="#"+route',route)
        await page.wait_for_function('(id)=>document.querySelector("article")?.dataset.nodeId!==id',arg='1d30f8cc-a5b4-4926-878a-544d77547108')
        assert await page.evaluate(f"async()=>({module}).visualDiagnostics().sessions")==0
    await page.evaluate("location.hash='#/does-not-exist'")
    await page.locator('.error-view').wait_for()
    assert await page.evaluate(f"async()=>({module}).visualDiagnostics().sessions")==0

async def fixture_faults(page,base):
    await page.goto(base+'tests/dashboard/fixtures/visual-widgets.html')
    await page.wait_for_function('window.fixtureReady')
    result=await page.evaluate("""async()=>{
      const article=document.querySelector('article'),baseline=visuals.visualDiagnostics();
      let released=0,late=0,finished;
      LabVisuals['throws-before']={setup(){throw Error('before')},cleanup(){throw Error('cleanup')}};
      LabVisuals['throws-after']={setup(root,c){c.onDispose(()=>{released++;throw Error('dispose')});c.onDispose(()=>released++);throw Error('after')},cleanup(){throw Error('cleanup')}};
      LabVisuals['delayed-setup']={async setup(root,c){await new Promise(r=>finished=r);c.onDispose(()=>late++);if(c.isCurrent())root.dataset.resurrected='yes'},cleanup(){}};
      for(const name of ['constructor','Bad Name','unknown-widget','throws-before','throws-after'])makeRoot(name);
      const a=makeRoot(),b=makeRoot();await visuals.mountVisuals(article);await visuals.mountVisuals(article);
      a.querySelector('button').click();a.querySelectorAll('button')[1].click();
      const ids=[...article.querySelectorAll('[id]')].map(e=>e.id);
      const isolated=b.querySelector('[data-count=requests]').textContent==='0'&&new Set(ids).size===ids.length;
      const lateRoot=makeRoot('delayed-setup'),job=visuals.mountVisuals(article);
      await new Promise(r=>setTimeout(r,0));visuals.disposeVisuals(article);finished();await job;
      return {baseline,after:visuals.visualDiagnostics(),released,late,isolated,resurrected:lateRoot.dataset.resurrected||null,errors:article.querySelectorAll('[data-visual-state=error]').length};
    }""")
    assert result['released']==2 and result['late']==1 and result['isolated'] and not result['resurrected'],result
    assert result['baseline']==result['after'] and result['errors']==5,result
    generation=await page.evaluate("""async()=>{
      const article=document.createElement('article'),root=document.createElement('figure');
      root.dataset.visualWidget='generation-check';article.append(root);document.body.append(article);
      let first=true,release,cleanups=0;
      LabVisuals['generation-check']={async setup(r,c){if(first){first=false;await new Promise(done=>release=done)}if(c.isCurrent())r.dataset.generation='current'},cleanup(r){cleanups++;delete r.dataset.generation}};
      const old=visuals.mountVisuals(article);await new Promise(done=>setTimeout(done,0));visuals.disposeVisuals(article);
      await visuals.mountVisuals(article);release();await old;
      const survived=root.dataset.generation==='current'&&cleanups===1;
      visuals.disposeVisuals(article);return survived&&cleanups===2&&visuals.visualDiagnostics().instances===0;
    }""")
    assert generation,'Obsolete setup must not clean up a newer owner of the same root'

def seed_state():
    import copy
    state=json.loads((ROOT/'specs/002-dashboard-shell/contracts/progress-backup.example.json').read_text())['state']
    state['topics']['1d30f8cc-a5b4-4926-878a-544d77547108']=copy.deepcopy(next(iter(state['topics'].values())))
    state['topics']['1d30f8cc-a5b4-4926-878a-544d77547108']['confidence']={'hit-usable':{'rating':'good','ratedAt':'2026-11-17T05:59:00.000Z'}}
    return state

async def asset_failures(browser,base,pdf_dir):
    for asset in ['visual-widgets.js','visuals/cache-flow.js']:
        for delayed in [False,True]:
            context=await browser.new_context(reduced_motion='reduce')
            try:
                entered=asyncio.Event();release=asyncio.Event()
                async def intercept(route):
                    entered.set()
                    if delayed:await release.wait();await route.continue_()
                    else:await route.abort()
                await context.route('**/assets/js/'+asset,intercept)
                page=await context.new_page();await page.goto(base+'#'+PILOT,wait_until='domcontentloaded')
                await page.locator('article.kb-topic').wait_for();await entered.wait()
                assert await page.locator('[data-visual-fallback]').is_visible()
                if delayed:
                    # Print fallback while initialization is pending, then leave before it resolves.
                    await page.evaluate("dispatchEvent(new Event('beforeprint'))")
                    assert await page.locator('article details').evaluate_all('(es)=>es.every(e=>e.open)')
                    target=pdf_dir/('pending-'+asset.replace('/','-')+'.pdf')
                    await page.pdf(path=str(target),format='A4')
                    from check_dashboard import source_print_texts,normalized
                    streams=[normalized(subprocess.check_output(['pdftotext',mode,str(target),'-'],text=True)) for mode in ['-raw','-layout']]
                    for text in source_print_texts((ROOT/('topics'+PILOT+'.html')).read_text()):assert any(normalized(text) in stream for stream in streams),text[:80]
                    await page.evaluate("dispatchEvent(new Event('afterprint'));location.hash='#/'")
                    await page.locator('.home-view').wait_for();release.set();await page.wait_for_timeout(200)
                    assert await page.locator('[data-visual-widget]').count()==0
                    assert await page.evaluate("async()=>{const m=await import(new URL('./assets/js/visual-widgets.js',document.baseURI));return m.visualDiagnostics().sessions}")==0
                else:
                    await page.wait_for_function("document.querySelector('[data-visual-widget]').dataset.visualState==='error'")
                    assert await page.locator('[data-visual-fallback]').is_visible()
                    await page.locator('[data-recall-id="hit-usable"] summary').click()
                    assert await page.locator('[data-recall-id="hit-usable"]').evaluate('(e)=>e.open')
            finally:await context.close()

async def visibility_motion(page,base):
    await page.goto(base+'tests/dashboard/fixtures/visual-widgets.html');await page.wait_for_function('window.fixtureReady')
    await page.emulate_media(reduced_motion='no-preference')
    await page.evaluate("async()=>{makeRoot();await visuals.mountVisuals(document.querySelector('article'));}")
    root=page.locator('[data-visual-widget]');await root.scroll_into_view_if_needed()
    async def start():
        await root.get_by_role('button',name='Reset',exact=True).click()
        await root.get_by_role('button',name='Request data',exact=True).click()
        await root.get_by_role('button',name='Play',exact=True).click()
    async def frozen():
        await page.wait_for_timeout(100)
        old=await root.locator('[data-visual-path]').inner_text()+str(await root.locator('circle').get_attribute('cx'))+str(await root.locator('circle').get_attribute('cy'))
        await page.wait_for_timeout(1250)
        assert await root.locator('[data-visual-path]').inner_text()+str(await root.locator('circle').get_attribute('cx'))+str(await root.locator('circle').get_attribute('cy'))==old
    await start()
    await root.evaluate('(r)=>r.hidden=true');await frozen();await root.evaluate('(r)=>r.hidden=false')
    await start()
    await page.evaluate("Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'hidden'});document.dispatchEvent(new Event('visibilitychange'))")
    await frozen()
    await page.evaluate("delete document.visibilityState;document.dispatchEvent(new Event('visibilitychange'))")
    await start()
    await root.evaluate("r=>{const d=document.createElement('details');d.innerHTML='<summary>Demo disclosure</summary>';r.before(d);d.append(r)}")
    await frozen();await page.locator('details').evaluate('(d)=>d.open=true')
    await root.scroll_into_view_if_needed();await start()
    await page.evaluate("document.body.insertAdjacentHTML('beforeend','<div id=spacer style=height:2500px>Viewport probe</div>');window.scrollTo(0,document.body.scrollHeight)")
    await frozen();await root.scroll_into_view_if_needed()
    await root.get_by_role('button',name='Pause',exact=True).click()
    await page.evaluate("dispatchEvent(new Event('beforeprint'));dispatchEvent(new Event('beforeprint'))")
    await page.emulate_media(reduced_motion='reduce')
    await page.evaluate("dispatchEvent(new Event('afterprint'));dispatchEvent(new Event('afterprint'))")
    await page.emulate_media(reduced_motion='no-preference');await frozen()
    assert await root.get_by_role('button',name='Play',exact=True).get_attribute('aria-pressed')=='false'
    await root.get_by_role('button',name='Step',exact=True).click()
    assert await root.locator('[data-count="origin"]').inner_text()=='1'
    # A genuine touch context uses the same native controls.
    await page.evaluate('visuals.disposeVisuals(document.querySelector("article"))')

async def inclusive(page,base,pdf_dir):
    await page.goto(base+'#'+PILOT)
    await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='ready'")
    root=page.locator('[data-visual-widget]');await root.scroll_into_view_if_needed()
    await page.emulate_media(reduced_motion='no-preference')
    await root.get_by_role('button',name='Request data',exact=True).focus();await page.keyboard.press('Enter')
    await root.get_by_role('button',name='Play',exact=True).click()
    await page.emulate_media(reduced_motion='reduce')
    await page.wait_for_timeout(100)
    before=await root.locator('[data-count="origin"]').inner_text()
    await page.wait_for_timeout(1800)
    assert await root.locator('[data-count="origin"]').inner_text()==before
    await root.get_by_role('button',name='Step',exact=True).focus();await page.keyboard.press('Space')
    assert await root.locator('[data-count="origin"]').inner_text()=='1'
    for theme in ['light','dark']:
        await page.evaluate('(theme)=>document.documentElement.dataset.theme=theme',theme)
        await page.set_viewport_size({'width':360,'height':800});await root.scroll_into_view_if_needed()
        assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth'),theme
        for button in await root.locator('button').all():
            box=await button.bounding_box();assert box['width']>=44 and box['height']>=44,box
        await page.set_viewport_size({'width':1280,'height':900})
        await page.locator('article').evaluate("a=>{a.querySelector('details').open=true}")
        original=await page.locator('article details').evaluate_all('(es)=>es.map(e=>e.open)')
        await page.evaluate("dispatchEvent(new Event('beforeprint'));dispatchEvent(new Event('beforeprint'))")
        assert await page.locator('article details').evaluate_all('(es)=>es.every(e=>e.open)')
        target=pdf_dir/(theme+'-pilot.pdf');target.parent.mkdir(parents=True,exist_ok=True)
        await page.pdf(path=str(target),format='A4',print_background=True)
        await page.evaluate("dispatchEvent(new Event('afterprint'));dispatchEvent(new Event('afterprint'))")
        assert await page.locator('article details').evaluate_all('(es)=>es.map(e=>e.open)')==original
        text=subprocess.check_output(['pdftotext','-layout',str(target),'-'],text=True)
        from check_dashboard import source_print_texts,normalized
        source=(ROOT/('topics'+PILOT+'.html')).read_text()
        raw=subprocess.check_output(['pdftotext','-raw',str(target),'-'],text=True)
        for expected in source_print_texts(source):assert any(normalized(expected) in normalized(stream) for stream in [text,raw]),expected[:100]
        await page.screenshot(path=str(pdf_dir/(theme+'-pilot.png')),full_page=True)

async def run(args):
    """Compatibility adapter: widgets alone never launch application or PDF suites."""
    from tools.check_topics import main as verify
    arguments=['--all','--profile','widgets','--baseline-state',
               'specs/006-migrate-anchored-lessons/preservation-baseline.json',
               '--report',str(args.report)]
    profiles=['widgets']
    # Only an explicit old combined invocation opts into the other capabilities.
    if bool(args.dashboard_report)!=bool(args.dashboard_pdf_dir):
        raise ValueError('Combined legacy invocation needs both dashboard output arguments')
    if args.dashboard_report:
        profiles+=['application','compatibility','content']
        arguments+=['--pdf-dir',str(args.dashboard_pdf_dir)]
    code=await asyncio.to_thread(verify,arguments,execution_profiles=profiles)
    if args.dashboard_report:
        # One shared report/producer, including exact executed and pending profiles.
        import shutil
        destination=Path(args.dashboard_report);destination.parent.mkdir(parents=True,exist_ok=True)
        if destination.resolve()!=Path(args.report).resolve():shutil.copyfile(args.report,destination)
    return code

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--report',required=True)
    parser.add_argument('--story',choices=['US2','US3','US4'])
    parser.add_argument('--dashboard-report')
    parser.add_argument('--dashboard-pdf-dir')
    raise SystemExit(asyncio.run(run(parser.parse_args())))
