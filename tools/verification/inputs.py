"""Exact subject/runtime projections shared by checks with separate UI contracts."""
import posixpath
from pathlib import Path
import re
from tools import validate_content as vc
from . import evidence as ev
from .dependencies import dependency_closure

def host_inputs(root):
    root=Path(root); files={'index.html','app.js','.nojekyll'}
    source=(root/'index.html').read_text() if (root/'index.html').exists() else ''
    for path in re.findall(r'(?:src|href)=[\'"](\./[^\'"]+)[\'"]',source):
        files.add(posixpath.normpath(path))
    visited=set()
    def visit(path):
        if path in visited:return
        visited.add(path)
        file=root/path
        if not file.is_file() or file.suffix not in ('.js','.mjs','.css'):return
        for value in re.findall(r'(?:from\s*|import\s*\(\s*)[\'"](\.[^\'"]+)[\'"]',file.read_text()):
            child=posixpath.normpath(posixpath.join(posixpath.dirname(path),value))
            # Semantic definitions/models are selected through the trusted catalog below.
            if child.startswith(('assets/js/visuals/models/','assets/js/visuals/families/')) or child=='assets/js/visuals/cache-flow.js':continue
            if not (root/child).resolve().is_relative_to(root.resolve()):raise ValueError('Host dependency escapes repository')
            files.add(child);visit(child)
    for path in list(files):visit(path)
    return sorted(files)


def subject_inputs(root,item):
    root=Path(root);tid=item['node']['id'];files=set(host_inputs(root));files.add(item['relative_path'])
    projections=[ev.Projection('manifest.json',(tid,),selector='catalog')]
    if item['node']['kind']=='topic':
        projections.append(ev.Projection('tests/content/publishing.json',(tid,),selector='topic-policy'))
        policy=vc.load_json(root/'tests/content/publishing.json')
        files.add(policy.get('researchRecords',{}).get(tid,policy.get('researchDirectory','research/topics')+'/'+tid+'.json'))
    widget_roots=[e for e in vc.parsed_article(item['path'].read_text()).root.all() if 'data-visual-widget' in e.attrs]
    if widget_roots:
        catalog=vc.load_json(root/'assets/visuals/catalog.json') if (root/'assets/visuals/catalog.json').is_file() else {}
        projections += [ev.Projection('assets/visuals/catalog.json',(k,)) for k in ('schemaVersion','contractVersion')]
        files.add('assets/visuals/catalog.schema.json')
        for el in widget_roots:
            family=el.attrs['data-visual-widget'];entry=catalog.get('families',{}).get(family)
            model=el.attrs.get('data-visual-model') or (entry or {}).get('defaultModel')
            if entry:
                closure,unknown=dependency_closure(root,entry)
                if unknown:raise ValueError('; '.join(unknown))
                files.update(closure);projections.append(ev.Projection('assets/visuals/catalog.json',('families',family)))
                model_entry=catalog.get('models',{}).get(model)
                if not model_entry:raise ValueError('Declared visual model is not implemented: '+str(model))
                closure,unknown=dependency_closure(root,model_entry)
                if unknown:raise ValueError('; '.join(unknown))
                files.update(closure);projections.append(ev.Projection('assets/visuals/catalog.json',('models',model)))
            elif family=='cache-flow' and not catalog:
                files.add('assets/js/visuals/cache-flow.js')
            else:raise ValueError('Declared visual family is not implemented: '+family)
    return tuple(sorted(files)),tuple(projections)


def catalog(root):
    root=Path(root);data=vc.load_json(root/'manifest.json')
    return [{**i['node'],'route':i['route'],'path':i['relative_path']} for i in vc.index_manifest(data,root,data).values()]


def current_inventory(root):
    root=Path(root);nodes={};all_nodes=catalog(root)
    for node in all_nodes:
        source=(root/node['path']).read_bytes();entry=vc.article_inventory(source.decode())
        entry.update(path=node['path'],sourceSha256=vc.sha256(source));nodes[node['id']]=entry
        if node['kind']=='topic':
            assert 3<=len(entry['foundationalKeys'])<=5,node['id']
            assert 5<=len(entry['interviewKeys'])<=7,node['id']
    foundations=sum(len(v['foundationalKeys']) for v in nodes.values());interviews=sum(len(v['interviewKeys']) for v in nodes.values())
    return {'topicCount':sum(n['kind']=='topic' for n in all_nodes),'nodes':nodes,'foundational':foundations,'interviews':interviews,'questions':foundations+interviews,'diagrams':sum(v['diagrams'] for v in nodes.values())}
