"""Public selection/exit/report contracts; expensive suites are injected sentinels."""
import json
from pathlib import Path
import subprocess
from unittest.mock import patch
from contextlib import redirect_stderr,redirect_stdout
import io
import unittest

from test_topic_publishing import PublishingFixture
from tools import check_topics as cli
from tools.verification import baseline

class ProfileTests(PublishingFixture):
    def setUp(self):
        super().setUp()
        (self.root/'tests/content').mkdir(parents=True,exist_ok=True)
        (self.root/'tests/content/publishing.json').write_text(json.dumps(self.expected))
        (self.root/'.gitignore').write_text('.cache/\n.specify/state/\n')
        subprocess.run(['git','init','-q'],cwd=self.root,check=True)
        self.report=self.root/'report.json'
    def args(self,*args):return cli.parse_args(list(args))
    def command(self,args):
        with redirect_stdout(io.StringIO()),redirect_stderr(io.StringIO()):return cli.main(args)
    def test_selection_modes_and_release_targets(self):
        self.assertEqual(self.args('--all').profile,'content')
        self.assertEqual(self.args('--all','--profile','release','--rollout','rollout.json').release_target,'rollout')
        self.assertEqual(self.args('--batch','B01','--rollout','rollout.json','--profile','release').release_target,'batch')
        self.assertEqual(self.args('--all','--profile','release','--release-target','platform','--rollout','rollout.json').release_target,'platform')
        for args in [[],['--all','--changed'],['--batch','B01'],['--all','--release-target','platform'],['--all','--profile','release','--release-target','batch'],['--changed','--profile','release','--release-target','rollout'],['--all','--jobs','3']]:
            with self.subTest(args=args),redirect_stderr(io.StringIO()),self.assertRaises(SystemExit):self.args(*args)
    def test_capture_mode_standalone_and_no_acceptance_claim(self):
        path=self.root/'original.json';report=self.report
        code=self.command(['--repo-root',str(self.root),'--capture-baseline',str(path),'--report',str(report)])
        self.assertEqual(code,0);data=json.loads(report.read_text());self.assertEqual(data['acceptanceResult'],'pending')
        self.assertEqual(json.loads(path.read_text())['capabilities'],[])
        self.assertEqual(self.command(['--repo-root',str(self.root),'--capture-baseline',str(path),'--report',str(report)]),1)
        for extra in [['--all'],['--profile','intrinsic'],['--baseline','manifest.json']]:
            with redirect_stderr(io.StringIO()),self.assertRaises(SystemExit):self.args('--capture-baseline','original.json',*extra)
    def test_focused_profile_never_dispatches_other_suites(self):
        for profile in ['content','widgets','application','compatibility','intrinsic']:
            calls=[]
            runners={p:(lambda context,p=p:calls.append(p) or {'outcome':'pass','jobs':[]}) for p in ['content','widgets','application','compatibility']}
            result=cli.execute_profile(profile,{'requiredProfiles':list(runners)},runners)
            self.assertEqual(calls,[] if profile=='intrinsic' else [profile]);self.assertEqual(result['acceptanceResult'],'pending')
            self.assertEqual(set(result['pendingProfiles']),set(runners)-set(calls))
        calls=[]
        runners={p:(lambda c,p=p:calls.append(p) or {'outcome':'pass','jobs':[]}) for p in ['content','widgets','application','compatibility']}
        cli.execute_profile('release',{'requiredProfiles':list(runners)},runners)
        self.assertEqual(set(calls),set(runners))
    def test_impact_only_runs_whole_catalog_intrinsic_but_no_expensive_runner(self):
        original=baseline.capture(self.root,self.root/'original.json')
        with patch.object(cli,'execute_profile',side_effect=AssertionError('browser must not run')),patch.object(cli.vc,'validate',wraps=cli.vc.validate) as intrinsic:
            code=self.command(['--repo-root',str(self.root),'--all','--baseline-state',str(self.root/'original.json'),'--impact-only','--report',str(self.report)])
        self.assertEqual(code,2);self.assertEqual(intrinsic.call_count,1)
        report=json.loads(self.report.read_text());self.assertEqual(report['intrinsic']['result'],'pass');self.assertEqual(report['acceptanceResult'],'pending');self.assertEqual(report['featureResult'],'pending')
    def test_legacy_static_only_keeps_zero_exit_with_pending_acceptance(self):
        code=self.command(['--repo-root',str(self.root),'--all','--static-only','--report',str(self.report)])
        self.assertEqual(code,0);report=json.loads(self.report.read_text());self.assertEqual(report['result'],'pending');self.assertEqual(report['acceptanceResult'],'pending')
    def test_rollout_without_current_checkpoint_fails_instead_of_using_head(self):
        rollout=self.root/'rollout.json';rollout.write_text(json.dumps({'currentCheckpoint':None}))
        code=self.command(['--repo-root',str(self.root),'--batch','B01','--rollout',str(rollout),'--report',str(self.report)])
        self.assertEqual(code,1);self.assertIn('checkpoint',json.loads(self.report.read_text())['reason'].lower())
    def test_exit_codes_include_pending_failure_and_interrupt(self):
        self.assertEqual(cli.result_exit({'scopeResult':'pass','acceptanceResult':'pass'}),0)
        self.assertEqual(cli.result_exit({'scopeResult':'pass','acceptanceResult':'pending'}),2)
        self.assertEqual(cli.result_exit({'scopeResult':'fail','acceptanceResult':'pending'}),1)
        self.assertEqual(cli.result_exit({'executionStatus':'interrupted','scopeResult':'pending','acceptanceResult':'pending'}),130)
    def test_diagnostic_and_preview_are_explicit_options(self):
        args=self.args('--paths','topics/domain/example.html','--no-cache','--preview-url','http://127.0.0.1:8000/')
        self.assertTrue(args.no_cache);self.assertEqual(args.preview_url,'http://127.0.0.1:8000/')
        with redirect_stderr(io.StringIO()),self.assertRaises(SystemExit):self.args('--all','--preview-url','https://example.com/')

if __name__=='__main__':unittest.main()
