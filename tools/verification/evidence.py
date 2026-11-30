"""Canonical independently reusable check results with artifact integrity and keyed leases."""
from __future__ import annotations

import asyncio
from concurrent.futures import CancelledError as FutureCancelledError
from contextlib import contextmanager, asynccontextmanager
from dataclasses import dataclass, field
from datetime import datetime, timezone
import copy
import fcntl
import json
import os
from pathlib import Path
import threading
import time
import uuid

from .baseline import BaselineError, atomic_json, canonical, safe_path, sha256


class EvidenceError(BaselineError):
    """Current complete acceptance evidence could not be established."""


@dataclass(frozen=True)
class Projection:
    path: str
    keys: tuple[str, ...]
    selector: str = 'keys'


@dataclass(frozen=True)
class Artifact:
    name: str
    type: str
    purpose: str
    assertions: tuple[str, ...]


@dataclass(frozen=True)
class Definition:
    check_id: str
    version: str
    subject: str
    files: tuple[str, ...] = ()
    checker_files: tuple[str, ...] = ()
    projections: tuple[Projection, ...] = ()
    dimensions: dict = field(default_factory=dict)
    versions: dict = field(default_factory=dict)
    assertions: tuple[str, ...] = ()
    artifacts: tuple[Artifact, ...] = ()
    cacheable: bool = True

    def contract(self):
        if not self.check_id or not self.version or not self.subject or not self.assertions:
            raise EvidenceError('Check identity, version, subject and required assertions are mandatory')
        if len(set(self.assertions)) != len(self.assertions) or len({a.name for a in self.artifacts}) != len(self.artifacts):
            raise EvidenceError('Duplicate assertion or artifact names')
        return {'checkId': self.check_id, 'contractVersion': self.version, 'subject': self.subject,
                'files': sorted(set(self.files)), 'checkerModules': sorted(set(self.checker_files)),
                'projections': sorted([{'path': p.path, 'keys': list(p.keys), 'selector': p.selector} for p in self.projections], key=canonical),
                'dimensions': self.dimensions, 'versions': self.versions, 'assertions': sorted(self.assertions),
                'artifacts': [{'name': a.name, 'type': a.type, 'purpose': a.purpose, 'assertions': sorted(a.assertions)} for a in self.artifacts],
                'cacheable': self.cacheable}


def _now():
    return datetime.now(timezone.utc).isoformat()


def process_identity(pid=None):
    """Linux start ticks plus boot identity prevent PID reuse across boots/namespaces."""
    pid = os.getpid() if pid is None else pid
    try:
        text = Path(f'/proc/{pid}/stat').read_text(); fields = text[text.rindex(')') + 2:].split()
        return {'pid': int(pid), 'start': fields[19], 'boot': Path('/proc/sys/kernel/random/boot_id').read_text().strip(),
                'namespace': os.readlink(f'/proc/{pid}/ns/pid')}
    except (OSError, ValueError, IndexError):
        return None


class Store:
    def __init__(self, root, directory, *, run_id=None):
        self.root = Path(root).resolve(); self.directory = Path(directory).resolve()
        self.run_id = run_id or uuid.uuid4().hex
        if not self.run_id.isalnum():
            raise EvidenceError('Invalid run identity')
        self.directory.mkdir(parents=True, exist_ok=True)
        self._consumptions = []; self._consumption_lock = threading.Lock()

    def plan(self, definition):
        contract = json.loads(canonical(definition.contract())); inputs = {}
        for relative in sorted(set(definition.files) | set(definition.checker_files)):
            path = safe_path(self.root, relative)
            if path.is_file():
                inputs['file:' + relative] = sha256(path.read_bytes())
            elif relative in definition.checker_files:
                raise EvidenceError('Missing checker module: ' + relative)
            elif path.exists():
                raise EvidenceError('Expected file input: ' + relative)
            else:
                inputs['file:' + relative] = {'missing': True}
        for projection in definition.projections:
            path = safe_path(self.root, projection.path)
            if path.is_file() and projection.selector == 'article-controls':
                from tools import validate_content as vc
                source = path.read_text(); article = vc.parsed_article(source).root
                inv = vc.article_inventory(source)
                value = {'foundationalKeys': inv['foundationalKeys'], 'interviewKeys': inv['interviewKeys'],
                         'sections': [(s.attrs.get('data-section'), s.attrs.get('id')) for s in article.all('section') if 'data-section' in s.attrs]}
            elif path.is_file():
                try:
                    value = json.loads(path.read_text())
                except (ValueError, UnicodeError) as error:
                    raise EvidenceError('Invalid projected JSON input: ' + projection.path) from error
                if projection.selector == 'catalog':
                    from tools import validate_content as vc
                    index = vc.index_manifest(value, self.root, value)
                    item = next((i for i in index.values() if i['node']['id'] == projection.keys[0]), None)
                    value = ({'id': item['node']['id'], 'kind': item['node']['kind'], 'title': item['node']['title'],
                              'path': item['relative_path'], 'route': item['route'],
                              'context': [{'id': n['id'], 'title': n['title'], 'slug': n['slug']} for n in item['ancestors']],
                              'children': [{'id': n['id'], 'kind': n['kind'], 'title': n['title'], 'slug': n['slug']} for n in item['node'].get('children', [])]} if item else {'$missing': True})
                elif projection.selector == 'topic-policy':
                    tid = projection.keys[0]
                    value = {'standard': value.get('lessonStandards', {}).get(tid),
                             'researchPath': value.get('researchRecords', {}).get(tid, value.get('researchDirectory', 'research/topics') + '/' + tid + '.json'),
                             'global': {k: v for k, v in value.items() if k not in ('lessonStandards', 'researchRecords', 'researchDirectory')}}
                elif projection.selector != 'keys':
                    raise EvidenceError('Unknown input projection selector')
                for key in (projection.keys if projection.selector == 'keys' else ()):
                    if not isinstance(value, dict) or key not in value:
                        value = {'$missing': True}; break
                    value = value[key]
            elif path.exists():
                raise EvidenceError('Expected projected file: ' + projection.path)
            else:
                value = {'$missingFile': True}
            pointer = projection.path + '#' + projection.selector + '/' + '/'.join(k.replace('~', '~0').replace('/', '~1') for k in projection.keys)
            inputs['json:' + pointer] = sha256(canonical(value))
        identity = {'definition': contract, 'inputDigests': inputs}
        return {'jobKey': sha256(canonical(identity)), **identity}

    @contextmanager
    def lease(self, key, *, timeout=30, cancel=None):
        if len(key) != 64 or any(c not in '0123456789abcdef' for c in key):
            raise EvidenceError('Invalid job key')
        lockdir = self.directory / 'leases'; lockdir.mkdir(exist_ok=True)
        path = lockdir / (key + '.lock'); started = time.monotonic()
        # Kernel locks survive namespace boundaries and release on process death. Do not
        # steal locks or signal a PID based only on stale JSON ownership metadata.
        with path.open('a+') as handle:
            while True:
                if cancel is not None and cancel.is_set():
                    raise asyncio.CancelledError()
                try:
                    fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB); break
                except BlockingIOError:
                    if time.monotonic() - started >= timeout:
                        raise EvidenceError('Timed out waiting for owned job lease: ' + key)
                    time.sleep(.025)
            owner = {'runId': self.run_id, 'owner': process_identity(), 'acquiredAt': _now()}
            handle.seek(0); handle.truncate(); json.dump(owner, handle); handle.flush()
            try:
                yield
            finally:
                handle.seek(0); handle.truncate(); handle.flush()
                fcntl.flock(handle, fcntl.LOCK_UN)

    def _artifact(self, authored, requirement, output):
        path = Path(authored.get('path', '')).resolve()
        if not path.is_relative_to(output.resolve()) or not path.is_file() or path.is_symlink():
            raise EvidenceError('Missing or unsafe required artifact: ' + requirement.name)
        if authored.get('type') != requirement.type or authored.get('purpose') != requirement.purpose:
            raise EvidenceError('Incorrect artifact type/purpose: ' + requirement.name)
        assertions = authored.get('assertions', {})
        if any(assertions.get(a) is not True for a in requirement.assertions):
            raise EvidenceError('Missing artifact assertions: ' + requirement.name)
        return {'name': requirement.name, 'path': str(path), 'sha256': sha256(path.read_bytes()), 'bytes': path.stat().st_size,
                'type': requirement.type, 'purpose': requirement.purpose, 'assertions': assertions}

    def _validate(self, job, record):
        if record.get('jobKey') != job['jobKey'] or record.get('definition') != job['definition'] or record.get('inputDigests') != job['inputDigests']:
            return False
        if record.get('executionStatus') != 'complete' or record.get('outcome') != 'pass':
            return False
        raw = {k: v for k, v in record.items() if k != 'recordDigest'}
        if record.get('recordDigest') != sha256(canonical(raw)):
            return False
        if any(record.get('coverage', {}).get(a) is not True for a in job['definition']['assertions']):
            return False
        artifacts = {a.get('name'): a for a in record.get('artifacts', [])}
        if len(artifacts) != len(record.get('artifacts', [])):
            return False
        for required in job['definition']['artifacts']:
            actual = artifacts.get(required['name'], {}); path = Path(actual.get('path', ''))
            if not path.is_absolute() or not path.resolve().is_relative_to(self.directory) or path.is_symlink() or not path.is_file():
                return False
            if any(actual.get(k) != required[k] for k in ('type', 'purpose')) or any(actual.get('assertions', {}).get(a) is not True for a in required['assertions']):
                return False
            if sha256(path.read_bytes()) != actual.get('sha256') or path.stat().st_size != actual.get('bytes'):
                return False
        try:
            self._review(job, record.get('review'))
        except EvidenceError:
            return False
        return True

    def lookup(self, job):
        if not job['definition']['cacheable']:
            return None
        path = self.directory / 'results' / (job['jobKey'] + '.json')
        try:
            record = json.loads(path.read_text())
            return record if self._validate(job, record) else None
        except (OSError, ValueError, TypeError, KeyError):
            return None

    def _review(self, job, review):
        if job['definition']['checkId'] not in ('lesson.editorial', 'lesson.sources'):
            return
        if not isinstance(review, dict) or review.get('subject') != job['definition']['subject'] or review.get('inputDigests') != job['inputDigests']:
            raise EvidenceError('Missing input-specific substantive review')
        findings = review.get('findings')
        if not isinstance(findings, list) or not findings or any(not isinstance(f, dict) or not all(isinstance(f.get(k), str) and f[k].strip() for k in ('criterion', 'finding', 'evidence')) for f in findings):
            raise EvidenceError('Missing substantive review findings')

    def _consume(self, record, reused):
        result = copy.deepcopy(record)
        result['consumption'] = {'runId': self.run_id, 'reused': reused, 'consumedAt': _now(), 'executionRunId': record['runId']}
        with self._consumption_lock:
            self._consumptions.append({'jobKey': record['jobKey'], **result['consumption']})
            atomic_json(self.directory / 'runs' / self.run_id / 'consumptions.json', self._consumptions)
        return result

    def execute(self, definition, runner, *, no_cache=False, _cancel=None):
        job = self.plan(definition); key = job['jobKey']
        with self.lease(key, cancel=_cancel):
            if not no_cache:
                reusable = self.lookup(job)
                if reusable is not None:
                    return self._consume(reusable, True)
            # Recompute after waiting: a caller cannot execute under an obsolete key.
            if self.plan(definition) != job:
                raise EvidenceError('Inputs changed while waiting for a job lease; re-plan required')
            execution_id = uuid.uuid4().hex
            output = self.directory / ('diagnostics' if no_cache else 'artifacts') / key / execution_id
            output.mkdir(parents=True, exist_ok=False)
            journal = self.directory / 'runs' / self.run_id / 'jobs' / (key + '.json')
            record = {**job, 'executionStatus': 'running', 'outcome': 'pending', 'runId': self.run_id,
                      'owner': process_identity(), 'startedAt': _now(), 'diagnostic': no_cache, 'coverage': {}, 'artifacts': []}
            atomic_json(journal, record); started = time.monotonic()
            try:
                result = runner(job, output)
                coverage = result.get('assertions', {})
                if any(coverage.get(a) is not True for a in definition.assertions):
                    raise EvidenceError('Required check assertion missing or failed')
                authored = result.get('artifacts', [])
                artifacts = {a.get('name'): a for a in authored}
                if len(artifacts) != len(authored):
                    raise EvidenceError('Duplicate artifact names')
                actual_artifacts = []
                for requirement in definition.artifacts:
                    if requirement.name not in artifacts:
                        raise EvidenceError('Required artifact missing: ' + requirement.name)
                    actual_artifacts.append(self._artifact(artifacts[requirement.name], requirement, output))
                self._review(job, result.get('review'))
                record.update(executionStatus='complete', outcome='pass', coverage=coverage, artifacts=actual_artifacts,
                              review=result.get('review'), details=result.get('details', {}))
                if self.plan(definition) != job:
                    record['outcome'] = 'stale'
            except BaseException as error:
                record.update(executionStatus='interrupted' if isinstance(error, (KeyboardInterrupt, SystemExit, asyncio.CancelledError)) else 'complete',
                              outcome='pending' if isinstance(error, (KeyboardInterrupt, SystemExit, asyncio.CancelledError)) else 'fail',
                              error={'type': type(error).__name__, 'message': str(error)})
                raise
            finally:
                record.update(finishedAt=_now(), seconds=time.monotonic() - started)
                record['recordDigest'] = sha256(canonical(record))
                atomic_json(journal, record)
            if record['outcome'] == 'pass' and definition.cacheable and not no_cache:
                # Keep an immutable copy of this execution; canonical index may replace a
                # corrupt predecessor, but valid normal matches were consumed above.
                atomic_json(output / 'result.json', record, exclusive=True)
                atomic_json(self.directory / 'results' / (key + '.json'), record)
            return self._consume(record, False)


    async def execute_async(self, definition, runner, *, no_cache=False):
        loop = asyncio.get_running_loop()
        submitted = []
        stopped = threading.Event()
        def bridge(job, output):
            if stopped.is_set():
                raise asyncio.CancelledError()
            future = asyncio.run_coroutine_threadsafe(runner(job, output), loop)
            submitted.append(future)
            if stopped.is_set():
                future.cancel()
            try:
                return future.result()
            except FutureCancelledError:
                raise asyncio.CancelledError() from None
        worker = asyncio.create_task(asyncio.to_thread(self.execute, definition, bridge, no_cache=no_cache, _cancel=stopped))
        try:
            return await asyncio.shield(worker)
        except asyncio.CancelledError:
            stopped.set()
            for future in submitted:
                future.cancel()
            try:
                await asyncio.wait_for(asyncio.shield(worker), timeout=5)
            except (asyncio.CancelledError, asyncio.TimeoutError):
                pass
            raise


class Gate:
    """Final acceptance revalidates the original planned keys and every required artifact."""
    def __init__(self, store, definitions):
        self.store = store
        self.jobs = {store.plan(d)['jobKey']: d for d in definitions}

    def require_current(self, root, required):
        if Path(root).resolve() != self.store.root or not required or not set(required) <= self.jobs.keys():
            raise EvidenceError('Missing required acceptance definitions')
        records = []
        for key in sorted(required):
            job = self.store.plan(self.jobs[key])
            if job['jobKey'] != key:
                raise EvidenceError('Required acceptance inputs are stale')
            record = self.store.lookup(job)
            if record is None:
                raise EvidenceError('Missing complete current evidence/artifacts: ' + key)
            records.append(record)
        return records
