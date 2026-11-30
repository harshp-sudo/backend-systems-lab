"""Current inventory/record coverage is independent of frozen historical prose audits."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
ROOT=Path(__file__).resolve().parents[2];sys.path.insert(0,str(ROOT))
from tools.verification import baseline

def load(name):
    spec=importlib.util.spec_from_file_location(name,ROOT/'tests/dashboard'/f'{name}.py')
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module
app=load('application_checks');compat=load('compatibility_checks')

class CurrentCompatibilityTests(unittest.TestCase):
    def test_current_inventory_does_not_require_historical_body_equality(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp);manifest=json.loads((ROOT/'manifest.json').read_text());leaf=manifest['roots'][0]['children'][0]['children'][0]['children'][0]
            path='topics/system-design/'+leaf['slug']+'.html';node={k:v for k,v in leaf.items() if k!='children'}
            data={'schemaVersion':1,'roots':[{'id':manifest['roots'][0]['id'],'kind':'hub','title':'System Design','slug':'system-design','children':[node]}]}
            (root/'manifest.json').write_text(json.dumps(data));(root/'topics/system-design').mkdir(parents=True)
            (root/'topics/system-design/_overview.html').write_text('<article>roadmap</article>')
            (root/path).write_text((ROOT/('topics/system-design/backend-architecture/core-system-topologies/'+leaf['slug']+'.html')).read_text())
            subprocess.run(['git','init','-q'],cwd=root,check=True);snap=baseline.capture(root,root/'original.json')
            (root/path).write_text((root/path).read_text().replace('<h1>','<!-- rewritten prose fixture -->\n<h1>',1))
            inventory=app.current_inventory(root);self.assertEqual(inventory['topicCount'],1)
            result=compat.preservation_report(root,snap)
            self.assertEqual(result['structuralResult'],'pass');self.assertEqual(result['bodyChanged'],[leaf['id']])
            self.assertEqual(result['semanticReviewRequired'],[leaf['id']])
    def test_seeded_records_cover_complete_current_and_unknown_inventory(self):
        snap=baseline.load_snapshot(ROOT,ROOT/'specs/006-migrate-anchored-lessons/preservation-baseline.json')
        payload=compat.seeded_backup(ROOT,snap)
        current={tid for tid,n in snap['catalog'].items() if n['kind']=='topic'}
        self.assertTrue(current<=payload['state']['topics'].keys());self.assertIn('archived-topic',payload['state']['topics'])
        for tid in current:
            self.assertTrue({v['key'] for v in snap['recall'][tid]['cards']}<=payload['state']['topics'][tid]['confidence'].keys())
            self.assertIn('temporarily-unmatched-question',payload['state']['topics'][tid]['confidence'])
        original=copy.deepcopy(payload['state']);compat.assert_preserved(original,payload['state'])
        changed=copy.deepcopy(original);changed['topics'].pop('archived-topic')
        with self.assertRaises(AssertionError):compat.assert_preserved(original,changed)
    def test_representative_routes_do_not_scale_shared_ui_journeys_per_lesson(self):
        nodes=app.catalog(ROOT);representatives=app.representatives(ROOT)
        self.assertLess(len(representatives),len(nodes)/4);self.assertTrue(any(n['kind']=='topic' for n in representatives));self.assertTrue(any(n['kind']=='hub' for n in representatives))
        self.assertEqual([n['id'] for n in representatives],[n['id'] for n in app.representatives(ROOT)])
    def test_historical_migration_remains_explicit_and_unchanged(self):
        old=load('check_dashboard')
        self.assertIn('MIGRATION',old.SCENARIOS)
        # Intentionally do not execute the exhaustive frozen-body journey here.
        self.assertNotIn('MIGRATION',app.CURRENT_SCENARIOS)
        self.assertNotIn('migration_learning',compat.CURRENT_SCENARIOS)

if __name__=='__main__':unittest.main()
