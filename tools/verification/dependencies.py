"""Verified local visual-module dependencies, independent of orchestration policy."""
import json
import posixpath
from pathlib import Path
import re
import subprocess
from functools import lru_cache
from . import baseline as b

@lru_cache(maxsize=1024)
def module_specifiers(source):
    # V8 parses static import/re-export syntax without linking or evaluating any code.
    # This covers compact/multiline syntax and escaped specifiers that regex misses.
    script="import vm from 'node:vm';import{readFileSync}from'node:fs';try{const m=new vm.SourceTextModule(JSON.parse(readFileSync(0,'utf8')));process.stdout.write(JSON.stringify({imports:m.dependencySpecifiers}));}catch(e){process.stdout.write(JSON.stringify({error:e.message}));}"
    try:
        result=subprocess.run(['node','--no-warnings','--experimental-vm-modules','--input-type=module','-e',script],
            input=json.dumps(source),text=True,capture_output=True,timeout=10,check=True)
        parsed=json.loads(result.stdout)
    except (OSError,subprocess.SubprocessError,ValueError) as error:
        raise ValueError('Cannot verify JavaScript module dependencies') from error
    if 'error' in parsed:raise ValueError('Invalid JavaScript module: '+parsed['error'])
    return tuple(parsed['imports'])


def _skip_trivia(source,cursor):
    while cursor<len(source):
        if source[cursor].isspace():cursor+=1
        elif source.startswith('/*',cursor):
            end=source.find('*/',cursor+2)
            if end<0:return len(source)
            cursor=end+2
        elif source.startswith('//',cursor):
            end=source.find('\n',cursor+2)
            if end<0:return len(source)
            cursor=end+1
        else:break
    return cursor


def fixed_dynamic_imports(source):
    values=[];unknown=False
    # Inspect every raw import keyword conservatively, including template expressions.
    # Benign examples may broaden; executable dynamic imports cannot silently disappear.
    for match in re.finditer(r'\bimport\b',source):
        cursor=_skip_trivia(source,match.end())
        if cursor>=len(source) or source[cursor]!='(':continue
        cursor=_skip_trivia(source,cursor+1)
        if cursor>=len(source) or source[cursor] not in ('"',"'"):
            unknown=True;continue
        start=cursor;quote=source[cursor];cursor+=1
        while cursor<len(source):
            if source[cursor]=='\\':cursor+=2;continue
            if source[cursor]==quote:break
            cursor+=1
        literal=source[start:cursor+1];cursor=_skip_trivia(source,cursor+1)
        if cursor>=len(source) or source[cursor]!=')':unknown=True;continue
        values.extend(module_specifiers('import '+literal+';'))
    return values,unknown


def dependency_closure(root, entry):
    """Conservative local ESM import closure. Unknown expressions never get a narrow key."""
    unknown, visited = [], set()
    module = entry.get('module')
    if not isinstance(module, str):
        return [], ['Model/family has no fixed module']
    declared = set(entry.get('dependencies', [])) | {module}
    def visit(relative):
        if relative in visited:
            return
        visited.add(relative)
        try:
            path = b.safe_path(root, relative)
            if not relative.startswith('assets/js/visuals/') or not path.is_file():
                raise b.BaselineError('Missing or unapproved visual module: ' + relative)
            source = path.read_text()
        except (OSError, ValueError) as error:
            unknown.append(str(error)); return
        try:
            static=list(module_specifiers(source))
            imports,unresolved=fixed_dynamic_imports(source)
        except ValueError as error:
            unknown.append(str(error)+' in '+relative);return
        if unresolved:unknown.append('Unresolved dynamic import in '+relative)
        for specifier in imports + static:
            if not specifier.startswith(('./', '../')) or any(c in specifier for c in ('?', '#', '\\', ':')):
                unknown.append('Unapproved import in ' + relative); continue
            resolved = posixpath.normpath(posixpath.join(posixpath.dirname(relative), specifier))
            visit(resolved)
    visit(module)
    if not visited <= declared:
        unknown.append('Undeclared transitive dependencies: ' + ', '.join(sorted(visited - declared)))
    for path in declared:
        try:
            if not b.safe_path(root, path).is_file():
                unknown.append('Missing declared dependency: ' + path)
        except b.BaselineError as error:
            unknown.append(str(error))
    return sorted(visited | declared), sorted(set(unknown))

