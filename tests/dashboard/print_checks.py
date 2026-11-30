"""Sole full-answer print producer and canonical both-theme assertion contract."""
import importlib.metadata
import platform
from pathlib import Path
import re
import subprocess
import sys
import unicodedata
from tools import validate_content as vc
from tools.verification import evidence as ev
from browser_support import ready
from tools.verification.inputs import subject_inputs

def normalized(text):return re.sub(r'\s+','',unicodedata.normalize('NFKC',text)).replace('\u00ad','')


def source_print_texts(source):
    """Protect full prose plus prompts, labels, headings, tables and source-link text."""
    sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
    from tools import validate_content as vc
    parser=vc.parsed_article(source)
    tags={'p','summary','h1','h2','h3','h4','th','td','figcaption','caption','li','code'}
    result=[]
    def visit(element,in_widget=False,enhancement=False):
        in_widget=in_widget or 'data-visual-widget' in element.attrs
        enhancement=enhancement or (in_widget and any(key in element.attrs for key in ['data-visual-controls','data-visual-status','data-visual-graphic']))
        if not enhancement and element.tag in tags and element.text():
            result.append(re.sub(r'^[^\w]+','',element.text()) if element.tag in {'h1','h2','h3','h4'} else element.text())
        for child in element.children:
            if isinstance(child,vc.Element):visit(child,in_widget,enhancement)
    visit(parser.root)
    return result


PRINT_ASSERTIONS=('complete-source-text','diagram-labels','all-answer-parts','controls-hidden','print-geometry','disclosures-restored','source-matched')



def environment_versions(browser_version):
    return {'chromium':browser_version,'playwright':importlib.metadata.version('playwright'),
        'python':platform.python_version(),'node':subprocess.check_output(['node','--version'],text=True,timeout=10).strip(),'platform':platform.platform(),'unicode':unicodedata.unidata_version,
        'pdftotext':subprocess.run(['pdftotext','-v'],capture_output=True,text=True,check=True,timeout=10).stderr.splitlines()[0]}


def definition(root,item,theme,versions):
    if theme not in ('light','dark'):raise ValueError('Print theme must be explicit')
    files,projections=subject_inputs(root,item)
    return ev.Definition(check_id=('lesson' if item['node']['kind']=='topic' else 'hub')+'.print.'+theme,version='2',subject=item['node']['id'],
        files=files,projections=projections,
        checker_files=('tests/dashboard/print_checks.py','tests/dashboard/browser_support.py','tools/verification/inputs.py','tools/validate_content.py','tools/verification/evidence.py','tools/verification/dependencies.py','tools/verification/baseline.py','tools/verification/__init__.py'),
        dimensions={'theme':theme,'viewport':1440,'base':'/','media':'A4-print','fullAnswers':True},versions=versions,
        assertions=PRINT_ASSERTIONS,artifacts=(ev.Artifact('pdf','application/pdf','full answers',('complete-text','diagram-labels','answer-parts')),))


async def render_pdf(browser,root,base_url,item,theme,output,inventory):
    root=Path(root);node=item['node'];own=inventory['nodes'][node['id']]
    context=await browser.new_context(viewport={'width':1440,'height':1100},color_scheme=theme,reduced_motion='reduce')
    try:
        page=await context.new_page();await page.goto(base_url+'#'+item['route']);await ready(page,True)
        assert await page.locator('article').get_attribute('data-enhancement')=='complete'
        assert await page.locator('html').get_attribute('data-theme')==theme
        assert await page.locator('pre.mermaid svg').count()==own['diagrams']
        await page.locator('article details').evaluate_all('(els)=>els.forEach((e,i)=>e.open=i%3===0)')
        states=await page.locator('article details').evaluate_all('(els)=>els.map(e=>e.open)')
        diagram_text=await page.locator('pre.mermaid svg text,pre.mermaid svg foreignObject').all_text_contents()
        await page.emulate_media(media='print')
        assert await page.locator('[data-host-confidence],[data-host-controls],[data-visual-controls]').evaluate_all('(els)=>els.every(e=>getComputedStyle(e).display==="none")')
        assert await page.locator('.kb-diagram svg').evaluate_all('(els)=>els.every(e=>e.getBoundingClientRect().height<=230*96/25.4+1)')
        await page.emulate_media(media='null')
        filename=Path(output)/(theme+'-'+node['id']+'.pdf')
        await page.pdf(path=str(filename),format='A4',print_background=True)
        assert await page.locator('article details').evaluate_all('(els)=>els.map(e=>e.open)')==states
        source=item['path'].read_text();expected=source_print_texts(source)
        assert vc.sha256(source.encode())==own['sourceSha256']
        text=subprocess.check_output(['pdftotext','-layout',str(filename),'-'],text=True)
        raw=subprocess.check_output(['pdftotext','-raw',str(filename),'-'],text=True)
        streams=[normalized(text),normalized(raw)]
        missing=[p for p in expected if normalized(p) and not any(normalized(p) in full for full in streams)]
        assert not missing,(node['slug'],theme,missing[:2])
        missing_labels=[label for label in diagram_text if normalized(label) and not any(normalized(label) in full for full in streams)]
        assert not missing_labels,(node['slug'],theme,'missing diagram labels',missing_labels[:3])
        if node['kind']=='topic':
            for label in vc.ANSWER_PARTS.values():
                assert max(full.count(normalized(label)) for full in streams)>=len(own['interviewKeys'])
        assert not re.search(r'Researched\s+\d{4}-\d{2}-\d{2}',text)
        assert not any(label in text for label in ['How did that feel?','Mark as Mastered','MAKE IT YOURS','Can you explain it in your own words?','A concept you can carry with you.','Start another review','Complete review'])
        return {'assertions':dict.fromkeys(PRINT_ASSERTIONS,True),
            'artifacts':[{'name':'pdf','path':str(filename),'type':'application/pdf','purpose':'full answers','assertions':{'complete-text':True,'diagram-labels':True,'answer-parts':True}}],
            'details':{'nodeId':node['id'],'topicId':node['id'],'kind':node['kind'],'theme':theme,'sourceSha256':own['sourceSha256'],'completeTextBlocks':len(expected),'diagramLabels':len(diagram_text),'diagrams':own['diagrams'],'disclosuresRestored':True,'mixedDisclosureStates':True,'controlsHidden':True,'status':'pass'}}
    finally:
        await context.close()


async def print_articles(browser,args,root):
    """Legacy consumers share exactly the same definitions/store as the publishing CLI."""
    if not args.pdf_dir:raise AssertionError('Required actual-PDF gate not executed: supply --pdf-dir')
    from application_checks import current_inventory
    root=Path(root);index=vc.index_manifest(vc.load_json(root/'manifest.json'),root)
    nodes=list(index.values())
    if getattr(args,'node_ids',None) is not None:nodes=[i for i in nodes if i['node']['id'] in args.node_ids]
    inventory=getattr(args,'inventory',None) or current_inventory(root)
    store=getattr(args,'evidence_store',None) or ev.Store(root,root/'.cache/topic-checks/v2')
    versions=getattr(args,'versions',None) or environment_versions(browser.version)
    checks=[]
    for item in nodes:
        for theme in ('light','dark'):
            async def produce(job,output):return await render_pdf(browser,root,args.base_url,item,theme,output,inventory)
            result=await store.execute_async(definition(root,item,theme,versions),produce,no_cache=getattr(args,'no_cache',False))
            if result['outcome']!='pass':raise AssertionError('Print result is stale or incomplete')
            artifact=result['artifacts'][0]
            checks.append({**result['details'],'pdf':artifact['path'],'sha256':artifact['sha256'],'jobKey':result['jobKey'],'reused':result['consumption']['reused']})
            print('PDF reused:' if result['consumption']['reused'] else 'PDF complete:',theme,item['node']['slug'],flush=True)
    return {'pdfs':len(checks),'checks':checks}
