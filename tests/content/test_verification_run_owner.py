"""Bounded ownership shutdown, PID safety and abandoned-run recovery."""
import json
import os
from pathlib import Path
import signal
import subprocess
import sys
import tempfile
import time
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from tools.verification import run_owner as ro

class OwnerTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup);self.path=Path(self.temp.name)
        self.sentinel=subprocess.Popen([sys.executable,'-c','import time;time.sleep(60)'],stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        self.addCleanup(self.stop,self.sentinel)
        self.owner=ro.Owner(self.path);self.addCleanup(self.owner.close)
    @staticmethod
    def stop(process):
        if process.poll() is None:
            process.terminate()
            try:process.wait(timeout=2)
            except subprocess.TimeoutExpired:process.kill();process.wait(timeout=2)
    def wait_file(self,path):
        end=time.monotonic()+3
        while not path.exists() and time.monotonic()<end:time.sleep(.01)
        self.assertTrue(path.exists());return int(path.read_text())
    def test_graceful_worker_cleanup_preserves_unrelated_service(self):
        worker=self.owner.spawn([sys.executable,'-c','import time;time.sleep(60)'])
        self.owner.discover();result=self.owner.close(timeout=3)
        self.assertLess(result['seconds'],3);self.assertFalse(result['remaining']);self.assertIsNotNone(worker.poll());self.assertIsNone(self.sentinel.poll())
        self.assertEqual(self.owner.close(timeout=3),result)
    def test_detached_descendant_group_and_term_ignoring_child(self):
        child_path=self.path/'child.pid'
        script='import os,signal,time;signal.signal(signal.SIGTERM,signal.SIG_IGN);signal.signal(signal.SIGINT,signal.SIG_IGN);open('+repr(str(child_path))+',"w").write(str(os.getpid()));time.sleep(60)'
        worker_code='import subprocess,sys,time;subprocess.Popen([sys.executable,"-c",'+repr(script)+'],start_new_session=True);time.sleep(60)'
        worker=self.owner.spawn([sys.executable,'-c',worker_code]);child=self.wait_file(child_path)
        self.owner.discover();result=self.owner.close(timeout=3,grace=.1)
        self.assertFalse(result['remaining']);self.assertFalse(ro.alive(ro.identity(child)));self.assertIsNone(self.sentinel.poll())
        self.assertTrue(any(v['signal']=='SIGKILL' and v['pid']==child for v in result['signals']))
        self.assertIsNotNone(worker.poll())
    def test_pid_reuse_and_namespace_mismatch_never_signal(self):
        fake=ro.identity(self.sentinel.pid);fake['start']='not-the-real-start'
        self.assertFalse(ro.signal_owned(fake,signal.SIGKILL));self.assertIsNone(self.sentinel.poll())
        fake=ro.identity(self.sentinel.pid);fake['namespace']='not-this-namespace'
        self.assertFalse(ro.signal_owned(fake,signal.SIGKILL));self.assertIsNone(self.sentinel.poll())
    def test_stale_root_recovery_uses_recorded_token_and_start_identities(self):
        worker=self.owner.spawn([sys.executable,'-c','import time;time.sleep(60)']);self.owner.discover()
        data=json.loads(self.owner.record_path.read_text());data['supervisor']['start']='dead-supervisor';self.owner.record_path.write_text(json.dumps(data))
        result=ro.recover(self.path,timeout=3)
        self.assertTrue(result);self.assertFalse(any(r['remaining'] for r in result));worker.wait(timeout=2);self.assertIsNone(self.sentinel.poll())
    def test_live_supervisor_not_recovered_and_no_environment_logged(self):
        self.owner.spawn([sys.executable,'-c','import time;time.sleep(60)']);self.owner.discover()
        self.assertEqual(ro.recover(self.path,timeout=2),[])
        raw=self.owner.record_path.read_text();self.assertNotIn('PATH=',raw);self.assertNotIn('HOME=',raw)
        self.assertIn('nonce',raw)
    def test_timeout_and_failure_contexts_release_owned_workers(self):
        worker=None
        with self.assertRaisesRegex(RuntimeError,'job failed'):
            with ro.Owner(self.path/'failure') as owner:
                worker=owner.spawn([sys.executable,'-c','import time;time.sleep(60)'])
                raise RuntimeError('job failed')
        self.assertIsNotNone(worker.poll());self.assertIsNone(self.sentinel.poll())

if __name__=='__main__':unittest.main()
