"""Immutable local originals and acceptance checkpoints, separate from evictable evidence."""
from __future__ import annotations

import copy
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import subprocess
import uuid

from tools import validate_content as vc

FEATURE = '006-migrate-anchored-lessons'
STATE = f'.specify/state/{FEATURE}'
STAGES = ('pending', 'researching', 'authored', 'reviewing', 'verifying', 'accepted')
SOURCE_ROOTS = ('topics/', 'assets/', 'tools/', 'tests/', 'research/', 'specs/003-', '.specify/templates/')
SOURCE_FILES = {'manifest.json', 'app.js', 'index.html', 'styles.css', 'tailwind.config.cjs', '.nojekyll', '.gitignore', 'AGENTS.md', 'docs/topic-publishing.md', '.agents/skills/topic-publish/SKILL.md', '.specify/memory/constitution.md', '.specify/memory/anchor-system.md'}
TOMBSTONES = {'assets/visuals/catalog.json', 'assets/visuals/catalog.schema.json'}


class BaselineError(ValueError):
    """Preservation, identity or acceptance could not be verified."""


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(',', ':'), ensure_ascii=False, allow_nan=False).encode()


def sha256(raw):
    return hashlib.sha256(raw).hexdigest()


def safe_path(root, relative):
    root = Path(root).resolve()
    if not isinstance(relative, str) or not relative or '\\' in relative:
        raise BaselineError('Expected a normalized repository-relative path')
    parts = PurePosixPath(relative)
    if parts.is_absolute() or '..' in parts.parts or ':' in relative or parts.as_posix() != relative:
        raise BaselineError('Unsafe repository path: ' + relative)
    path = root / relative
    # Refuse even an internal symlink: recorded identity must name the actual source.
    if any((root.joinpath(*parts.parts[:i])).is_symlink() for i in range(1, len(parts.parts) + 1)):
        raise BaselineError('Symbolic source path: ' + relative)
    if not path.resolve().is_relative_to(root):
        raise BaselineError('Path escapes repository')
    return path


def _sync_directory(directory):
    descriptor=os.open(directory,os.O_RDONLY|os.O_DIRECTORY)
    try:os.fsync(descriptor)
    finally:os.close(descriptor)


def atomic_json(path, value, *, exclusive=False):
    path = Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    data = json.dumps(value, indent=2, ensure_ascii=False, allow_nan=False) + '\n'
    temp = path.with_name(path.name + '.' + uuid.uuid4().hex + '.tmp')
    try:
        with temp.open('x') as out:
            out.write(data); out.flush(); os.fsync(out.fileno())
        if exclusive:
            try:os.link(temp,path)
            except FileExistsError as error:raise BaselineError(f'Refusing to overwrite {path}') from error
        else:os.replace(temp,path)
        _sync_directory(path.parent)
    finally:
        temp.unlink(missing_ok=True)


def git_output(root, *args, required=False):
    result = subprocess.run(['git', *args], cwd=root, capture_output=True)
    if result.returncode and required:
        raise BaselineError('Git discovery unavailable; use an explicit baseline and paths')
    return result.stdout.decode('utf-8') if not result.returncode else ''


def relevant_path(relative):
    parts = PurePosixPath(relative).parts
    return (relative in SOURCE_FILES or relative in TOMBSTONES or relative.startswith(SOURCE_ROOTS)) and not (
        any(p in ('.aws', '.codex', '.cache', '__pycache__', 'node_modules') for p in parts)
        or any(p.startswith('.env') for p in parts) or relative.startswith('docs/project/'))


def relevant_paths(root):
    raw = git_output(root, 'ls-files', '-z', '--cached', '--others', '--exclude-standard', required=True)
    paths = {p for p in raw.split('\0') if p and relevant_path(p)}
    return sorted(paths | SOURCE_FILES | TOMBSTONES)


def _object(root, raw):
    digest = sha256(raw); ref = f'{STATE}/objects/{digest}'; path = safe_path(root, ref)
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists():
        if sha256(path.read_bytes()) != digest:
            raise BaselineError('Corrupt original source object: ' + ref)
    else:
        temp=path.with_name('.'+digest+'.'+uuid.uuid4().hex+'.tmp')
        try:
            with temp.open('xb') as out:
                out.write(raw);out.flush();os.fsync(out.fileno())
            try:os.link(temp,path)
            except FileExistsError:
                if sha256(path.read_bytes()) != digest:raise BaselineError('Corrupt original source object: '+ref)
            _sync_directory(path.parent)
        finally:temp.unlink(missing_ok=True)
    return {'sha256': digest, 'source': ref, 'size': len(raw)}


def original_bytes(root, snapshot, relative):
    entry = snapshot['files'].get(relative)
    if entry is None or entry.get('missing'):
        raise BaselineError('Missing original source: ' + relative)
    path = safe_path(root, entry['source'])
    if not entry['source'].startswith(STATE + '/objects/') or not path.is_file():
        raise BaselineError('Missing durable original object: ' + relative)
    raw = path.read_bytes()
    if sha256(raw) != entry['sha256']:
        raise BaselineError('Corrupt original object digest: ' + relative)
    return raw


def _metadata(reader):
    manifest = json.loads(reader('manifest.json'))
    # index_manifest validates naming/path identity without requiring current files.
    index = vc.index_manifest(manifest, Path('/'), manifest)
    try:
        policy = json.loads(reader('tests/content/publishing.json'))
    except FileNotFoundError:
        policy = {}
    catalog, recall, semantic = {}, {}, {}
    for item in index.values():
        node = item['node']; tid = node['id']; path = item['relative_path']
        catalog[tid] = dict(id=tid, kind=node['kind'], title=node['title'], path=path, route=item['route'],
                            context=[dict(id=a['id'], title=a['title'], slug=a['slug']) for a in item['ancestors']])
        if node['kind'] != 'topic':
            continue
        article = vc.parsed_article(reader(path).decode()).root
        cards = [d for d in article.all('details') if d.has_class('kb-question')]
        recall[tid] = {'sectionIds': [s.attrs.get('id') for s in article.all('section') if 'data-section' in s.attrs],
                       'cards': [{'key': d.attrs.get('data-recall-id'), 'kind': d.attrs.get('data-recall-kind', 'foundational'),
                                  'prompt': next((s.text() for s in d.children if isinstance(s, vc.Element) and s.tag == 'summary'), ''),
                                  'originalText': d.text()} for d in cards]}
        record = policy.get('researchRecords', {}).get(tid, policy.get('researchDirectory', 'research/topics') + '/' + tid + '.json')
        try:
            digest = sha256(reader(record))
        except FileNotFoundError:
            digest = None
        semantic[tid] = {'standard': policy.get('lessonStandards', {}).get(tid), 'researchPath': record, 'researchSha256': digest}
    return catalog, recall, {'global': {k: v for k, v in policy.items() if k not in ('researchRecords', 'lessonStandards')}, 'byTopic': semantic}


def root_identity(snapshot):
    return sha256(canonical({'files': {p: {'missing': True} if e.get('missing') else {'sha256': e['sha256']} for p, e in snapshot['files'].items()},
                              'catalog': snapshot['catalog'], 'recall': snapshot['recall'], 'semanticMetadata': snapshot['semanticMetadata']}))


def build_snapshot(root, *, kind='preservation', parent=None, paths=None):
    root = Path(root).resolve()
    if kind not in ('preservation', 'accepted checkpoint'):
        raise BaselineError('Unsupported snapshot kind')
    files = copy.deepcopy(parent['files']) if parent else {}
    for relative in sorted(paths if paths is not None else relevant_paths(root)):
        if not relevant_path(relative):
            raise BaselineError('Not an eligible source input: ' + relative)
        path = safe_path(root, relative)
        if path.exists():
            if not path.is_file():
                raise BaselineError('Expected source file: ' + relative)
            entry = _object(root, path.read_bytes())
            entry['protected'] = parent['files'].get(relative, {}).get('protected', False) if parent else relative.startswith(('specs/003-', 'research/'))
            if parent and parent['files'].get(relative, {}).get('protected') and parent['files'][relative].get('sha256') != entry['sha256']:
                raise BaselineError('Protected original evidence changed: ' + relative)
            files[relative] = entry
        else:
            if parent and parent['files'].get(relative, {}).get('protected'):
                raise BaselineError('Protected original evidence removed: ' + relative)
            files[relative] = {'missing': True}
    snapshot = {'schemaVersion': 1, 'featureId': FEATURE, 'kind': kind,
                'capturedAt': datetime.now(timezone.utc).isoformat(),
                'gitProvenance': {'head': git_output(root, 'rev-parse', 'HEAD').strip(), 'branch': git_output(root, 'branch', '--show-current').strip()},
                'priorWork': git_output(root, 'status', '--short', '--untracked-files=all').splitlines(),
                'files': files, 'validationRefs': [], 'capabilities': [], 'parent': parent['id'] if parent else None}
    def read(relative):
        if relative not in files or files[relative].get('missing'):
            raise FileNotFoundError(relative)
        return original_bytes(root, snapshot, relative)
    snapshot['catalog'], snapshot['recall'], snapshot['semanticMetadata'] = _metadata(read)
    snapshot['rootIdentity'] = root_identity(snapshot)
    snapshot['id'] = snapshot['rootIdentity']
    return snapshot


def capture(root, output):
    output = Path(output)
    if output.exists():
        raise BaselineError('Refusing to overwrite original preservation snapshot')
    snapshot = build_snapshot(root)
    # Publication is atomic only after the captured relevant byte set remains current.
    for relative in set(relevant_paths(root)) | set(snapshot['files']):
        path=safe_path(root,relative)
        digest=sha256(path.read_bytes()) if path.is_file() else None
        if digest!=snapshot['files'].get(relative,{}).get('sha256'):
            raise BaselineError('Inputs changed during original capture; no snapshot published')
    atomic_json(output, snapshot, exclusive=True)
    return snapshot


def load_snapshot(root, reference):
    path = Path(reference)
    if not path.is_absolute():
        path = safe_path(root, path.as_posix())
    if not path.resolve().is_relative_to(Path(root).resolve()):
        raise BaselineError('Snapshot outside repository')
    snapshot = json.loads(path.read_text())
    if snapshot.get('schemaVersion') != 1 or snapshot.get('featureId') != FEATURE or snapshot.get('kind') not in ('preservation', 'accepted checkpoint'):
        raise BaselineError('Unsupported snapshot record')
    if root_identity(snapshot) != snapshot.get('rootIdentity'):
        raise BaselineError('Snapshot identity digest mismatch')
    expected_id = snapshot['rootIdentity'] if snapshot['kind'] == 'preservation' else sha256(canonical({
        'rootIdentity': snapshot['rootIdentity'], 'parent': snapshot['parent'],
        'validationRefs': snapshot['validationRefs'], 'capabilities': snapshot['capabilities']}))
    if snapshot.get('id') != expected_id:
        raise BaselineError('Snapshot acceptance identity digest mismatch')
    for relative, entry in snapshot['files'].items():
        safe_path(root, relative)
        if not entry.get('missing'):
            original_bytes(root, snapshot, relative)
    # Always derive section identities from immutable original HTML. The initial bootstrap
    # snapshot has empty section arrays; its byte identity is preserved, not rewritten.
    snapshot['resolvedSections'] = {}
    for tid, entry in snapshot['catalog'].items():
        if entry['kind'] == 'topic':
            article = vc.parsed_article(original_bytes(root, snapshot, entry['path']).decode()).root
            snapshot['resolvedSections'][tid] = [{'section': s.attrs['data-section'], 'id': s.attrs.get('id')} for s in article.all('section') if 'data-section' in s.attrs]
    return snapshot


def validate_rollout(rollout, preservation):
    if rollout.get('schemaVersion') != 1 or rollout.get('featureId') != FEATURE:
        raise BaselineError('Unsupported rollout version or feature identity')
    originals = rollout.get('inventorySource', {}).get('originalMembers', [])
    lessons = rollout.get('lessons', {})
    reconciliations = rollout.get('inventorySource', {}).get('reconciliations', [])
    if not isinstance(originals, list) or len(originals) != len(set(originals)):
        raise BaselineError('Duplicate original membership')
    if set(originals) != set(lessons):
        reconciled = {x.get('topicId') for x in reconciliations if x.get('rationale') and x.get('action') in ('add', 'remove', 'move')}
        if not (set(originals) ^ set(lessons)) <= reconciled:
            raise BaselineError('Membership changes need explicit reconciliation history')
    if rollout.get('platformReadiness', {}).get('status') not in ('pending', 'verified', 'stale', 'failed'):
        raise BaselineError('Invalid platform readiness')
    if rollout.get('platformReadiness', {}).get('status') == 'verified' and not rollout.get('currentCheckpoint'):
        raise BaselineError('Captured baseline is not verified platform readiness')
    batch_members = [i for batch in rollout.get('batches', {}).values() for i in batch.get('members', [])]
    if len(batch_members) != len(set(batch_members)) or set(batch_members) != set(lessons):
        raise BaselineError('Batch membership is incomplete or duplicated')
    exceptions = {x.get('topicId') for x in rollout.get('exceptions', []) if x.get('defect') and x.get('rationale') and x.get('validation')}
    for tid, entry in lessons.items():
        original = preservation['catalog'].get(tid)
        if original and any(entry.get(k) != original.get(k) for k in ('id', 'kind', 'title', 'path', 'route', 'context')) and tid not in exceptions:
            raise BaselineError('Original identity changed without concrete exception: ' + tid)
        if entry.get('stage') not in STAGES or entry.get('targetStandard') != '3.0.0':
            raise BaselineError('Invalid stage or target standard: ' + tid)
        if entry['stage'] == 'accepted':
            if not entry.get('evidence') or not entry.get('preview') or entry.get('acceptance') != 'pass' or not entry.get('acceptedInputDigest'):
                raise BaselineError('Accepted lesson lacks current acceptance evidence: ' + tid)
            _require_reviews(entry)


def _require_reviews(entry):
    for name in ('sources', 'editorial'):
        record = entry.get('reviews', {}).get(name, {})
        if record.get('outcome') != 'pass' or not record.get('findings') or not record.get('inputDigest'):
            raise BaselineError('Missing substantive ' + name + ' review')


def advance(rollout, topic_id, stage):
    entry = rollout['lessons'][topic_id]; old = entry['stage']
    if stage not in STAGES or STAGES.index(stage) != STAGES.index(old) + 1:
        raise BaselineError('Lesson stages cannot skip required work')
    if stage in ('verifying', 'accepted'):
        _require_reviews(entry)
    if stage == 'accepted' and (entry.get('acceptance') != 'pass' or not entry.get('evidence') or not entry.get('acceptedInputDigest')):
        raise BaselineError('Acceptance requires current release evidence')
    entry['stage'] = stage


def invalidate(rollout, topic_ids, reason):
    for tid in topic_ids:
        entry = rollout['lessons'][tid]
        entry['acceptance'] = 'stale'; entry['staleReason'] = reason
        if entry['stage'] in ('accepted', 'verifying'):
            entry['stage'] = 'reviewing'


def checkpoint(root, parent, checked_paths, gate, required_jobs, capabilities):
    """Gate is supplied by release orchestration; it revalidates job/artifact/input coverage."""
    if not required_jobs or not capabilities:
        raise BaselineError('Accepted checkpoint requires non-empty verified coverage')
    # Capture exactly the checked overlay. A second capture detects concurrent mutation
    # around the evidence validation; unrelated unfinished files stay in the working tree.
    proposed = build_snapshot(root, kind='accepted checkpoint', parent=parent, paths=checked_paths)
    results = gate.require_current(root, set(required_jobs))
    keys = {v['jobKey'] for v in results if v.get('executionStatus') == 'complete' and v.get('outcome') == 'pass'}
    if not set(required_jobs) <= keys:
        raise BaselineError('Missing required acceptance coverage')
    current = build_snapshot(root, kind='accepted checkpoint', parent=parent, paths=checked_paths)
    if proposed['rootIdentity'] != current['rootIdentity']:
        raise BaselineError('Inputs changed during checkpoint promotion')
    proposed['validationRefs'] = sorted(keys); proposed['capabilities'] = sorted(set(capabilities))
    proposed['id'] = sha256(canonical({'rootIdentity': proposed['rootIdentity'], 'parent': proposed['parent'], 'validationRefs': proposed['validationRefs'], 'capabilities': proposed['capabilities']}))
    output = safe_path(root, f"{STATE}/checkpoints/{proposed['id']}.json")
    if output.exists():
        previous = load_snapshot(root, output)
        if previous['rootIdentity'] != proposed['rootIdentity']:
            raise BaselineError('Conflicting immutable checkpoint')
    else:
        atomic_json(output, proposed, exclusive=True)
    return proposed


def write_rollout(root, path, rollout, preservation):
    validate_rollout(rollout, preservation)
    atomic_json(path, rollout)
    lines = ['# Shared Lesson Rollout', '', 'Generated from `rollout.json`; do not edit independently.', '',
             f"**Platform:** {rollout['platformReadiness']['status']}. **Accepted:** {sum(e['stage']=='accepted' for e in rollout['lessons'].values())} / {len(rollout['lessons'])}.", '',
             '| Batch | Lesson | Stage | Visual | Preview / evidence |', '| --- | --- | --- | --- | --- |']
    for tid, entry in rollout['lessons'].items():
        visual = entry.get('visual', {}); preview = entry.get('preview') or 'pending'
        lines.append(f"| {entry['batch']} | {entry['title']} (`{tid}`) | {entry['stage']} | {visual.get('family')} / {visual.get('model')} | {preview} |")
    Path(path).with_suffix('.md').write_text('\n'.join(lines) + '\n')


def load_rollout(root, path):
    rollout = json.loads(Path(path).read_text())
    original = load_snapshot(root, rollout['preservationSnapshot'])
    validate_rollout(rollout, original)
    identity_ref = rollout.get('preservationIdentities')
    if identity_ref:
        index = json.loads(safe_path(root, identity_ref).read_text())
        if index.get('snapshotId') != original['id'] or index.get('sections') != original['resolvedSections']:
            raise BaselineError('Original section identity index does not match captured source')
    checkpoint_ref = rollout.get('currentCheckpoint')
    current = load_snapshot(root, checkpoint_ref) if checkpoint_ref else None
    if current and (current['kind'] != 'accepted checkpoint' or not current['validationRefs'] or not current['capabilities']):
        raise BaselineError('Current checkpoint has no accepted capabilities')
    return rollout, original, current
