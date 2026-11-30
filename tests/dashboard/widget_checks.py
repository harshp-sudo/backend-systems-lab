"""Focused graphic/model/access/lifecycle acceptance. No PDF or state-migration suite."""
import asyncio
import json
from pathlib import Path
import subprocess

from tools import validate_content as vc
from tools.visual_contract import validate_catalog
from tools.verification import baseline as bs, evidence as ev
from tools.verification.dependencies import dependency_closure
from tools.verification.inputs import host_inputs, subject_inputs

FIXTURE = 'tests/dashboard/fixtures/visual-families.html'
CHECKERS = ('tests/dashboard/widget_checks.py','tests/dashboard/visual-case-runner.mjs',
            'tests/dashboard/test_visual_widgets.mjs','tools/visual_contract.py')
MODEL_ASSERTIONS = ('normal-edge-reset','independent-metrics','deterministic','immutable-inputs','no-external-effects')
FAMILY_ASSERTIONS = ('real-graphic','model-label-values','two-instances','manual-keyboard-touch',
                     'themes-mobile','reduced-hidden-print','setup-failure','asset-failure',
                     'stale-generation','twenty-cycles-both-bases','no-learning-writes')
LESSON_ASSERTIONS = ('served-identity','real-graphic','meaningful-action','correct-results',
                     'edge-reset','keyboard-touch-themes-mobile','degraded-fallback','no-learning-writes')
PILOT='/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals'


async def pending_section_probe(browser,base):
    """A section jump must keep both the mounted widget and pending real Mermaid work."""
    context=await browser.new_context(reduced_motion='reduce')
    entered=asyncio.Event();release=asyncio.Event();finished=[]
    async def delayed(route):
        entered.set();await release.wait();await route.continue_()
    try:
        await context.route('https://cdn.jsdelivr.net/npm/mermaid@12.3.0/dist/mermaid.esm.min.mjs*',delayed)
        page=await context.new_page()
        page.on('requestfinished',lambda request:finished.append(request.url) if '/mermaid.esm.min.mjs' in request.url else None)
        await page.goto(base+'#'+PILOT,wait_until='domcontentloaded')
        await asyncio.wait_for(entered.wait(),8)
        await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='ready'")
        await page.evaluate("window.pendingArticle=document.querySelector('article');window.pendingRoot=document.querySelector('[data-visual-widget]');location.hash+='?section=big-picture'")
        await page.wait_for_timeout(100);release.set()
        try:await page.wait_for_function("document.querySelector('article')?.dataset.enhancement==='complete'",timeout=10000)
        except Exception as error:
            state=await page.evaluate("({enhancement:document.querySelector('article')?.dataset.enhancement,diagrams:document.querySelectorAll('pre.mermaid svg').length,sameArticle:pendingArticle===document.querySelector('article'),visual:pendingRoot.dataset.visualState})")
            raise AssertionError({'error':str(error),'state':state,'libraryFinished':finished}) from error
        proof=await page.evaluate("({sameArticle:pendingArticle===document.querySelector('article'),sameRoot:pendingRoot===document.querySelector('[data-visual-widget]'),diagrams:document.querySelectorAll('pre.mermaid svg').length,visual:pendingRoot.dataset.visualState})")
        assert proof['sameArticle'] and proof['sameRoot'] and proof['diagrams']>0 and proof['visual']=='ready',proof
        return proof
    finally:release.set();await context.close()


async def enhancement_retry_probe(browser,base):
    context=await browser.new_context(reduced_motion='reduce')
    pattern='https://cdn.jsdelivr.net/npm/mermaid@12.3.0/dist/mermaid.esm.min.mjs*'
    try:
        await context.route(pattern,lambda route:route.abort())
        page=await context.new_page();await page.goto(base+'#'+PILOT,wait_until='domcontentloaded')
        await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='ready'")
        retry=page.get_by_role('button',name='Retry diagrams and code',exact=True);await retry.wait_for()
        visual=page.locator('[data-visual-widget]');await visual.get_by_role('button',name='Request data',exact=True).click()
        await page.evaluate("window.retryRoot=document.querySelector('[data-visual-widget]')")
        await page.locator('#theme-toggle').click()
        await context.unroute(pattern);await retry.click()
        await page.wait_for_function("document.querySelector('article')?.dataset.enhancement==='complete'",timeout=12000)
        assert await page.evaluate("retryRoot===document.querySelector('[data-visual-widget]')")
        await visual.get_by_role('button',name='Step',exact=True).click()
        assert await visual.locator('[data-count="requests"]').inner_text()=='1'
        assert await visual.locator('[data-count="origin"]').inner_text()=='1'
        return {'themeRetryPreservedInstance':True,'pendingRequestCompletedOnce':True,'actualMermaid':await page.locator('pre.mermaid svg').count()}
    finally:await context.close()


def read_catalog(root):
    path=Path(root)/'assets/visuals/catalog.json'
    if not path.is_file():
        raise ValueError('Shared visual catalog is not implemented')
    return validate_catalog(vc.load_json(path),root)


def _inputs(root,catalog,family,model):
    files=set(host_inputs(root));files.add('assets/visuals/catalog.schema.json')
    for descriptor in [catalog['families'][family],catalog['models'][model]]:
        closure,unknown=dependency_closure(root,descriptor)
        if unknown:raise ValueError('; '.join(unknown))
        files.update(closure)
    files.add(catalog['models'][model]['acceptanceCase'])
    projections=tuple(ev.Projection('assets/visuals/catalog.json',keys) for keys in
                      [('schemaVersion',),('contractVersion',),('families',family),('models',model)])
    return files,projections


def model_definition(root,catalog,model_id,versions):
    descriptor=catalog['models'][model_id]
    closure,unknown=dependency_closure(root,descriptor)
    if unknown:raise ValueError('; '.join(unknown))
    pure_files=set(closure)|{descriptor['acceptanceCase'],'assets/js/visuals/cache-flow.js',
        'assets/js/visuals/shared/config.js','assets/visuals/catalog.schema.json'}
    projections=tuple(ev.Projection('assets/visuals/catalog.json',key) for key in
                      [('schemaVersion',),('contractVersion',),('models',model_id)])
    return ev.Definition('visual.model','1',model_id,tuple(sorted(pure_files)),CHECKERS,projections,
                         versions={'node':versions['node']},assertions=MODEL_ASSERTIONS,
                         artifacts=(ev.Artifact('vectors','application/json','independent model outcomes',('all-vectors',)),))


async def run_model(root,model_id,out):
    command=['node','--experimental-default-type=module','tests/dashboard/test_visual_widgets.mjs','--model',model_id]
    result=await asyncio.to_thread(subprocess.run,command,cwd=root,capture_output=True,text=True,timeout=30)
    assert result.returncode==0,result.stdout[-2000:]+result.stderr[-3000:]
    target=out/'vectors.json';bs.atomic_json(target,{'command':command,'stdout':result.stdout})
    return {'assertions':dict.fromkeys(MODEL_ASSERTIONS,True),'artifacts':[
        {'name':'vectors','path':str(target),'type':'application/json','purpose':'independent model outcomes','assertions':{'all-vectors':True}}]}


def family_definition(root,catalog,family_id,model_id,versions):
    files,projections=_inputs(root,catalog,family_id,model_id);files.add(FIXTURE)
    files.update(('assets/js/visuals/shared/controls.js','assets/js/visuals/shared/scene.js'))
    return ev.Definition('visual.contract','1',family_id,tuple(sorted(files)),CHECKERS,projections,
        dimensions={'bases':['/','/backend-lab/'],'cycles':20,'widths':[1440,360],'themes':['light','dark']},
        versions=versions,assertions=FAMILY_ASSERTIONS,
        artifacts=(ev.Artifact('report','application/json','family lifecycle and scene evidence',('all-family-assertions',)),))


def lesson_definition(root,item,versions):
    files,projections=subject_inputs(root,item)
    catalog=read_catalog(root);files=set(files)
    for element in vc.parsed_article(item['path'].read_text()).root.all():
        if 'data-visual-widget' not in element.attrs:continue
        family=catalog['families'][element.attrs['data-visual-widget']]
        model=element.attrs.get('data-visual-model') or family.get('defaultModel')
        files.add(catalog['models'][model]['acceptanceCase'])
    return ev.Definition('lesson.visual','1',item['node']['id'],tuple(sorted(files)),CHECKERS,projections,
        dimensions={'bases':['/','/backend-lab/'],'widths':[1440,360],'themes':['light','dark'],'motion':'manual'},
        versions=versions,assertions=LESSON_ASSERTIONS,artifacts=(
            ev.Artifact('before','image/png','actual lesson graphic before action',('visible-geometry',)),
            ev.Artifact('after','image/png','actual lesson graphic after action',('visible-geometry','correct-change')),
            ev.Artifact('report','application/json','lesson inputs actions results and previews',('all-lesson-assertions',))))


async def geometry(root):
    """A successful mount or fallback table cannot satisfy this assertion."""
    value=await root.locator('[data-visual-graphic]').evaluate('''mount=>{
      const svg=mount.querySelector('svg');if(!svg)return null;
      const box=svg.getBoundingClientRect(),shapes=[...svg.querySelectorAll('rect,path,line,circle,polygon')]
        .filter(el=>{try{const b=el.getBBox();return b.width>0||b.height>0}catch{return false}});
      const labels=[...svg.querySelectorAll('text')].filter(el=>el.textContent.trim());
      const visible=svg.cloneNode(true);visible.querySelectorAll('title,desc').forEach(el=>el.remove());
      visible.removeAttribute('aria-labelledby');
      return {width:box.width,height:box.height,shapes:shapes.length,labels:labels.map(el=>el.textContent),
        readable:labels.every(el=>parseFloat(getComputedStyle(el).fontSize)>=12),signature:visible.outerHTML};
    }''')
    assert value and value['width']>100 and value['height']>60 and value['shapes']>=2,value
    assert len(value['labels'])>=2 and value['readable'],value
    return value


async def expect_metrics(root,expected):
    for key,value in expected.items():
        actual=await root.locator('[data-metric="'+key+'"]').inner_text()
        wanted='null' if value is None else str(value).lower() if isinstance(value,bool) else str(value)
        assert actual==wanted,(key,actual,wanted)


async def ready(root):
    await root.wait_for(state='visible')
    await root.page.wait_for_function('(root)=>root.dataset.visualState==="ready"',arg=await root.element_handle())


async def vectors(page,base,descriptor):
    result=await page.evaluate('''async url=>{
      const module=await import(url);return module.cases;
    }''',base+descriptor['acceptanceCase'])
    assert isinstance(result,list) and len(result)>=3,'Missing independent normal/edge/reset vectors'
    return result


async def mount_fixture(page,family,model,config):
    await page.evaluate('''async declaration=>{
      makeVisualRoot(declaration);await visuals.mountVisuals(document.querySelector('article'));
    }''',{'family':family,'model':model,'config':config})
    roots=page.locator('[data-visual-widget]')
    root=roots.nth(await roots.count()-1);await ready(root);await root.scroll_into_view_if_needed()
    return root


async def exercise_vector(root,vector,*,keyboard=False,touch=False,screens=None):
    await expect_metrics(root,vector['initial']);before=await geometry(root);changes=[]
    if screens:await root.locator('[data-visual-graphic]').screenshot(path=str(screens/'before.png'))
    assert any(step.get('sceneIncludes') for step in vector['steps']),'Independent visible scene expectations are required'
    for index,step in enumerate(vector['steps']):
        button=root.locator('[data-visual-action="'+step['action']+'"]')
        if keyboard:
            await button.focus();await button.press('Enter')
        elif touch:await button.tap()
        else:await button.click()
        await expect_metrics(root,step['expect']);after=await geometry(root)
        for expected in step.get('sceneIncludes',[]):
            assert expected in ' '.join(after['labels']),(expected,after['labels'])
        if step.get('resultIncludes'):assert step['resultIncludes'] in await root.locator('[data-visual-status]').inner_text()
        changes.append(after['signature']!=before['signature']);before=after
        if screens and index==0:await root.locator('[data-visual-graphic]').screenshot(path=str(screens/'after.png'))
    if vector.get('requiresGraphicChange',True):assert any(changes),'Actions must change the actual graphic'
    await root.get_by_role('button',name='Reset',exact=True).click();await expect_metrics(root,vector['initial'])
    return {'name':vector['name'],'steps':len(vector['steps']),'graphicChanges':sum(changes),'reset':True}


async def legacy_scene(root,*,keyboard=False,touch=False,screens=None):
    async def click(label):
        button=root.get_by_role('button',name=label,exact=True)
        if keyboard:await button.focus();await button.press('Enter')
        elif touch:await button.tap()
        else:await button.click()
    async def result(requests,origin,outcome):
        actual={'requests':int(await root.locator('[data-count="requests"]').inner_text()),
                'origin':int(await root.locator('[data-count="origin"]').inner_text()),
                'outcome':await root.get_attribute('data-cache-outcome')}
        assert actual==dict(requests=requests,origin=origin,outcome=outcome),actual
        return actual
    await click('Reset');before=await geometry(root)
    if screens:await root.locator('[data-visual-graphic]').screenshot(path=str(screens/'before.png'))
    await click('Request data');after=await geometry(root)
    assert before['signature']!=after['signature'],'Request did not move the actual cache graphic'
    if screens:await root.locator('[data-visual-graphic]').screenshot(path=str(screens/'after.png'))
    await click('Step');rows=[await result(1,1,'cold miss')]
    await click('Request data');await click('Step');rows.append(await result(2,1,'usable hit'))
    await click('Advance time');await click('Request data');await click('Step');rows.append(await result(3,2,'expired miss'))
    await root.get_by_label('Cache available').uncheck();await click('Request data');await click('Step');rows.append(await result(4,3,'cache unavailable'))
    await click('Reset');await result(0,0,'Ready')
    return {'actions':'Request data → Step → repeat → Advance time → request → disable cache → request → Reset',
            'states':rows,'screenshotAfter':'Request data in flight, before Step','reset':True}


async def run_lesson(browser,root,item,bases,out,catalog):
    source=vc.parsed_article(item['path'].read_text()).root
    declarations=[e for e in source.all() if 'data-visual-widget' in e.attrs]
    assert declarations,'No authored visual'
    rows=[];captured=False
    for base in bases:
        for width,theme in [(1440,'light'),(1440,'dark'),(360,'light'),(360,'dark')]:
            context=await browser.new_context(viewport={'width':width,'height':950},has_touch=width==360,is_mobile=width==360,reduced_motion='reduce')
            try:
                page=await context.new_page();errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
                url=base+'#'+item['route'];await page.goto(url,wait_until='domcontentloaded')
                await page.locator('article.kb-topic').wait_for()
                assert await page.locator('article.kb-topic').get_attribute('data-node-id')==item['node']['id']
                await page.evaluate('(theme)=>document.documentElement.dataset.theme=theme',theme)
                before=await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')
                for index,declaration in enumerate(declarations):
                    visual=page.locator('[data-visual-widget]').nth(index);await ready(visual);await visual.scroll_into_view_if_needed()
                    family=declaration.attrs['data-visual-widget'];entry=catalog['families'][family]
                    model_id=declaration.attrs.get('data-visual-model') or entry.get('defaultModel')
                    descriptor=catalog['models'][model_id];screens=out if not captured else None
                    if descriptor.get('legacy'):
                        proof=await legacy_scene(visual,keyboard=width==1440,touch=width==360,screens=screens)
                    else:
                        config=json.loads(declaration.attrs.get('data-visual-config','{}'))
                        matching=[v for v in await vectors(page,base,descriptor) if v['config']==config]
                        assert len(matching)>=2,'Lesson needs its own compatible normal and edge vectors'
                        proof=[]
                        for number,vector in enumerate(matching):
                            proof.append(await exercise_vector(visual,vector,keyboard=width==1440,touch=width==360,screens=screens if number==0 else None))
                    captured=True
                    rows.append({'url':url,'family':family,'model':model_id,'width':width,'theme':theme,'proof':proof})
                assert await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')==before,'Visual changed learner progress'
                assert not errors,errors
            finally:await context.close()
    # Test failure in the real lesson, not solely in a standalone fixture.
    for declaration in declarations:
        family=declaration.attrs['data-visual-widget'];model=declaration.attrs.get('data-visual-model') or catalog['families'][family].get('defaultModel')
        context=await browser.new_context(reduced_motion='reduce')
        try:
            await context.route('**/'+catalog['models'][model]['module'],lambda route:route.abort())
            page=await context.new_page();await page.goto(bases[0]+'#'+item['route'],wait_until='domcontentloaded')
            visual=page.locator('[data-visual-widget]').filter(has=page.locator('[data-visual-fallback]')).first
            await page.wait_for_function("document.querySelector('[data-visual-widget]')?.dataset.visualState==='error'",timeout=12000)
            assert await visual.locator('[data-visual-fallback]').is_visible()
            assert await visual.locator('[data-visual-controls]').is_hidden()
            rows.append({'degraded':model,'authoredFallback':True,'disabledControls':True})
        finally:await context.close()
    target=out/'lesson-visual.json';bs.atomic_json(target,rows)
    return {'assertions':dict.fromkeys(LESSON_ASSERTIONS,True),'artifacts':[
        {'name':name,'path':str(out/(name+'.png')),'type':'image/png',
         'purpose':'actual lesson graphic '+('before' if name=='before' else 'after')+' action',
         'assertions':{'visible-geometry':True,**({'correct-change':True} if name=='after' else {})}} for name in ('before','after')]+[
        {'name':'report','path':str(target),'type':'application/json','purpose':'lesson inputs actions results and previews','assertions':{'all-lesson-assertions':True}}]}


async def lifecycle(page,family,model,config):
    await page.evaluate('visuals.disposeVisuals(document.querySelector("article"));document.querySelector("#roots").replaceChildren()')
    empty=await page.evaluate('visuals.visualDiagnostics()');assert all(n==0 for n in empty.values()),empty
    async def owned_resources():
        return await page.evaluate('''async()=>{
          const controls=await import(new URL('../../../assets/js/visuals/shared/controls.js',location.href));
          const scene=await import(new URL('../../../assets/js/visuals/shared/scene.js',location.href));
          return {...controls.controlsDiagnostics(),...scene.sceneDiagnostics(),scheduledFrames:fixtureFrames()};
        }''')
    assert all(n==0 for n in (await owned_resources()).values())
    steady=None
    for _ in range(20):
        a=await mount_fixture(page,family,model,config);b=await mount_fixture(page,family,model,config)
        assert await page.locator('[data-visual-widget]').count()==2
        second=await b.locator('[data-visual-status]').inner_text()
        await a.get_by_role('button').first.click()
        assert await b.locator('[data-visual-status]').inner_text()==second,'Instances share state'
        current=await page.evaluate('visuals.visualDiagnostics()')
        if steady is None:steady=current
        assert current==steady,(current,steady)
        await page.evaluate('visuals.disposeVisuals(document.querySelector("article"));document.querySelector("#roots").replaceChildren()')
        assert await page.evaluate('visuals.visualDiagnostics()')==empty
        resources=await owned_resources();assert all(n==0 for n in resources.values()),resources
    return {'cycles':20,'instancesPerCycle':2,'remaining':empty}


async def setup_faults(page,family,model,config):
    result=await page.evaluate('''async ({family,model,config})=>{
      const article=document.querySelector('article'),real=LabVisuals[family];let released=0;
      LabVisuals[family]={setup(r,c){c.onDispose(()=>{released++;throw Error('fixture disposer')});c.onDispose(()=>released++);throw Error('fixture setup')},cleanup(){throw Error('fixture cleanup')}};
      const root=makeVisualRoot({family,model,config});await visuals.mountVisuals(article);
      const failed=root.dataset.visualState==='error'&&root.querySelector('[data-visual-controls]').hidden;
      visuals.disposeVisuals(article);root.remove();let first=true,release,cleanups=0;
      LabVisuals[family]={async setup(r,c){if(first){first=false;await new Promise(done=>release=done)}if(c.isCurrent())r.dataset.generation='current'},cleanup(r){cleanups++;delete r.dataset.generation}};
      const reused=makeVisualRoot({family,model,config}),old=visuals.mountVisuals(article);
      for(let i=0;i<100&&!release;i++)await new Promise(done=>setTimeout(done,5));
      if(!release)throw Error('Delayed setup did not begin');
      visuals.disposeVisuals(article);await visuals.mountVisuals(article);release();await old;
      const generation=reused.dataset.generation==='current'&&cleanups===1;
      visuals.disposeVisuals(article);reused.remove();LabVisuals[family]=real;
      return {failed,released,generation,cleanups,diagnostics:visuals.visualDiagnostics()};
    }''',{'family':family,'model':model,'config':config})
    assert result['failed'] and result['released']==2 and result['generation'] and result['cleanups']==2,result
    assert all(v==0 for v in result['diagnostics'].values()),result
    return result


async def asset_failure(browser,base,descriptor,family,model,config):
    for asset in [descriptor['module'],'assets/visuals/catalog.json']:
        context=await browser.new_context(reduced_motion='reduce')
        try:
            await context.route('**/'+asset,lambda route:route.abort())
            page=await context.new_page();await page.goto(base+FIXTURE);await page.wait_for_function('window.fixtureReady')
            await page.evaluate('''async d=>{makeVisualRoot(d);await visuals.mountVisuals(document.querySelector('article'))}''',{'family':family,'model':model,'config':config})
            root=page.locator('[data-visual-widget]')
            assert await root.get_attribute('data-visual-state')=='error'
            assert await root.locator('[data-visual-fallback]').is_visible()
            assert await root.locator('[data-visual-controls]').is_hidden()
        finally:await context.close()


async def motion_print(page,root):
    await page.emulate_media(reduced_motion='reduce')
    await root.get_by_role('button',name='Reset',exact=True).click()
    assert await root.get_by_role('button',name='Play',exact=True).is_disabled()
    await root.get_by_role('button',name='Step',exact=True).click()
    before=await root.locator('[data-visual-status]').inner_text()
    for _ in range(2):await page.evaluate('dispatchEvent(new Event("beforeprint"))')
    await page.emulate_media(media='print')
    assert await root.locator('[data-visual-controls]').is_hidden()
    assert await root.locator('[data-visual-fallback]').is_visible()
    await page.emulate_media(media='screen')
    for _ in range(2):await page.evaluate('dispatchEvent(new Event("afterprint"))')
    assert await root.locator('[data-visual-status]').inner_text()==before
    await page.emulate_media(reduced_motion='no-preference')
    async def unchanged():
        await page.wait_for_timeout(75);state=await root.get_attribute('data-visual-step')
        await page.wait_for_timeout(850)
        assert await root.get_attribute('data-visual-step')==state,'Hidden visual advanced'
    async def start():
        await root.get_by_role('button',name='Reset',exact=True).click()
        await root.get_by_role('button',name='Play',exact=True).click()
    await start();await root.evaluate('(r)=>r.hidden=true');await unchanged();await root.evaluate('(r)=>r.hidden=false')
    await root.scroll_into_view_if_needed();await start()
    await page.evaluate("Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'hidden'});document.dispatchEvent(new Event('visibilitychange'))")
    await unchanged();await page.evaluate("delete document.visibilityState;document.dispatchEvent(new Event('visibilitychange'))")
    await start();await root.evaluate("r=>{const d=document.createElement('details');const s=document.createElement('summary');s.textContent='Motion disclosure';d.append(s);r.before(d);d.append(r)}")
    await unchanged();await root.evaluate('(r)=>r.parentElement.open=true');await root.scroll_into_view_if_needed()
    await start();await page.evaluate("const s=document.createElement('div');s.style.height='2400px';document.body.append(s);scrollTo(0,document.body.scrollHeight)")
    await unchanged();await root.scroll_into_view_if_needed()
    await root.get_by_role('button',name='Pause',exact=True).click()
    await page.emulate_media(reduced_motion='reduce');await page.emulate_media(reduced_motion='no-preference')
    assert await root.get_by_role('button',name='Play',exact=True).get_attribute('aria-pressed')=='false'


async def run_family(browser,root,catalog,family,model,bases,out):
    descriptor=catalog['models'][model];rows=[]
    for base in bases:
        for width,theme in [(1440,'light'),(1440,'dark'),(360,'light'),(360,'dark')]:
            context=await browser.new_context(viewport={'width':width,'height':900},has_touch=width==360,is_mobile=width==360,reduced_motion='reduce')
            try:
                page=await context.new_page();errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
                await page.goto(base+FIXTURE);await page.wait_for_function('window.fixtureReady')
                await page.evaluate('(theme)=>document.documentElement.dataset.theme=theme',theme)
                legacy=descriptor.get('legacy',False)
                cases=([{'name':'legacy-four-states','config':{}}] if legacy else await vectors(page,base,descriptor))
                before=await page.evaluate('JSON.stringify(localStorage)');proof=[]
                for vector in cases:
                    visual=await mount_fixture(page,family,model,vector['config'])
                    proof.append(await legacy_scene(visual,keyboard=width==1440,touch=width==360) if legacy else
                                 await exercise_vector(visual,vector,keyboard=width==1440,touch=width==360))
                    for button in await visual.locator('button').all():
                        box=await button.bounding_box();assert box and box['height']>=44 and box['width']>=44
                    assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'Mobile overflow'
                    await page.evaluate('visuals.disposeVisuals(document.querySelector("article"));document.querySelector("#roots").replaceChildren()')
                extra={}
                if width==1440 and theme=='light':
                    if legacy:
                        from check_visual_widgets import visibility_motion
                        await visibility_motion(page,base)
                        await page.goto(base+FIXTURE);await page.wait_for_function('window.fixtureReady')
                        await mount_fixture(page,family,model,{})
                    else:
                        visual=await mount_fixture(page,family,model,cases[0]['config']);await motion_print(page,visual)
                    extra['lifecycle']=await lifecycle(page,family,model,cases[0]['config'])
                    extra['faults']=await setup_faults(page,family,model,cases[0]['config'])
                assert await page.evaluate('JSON.stringify(localStorage)')==before,'Visual wrote learner storage'
                assert not errors,errors
                rows.append({'base':base,'width':width,'theme':theme,'cases':proof,**extra})
            finally:await context.close()
            if width==1440 and theme=='light':
                await asset_failure(browser,base,descriptor,family,model,cases[0]['config'])
                if legacy:
                    rows[-1]['pendingSection']=await pending_section_probe(browser,base)
                    rows[-1]['enhancementRetry']=await enhancement_retry_probe(browser,base)
    target=out/'family.json';bs.atomic_json(target,rows)
    return {'assertions':dict.fromkeys(FAMILY_ASSERTIONS,True),'artifacts':[
        {'name':'report','path':str(target),'type':'application/json','purpose':'family lifecycle and scene evidence','assertions':{'all-family-assertions':True}}]}


async def primitives_probe(browser,bases,out):
    """Bounded slot expectations exercise primitives before production families exist."""
    rows=[]
    for base in bases:
        for width,theme in [(1440,'light'),(1440,'dark'),(360,'light'),(360,'dark')]:
            context=await browser.new_context(viewport={'width':width,'height':900},has_touch=width==360,reduced_motion='reduce')
            try:
                page=await context.new_page();errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
                await page.goto(base+FIXTURE);await page.wait_for_function('window.fixtureReady')
                await page.evaluate('''async ({base,theme})=>{
                  document.documentElement.dataset.theme=theme;
                  window.primitives=await import(base+'tests/dashboard/fixtures/visual-primitives.js');
                  const root=makeVisualRoot({family:'fixture',model:'two-slots'});
                  window.primitiveControl=primitives.mount(root);
                }''',{'base':base,'theme':theme})
                root=page.locator('[data-visual-widget]');await root.scroll_into_view_if_needed()
                await expect_metrics(root,{'active':0,'free':2,'rejected':0});before=await geometry(root)
                for expected in [(1,1,0),(2,0,0),(2,0,1)]:
                    control=root.get_by_role('button',name='Reserve a slot',exact=True)
                    if width==360:await control.tap()
                    else:
                        await control.focus();await control.press('Enter')
                        assert await control.evaluate('(e)=>parseFloat(getComputedStyle(e).outlineWidth)>=2')
                    await expect_metrics(root,dict(zip(['active','free','rejected'],expected)))
                assert (await geometry(root))['signature']!=before['signature']
                await root.get_by_role('button',name='Release a slot',exact=True).click()
                await expect_metrics(root,{'active':1,'free':1,'rejected':1})
                assert await root.get_by_role('button',name='Play',exact=True).is_disabled()
                await root.get_by_role('button',name='Reset',exact=True).click()
                await root.get_by_role('button',name='Step',exact=True).click();await expect_metrics(root,{'active':1,'free':1,'rejected':0})
                for button in await root.locator('button').all():
                    box=await button.bounding_box();assert box and min(box['height'],box['width'])>=44
                assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
                await page.evaluate('primitiveControl.update({reducedMotion:false})')
                await root.get_by_role('button',name='Reset',exact=True).click();await root.get_by_role('button',name='Play',exact=True).click()
                await page.wait_for_timeout(800);await expect_metrics(root,{'active':1,'free':1,'rejected':0})
                await page.evaluate('primitiveControl.update({visible:false})');old=await root.get_attribute('data-visual-step')
                await page.wait_for_timeout(800);assert await root.get_attribute('data-visual-step')==old
                await page.evaluate('primitiveControl.update({printing:true})');await page.emulate_media(media='print')
                assert await root.locator('[data-visual-fallback]').is_visible() and await root.locator('[data-visual-controls]').is_hidden()
                await page.emulate_media(media='screen');await page.evaluate('primitiveControl.update({visible:true,printing:false,reducedMotion:true})')
                await page.screenshot(path=str(out/('primitives-'+str(width)+'-'+theme+('-project' if base.endswith('backend-lab/') else '-root')+'.png')),full_page=True)
                await page.evaluate('primitiveControl.dispose()');assert all(v==0 for v in (await page.evaluate('primitives.diagnostics()')).values())
                assert not errors,errors
                rows.append({'base':base,'width':width,'theme':theme,'reserveRejectReleaseReset':True,'keyboardOrTouch':True,'geometry':True,'motionPrintCleanup':True})
            finally:await context.close()
    bs.atomic_json(out/'primitives.json',rows)
    return rows
