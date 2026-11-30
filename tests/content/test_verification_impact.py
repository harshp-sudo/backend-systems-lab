"""Semantic projections and conservative verified dependency selection, without browsers."""
import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from tools.verification import baseline, impact
from test_verification_baseline import A,H,PATH,SECTIONS
B='1901acc7-9225-428a-9397-072cff3d36d0'
BPATH='topics/system-design/other.html'

class ImpactTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup);self.root=Path(self.temp.name)
        self.manifest={'schemaVersion':1,'roots':[{'id':H,'kind':'hub','title':'System Design','slug':'system-design','children':[{'id':A,'kind':'topic','title':'Lesson','slug':'lesson'},{'id':B,'kind':'topic','title':'Other','slug':'other'}]}]}
        self.put('manifest.json',self.manifest)
        self.policy={'researchDirectory':'research/topics','lessonStandards':{A:'3.0.0',B:'2.0.0'}}
        self.put('tests/content/publishing.json',self.policy)
        for tid,path,model in [(A,PATH,'partial-failure'),(B,BPATH,'other-flow')]:
            self.put(path,'<article>'+''.join(f'<section data-section="{s}" id="{tid}-{s}">text</section>' for s in SECTIONS)+f'<figure data-visual-widget="request-flow" data-visual-model="{model}"></figure></article>')
            self.put(f'research/topics/{tid}.json',{'claim':'original'})
        self.put('topics/system-design/_overview.html','<article>roadmap</article>')
        self.catalog={'schemaVersion':1,'contractVersion':'1','families':{'request-flow':{'module':'assets/js/visuals/families/request-flow.js','dependencies':[]}},'models':{'partial-failure':{'family':'request-flow','module':'assets/js/visuals/models/partial-failure.js','dependencies':['assets/js/visuals/models/shared.js']},'other-flow':{'family':'request-flow','module':'assets/js/visuals/models/other-flow.js','dependencies':[]}}}
        self.put('assets/visuals/catalog.json',self.catalog)
        for p,s in [('assets/js/visuals/models/partial-failure.js',"import {x} from './shared.js';export const value=x"),('assets/js/visuals/models/shared.js','export const x=1'),('assets/js/visuals/models/other-flow.js','export const value=2'),('assets/js/visuals/families/request-flow.js','export const family=1'),('app.js','export const app=1')]:self.put(p,s)
        subprocess.run(['git','init','-q'],cwd=self.root,check=True)
        self.before=baseline.capture(self.root,self.root/'original.json')
    def put(self,path,value):
        p=self.root/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(value) if isinstance(value,dict) else value)
    def plan(self,paths=(),**kwargs):return impact.plan(self.root,self.before,paths=paths,**kwargs)
    def test_content_change_does_not_select_unrelated_or_unchanged_hub(self):
        self.put(PATH,(self.root/PATH).read_text()+'<p>More complete reasoning.</p>')
        result=self.plan();self.assertEqual(set(result['subjects']),{A});self.assertFalse(result['broadRuntime'])
        self.assertNotIn('application',result['requiredProfiles'])
    def test_own_adoption_entry_only(self):
        self.policy['lessonStandards'][A]='3.1.0';self.put('tests/content/publishing.json',self.policy)
        self.assertEqual(set(self.plan()['subjects']),{A})
    def test_own_research_mapping_only_and_old_record_protected(self):
        self.put(f'research/topics/{A}/v3.0.0.json',{'claim':'verified revision'})
        self.policy['researchRecords']={A:f'research/topics/{A}/v3.0.0.json'};self.put('tests/content/publishing.json',self.policy)
        self.assertEqual(set(self.plan()['subjects']),{A})
        self.put(f'research/topics/{A}.json',{'claim':'overwritten original'})
        with self.assertRaisesRegex(impact.ImpactError,'protected|Protected'):self.plan()
    def test_isolated_model_and_transitive_dependency_select_all_consumers(self):
        self.put('assets/js/visuals/models/shared.js','export const x=3')
        result=self.plan();self.assertEqual(set(result['subjects']),{A});self.assertEqual(result['models'],['partial-failure'])
        self.assertFalse(result['broadRuntime']);self.assertTrue(result['reuseAllowed'])
    def test_unknown_dynamic_import_broadens_and_disables_reuse(self):
        self.put('assets/js/visuals/models/partial-failure.js',"export async function load(name){return import(name)}")
        result=self.plan();self.assertEqual(set(result['subjects']),{A,B,H});self.assertFalse(result['reuseAllowed']);self.assertTrue(result['unknownReasons'])
    def test_compact_reexport_and_comment_separated_dynamic_import_are_not_missed(self):
        self.put('assets/js/visuals/models/partial-failure.js',"export{x}from'./shared.js';")
        self.put('assets/js/visuals/models/shared.js',"export{v as x}from'./leaf.js';")
        self.put('assets/js/visuals/models/leaf.js','export const v=1')
        result=self.plan();self.assertFalse(result['reuseAllowed'])
        self.assertTrue(any('Undeclared transitive' in r and 'leaf.js' in r for r in result['unknownReasons']))
        self.put('assets/js/visuals/models/partial-failure.js',"export async function load(p){return import/* deferred */(p)}")
        result=self.plan();self.assertFalse(result['reuseAllowed'])
        self.assertTrue(any('dynamic import' in r for r in result['unknownReasons']))
    def test_missing_declared_dependency_cannot_claim_isolation(self):
        self.catalog['models']['partial-failure']['dependencies']=[];self.put('assets/visuals/catalog.json',self.catalog)
        result=self.plan();self.assertFalse(result['reuseAllowed']);self.assertTrue(result['broadRuntime'])
    def test_shared_renderer_broad_and_explicit_paths_cannot_hide_it(self):
        self.put('app.js','export const app=2')
        result=self.plan(paths=[PATH]);self.assertEqual(set(result['subjects']),{A,B,H});self.assertTrue(result['broadRuntime'])
        self.assertIn('application',result['requiredProfiles'])
    def test_declared_visual_contract_assets_are_known_shared_dependencies(self):
        self.put('assets/visuals/catalog.schema.json','{}')
        result=self.plan();self.assertTrue(result['broadRuntime']);self.assertTrue(result['reuseAllowed'])
        self.assertFalse(result['unknownReasons'])
    def test_shared_visual_checker_selects_widgets_without_hub_pdfs(self):
        for path in ['tools/visual_contract.py','tests/dashboard/visual-case-runner.mjs']:
            with self.subTest(path=path):
                self.put(path,'# changed visual validation')
                result=self.plan();self.assertEqual(set(result['subjects']),{A,B})
                self.assertIn('widgets',result['requiredProfiles']);self.assertTrue(result['reuseAllowed'])
    def test_family_css_and_library_changes_require_broad_gate(self):
        for path in ['assets/js/visuals/families/request-flow.js','assets/styles/visual-widgets.css','index.html']:
            with self.subTest(path=path):
                self.put(path,'changed shared input');self.assertTrue(self.plan()['broadRuntime'])
    def test_membership_changes_progress_coverage_without_unrelated_pdf_invalidation(self):
        c=copy.deepcopy(self.manifest['roots'][0]['children'][1]);c.update(id='ab88a9ad-48ea-4968-becb-b0641aa6321d',slug='third',title='Third')
        self.manifest['roots'][0]['children'].append(c);self.put('manifest.json',self.manifest)
        self.put('topics/system-design/third.html','<article>new lesson</article>')
        result=self.plan();self.assertNotIn(A,result['subjects']);self.assertNotIn(B,result['subjects']);self.assertIn(H,result['subjects'])
        self.assertIn('progress',result['applicationScenarios']);self.assertTrue(result['membershipChanged'])
    def test_untracked_unknown_asset_broadens_but_unrelated_notes_do_not(self):
        self.put('personal-notes.md','unrelated');self.assertEqual(self.plan()['subjects'],[])
        self.put('assets/new-unclassified.js','new executable')
        result=self.plan();self.assertTrue(result['broadRuntime']);self.assertFalse(result['reuseAllowed'])
    def test_orchestration_and_output_edits_do_not_schedule_catalog_rendering(self):
        for path in ['tools/verification/runner.py','tools/verification/outputs.py','tools/check_topics.py']:
            with self.subTest(path=path):
                self.put(path,'# changed orchestration, not a content assertion')
                result=self.plan(paths=[PATH])
                self.assertEqual(result['subjects'],[A])
                self.assertFalse(result['broadRuntime'])
                self.assertTrue(result['checkToolingChanged'])
    def test_application_checker_edit_selects_application_without_unrelated_pdfs(self):
        self.put('tests/dashboard/application_checks.py','# current shared UI checker')
        result=self.plan(paths=[PATH])
        self.assertEqual(result['subjects'],[A])
        self.assertIn('application',result['requiredProfiles'])
    def test_actual_print_assertion_change_keeps_catalog_coverage(self):
        self.put('tests/dashboard/print_checks.py','# changed complete-answer assertion')
        result=self.plan(paths=[PATH])
        self.assertEqual(set(result['subjects']),{A,B,H})
        self.assertIn('content',result['requiredProfiles'])
    def test_registered_acceptance_case_selects_only_its_model_consumers(self):
        path='tests/dashboard/visual-cases/request-flow/partial-failure.mjs'
        self.catalog['models']['partial-failure']['acceptanceCase']=path
        self.put(path,'export const cases=[{expected:1}]')
        self.put('assets/visuals/catalog.json',self.catalog)
        self.before=baseline.capture(self.root,self.root/'case-original.json')
        self.put(path,'export const cases=[{expected:2}]')
        result=self.plan();self.assertEqual(result['subjects'],[A]);self.assertFalse(result['broadRuntime'])
        self.assertEqual(result['models'],['partial-failure'])
    def test_batch_and_explicit_selection_do_not_accept_or_execute(self):
        roll={'batches':{'B01':{'members':[A]}}}
        result=self.plan(batch='B01',rollout=roll);self.assertEqual(result['subjects'],[A]);self.assertEqual(result['executionStatus'],'pending')
        with self.assertRaises(impact.ImpactError):self.plan(paths=['../outside'])
        with self.assertRaises(impact.ImpactError):self.plan(batch='missing',rollout=roll)

if __name__=='__main__':unittest.main()
