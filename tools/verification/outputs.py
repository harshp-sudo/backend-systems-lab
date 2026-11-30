"""Expose canonical verified PDFs without generating or copying them again."""
import json
import errno
import fcntl
import re
import shutil
from pathlib import Path
import os
import uuid
from .baseline import atomic_json,sha256


def publish_pdfs(directory,rows):
    directory=Path(directory);published=[]
    for row in rows:
        for artifact in row.get('artifacts',[]):
            if artifact.get('type')!='application/pdf':continue
            source=Path(artifact['path']).resolve()
            if not source.is_file() or sha256(source.read_bytes())!=artifact['sha256']:
                raise ValueError('Canonical PDF is missing or corrupt')
            directory.mkdir(parents=True,exist_ok=True)
            key=row['jobKey']
            if not re.fullmatch('[0-9a-f]{64}',key):raise ValueError('Invalid PDF job identity')
            label=re.sub('[^a-zA-Z0-9-]','-',row['checkId'])[:48]
            subject=re.sub('[^a-zA-Z0-9-]','-',row['subject'])[:64]
            name=label+'-'+subject+'-'+key+'.pdf'
            target=directory/name
            if target.is_symlink():
                if target.resolve()!=source:raise ValueError('Conflicting PDF output link: '+str(target))
            elif target.exists():
                if not target.is_file() or sha256(target.read_bytes())!=artifact['sha256']:raise ValueError('Conflicting PDF output file: '+str(target))
            else:
                temp=directory/(name+'.'+uuid.uuid4().hex+'.tmp')
                try:
                    try:os.link(source,temp)
                    except OSError as error:
                        if error.errno!=errno.EXDEV:raise
                        shutil.copyfile(source,temp)  # Explicit export to another filesystem; no PDF generation.
                    os.replace(temp,target)
                finally:temp.unlink(missing_ok=True)
            published.append({'jobKey':row['jobKey'],'subject':row['subject'],'checkId':row['checkId'],'path':str(target),'canonicalPath':str(source),'outputLink':str(target),'sha256':artifact['sha256']})
    if published:
        # A run index is an output view, not another acceptance checklist or artifact copy.
        index=directory/'topic-checks-v2-index.json'
        with (directory/'.topic-checks-v2-index.lock').open('a+') as lock:
            fcntl.flock(lock,fcntl.LOCK_EX)
            old=json.loads(index.read_text()) if index.is_file() else {'format':'backend-lab.pdf-index.v2','outputs':{}}
            if old.get('format')!='backend-lab.pdf-index.v2' or not isinstance(old.get('outputs'),dict):
                raise ValueError('Existing PDF index has another format; refusing overwrite')
            for item in published:old['outputs'][item['jobKey']]=item
            atomic_json(index,old)
    return published


def publish_rollout_evidence(root,path,rollout,records,report,report_path,evidence_dir):
    """Link already gate-verified records; generate no new checks or artifacts."""
    from html import escape
    root=Path(root);path=Path(path).with_suffix('.md');by_key={r['jobKey']:r for r in records}
    policy=json.loads((root/'tests/content/publishing.json').read_text())
    def link(label,target):
        target=Path(target)
        if not target.is_absolute():target=root/target
        return '['+label+'](<'+os.path.relpath(target,path.parent)+'>)'
    def artifact(record,name):return next(a['path'] for a in record['artifacts'] if a['name']==name)
    needed={'lesson.sources','lesson.editorial','lesson.integration','lesson.visual','lesson.print.light','lesson.print.dark'}
    lines=['','## Accepted lesson evidence','',
        f"Final run: {len(report['executed'])} jobs executed, {len(report['reused'])} matching results reused. "+
        link('Execution, reuse and cleanup timings',report_path)+'.',
        '','Each link below comes from the final gate-verified record. Producer durations describe the original verified work; reuse does not regenerate it.','']
    for tid,entry in rollout['lessons'].items():
        if entry['stage']!='accepted':raise ValueError('Cannot report pending lesson as accepted')
        own={by_key[k]['definition']['checkId']:by_key[k] for k in entry['evidence'] if k in by_key}
        if not needed<=own.keys() or any(r['outcome']!='pass' or r['definition']['subject']!=tid for r in own.values()):
            raise ValueError('Missing gate-verified lesson reporting coverage: '+tid)
        visual=own['lesson.visual'];light=own['lesson.print.light'];dark=own['lesson.print.dark']
        lines+=['<details>','<summary>'+escape(entry['batch']+' · '+entry['title'])+'</summary>','',
            '[Open visual]('+entry['preview']+') · '+link('Lesson',entry['path'])+' · '+link('Sources and maintainer research',policy['researchRecords'][tid]),'',
            '**Try it:** '+escape(entry['instructions']), '',
            link('Graphic before',artifact(visual,'before'))+' · '+link('Graphic after',artifact(visual,'after'))+' · '+link('Actions and observed results',artifact(visual,'report')),'',
            link('Full-answer light PDF',artifact(light,'pdf'))+' · '+link('Full-answer dark PDF',artifact(dark,'pdf')),'',
            link('Source review',Path(evidence_dir)/'results'/(own['lesson.sources']['jobKey']+'.json'))+' · '+
            link('Editorial review',Path(evidence_dir)/'results'/(own['lesson.editorial']['jobKey']+'.json')),'',
            'Verified producer time: UI {:.3f}s; visual {:.3f}s; light PDF {:.3f}s; dark PDF {:.3f}s.'.format(own['lesson.integration']['seconds'],visual['seconds'],light['seconds'],dark['seconds']),
            '','</details>','']
    path.write_text(path.read_text()+'\n'.join(lines)+'\n')
