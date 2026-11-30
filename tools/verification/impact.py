"""Select by semantic dependencies, never by physical metadata co-location."""
from __future__ import annotations

import json
import posixpath
from pathlib import Path
import re

from tools import validate_content as vc
from . import baseline as b


class ImpactError(b.BaselineError):
    pass


SHARED = {'index.html', 'app.js', 'styles.css', 'tailwind.config.cjs', '.nojekyll','assets/visuals/catalog.schema.json'}
POLICY = {'.specify/memory/constitution.md', '.specify/memory/anchor-system.md'}
CATALOG = 'assets/visuals/catalog.json'


def _read_json(root, path, default=None):
    file = b.safe_path(root, path)
    return json.loads(file.read_text()) if file.is_file() else default


def _old_json(root, snapshot, path, default=None):
    entry = snapshot['files'].get(path, {})
    return json.loads(b.original_bytes(root, snapshot, path)) if entry and not entry.get('missing') else default


from .dependencies import dependency_closure


def changed_inputs(root, snapshot):
    paths = set(snapshot['files']) | set(b.relevant_paths(root)); changed = []
    for relative in sorted(paths):
        current = b.safe_path(root, relative)
        digest = b.sha256(current.read_bytes()) if current.is_file() else None
        old = snapshot['files'].get(relative, {})
        if digest != old.get('sha256'):
            if old.get('protected'):
                raise ImpactError('Protected original evidence changed: ' + relative)
            changed.append(relative)
    return changed


def plan(root, snapshot, *, paths=(), all_nodes=False, batch=None, rollout=None):
    root = Path(root).resolve()
    explicit = set(paths)
    for relative in explicit:
        try:
            b.safe_path(root, relative)
        except b.BaselineError as error:
            raise ImpactError(str(error)) from error
    actual = changed_inputs(root, snapshot)
    changed = set(actual) | explicit
    manifest = _read_json(root, 'manifest.json')
    index = vc.index_manifest(manifest, root, manifest)
    items = {v['node']['id']: v for v in index.values()}
    by_path = {v['relative_path']: tid for tid, v in items.items()}
    for path in explicit:
        if path.startswith('topics/') and path.endswith('.html') and path not in by_path:
            raise ImpactError('Selected HTML is not in the current catalog: ' + path)
    selected, reasons = set(), {}
    def select(tid, reason):
        if tid in items:
            selected.add(tid); reasons.setdefault(tid, [])
            if reason not in reasons[tid]:
                reasons[tid].append(reason)
    def broad(reason):
        for tid in items:
            select(tid, reason)
    if all_nodes:
        broad('explicit whole-catalog selection')
    if batch is not None:
        if not rollout or batch not in rollout.get('batches', {}):
            raise ImpactError('Batch selection requires a valid rollout and batch ID')
        for tid in rollout['batches'][batch]['members']:
            if tid not in items:
                raise ImpactError('Batch member missing from current manifest: ' + tid)
            select(tid, 'explicit batch ' + batch)
    for path in changed:
        if path in by_path:
            select(by_path[path], 'changed or explicitly selected content: ' + path)
    old_catalog = snapshot['catalog']
    current_ids = {tid for tid, item in items.items() if item['node']['kind'] == 'topic'}
    old_ids = {tid for tid, item in old_catalog.items() if item['kind'] == 'topic'}
    membership = current_ids != old_ids
    application, compatibility, unknown = set(), set(), []
    if 'manifest.json' in changed:
        for tid, item in items.items():
            node = item['node']; old = old_catalog.get(tid)
            context = [dict(id=a['id'], title=a['title'], slug=a['slug']) for a in item['ancestors']]
            identity = dict(id=tid, kind=node['kind'], title=node['title'], path=item['relative_path'], route=item['route'], context=context)
            if identity != old:
                select(tid, 'changed manifest identity/context')
            if node['kind'] == 'hub':
                before_children = sorted(k for k, v in old_catalog.items() if len(v['context']) > 1 and v['context'][-2]['id'] == tid)
                if before_children != sorted(c['id'] for c in node['children']):
                    select(tid, 'changed immediate-child roadmap')
        # Full membership affects progress, while each unchanged PDF key excludes it.
        if membership:
            application.add('progress'); compatibility.add('membership')
        if selected or set(items) != set(old_catalog):
            application.add('navigation')
    policy = _read_json(root, 'tests/content/publishing.json', {})
    old_policy = snapshot['semanticMetadata']['global']
    global_policy = {k: v for k, v in policy.items() if k not in ('lessonStandards', 'researchRecords', 'researchDirectory')}
    if global_policy != {k: v for k, v in old_policy.items() if k != 'researchDirectory'}:
        broad('changed global content/research contract')
    for tid in current_ids:
        record = policy.get('researchRecords', {}).get(tid, policy.get('researchDirectory', 'research/topics') + '/' + tid + '.json')
        source = b.safe_path(root, record)
        projection = {'standard': policy.get('lessonStandards', {}).get(tid), 'researchPath': record,
                      'researchSha256': b.sha256(source.read_bytes()) if source.is_file() else None}
        if projection != snapshot['semanticMetadata']['byTopic'].get(tid) or record in explicit:
            select(tid, 'changed own standard/resolved research input')
    catalog = _read_json(root, CATALOG, {})
    old_visuals = _old_json(root, snapshot, CATALOG, {})
    models, model_changes, closures, consumers = catalog.get('models', {}), set(), {}, {}
    for tid, item in items.items():
        if item['node']['kind'] != 'topic':
            continue
        article = vc.parsed_article(item['path'].read_text()).root
        for element in article.all():
            if 'data-visual-widget' not in element.attrs:
                continue
            family = element.attrs['data-visual-widget']
            model = element.attrs.get('data-visual-model') or catalog.get('families', {}).get(family, {}).get('defaultModel')
            if model in models:
                consumers.setdefault(model, set()).add(tid)
    for model, entry in models.items():
        closure, errors = dependency_closure(root, entry); closures[model] = closure
        case=entry.get('acceptanceCase')
        if changed.intersection(closure) or (case and case in changed) or entry != old_visuals.get('models', {}).get(model):
            model_changes.add(model)
            if errors:
                unknown.extend(errors)
            for tid in consumers.get(model, ()):
                select(tid, 'changed semantic visual model: ' + model)
    broad_runtime = False
    tooling_changed=False
    tool_profiles=set()
    model_inputs = {p for closure in closures.values() for p in closure if p.startswith('assets/js/visuals/models/')}
    case_inputs={v.get('acceptanceCase') for v in models.values() if v.get('acceptanceCase')}
    for path in changed:
        if path in SHARED:
            broad_runtime = True; broad('shared host/runtime: ' + path); application.add('host')
            if path == 'app.js':
                compatibility.add('learning')
        elif path in POLICY:
            broad('changed global teaching requirements: ' + path)
        elif path == CATALOG:
            def common(value):
                return {k: v for k, v in value.items() if k != 'models'}
            if common(catalog) != common(old_visuals):
                broad_runtime = True; broad('shared visual catalog/family contract'); application.add('host')
        elif path.startswith('assets/') and path not in model_inputs:
            broad_runtime = True; broad('shared or unclassified asset: ' + path); application.add('host')
            if path not in snapshot['files'] and not path.startswith(('assets/styles/', 'assets/js/visuals/shared/', 'assets/js/visuals/families/')):
                unknown.append('Unclassified new asset: ' + path)
            if any(name in path for name in ('learning-state', 'learning-store', 'router', 'backup')):
                compatibility.add('learning')
        elif path in case_inputs:
            pass  # Already selected by its semantic-model consumer entry above.
        elif path.startswith('tests/dashboard/visual-cases/'):
            unknown.append('Unregistered semantic acceptance case: '+path)
        elif path in {'tools/check_topics.py','tools/verification/runner.py','tools/verification/worker.py',
                      'tools/verification/outputs.py','tools/verification/run_owner.py','tools/verification/impact.py'}:
            tooling_changed=True
        elif path.startswith('tests/content/') or path.startswith('tests/dashboard/test_'):
            tooling_changed=True
        elif path in {'tests/dashboard/application_checks.py','tests/dashboard/check_dashboard.py'}:
            tooling_changed=True;tool_profiles.update(('application','compatibility'))
        elif path=='tests/dashboard/compatibility_checks.py':
            tooling_changed=True;tool_profiles.add('compatibility')
        elif path in {'tests/dashboard/widget_checks.py','tests/dashboard/check_visual_widgets.py',
                      'tests/dashboard/visual-case-runner.mjs','tools/visual_contract.py'} or path.startswith('tests/dashboard/fixtures/'):
            tooling_changed=True;tool_profiles.add('widgets')
            for tids in consumers.values():
                for tid in tids:select(tid,'changed lesson visual checker')
        elif path in {'tests/dashboard/content_checks.py','tests/dashboard/print_checks.py','tests/dashboard/browser_support.py',
                      'tools/validate_content.py','tools/verification/inputs.py','tools/verification/evidence.py',
                      'tools/verification/baseline.py','tools/verification/dependencies.py','tools/verification/__init__.py'}:
            tooling_changed=True
            broad('changed content/check dependency: '+path)
            if path not in {'tests/dashboard/print_checks.py','tests/dashboard/content_checks.py'}:
                tool_profiles.update(('application','compatibility','widgets'))
        elif path.startswith(('tools/verification/','tests/dashboard/')):
            tooling_changed=True;unknown.append('Unclassified verification dependency: '+path)

    if unknown:
        broad_runtime = True; broad('unresolved dependency requires conservative broad coverage'); application.add('host')
    profiles = {'intrinsic'}|tool_profiles
    if selected:
        profiles.add('content')
    if model_changes or broad_runtime:
        profiles.add('widgets')
    if application:
        profiles.add('application')
    if compatibility:
        profiles.add('compatibility')
    ordered = [tid for tid in items if tid in selected]
    return {'executionStatus': 'pending', 'changedInputs': actual, 'explicitInputs': sorted(explicit), 'subjects': ordered,
            'paths': [items[tid]['relative_path'] for tid in ordered], 'reasons': reasons, 'models': sorted(model_changes),
            'modelClosures': closures, 'modelConsumers': {m: sorted(v) for m, v in consumers.items()},
            'broadRuntime': broad_runtime, 'membershipChanged': membership,'checkToolingChanged':tooling_changed,
            'applicationScenarios': sorted(application), 'compatibilityScenarios': sorted(compatibility),
            'requiredProfiles': sorted(profiles), 'unknownReasons': sorted(set(unknown)), 'reuseAllowed': not unknown}
