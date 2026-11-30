"""Durable originals, semantic identity and checked-overlay acceptance contracts."""
import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from tools.verification import baseline as b

A='a1cef6f2-5f76-4376-980d-64af99310ec8'
H='d3825659-12c2-4fc8-b6fe-bdd050762da3'
PATH='topics/system-design/lesson.html'
SECTIONS=['hook-eli5','big-picture','mechanics','trade-offs','pitfalls','mastery']

class BaselineTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup);self.root=Path(self.temp.name)
        self.put('manifest.json',{'schemaVersion':1,'roots':[{'id':H,'kind':'hub','title':'System Design','slug':'system-design','children':[{'id':A,'kind':'topic','title':'Lesson','slug':'lesson'}]}]})
        self.put('tests/content/publishing.json',{'researchDirectory':'research/topics','lessonStandards':{A:'3.0.0'},'researchRecords':{A:f'research/topics/{A}.json'}})
        self.put(f'research/topics/{A}.json',{'queries':['original']})
        self.put(PATH,'<article>'+''.join(f'<section data-section="{s}" id="{s}">content</section>' for s in SECTIONS)+'<details class="kb-question" data-recall-id="reason"><summary>Why this boundary?</summary>Because of ownership.</details></article>')
        self.put('topics/system-design/_overview.html','<article>roadmap</article>')
        subprocess.run(['git','init','-q'],cwd=self.root,check=True)
        subprocess.run(['git','add','manifest.json'],cwd=self.root,check=True)
    def put(self,p,value):
        path=self.root/p;path.parent.mkdir(parents=True,exist_ok=True);path.write_text(json.dumps(value) if isinstance(value,dict) else value);return path
    def capture(self):return b.capture(self.root,self.root/'original.json')
    def test_capture_includes_untracked_and_durable_originals(self):
        snap=self.capture();self.assertEqual(snap['capabilities'],[]);self.assertEqual(snap['kind'],'preservation')
        self.put(PATH,'changed');self.assertIn('Why this boundary?',b.original_bytes(self.root,snap,PATH).decode())
        self.assertEqual(snap['recall'][A]['sectionIds'],SECTIONS)
        self.assertTrue(any(PATH in s for s in snap['priorWork']))
        self.assertTrue(b.load_snapshot(self.root,self.root/'original.json'))
    def test_refuse_overwrite_and_never_recreate_missing_object(self):
        snap=self.capture()
        with self.assertRaisesRegex(b.BaselineError,'overwrite'):self.capture()
        (self.root/snap['files'][PATH]['source']).unlink()
        with self.assertRaisesRegex(b.BaselineError,'original|object'):b.load_snapshot(self.root,self.root/'original.json')
    def test_sensitive_and_mutable_files_excluded(self):
        for p in ['.env','docs/project/raw.md','.aws/key','other-user-notes.md','.cache/result.json']:
            self.put(p,'must never capture')
        self.put('assets/js/new.js','export const ready=true')
        snap=self.capture()
        self.assertIn('assets/js/new.js',snap['files'])
        self.assertFalse(any(p in snap['files'] for p in ['.env','docs/project/raw.md','.aws/key','other-user-notes.md','.cache/result.json']))
    def test_tombstone_projections_and_corruption(self):
        snap=self.capture();self.assertEqual(snap['files']['assets/visuals/catalog.json'],{'missing':True})
        self.assertEqual(snap['semanticMetadata']['byTopic'][A]['standard'],'3.0.0')
        self.assertEqual(snap['recall'][A]['cards'][0]['prompt'],'Why this boundary?')
        (self.root/snap['files'][PATH]['source']).write_text('corrupt')
        with self.assertRaisesRegex(b.BaselineError,'digest|corrupt'):b.load_snapshot(self.root,self.root/'original.json')
    def rollout(self,snap):
        return {'schemaVersion':1,'featureId':b.FEATURE,'inventorySource':{'originalMembers':[A],'reconciliations':[]},'preservationSnapshot':'original.json','currentCheckpoint':None,'platformReadiness':{'status':'pending','evidence':[]},'batches':{'B01':{'members':[A]}},'lessons':{A:{**snap['catalog'][A],'stage':'pending','targetStandard':'3.0.0','batch':'B01','preservationRef':snap['id'],'visual':{'family':'request-flow','model':'partial-failure'},'reviews':{},'evidence':[],'preview':None,'instructions':'Delay a request'}},'exceptions':[]}
    def test_rollout_schema_drift_stages_and_candidate_status(self):
        snap=self.capture();roll=self.rollout(snap);b.validate_rollout(roll,snap)
        bad=copy.deepcopy(roll);bad['featureId']='other'
        with self.assertRaises(b.BaselineError):b.validate_rollout(bad,snap)
        bad=copy.deepcopy(roll);bad['lessons'][A]['stage']='accepted'
        with self.assertRaisesRegex(b.BaselineError,'accept|evidence'):b.validate_rollout(bad,snap)
        bad=copy.deepcopy(roll);bad['lessons'][A]['title']='Renamed'
        with self.assertRaisesRegex(b.BaselineError,'identity|exception'):b.validate_rollout(bad,snap)
        bad=copy.deepcopy(roll);bad['lessons']['new']={}
        with self.assertRaisesRegex(b.BaselineError,'reconcil|membership'):b.validate_rollout(bad,snap)
        self.assertIsNone(roll['currentCheckpoint'])
    def test_stale_and_stage_transitions_cannot_skip_review(self):
        snap=self.capture();roll=self.rollout(snap)
        with self.assertRaises(b.BaselineError):b.advance(roll,A,'accepted')
        b.advance(roll,A,'researching');b.advance(roll,A,'authored');b.advance(roll,A,'reviewing')
        b.invalidate(roll,[A],'changed input');self.assertNotEqual(roll['lessons'][A]['stage'],'accepted')
        self.assertEqual(roll['lessons'][A]['acceptance'],'stale')
    def test_checkpoint_requires_current_verified_coverage_and_checked_overlay(self):
        snap=self.capture();self.put(PATH,'checked change');self.put('assets/js/pending.js','unfinished')
        class Gate:
            def require_current(self,root,required):
                if required!={'job'}:raise b.BaselineError('missing required coverage')
                return [{'jobKey':'job','executionStatus':'complete','outcome':'pass'}]
        with self.assertRaises(b.BaselineError):b.checkpoint(self.root,snap,[PATH],Gate(),set(),['content'])
        accepted=b.checkpoint(self.root,snap,[PATH],Gate(),{'job'},['content'])
        self.assertEqual(accepted['kind'],'accepted checkpoint');self.assertEqual(accepted['parent'],snap['id'])
        self.assertNotIn('assets/js/pending.js',accepted['files'])
        self.assertEqual(b.original_bytes(self.root,snap,PATH).decode().count('Why this boundary?'),1)
        self.assertEqual(b.original_bytes(self.root,accepted,PATH),b'checked change')
    def test_capture_rejects_concurrent_source_mutation_without_publishing_metadata(self):
        original=b._metadata
        def changed(reader):
            result=original(reader);self.put(PATH,'concurrent edit');return result
        with patch.object(b,'_metadata',side_effect=changed),self.assertRaisesRegex(b.BaselineError,'changed during'):
            self.capture()
        self.assertFalse((self.root/'original.json').exists())
    def test_exclusive_metadata_publication_never_leaves_partial_target(self):
        target=self.root/'point.json'
        with patch.object(b.os,'link',side_effect=OSError('simulated publication interruption')),self.assertRaises(OSError):
            b.atomic_json(target,{'complete':'snapshot'},exclusive=True)
        self.assertFalse(target.exists());self.assertFalse(list(self.root.glob('point.json.*.tmp')))
    def test_normalized_root_identity_is_port_and_host_independent(self):
        snap=self.capture();again=b.build_snapshot(self.root,kind='preservation')
        self.assertEqual(snap['rootIdentity'],again['rootIdentity'])
        self.assertNotIn(str(self.root),json.dumps(snap['files']))

if __name__=='__main__':unittest.main()
