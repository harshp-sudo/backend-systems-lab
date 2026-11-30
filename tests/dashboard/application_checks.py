"""Current shared dashboard journeys; historical prose audits remain opt-in elsewhere."""
import importlib
import json
from pathlib import Path
import sys
from tools import validate_content as vc
sys.path.insert(0,str(Path(__file__).resolve().parent))
from browser_support import ready

CURRENT_SCENARIOS=('navigation','navigation-failures','enhancement-failures','progress','search','workspace','persistence-failures')


from tools.verification.inputs import catalog, current_inventory


def representatives(root):
    nodes=catalog(root);topics=[n for n in nodes if n['kind']=='topic'];hubs=[n for n in nodes if n['kind']=='hub']
    picks=[]
    if hubs:picks += [hubs[0],max(hubs,key=lambda n:len(n['route'].split('/')))]
    if topics:picks += [topics[0],max(topics,key=lambda n:len(n['route'].split('/'))),topics[-1]]
    return list({n['id']:n for n in picks}.values())


async def navigation(browser,args,root):
    nodes=catalog(root);proof=[]
    for base in (args.base_url,args.project_url):
        context=await browser.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce')
        try:
            page=await context.new_page();await page.goto(base);await ready(page)
            expected={n['id']:'#'+n['route'] for n in nodes}
            actual=await page.locator('#library-nav a').evaluate_all('(els)=>els.map(e=>({href:e.getAttribute("href"),id:e.dataset.nodeId}))')
            assert {v['href'] for v in actual}==set(expected.values())
            for node in representatives(root):
                await page.evaluate('document.querySelectorAll(\'.branch-toggle[aria-expanded="false"]\').forEach(b=>b.click())')
                await page.locator('#library-nav a[href="#'+node['route']+'"]').click();await ready(page,True)
                assert await page.locator('article').get_attribute('data-node-id')==node['id']
                await page.reload();await ready(page,True)
                assert await page.locator('article > h1').inner_text()==node['title']
            topic=next(n for n in representatives(root) if n['kind']=='topic')
            await page.goto(base+'#'+topic['route']+'?section=mechanics');await ready(page,True)
            assert await page.locator('[data-section="mechanics"] h2').evaluate('(e)=>e===document.activeElement')
            await page.goto(base+'#/unknown');await ready(page)
            assert await page.locator('.error-view').count()==1
            proof.append({'base':'project' if base==args.project_url else 'root','sidebarIdentities':len(expected),'representativeRoutes':[n['id'] for n in representatives(root)],'result':'pass'})
        finally:await context.close()
    return proof


async def run_scenario(name,browser,args,root):
    if name=='navigation':return await navigation(browser,args,root)
    if name=='workspace':return await workspace(browser,args,root)
    legacy=importlib.import_module('check_dashboard')
    functions={'enhancement-failures':legacy.enhancement_failures,'navigation-failures':legacy.navigation_failures_and_depth,'progress':legacy.dashboard,
        'search':legacy.search,'workspace':legacy.workspace,'persistence-failures':legacy.persistence_failures}
    if name not in functions:raise ValueError('Unknown current application scenario: '+name)
    return await functions[name](browser,args,root)


async def workspace(browser,args,root):
    context=await browser.new_context(viewport={'width':360,'height':800},color_scheme='light',reduced_motion='reduce')
    try:
        page=await context.new_page();await page.goto(args.project_url);await ready(page)
        await page.locator('#drawer-open').click();assert await page.locator('#drawer-dialog').evaluate('(e)=>e.open')
        await page.keyboard.press('Escape');assert not await page.locator('#drawer-dialog').evaluate('(e)=>e.open')
        assert await page.locator('#drawer-open').evaluate('(e)=>e===document.activeElement')
        await page.locator('#drawer-open').click();await page.set_viewport_size({'width':1440,'height':1000})
        assert not await page.locator('#drawer-dialog').evaluate('(e)=>e.open')
        assert await page.locator('#desktop-sidebar #sidebar').count()==1
        await page.locator('#theme-toggle').click();assert await page.locator('html').get_attribute('data-theme')=='dark'
        await page.reload();await ready(page);assert await page.locator('html').get_attribute('data-theme')=='dark'
        await page.set_viewport_size({'width':360,'height':800})
        assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        node=next(n for n in catalog(root) if n['kind']=='topic')
        await page.goto(args.project_url+'#'+node['route']);await ready(page,True)
        await page.locator('article details summary').first.focus();await page.keyboard.press('Enter')
        states=await page.locator('article details').evaluate_all('(els)=>els.map(e=>e.open)')
        await page.locator('#theme-toggle').click();await ready(page,True)
        assert await page.locator('article details').evaluate_all('(els)=>els.map(e=>e.open)')==states
        await page.locator('#topic-status').focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter')
        assert await page.locator('#topic-status').input_value()=='in-progress'
        await page.locator('#drawer-open').click();root_node=catalog(root)[0]
        await page.locator('#library-nav a[href="#'+root_node['route']+'"]').click();await ready(page,True)
        assert not await page.locator('#drawer-dialog').evaluate('(e)=>e.open')
        assert await page.locator('article > h1').inner_text()==root_node['title']
        return {'viewport':360,'drawerEscapeFocusResize':'pass','themeReload':'pass','disclosuresSurviveTheme':'pass','keyboardStatus':'pass','drawerClosesOnNavigation':'pass'}
    finally:await context.close()
