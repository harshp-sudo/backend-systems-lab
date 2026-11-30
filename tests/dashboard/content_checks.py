"""Scoped lesson control/layout integration; no suites execute on import."""
from browser_support import ready
from tools.verification.inputs import host_inputs, subject_inputs

LAYOUT_CASES=((0,1440,'light'),(0,1440,'dark'),(1,360,'light'),(1,360,'dark'))


async def render_node(browser, checks, item, bases, inventory):
    """Exercise every authored card once; layout/theme checks avoid repeating state mutations."""
    node = item['node'];own=inventory['nodes'][node['id']];cases=[]
    for base,width,theme in [(bases[b],w,t) for b,w,t in LAYOUT_CASES]:
        context = await browser.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce',color_scheme=theme)
        try:
            await context.add_init_script('document.addEventListener("DOMContentLoaded",()=>{document.documentElement.style.scrollBehavior="auto";},{once:true})')
            page=await context.new_page();errors=[];requests=[]
            page.on('pageerror',lambda error:errors.append(str(error)))
            page.on('console',lambda message:errors.append(message.text) if message.type=='error' else None)
            page.on('request',lambda request:requests.append(request.url))
            await page.goto(base+'#'+item['route']);await checks.ready(page,True)
            await page.reload();await checks.ready(page,True)
            assert await page.locator('article').get_attribute('data-node-id')==node['id']
            assert await page.locator('article').get_attribute('data-enhancement')=='complete'
            assert await page.locator('html').get_attribute('data-theme')==theme
            assert await page.locator('pre.mermaid svg').count()==own['diagrams']
            assert not await page.locator('svg.flowchart foreignObject').count()
            assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            cards=page.locator('details.kb-question')
            assert await cards.count()==len(own['foundationalKeys'])+len(own['interviewKeys'])
            if width==1440 and theme=='light':
                for card in await cards.all():
                    assert not await card.evaluate('(e)=>e.open')
                    before=await cards.evaluate_all('(els)=>els.map(e=>e.open)')
                    await card.locator('summary').focus();await page.keyboard.press('Enter')
                    assert await card.evaluate('(e)=>e.open')
                    after=await cards.evaluate_all('(els)=>els.map(e=>e.open)')
                    assert sum(a!=b for a,b in zip(before,after))==1
                    assert await card.locator('[data-host-confidence]').count()==1
                    await card.get_by_role('button',name='Good',exact=True).click()
                    await card.locator('summary').focus();await page.keyboard.press('Space')
                    assert not await card.evaluate('(e)=>e.open')
                if node['kind']=='topic':
                    assert await page.locator('#global-percent').inner_text()=='0%'
                    await page.locator('#topic-status').select_option('in-progress')
                    await page.reload();await checks.ready(page,True)
                    assert await page.locator('#topic-status').input_value()=='in-progress'
                    assert await page.locator('#global-percent').inner_text()=='0%'
                    assert await page.locator('[data-confidence=good][aria-pressed=true]').count()==await cards.count()
            else:
                await page.locator('article details').evaluate_all('(els)=>els.forEach((e,i)=>e.open=i%2===0)')
                states=await page.locator('article details').evaluate_all('(els)=>els.map(e=>e.open)')
                await page.locator('#theme-toggle').click();await checks.ready(page,True)
                assert await page.locator('article details').evaluate_all('(els)=>els.map(e=>e.open)')==states
                assert await page.locator('pre.mermaid svg').count()==own['diagrams']
            if node['kind']=='hub':
                for child in node['children']:
                    await page.goto(base+'#'+item['route']);await checks.ready(page,True)
                    await page.locator('[data-child-links] > li > a').filter(has_text=child['title']).click()
                    await checks.ready(page,True)
                    assert await page.locator('article').get_attribute('data-node-id')==child['id']
            assert all(url.startswith(base+'topics/') for url in requests if '/topics/' in url),requests
            assert not errors,errors
            cases.append({'base':'project' if base==bases[1] else 'root','width':width,'theme':theme,'status':'pass'})
        finally:
            await context.close()
    return cases


