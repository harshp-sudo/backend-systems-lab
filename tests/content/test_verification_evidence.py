"""Independent reusable jobs; tiny fixture artifacts are not browser acceptance."""
import asyncio
import json
from pathlib import Path
import sys
import tempfile
import threading
import time
import unittest
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from tools.verification import evidence as e

class EvidenceTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup);self.root=Path(self.temp.name)
        (self.root/'lesson.html').write_text('complete original lesson')
        (self.root/'checker.py').write_text('contract version one')
        (self.root/'policy.json').write_text(json.dumps({'lessonStandards':{'a':'3.0.0','b':'2.0.0'}}))
        self.store=e.Store(self.root,self.root/'evidence');self.count=0;self.mutex=threading.Lock()
    def definition(self,theme='light',**overrides):
        values=dict(check_id='lesson.print',version='1',subject='a',files=('lesson.html',),checker_files=('checker.py',),projections=(e.Projection('policy.json',('lessonStandards','a')),),dimensions={'theme':theme,'viewport':360,'base':'/backend-lab/'},versions={'browser':'fixture-browser-1'},assertions=('all-text','no-controls'),artifacts=(e.Artifact('pdf','application/pdf','full answers',('readable',)),))
        values.update(overrides);return e.Definition(**values)
    def runner(self,job,output):
        with self.mutex:self.count+=1
        path=output/'complete.pdf';path.write_bytes(b'%PDF fixture only, not an actual rendered document')
        return {'assertions':{'all-text':True,'no-controls':True},'artifacts':[{'name':'pdf','path':str(path),'type':'application/pdf','purpose':'full answers','assertions':{'readable':True}}]}
    def test_complete_result_reused_with_original_timing_and_consumer_provenance(self):
        d=self.definition();first=self.store.execute(d,self.runner);other=e.Store(self.root,self.root/'evidence');again=other.execute(d,self.runner)
        self.assertEqual(self.count,1);self.assertFalse(first['consumption']['reused']);self.assertTrue(again['consumption']['reused'])
        self.assertEqual(first['runId'],again['runId']);self.assertNotEqual(first['consumption']['runId'],again['consumption']['runId'])
        self.assertEqual(first['startedAt'],again['startedAt']);self.assertEqual(first['seconds'],again['seconds'])
    def test_own_projection_checker_dimensions_and_tools_only(self):
        d=self.definition();a=self.store.plan(d)['jobKey']
        (self.root/'policy.json').write_text(json.dumps({'lessonStandards':{'a':'3.0.0','b':'3.0.0'}}))
        self.assertEqual(a,self.store.plan(d)['jobKey'])
        (self.root/'policy.json').write_text(json.dumps({'lessonStandards':{'a':'3.1.0','b':'3.0.0'}}))
        self.assertNotEqual(a,self.store.plan(d)['jobKey'])
        self.assertNotEqual(self.store.plan(d)['jobKey'],self.store.plan(self.definition('dark'))['jobKey'])
        self.assertNotEqual(self.store.plan(d)['jobKey'],self.store.plan(self.definition(versions={'browser':'v2'}))['jobKey'])
        a=self.store.plan(d)['jobKey'];(self.root/'checker.py').write_text('new checker');self.assertNotEqual(a,self.store.plan(d)['jobKey'])
    def test_artifact_corruption_only_invalidates_dependent_theme(self):
        light=self.store.execute(self.definition(),self.runner);dark=self.store.execute(self.definition('dark'),self.runner)
        Path(dark['artifacts'][0]['path']).write_bytes(b'corrupt')
        self.assertTrue(self.store.execute(self.definition(),self.runner)['consumption']['reused'])
        self.assertFalse(self.store.execute(self.definition('dark'),self.runner)['consumption']['reused']);self.assertEqual(self.count,3)
        Path(light['artifacts'][0]['path']).unlink();self.assertFalse(self.store.execute(self.definition(),self.runner)['consumption']['reused'])
    def test_missing_assertion_or_artifact_cannot_pass(self):
        def incomplete(job,out):
            result=self.runner(job,out);result['assertions'].pop('all-text');return result
        with self.assertRaisesRegex(e.EvidenceError,'assertion'):self.store.execute(self.definition(),incomplete)
        self.assertIsNone(self.store.lookup(self.store.plan(self.definition())))
        def wrong_type(job,out):
            result=self.runner(job,out);result['artifacts'][0]['type']='text/plain';return result
        with self.assertRaisesRegex(e.EvidenceError,'artifact'):self.store.execute(self.definition(),wrong_type)
    def test_same_key_concurrent_consumers_produce_once(self):
        def slow(job,out):time.sleep(.08);return self.runner(job,out)
        other=e.Store(self.root,self.root/'evidence')
        with ThreadPoolExecutor(max_workers=2) as pool:
            f=pool.submit(self.store.execute,self.definition(),slow);g=pool.submit(other.execute,self.definition(),slow);values=[f.result(),g.result()]
        self.assertEqual(self.count,1);self.assertEqual(sorted(x['consumption']['reused'] for x in values),[False,True])
    def test_midrun_mutation_yields_stale_and_no_reusable_pass(self):
        job=self.store.plan(self.definition())
        def mutate(j,out):
            result=self.runner(j,out);(self.root/'lesson.html').write_text('changed during run');return result
        result=self.store.execute(self.definition(),mutate)
        self.assertEqual(result['outcome'],'stale');self.assertIsNone(self.store.lookup(job))
    def test_interruption_leaves_pending_and_releases_lease(self):
        def cancel(job,out):raise KeyboardInterrupt()
        with self.assertRaises(KeyboardInterrupt):self.store.execute(self.definition(),cancel)
        rows=list((self.root/'evidence/runs').glob('*/jobs/*.json'))
        records=[json.loads(p.read_text()) for p in rows]
        self.assertTrue(any(r.get('executionStatus')=='interrupted' and r.get('outcome')=='pending' for r in records))
        self.assertEqual(self.store.execute(self.definition(),self.runner)['outcome'],'pass')
    def test_record_tampering_unknown_key_and_no_cache_diagnostic(self):
        first=self.store.execute(self.definition(),self.runner)
        record=self.root/'evidence/results'/f"{first['jobKey']}.json";value=json.loads(record.read_text());value['coverage']['all-text']=False;record.write_text(json.dumps(value))
        self.assertIsNone(self.store.lookup(self.store.plan(self.definition())))
        good=self.store.execute(self.definition(),self.runner)
        diagnostic=self.store.execute(self.definition(),self.runner,no_cache=True)
        self.assertTrue(diagnostic['diagnostic']);self.assertNotEqual(good['artifacts'][0]['path'],diagnostic['artifacts'][0]['path'])
        self.assertTrue(self.store.execute(self.definition(),self.runner)['consumption']['reused'])
        unknown=self.definition(cacheable=False)
        self.assertFalse(self.store.execute(unknown,self.runner)['consumption']['reused']);self.assertFalse(self.store.execute(unknown,self.runner)['consumption']['reused'])
    def test_release_gate_rechecks_inputs_artifacts_and_required_coverage(self):
        d=self.definition();result=self.store.execute(d,self.runner);gate=e.Gate(self.store,[d])
        self.assertEqual(gate.require_current(self.root,{result['jobKey']})[0]['outcome'],'pass')
        with self.assertRaises(e.EvidenceError):gate.require_current(self.root,{'unknown'})
        (self.root/'lesson.html').write_text('new revision')
        with self.assertRaises(e.EvidenceError):gate.require_current(self.root,{result['jobKey']})
    def test_async_cancellation_releases_lease_and_async_consumers_share_artifact(self):
        async def probe():
            entered=asyncio.Event()
            async def interrupted(job,out):
                entered.set();await asyncio.sleep(60)
            task=asyncio.create_task(self.store.execute_async(self.definition(),interrupted))
            await entered.wait();task.cancel()
            with self.assertRaises(asyncio.CancelledError):await task
            async def normal(job,out):
                await asyncio.sleep(.02);return self.runner(job,out)
            results=await asyncio.gather(self.store.execute_async(self.definition(),normal),self.store.execute_async(self.definition(),normal))
            self.assertEqual(self.count,1);self.assertEqual(sorted(r['consumption']['reused'] for r in results),[False,True])
        asyncio.run(probe())
    def test_source_review_cannot_be_generated_from_an_all_pass_flag(self):
        d=self.definition(check_id='lesson.editorial',artifacts=())
        with self.assertRaisesRegex(e.EvidenceError,'review'):
            self.store.execute(d,lambda j,out:{'assertions':{'all-text':True,'no-controls':True},'artifacts':[],'review':{'allPass':True}})

if __name__=='__main__':unittest.main()
