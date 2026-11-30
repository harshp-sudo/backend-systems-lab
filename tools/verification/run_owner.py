"""Bounded task-owned process cleanup, including detached browser descendants.

Never infer ownership from a command name or an arbitrary process group. Every signal
requires an exact OS start/boot/namespace identity previously proved by ancestry/token.
"""
from __future__ import annotations

from contextlib import contextmanager
import json
import os
from pathlib import Path
import signal
import subprocess
import threading
import time
import uuid

from .baseline import atomic_json, canonical, sha256
from .evidence import process_identity

TOKEN = 'BACKEND_LAB_VERIFY_OWNER'


def identity(pid):
    result = process_identity(pid)
    if result is None:
        return None
    try:
        raw = Path(f'/proc/{pid}/stat').read_text(); fields = raw[raw.rindex(')') + 2:].split()
        result.update(state=fields[0], parent=int(fields[1]), group=int(fields[2]))
        return result
    except (OSError, ValueError, IndexError):
        return None


def alive(record):
    if not isinstance(record, dict):
        return False
    current = identity(record.get('pid'))
    return bool(current and current['state'] != 'Z' and all(current.get(k) == record.get(k) for k in ('pid', 'start', 'boot', 'namespace')))


def signal_owned(record, number, *, nonce=None):
    if not nonce or record.get('nonce') != nonce or record.get('pid') in (os.getpid(), os.getppid()) or not alive(record):
        return False
    try:
        os.kill(record['pid'], number)
        return True
    except ProcessLookupError:
        return False


def _has_token(pid, nonce):
    try:
        # Compare only our exact inert ownership token; never retain/log other values.
        return (TOKEN + '=' + nonce).encode() in Path(f'/proc/{pid}/environ').read_bytes().split(b'\0')
    except (OSError, ValueError):
        return False


class Owner:
    def __init__(self, directory, *, _record=None):
        self.directory = Path(directory).resolve(); self.directory.mkdir(parents=True, exist_ok=True)
        self.nonce = _record['nonce'] if _record else uuid.uuid4().hex
        self.record_path = self.directory / (self.nonce + '.json')
        self.record = _record or {'schemaVersion': 1, 'nonce': self.nonce, 'supervisor': identity(os.getpid()),
                                  'status': 'running', 'processes': [], 'groups': [], 'servers': [], 'heartbeat': time.time()}
        self.workers = []; self._logs = []; self._closed = None; self._lock = threading.RLock()
        self._stop = threading.Event(); self._watcher = None
        self._save()

    def _save(self):
        self.record['heartbeat'] = time.time()
        atomic_json(self.record_path, self.record)

    def spawn(self, command, *, cwd=None, env=None):
        if self._closed:
            raise RuntimeError('Cannot spawn after owner cleanup')
        child_env = dict(os.environ); child_env.update(env or {}); child_env[TOKEN] = self.nonce
        log = (self.directory / (self.nonce + f'.worker-{len(self.workers)}.log')).open('ab', buffering=0)
        try:
            worker = subprocess.Popen(command, cwd=cwd, env=child_env, start_new_session=True,
                                      stdin=subprocess.DEVNULL, stdout=log, stderr=subprocess.STDOUT)
        except BaseException:
            log.close(); raise
        self._logs.append(log); self.workers.append(worker)
        with self._lock:
            record = identity(worker.pid)
            if record:
                record['nonce'] = self.nonce; record['role'] = 'worker'; self.record['processes'].append(record)
            self._save()
        # Observe descendants while parents still exist. Token discovery also recovers
        # a browser that reparented between two samples or after an uncatchable death.
        if self._watcher is None:
            self._watcher = threading.Thread(target=self._watch, name='verification-owner', daemon=True)
            self._watcher.start()
        return worker

    def _watch(self):
        while not self._stop.wait(.1):
            try:
                self.discover()
            except OSError:
                # Foreground close/recovery reports any process still alive. The watcher
                # must never manufacture successful cleanup after a sampling failure.
                continue

    def external_server(self, address):
        with self._lock:
            self.record['servers'].append({'address': address, 'owned': False}); self._save()

    def discover(self, *, token_scan=False):
        with self._lock:
            known = {p['pid']: p for p in self.record['processes'] if alive(p)}
            processes = {pid: identity(pid) for pid in known}
            # Follow owned process/thread child lists during normal work. Avoid scanning
            # every unrelated process environment twenty times per second.
            pending = list(processes)
            while pending:
                pid = pending.pop()
                parent = processes.get(pid)
                if not parent or not alive(parent):
                    continue
                try:
                    tasks = list(Path(f'/proc/{pid}/task').iterdir())
                except OSError:
                    continue
                for task in tasks:
                    try:
                        children = (task/'children').read_text().split()
                    except OSError:
                        continue
                    for child in children:
                        child = int(child)
                        if child in processes:
                            continue
                        value = identity(child)
                        if value and value['state'] != 'Z' and value['parent'] == pid and alive(parent):
                            processes[child] = value; pending.append(child)
            # Full exact-token discovery is reserved for cleanup/recovery, covering a
            # detached descendant reparented between samples without broad name matching.
            if token_scan:
                for path in Path('/proc').iterdir():
                    if path.name.isdigit() and int(path.name) not in processes and _has_token(int(path.name), self.nonce):
                        value = identity(int(path.name))
                        if value and value['state'] != 'Z':
                            processes[value['pid']] = value
            records = []
            for pid in sorted(processes):
                value = processes[pid]
                if not value or pid in (os.getpid(), os.getppid()) or not alive(value):
                    continue
                value.update(nonce=self.nonce, role=known.get(pid, {}).get('role', 'descendant'))
                records.append(value)
            changed = [(p['pid'],p['start'],p['group'],p['role']) for p in records] != [(p['pid'],p['start'],p['group'],p['role']) for p in self.record['processes']]
            self.record['processes'] = records
            self.record['groups'] = sorted({r['group'] for r in records})
            if changed or time.time()-self.record.get('heartbeat', 0) >= 1:
                self._save()
            return records

    def close(self, *, timeout=30, grace=3):
        with self._lock:
            if self._closed is not None:
                return self._closed
        started = time.monotonic(); timeout = max(.1, min(float(timeout), 30)); deadline = started + timeout
        self._stop.set()
        if self._watcher and self._watcher is not threading.current_thread():
            self._watcher.join(timeout=min(.5, timeout / 5))
        # Give workers a bounded opportunity to close contexts/servers and checkpoint.
        # Individual identity-checked signaling also covers detached groups without
        # risking an unrelated process that happens to share a group number.
        phase_deadlines = [(signal.SIGINT, min(deadline, started + max(0, grace))),
                           (signal.SIGTERM, min(deadline, started + max(.1, timeout * .55))),
                           (signal.SIGKILL, deadline)]
        sent = []
        self.discover(token_scan=True)
        for number, phase_end in phase_deadlines:
            phase_sent = set()
            while time.monotonic() < phase_end:
                for worker in self.workers:
                    worker.poll()
                records = self.discover()
                if not records:
                    break
                for record in records:
                    if (record['pid'], record['start']) not in phase_sent and signal_owned(record, number, nonce=self.nonce):
                        phase_sent.add((record['pid'], record['start']))
                        sent.append({'pid': record['pid'], 'start': record['start'], 'signal': number.name})
                time.sleep(min(.025, max(0, phase_end - time.monotonic())))
            if not self.discover(token_scan=True):
                break
        for worker in self.workers:
            try:
                worker.wait(timeout=max(0, deadline - time.monotonic()))
            except subprocess.TimeoutExpired:
                pass
        remaining = self.discover(token_scan=True)
        for log in self._logs:
            log.close()
        self._closed = {'seconds': time.monotonic() - started, 'remaining': remaining, 'signals': sent,
                        'outcome': 'pass' if not remaining else 'fail'}
        self.record.update(status='closed' if not remaining else 'cleanup-failed', cleanup=self._closed)
        self._save()
        return self._closed

    def __enter__(self):
        return self

    def __exit__(self, *error):
        self.close()


def recover(directory, *, timeout=30):
    """Recover only verifiably abandoned runs; never replace a live supervisor."""
    directory = Path(directory); results = []
    if not directory.exists():
        return results
    started = time.monotonic()
    for path in sorted(directory.glob('*.json')):
        try:
            record = json.loads(path.read_text())
            if record.get('schemaVersion') != 1 or record.get('status') == 'closed' or alive(record.get('supervisor')):
                continue
            nonce = record.get('nonce', '')
            if len(nonce) != 32 or any(c not in '0123456789abcdef' for c in nonce) or path.stem != nonce:
                continue
            # PID namespaces differ between restricted and external invocations. Do not
            # reinterpret a foreign namespace's numeric PID as a current local owner.
            current = identity(os.getpid())
            if not current or record.get('supervisor', {}).get('namespace') != current['namespace']:
                continue
            remaining_time = max(.1, min(30, timeout) - (time.monotonic() - started))
            owner = Owner(directory, _record=record)
            result = owner.close(timeout=remaining_time, grace=.1)
            if not result['remaining']:
                journals = directory.parent/'runs'/nonce/'jobs'
                for journal in journals.glob('*.json'):
                    job = json.loads(journal.read_text())
                    if job.get('runId') == nonce and job.get('executionStatus') in ('queued','running'):
                        job.update(executionStatus='interrupted',outcome='pending',recoveredAt=time.time())
                        job.pop('recordDigest',None);job['recordDigest']=sha256(canonical(job))
                        atomic_json(journal,job)
            results.append({'nonce': nonce, **result, 'recoveredAfterUncatchableStop': True})
        except (OSError, ValueError, KeyError, TypeError):
            # Corrupt ownership cannot authorize a signal. Keep it visible for diagnosis.
            results.append({'record': str(path), 'outcome': 'fail', 'remaining': ['ownership-unverified']})
    return results
