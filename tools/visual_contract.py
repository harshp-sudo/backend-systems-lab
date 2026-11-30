"""Closed, inert visual declarations shared by authoring and browser validation."""
import json
import math
import re
from pathlib import Path

import jsonschema

SLUG = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*\Z')
DANGEROUS = {'__proto__', 'constructor', 'prototype'}
LIMITS = {'bytes': 8192, 'depth': 4, 'items': 64, 'label': 160}
ROOT = Path(__file__).resolve().parents[1]


def _fail(message):
    raise ValueError(message)


def _name(value):
    if not isinstance(value, str) or not SLUG.fullmatch(value) or value in DANGEROUS:
        _fail('Invalid visual identifier')


def _object(value, allowed, required=()):
    if not isinstance(value, dict) or set(value) - set(allowed) or not set(required) <= set(value):
        _fail('Unsupported or missing visual properties')
    if DANGEROUS & set(value):
        _fail('Unsafe dictionary key')


def asset_path(value, *, case=False, dependency=False):
    if not isinstance(value, str) or any(c in value for c in ('\\', '%', '?', '#', ':')):
        _fail('Invalid local visual path')
    parts = value.split('/')
    if any(part in ('', '.', '..') for part in parts):
        _fail('Noncanonical visual path')
    pattern = (r'tests/dashboard/visual-cases/(?:[a-z0-9-]+/)+[a-z0-9-]+\.mjs'
               if case else r'assets/js/visuals/(?:[a-z0-9-]+/)*[a-z0-9-]+\.(?:js|mjs)')
    if dependency and (value == 'assets/styles/visual-widgets.css' or
                       re.fullmatch(r'assets/visuals/(?:[a-z0-9-]+/)*[a-z0-9.-]+\.json', value)):
        return value
    if not re.fullmatch(pattern, value):
        _fail('Visual path is outside approved assets')
    return value


def _number(value):
    try:
        return type(value) in (int, float) and math.isfinite(value)
    except OverflowError:
        return False


def _matches_type(value, kind):
    return {'object': lambda: isinstance(value, dict), 'array': lambda: isinstance(value, list),
            'string': lambda: isinstance(value, str), 'boolean': lambda: type(value) is bool,
            'number': lambda: _number(value),
            'integer': lambda: _number(value) and value == math.floor(value),
            'null': lambda: value is None}.get(kind, lambda: False)()


def _bounded(value, depth=0):
    if isinstance(value, (dict, list)):
        depth += 1
        if depth > LIMITS['depth']:
            _fail('Visual configuration exceeds four container levels')
        if isinstance(value, list):
            if len(value) > LIMITS['items']:
                _fail('Visual configuration array exceeds 64 entries')
            children = value
        else:
            if any(not isinstance(k, str) or k in DANGEROUS or len(k) > LIMITS['label'] for k in value):
                _fail('Unsafe configuration key')
            children = value.values()
        for child in children:
            _bounded(child, depth)
    elif isinstance(value, str):
        if len(value) > LIMITS['label'] or any(0xD800 <= ord(c) <= 0xDFFF for c in value):
            _fail('Visual label exceeds 160 Unicode characters or has invalid Unicode')
    elif value is not None and type(value) is not bool and not _number(value):
        _fail('Configuration contains a non-JSON or nonfinite value')


def validate_schema(schema, depth=0):
    """Deliberately small JSON Schema subset; no references or extensions."""
    if depth > 16:
        _fail('Configuration schema is too deep')
    kinds = {
        'object': {'properties', 'required', 'additionalProperties'},
        'array': {'items', 'minItems', 'maxItems'},
        'string': {'minLength', 'maxLength'},
        'number': {'minimum', 'maximum'}, 'integer': {'minimum', 'maximum'},
        'boolean': set(), 'null': set()}
    if (not isinstance(schema, dict) or not isinstance(schema.get('type'), str)
            or schema['type'] not in kinds):
        _fail('Configuration schema needs one supported strict type')
    kind = schema['type']
    _object(schema, {'type', 'enum'} | kinds[kind], ['type'])
    if kind == 'object':
        properties = schema.get('properties', {})
        if schema.get('additionalProperties') is not False or not isinstance(properties, dict):
            _fail('Configuration objects must be closed')
        for key, child in properties.items():
            if not isinstance(key, str) or key in DANGEROUS or len(key) > 160:
                _fail('Unsafe schema property')
            validate_schema(child, depth + 1)
        required = schema.get('required', [])
        if (not isinstance(required, list) or any(not isinstance(k, str) for k in required)
                or len(set(required)) != len(required) or not set(required) <= set(properties)):
            _fail('Invalid required configuration properties')
    elif kind == 'array':
        if 'items' not in schema or 'maxItems' not in schema:
            _fail('Configuration arrays need bounded items')
        validate_schema(schema['items'], depth + 1)
    for lower, upper, cap in [('minItems', 'maxItems', 64), ('minLength', 'maxLength', 160)]:
        for bound in (lower, upper):
            if bound in schema and (type(schema[bound]) is not int or not 0 <= schema[bound] <= cap):
                _fail('Invalid configuration size bound')
        if schema.get(lower, 0) > schema.get(upper, cap):
            _fail('Inverted configuration size bounds')
    for bound in ('minimum', 'maximum'):
        if bound in schema and not _number(schema[bound]):
            _fail('Invalid numeric configuration bound')
    if schema.get('minimum', -math.inf) > schema.get('maximum', math.inf):
        _fail('Inverted numeric configuration bounds')
    if 'enum' in schema:
        enum = schema['enum']
        if (kind in ('object', 'array') or not isinstance(enum, list) or not enum or len(enum) > 64
                or any(not _matches_type(v, kind) for v in enum)):
            _fail('Invalid primitive configuration enum')
        for value in enum:
            _bounded(value)


def validate_catalog(catalog, root=None):
    _object(catalog, ['schemaVersion', 'contractVersion', 'families', 'models'],
            ['schemaVersion', 'contractVersion', 'families', 'models'])
    for version in ('schemaVersion', 'contractVersion'):
        if type(catalog[version]) is not int or catalog[version] != 1:
            _fail('Unsupported visual catalog version')
    families, models = catalog['families'], catalog['models']
    if not isinstance(families, dict) or not families or not isinstance(models, dict) or not models:
        _fail('Visual catalog requires families and models')
    for entries, model in ((families, False), (models, True)):
        for identity, entry in entries.items():
            _name(identity)
            required = {'module', 'revision', 'dependencies'}
            extra = {'family', 'configSchema', 'acceptanceCase', 'variant', 'legacy'} if model else {'defaultModel'}
            _object(entry, required | extra, required | ({'family', 'configSchema', 'acceptanceCase'} if model else set()))
            asset_path(entry['module'])
            if type(entry['revision']) is not int or entry['revision'] < 1:
                _fail('Visual revision must be a positive integer')
            deps = entry['dependencies']
            if not isinstance(deps, list) or any(not isinstance(d, str) for d in deps) or len(set(deps)) != len(deps):
                _fail('Visual dependencies must be unique local paths')
            for dependency in deps:
                asset_path(dependency, dependency=True)
            if model:
                if not isinstance(entry['family'], str) or entry['family'] not in families:
                    _fail('Unknown model family')
                validate_schema(entry['configSchema'])
                if entry['configSchema']['type'] != 'object':
                    _fail('Visual configuration root must be an object')
                asset_path(entry['acceptanceCase'], case=True)
                if 'variant' in entry:
                    _name(entry['variant'])
                if 'legacy' in entry and (entry['legacy'] is not True or identity != 'cache-flow'
                        or entry['family'] != 'cache-flow' or entry['module'] != 'assets/js/visuals/cache-flow.js'):
                    _fail('Legacy behavior belongs only to the preserved cache-flow model')
            if root is not None:
                for local in [entry['module'], *deps, *([entry['acceptanceCase']] if model else [])]:
                    path = Path(root) / local
                    if not path.resolve().is_relative_to(Path(root).resolve()) or not path.is_file():
                        _fail('Missing or escaping visual dependency: ' + local)
    for identity, family in families.items():
        if 'defaultModel' in family:
            default = family['defaultModel']
            if not isinstance(default, str) or default not in models or models[default]['family'] != identity:
                _fail('Invalid explicit visual default')
    # The checked-in meta-schema is an additional author-time contract, not runtime code.
    meta = json.loads((ROOT / 'assets/visuals/catalog.schema.json').read_text())
    try:
        jsonschema.Draft202012Validator(meta).validate(catalog)
    except jsonschema.ValidationError as exc:
        raise ValueError('Invalid visual catalog: ' + exc.message) from exc
    return catalog


def resolve_visual(catalog, family_id, model_id=None, raw='{}'):
    validate_catalog(catalog)
    _name(family_id)
    if family_id not in catalog['families']:
        _fail('Unknown visual family')
    family = catalog['families'][family_id]
    model_id = model_id if model_id is not None else family.get('defaultModel')
    _name(model_id)
    model = catalog['models'].get(model_id)
    if not model or model['family'] != family_id:
        _fail('Unknown or incompatible visual model')
    try:
        if not isinstance(raw, str) or len(raw.encode('utf-8')) > LIMITS['bytes']:
            _fail('Visual configuration exceeds 8 KiB')
        config = json.loads(raw, parse_constant=lambda value: _fail('Invalid JSON number'))
    except (json.JSONDecodeError, UnicodeError, RecursionError) as exc:
        raise ValueError('Malformed visual configuration') from exc
    if not isinstance(config, dict):
        _fail('Visual configuration must be an object')
    _bounded(config)
    try:
        jsonschema.Draft202012Validator(model['configSchema']).validate(config)
    except jsonschema.ValidationError as exc:
        raise ValueError('Invalid visual configuration: ' + exc.message) from exc
    return {'familyId': family_id, 'modelId': model_id, 'family': family, 'model': model, 'config': config}
