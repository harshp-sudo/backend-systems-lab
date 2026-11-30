"""Complete current/unknown record coverage with bounded representative UI journeys."""
import copy
import json
from pathlib import Path
from tools import validate_content as vc
from tools.verification import baseline
from application_checks import catalog, current_inventory, representatives, ready

CURRENT_SCENARIOS=('preservation','record-roundtrip','explicit-learning','backup-failures')


def preservation_report(root,preservation):
    root=Path(root);nodes={n['id']:n for n in catalog(root)};errors=[];changed=[]
    if set(nodes)!=set(preservation['catalog']):errors.append('Catalog membership changed')
    for tid,old in preservation['catalog'].items():
        node=nodes.get(tid)
        if not node:continue
        if any(node.get(k)!=old.get(k) for k in ('kind','title','path','route')):errors.append('Identity changed: '+tid)
        raw=(root/node['path']).read_bytes()
        if old['kind']=='topic':
            current=vc.article_inventory(raw.decode());before=preservation['recall'][tid]
            expected={role:[c['key'] for c in before['cards'] if c['kind']==kind] for role,kind in [('foundationalKeys','foundational'),('interviewKeys','interview')]}
            if any(current[k]!=v for k,v in expected.items()):errors.append('Recall identities changed: '+tid)
            article=vc.parsed_article(raw.decode()).root
            sections=[s.attrs.get('id') for s in article.all('section') if 'data-section' in s.attrs]
            original_article=vc.parsed_article(baseline.original_bytes(root,preservation,old['path']).decode()).root
            original_sections=[s.attrs.get('id') for s in original_article.all('section') if 'data-section' in s.attrs]
            if sections!=original_sections:errors.append('Section identities changed: '+tid)
            if vc.sha256(raw)!=preservation['files'][old['path']]['sha256']:changed.append(tid)
    return {'structuralResult':'fail' if errors else 'pass','errors':errors,'bodyChanged':changed,'semanticReviewRequired':changed}


def seeded_backup(root,preservation):
    example=json.loads((Path(root)/'specs/002-dashboard-shell/contracts/progress-backup.example.json').read_text())
    payload=copy.deepcopy(example);template=next(v for v in example['state']['topics'].values() if v['status']=='mastered')
    payload['state']['topics']={}
    for i,(tid,node) in enumerate(preservation['catalog'].items()):
        if node['kind']!='topic':continue
        record=copy.deepcopy(template);record['status']=('not-started','in-progress','mastered')[i%3]
        if record['status']!='mastered':record['review']=None
        record['confidence']={c['key']:{'rating':('hard','good','easy')[j%3],'ratedAt':'2026-11-17T05:00:00.000Z'} for j,c in enumerate(preservation['recall'][tid]['cards'])}
        record['confidence']['temporarily-unmatched-question']={'rating':'easy','ratedAt':'2026-11-17T05:00:00.000Z'}
        payload['state']['topics'][tid]=record
    for tid,record in example['state']['topics'].items():
        if tid not in preservation['catalog']:payload['state']['topics'][tid]=copy.deepcopy(record)
    return payload


def assert_preserved(before,after):
    assert before['format']==after['format'] and before['version']==after['version']
    assert before['preferences']==after['preferences']
    assert set(before['topics'])==set(after['topics'])
    for tid,record in before['topics'].items():
        current=after['topics'][tid]
        for field in ('status','review','confidence'):assert current[field]==record[field],(tid,field)


async def record_roundtrip(browser,args,root,preservation):
    payload=seeded_backup(root,preservation);expected=payload['state'];results=[]
    for base in (args.base_url,args.project_url):
        context=await browser.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce')
        try:
            page=await context.new_page();await page.goto(base);await ready(page)
            from check_dashboard import import_payload
            # The genuine older backup and the complete seeded backup test different
            # record populations once here, instead of duplicating this in workspace UI.
            old=json.loads((Path(root)/'specs/002-dashboard-shell/contracts/progress-backup.example.json').read_text())
            before=await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')
            await page.locator('#import-file').set_input_files({'name':'old.json','mimeType':'application/json','buffer':json.dumps(old).encode()})
            await page.locator('#import-dialog[open]').wait_for()
            assert '1 current' in await page.locator('#import-summary').inner_text()
            await page.get_by_role('button',name='Cancel',exact=True).click()
            assert await page.evaluate('localStorage.getItem("backend-lab.learning.v1")')==before
            await import_payload(page,old)
            assert await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')==old['state']
            await import_payload(page,payload)
            assert await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')==expected
            await page.locator('#import-file').set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':b'{"version":2}'})
            assert await page.locator('#import-error').inner_text()
            assert await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')==expected
            await page.keyboard.press('Escape')
            for node in representatives(root):
                await page.goto(base+'#'+node['route']);await ready(page,True)
                actual=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))');assert_preserved(expected,actual)
            async with page.expect_download() as waiting:await page.locator('#export-progress').click()
            exported=json.loads(Path(await (await waiting.value).path()).read_text());assert_preserved(expected,exported['state'])
            await import_payload(page,exported);await page.reload();await ready(page,True)
            actual=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))');assert_preserved(exported['state'],actual)
            # Reload is a real visit. Preserve status/review/confidence/unknown data while
            # requiring the visited timestamp to move monotonically, not remain frozen.
            active=next(n for n in reversed(representatives(root)) if n['kind']=='topic')
            assert actual['topics'][active['id']]['lastVisitedAt']>=exported['state']['topics'][active['id']]['lastVisitedAt']
            results.append({'base':'project' if base==args.project_url else 'root','completeRecords':len(expected['topics']),'unknownRecords':len(set(expected['topics'])-set(preservation['catalog'])),'representativeRoutes':len(representatives(root)),'importExportReload':'pass'})
        finally:await context.close()
    return results


async def run_scenario(name,browser,args,root,preservation):
    if name=='preservation':
        result=preservation_report(root,preservation);assert result['structuralResult']=='pass',result['errors'];return result
    if name=='record-roundtrip':return await record_roundtrip(browser,args,root,preservation)
    import check_dashboard as legacy
    if name=='explicit-learning':return await explicit_learning(browser,args,root,preservation)
    if name=='backup-failures':return await legacy.persistence_failures(browser,args,root)
    raise ValueError('Unknown current compatibility scenario: '+name)


async def explicit_learning(browser,args,root,preservation):
    payload=seeded_backup(root,preservation);results=[]
    node=next(n for n in catalog(root) if n['kind']=='topic' and payload['state']['topics'][n['id']]['status']!='mastered')
    tid=node['id'];key=preservation['recall'][tid]['cards'][0]['key']
    for base in (args.base_url,args.project_url):
        context=await browser.new_context(reduced_motion='reduce')
        try:
            page=await context.new_page();await page.goto(base);await ready(page)
            from check_dashboard import import_payload
            await import_payload(page,payload);await page.goto(base+'#'+node['route']);await ready(page,True)
            old=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')
            card=page.locator('details[data-recall-id="'+key+'"]');await card.locator('summary').focus();await page.keyboard.press('Enter')
            await card.get_by_role('button',name='Hard',exact=True).click()
            rated=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')
            assert rated['topics'][tid]['status']==old['topics'][tid]['status'];assert rated['topics'][tid]['review']==old['topics'][tid]['review']
            assert rated['topics'][tid]['confidence'][key]['rating']=='hard'
            await page.locator('#topic-status').select_option('mastered')
            mastered=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')
            assert mastered['topics'][tid]['review']['intervalIndex']==0
            await page.get_by_role('button',name='Start review',exact=True).click()
            started=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')
            assert started['topics'][tid]['review']['lastReviewed']==mastered['topics'][tid]['review']['lastReviewed']
            assert started['topics'][tid]['review']['session']['completedAt'] is None
            await page.get_by_role('button',name='Complete review',exact=True).click()
            complete=await page.evaluate('JSON.parse(localStorage.getItem("backend-lab.learning.v1"))')
            assert complete['topics'][tid]['review']['intervalIndex']==1
            assert len(complete['topics'][tid]['review']['history'])==len(mastered['topics'][tid]['review']['history'])+1
            for other,record in payload['state']['topics'].items():
                if other!=tid:assert complete['topics'][other]==record,other
            await page.reload();await ready(page,True)
            assert await page.locator('#topic-status').input_value()=='mastered'
            assert await card.locator('[data-confidence="hard"]').get_attribute('aria-pressed')=='true'
            results.append({'base':'project' if base==args.project_url else 'root','topicId':tid,'confidenceDoesNotMaster':True,'explicitMastery':True,'startDoesNotComplete':True,'completedInterval':1,'unknownAndOtherRecordsUnchanged':True})
        finally:await context.close()
    return results
