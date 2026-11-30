"""Scoped widget adoption must not weaken legacy content or execute lesson input."""
import copy
import unittest
from tools import validate_content as vc
import test_topic_publishing as fixtures


class VisualContractTests(fixtures.PublishingFixture):
    def test_widget_contract_api(self):
        self.assertTrue(callable(getattr(vc, 'check_visual_widgets', None)))

    def test_reject_unknown_adoption(self):
        config=copy.deepcopy(self.expected)
        config['lessonStandards']={'missing-topic':'3.0.0'}
        self.assertEqual(vc.validate(self.root,config)['result'],'fail')

    def test_adopted_requires_widget_and_v3_research(self):
        item=self.index['/domain/example']
        config=copy.deepcopy(self.expected)
        config['lessonStandards']={item['node']['id']:'3.0.0'}
        result=vc.validate(self.root,config)
        self.assertEqual(result['result'],'fail')

    def test_unmapped_v3_research_rejected(self):
        import json
        item=self.index['/domain/example']
        path=self.root/'research/topics'/(item['node']['id']+'.json')
        record=json.loads(path.read_text());record['constitutionVersion']='3.0.0'
        path.write_text(json.dumps(record))
        self.assertEqual(vc.validate(self.root,self.expected)['result'],'fail')

    def test_unknown_widget_is_rejected(self):
        item=self.index['/domain/example'];source=item['path'].read_text()
        item['path'].write_text(source.replace('</article>','<div data-visual-widget="constructor"><p>Fallback</p></div></article>'))
        self.assertEqual(vc.validate(self.root,self.expected)['result'],'fail')

    def test_pilot_v3_visual_and_preserved_recall(self):
        from pathlib import Path
        source=Path('topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html').read_text()
        self.assertIn('data-visual-widget="cache-flow"',source)
        inv=vc.article_inventory(source)
        self.assertEqual(inv['foundationalKeys'],['hit-usable','miss-load','cache-authority','average-tail'])
        self.assertEqual(inv['interviewKeys'],['interview-unhelpful-hit-rate','interview-cold-origin-capacity','interview-negative-timeout','interview-personalized-copy','interview-durable-dedup-state','interview-no-reuse'])

    def test_reject_widget_without_fallback(self):
        item=self.index['/domain/example'];source=item['path'].read_text()
        item['path'].write_text(source.replace('</article>','<div data-visual-widget="cache-flow"></div></article>'))
        self.assertEqual(vc.validate(self.root,self.expected)['result'],'fail')

    def test_supported_registry_and_malformed_declarations(self):
        import json
        from pathlib import Path
        from tools.visual_contract import validate_catalog
        catalog=validate_catalog(json.loads(Path('assets/visuals/catalog.json').read_text()))
        legacy=tuple(entry['family'] for entry in catalog['models'].values() if entry.get('legacy'))
        self.assertEqual(legacy,vc.SUPPORTED_VISUAL_WIDGETS)
        self.assertEqual(catalog['families']['cache-flow']['defaultModel'],'cache-flow')
        for name in ['','Bad Name','constructor','../cache-flow']:
            el=vc.parsed_article('<article><figure data-visual-widget="'+name+'"><p data-visual-fallback>Complete states.</p></figure></article>').root.all('article')[0]
            self.assertTrue(vc.check_visual_widgets(el),name)
        valid=vc.parsed_article('<article><figure data-visual-widget="cache-flow"><p data-visual-fallback>Four explained request states.</p></figure></article>').root.all('article')[0]
        self.assertFalse(vc.check_visual_widgets(valid))

    def test_bad_standard_or_hub_adoption_rejected(self):
        for mapping in [{self.index['/domain']['node']['id']:'3.0.0'},{self.index['/domain/example']['node']['id']:'9.0.0'}]:
            config=copy.deepcopy(self.expected);config['lessonStandards']=mapping
            self.assertEqual(vc.validate(self.root,config)['result'],'fail')

    def test_executable_content_and_missing_article_rejected(self):
        item=self.index['/domain/example'];source=item['path'].read_text()
        for payload in ['<script>alert(1)</script>','<div onclick="run()">Bad</div>','<svg><foreignObject>Bad</foreignObject></svg>','<img src="javascript:run()">']:
            item['path'].write_text(source.replace('</article>',payload+'</article>'))
            self.assertEqual(vc.validate(self.root,self.expected)['result'],'fail',payload)
        item['path'].write_text('<p>No article</p>')
        self.assertEqual(vc.validate(self.root,self.expected)['result'],'fail')

    def test_scoped_print_extraction_preserves_authored_teaching(self):
        import importlib.util
        from pathlib import Path
        spec=importlib.util.spec_from_file_location('dashboard_print',Path('tests/dashboard/check_dashboard.py'))
        module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
        source='<article><p data-visual-status>Outside remains</p><figure data-visual-widget="cache-flow"><p data-visual-status>Runtime result</p><div data-visual-controls><p>Runtime counters</p></div><div data-visual-graphic><p>Generated graphic</p></div><div data-visual-fallback><p>Static four states</p><table><tr><td>Origin count explanation</td></tr></table></div><figcaption>Concept caption</figcaption></figure><details><summary>Question</summary><p>Full answer</p></details></article>'
        texts=module.source_print_texts(source)
        for required in ['Outside remains','Static four states','Origin count explanation','Concept caption','Question','Full answer']:self.assertIn(required,texts)
        for runtime in ['Runtime result','Runtime counters','Generated graphic']:self.assertNotIn(runtime,texts)


class VisualCatalogTests(unittest.TestCase):
    """The browser and author-time validator consume the same bounded declarations."""
    @staticmethod
    def catalog():
        nested={'type':'object','properties':{},'additionalProperties':False}
        for _ in range(5):nested={'type':'object','properties':{'child':nested},'additionalProperties':False}
        schema={'type':'object','properties':{
            'label':{'type':'string','maxLength':160},
            'count':{'type':'integer','minimum':0,'maximum':20},
            'enabled':{'type':'boolean'},'mode':{'type':'string','enum':['basic','strict']},
            'items':{'type':'array','maxItems':64,'items':{'type':'object','properties':{'value':{'type':'number','minimum':0,'maximum':100}},'required':['value'],'additionalProperties':False}},
            'child':nested},'additionalProperties':False}
        return {'schemaVersion':1,'contractVersion':1,'families':{
            'request-flow':{'module':'assets/js/visuals/families/request-flow.js','revision':1,'dependencies':[]},
            'cache-flow':{'module':'assets/js/visuals/cache-flow.js','revision':1,'dependencies':[],'defaultModel':'cache-flow'}},
            'models':{
                'partial-failure':{'family':'request-flow','module':'assets/js/visuals/models/partial-failure.js','revision':1,'dependencies':[],'configSchema':schema,'acceptanceCase':'tests/dashboard/visual-cases/request-flow/partial-failure.mjs'},
                'cache-flow':{'family':'cache-flow','module':'assets/js/visuals/cache-flow.js','revision':1,'dependencies':[],'configSchema':{'type':'object','properties':{},'additionalProperties':False},'acceptanceCase':'tests/dashboard/visual-cases/cache-flow/cache-flow.mjs','legacy':True}}}

    @staticmethod
    def cases():
        import json
        values=[('empty',{},True),('strict-values',{'count':3,'enabled':False,'mode':'strict'},True),
            ('integral-json-number',{'count':2.0},True),('boolean-is-not-integer',{'count':True},False),
            ('no-coercion',{'count':'2'},False),('fraction',{'count':1.5},False),('outside-range',{'count':21},False),
            ('unknown-property',{'moduleUrl':'https://example.com/code.js'},False),('unknown-enum',{'mode':'advanced'},False),
            ('array-boundary',{'items':[{'value':1}]*64},True),('array-too-long',{'items':[{'value':1}]*65},False),
            ('closed-array-object',{'items':[{'value':1,'extra':2}]},False),('required-array-field',{'items':[{}]},False),
            ('unicode-codepoints',{'label':'🛞'*160},True),('label-too-long',{'label':'🛞'*161},False),
            ('four-containers',{'child':{'child':{'child':{}}}},True),('fifth-container',{'child':{'child':{'child':{'child':{}}}}},False),
            ('prototype-key',{'__proto__':{}},False),('constructor-key',{'constructor':{}},False),
            ('nested-prototype-key',{'child':{'prototype':{}}},False),('null-is-not-object',None,False),('array-is-not-object',[],False)]
        result=[{'name':name,'raw':json.dumps(value,ensure_ascii=False),'valid':valid} for name,value,valid in values]
        result += [{'name':'exact-byte-limit','raw':'{}'+' '*8190,'valid':True},
            {'name':'above-byte-limit','raw':'{}'+' '*8191,'valid':False},
            {'name':'not-json','raw':'(()=>({}))()','valid':False},
            {'name':'non-json-number','raw':'{"count":NaN}','valid':False},
            {'name':'nonfinite-exponent','raw':'{"count":1e999}','valid':False}]
        return result

    def test_python_and_browser_agree_on_shared_config_cases(self):
        import json,subprocess
        from pathlib import Path
        from tools import visual_contract as visuals
        catalog=self.catalog();cases=self.cases();decisions=[]
        for case in cases:
            try:visuals.resolve_visual(catalog,'request-flow','partial-failure',case['raw']);valid=True
            except ValueError:valid=False
            self.assertEqual(valid,case['valid'],case['name']);decisions.append(valid)
        script="import{readFileSync}from'node:fs';import{resolveVisual}from'./assets/js/visuals/shared/config.js';const{catalog,cases}=JSON.parse(readFileSync(0,'utf8'));process.stdout.write(JSON.stringify(cases.map(c=>{try{resolveVisual(catalog,'request-flow','partial-failure',c.raw);return true}catch{return false}})));"
        result=subprocess.run(['node','--experimental-default-type=module','--input-type=module','-e',script],
            input=json.dumps({'catalog':catalog,'cases':cases},ensure_ascii=False),text=True,capture_output=True,cwd=Path(__file__).resolve().parents[2],check=True)
        self.assertEqual(json.loads(result.stdout),decisions)

    def test_unknown_pairing_default_and_explicit_legacy_compatibility(self):
        from tools import visual_contract as visuals
        catalog=self.catalog()
        result=visuals.resolve_visual(catalog,'cache-flow',None,'{}')
        self.assertEqual(result['modelId'],'cache-flow')
        for family,model in [('missing','partial-failure'),('constructor','partial-failure'),('request-flow','cache-flow'),('request-flow',None),('request-flow','missing')]:
            with self.subTest(family=family,model=model),self.assertRaises(ValueError):visuals.resolve_visual(catalog,family,model,'{}')
        catalog['families']['cache-flow'].pop('defaultModel')
        with self.assertRaises(ValueError):visuals.resolve_visual(catalog,'cache-flow',None,'{}')

    def test_catalog_versions_paths_and_schema_vocabulary_fail_closed(self):
        from tools import visual_contract as visuals
        for version in [True,2,'1']:
            catalog=self.catalog();catalog['schemaVersion']=version
            with self.assertRaises(ValueError):visuals.validate_catalog(catalog)
        for path in ['../app.js','/app.js','https://example.com/code.js','assets/js/visuals/models/../../app.js','assets/js/visuals/models/foo.js?x=1','assets/js/visuals/models/%2e%2e/foo.js']:
            catalog=self.catalog();catalog['models']['partial-failure']['module']=path
            with self.subTest(path=path),self.assertRaises(ValueError):visuals.validate_catalog(catalog)
        for schema in [{'$ref':'https://example.com/schema'}, {'type':'object','additionalProperties':True}, {'type':'object','properties':{},'additionalProperties':False,'execute':'callback()'}]:
            catalog=self.catalog();catalog['models']['partial-failure']['configSchema']=schema
            with self.assertRaises(ValueError):visuals.validate_catalog(catalog)
        catalog=self.catalog();catalog['models']['partial-failure']['legacy']=True
        with self.assertRaises(ValueError):visuals.validate_catalog(catalog)

    def test_catalog_rejections_match_browser_without_type_errors(self):
        import json,subprocess
        from tools import visual_contract as visuals
        cases=[]
        for field,value in [('family',{}),('revision',True),('dependencies',[{}]),
                            ('configSchema',{'type':[]}),('variant','constructor')]:
            catalog=self.catalog();catalog['models']['partial-failure'][field]=value
            cases.append(catalog)
        catalog=self.catalog();catalog['models']['partial-failure']['configSchema']['required']=[{}];cases.append(catalog)
        catalog=self.catalog();catalog['families']['request-flow']['defaultModel']='missing';cases.append(catalog)
        catalog=self.catalog();catalog['models']['partial-failure']['dependencies']=['assets/js/visuals/../app.js'];cases.append(catalog)
        for catalog in cases:
            with self.assertRaises(ValueError):visuals.validate_catalog(catalog)
        script="import{readFileSync}from'node:fs';import{validateCatalog}from'./assets/js/visuals/shared/config.js';process.stdout.write(JSON.stringify(JSON.parse(readFileSync(0,'utf8')).map(c=>{try{validateCatalog(c);return true}catch{return false}})));"
        result=subprocess.run(['node','--experimental-default-type=module','--input-type=module','-e',script],input=json.dumps(cases),text=True,capture_output=True,check=True)
        self.assertEqual(json.loads(result.stdout),[False]*len(cases))

    def test_python_validator_uses_the_supplied_catalog_for_declarations(self):
        catalog=self.catalog()
        article=vc.parsed_article('<article><figure data-visual-widget="request-flow" data-visual-model="partial-failure" data-visual-config="{&quot;count&quot;:2}"><p data-visual-fallback>Delayed pricing and independent request outcomes remain explained.</p></figure></article>').root.all('article')[0]
        self.assertFalse(vc.check_visual_widgets(article,catalog=catalog))
        article.all('figure')[0].attrs['data-visual-config']='{"count":true}'
        self.assertTrue(vc.check_visual_widgets(article,catalog=catalog))
