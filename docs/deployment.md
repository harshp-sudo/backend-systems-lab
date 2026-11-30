# Deploy Backend Lab

This guide packages the accepted dashboard for a static host. Start with the
[release readiness report](release-readiness.md); implementation acceptance and a
successful check of the final public URL are separate milestones.

## Prepare the public archive

Run this from the repository root. It packages the current files, including untracked
implementation files; no commit is needed. The explicit public roots keep local
reference documents, research, specifications and verification artifacts out of the site.

```sh
mkdir -p dist
python3 - <<'PY'
import gzip
import hashlib
from pathlib import Path
import tarfile

files = [Path(p) for p in (
    'index.html', 'app.js', 'styles.css', 'tailwind.config.cjs',
    'manifest.json', '.nojekyll',
)]
for folder in ('assets', 'topics'):
    if not Path(folder).is_dir() or Path(folder).is_symlink():
        raise SystemExit('A required public directory is missing or is a symbolic link.')
    entries = list(Path(folder).rglob('*'))
    if any(p.is_symlink() for p in entries):
        raise SystemExit('Public directories must not contain symbolic links.')
    files.extend(p for p in entries if p.is_file())
files = sorted(files, key=lambda p: p.as_posix())
if any(not p.is_file() or p.is_symlink() for p in files):
    raise SystemExit('A required public file is missing or is a symbolic link.')

with Path('dist/backend-lab-site.files.sha256').open('w') as out:
    for path in files:
        print(hashlib.sha256(path.read_bytes()).hexdigest(), path.as_posix(),
              sep='  ', file=out)
archive = Path('dist/backend-lab-site.tar.gz')
with archive.open('wb') as raw:
    with gzip.GzipFile(filename='', fileobj=raw, mode='wb', mtime=0) as compressed:
        with tarfile.open(fileobj=compressed, mode='w') as package:
            for path in files:
                info = tarfile.TarInfo(path.as_posix())
                info.size = path.stat().st_size
                info.mode = 0o644
                with path.open('rb') as source:
                    package.addfile(info, source)
with Path('dist/backend-lab-site.tar.gz.sha256').open('w') as out:
    print(hashlib.sha256(archive.read_bytes()).hexdigest(), archive.as_posix(),
          sep='  ', file=out)
print(f'Packaged {len(files)} files into {archive}')
PY
sha256sum -c dist/backend-lab-site.tar.gz.sha256
```

Preserve the previous release archive and its checksums before rebuilding for a later
release. The file checksum list identifies exact public bytes; it is an artifact
inventory, not a substitute for source/editorial or behavioral acceptance.

## Preview exactly what will be uploaded

Extract to a new temporary directory so removed files from an older release cannot linger:

```sh
release_checksums="$PWD/dist/backend-lab-site.files.sha256"
release_preview_dir=$(mktemp -d)
tar -xzf dist/backend-lab-site.tar.gz -C "$release_preview_dir"
(
    cd "$release_preview_dir" || exit
    sha256sum -c "$release_checksums" || exit
    python3 -m http.server 8001 --bind 127.0.0.1
)
```

Use an unused preview port and keep any existing dashboard server running. Open
`http://127.0.0.1:8001/` and follow the smoke steps below. Stop only this preview with
Ctrl+C when finished. [JavaScript modules require HTTP serving and appropriate MIME
types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules).

## Configure the static host

Upload the archive's extracted contents as one release. `index.html` and `.nojekyll`
belong at the publishing root, beside `app.js`, `manifest.json`, `styles.css`,
`tailwind.config.cjs`, `assets/` and `topics/`. Preserve file names, case and directory
structure. Do not upload the surrounding repository or the archive itself as the site.

Both domain-root hosting and a project prefix such as `/backend-systems-lab/` are supported.
Use a trailing slash on the site's base URL. Lesson navigation lives after `#/`, so
there is no server-side rewrite requirement for those hash routes. Real asset and
partial URLs must return their actual files, rather than an HTML catch-all response.
Serve `.js` as JavaScript, `.json` as JSON and `.css` as CSS.

Use HTTPS for the public site. Because first-party file names are not content-hashed,
configure revalidation for HTML, JavaScript, CSS and JSON, and replace the release as a
unit. If a CDN fronts the site, invalidate the previous release's cached runtime files
when switching versions. Do not combine a new visual catalog with old modules.

The runtime loads pinned Mermaid 12.3.0 and highlight.js 11.11.1 from
`https://cdn.jsdelivr.net`; a host/network policy must allow those existing enhancements.
Native interactive widgets, navigation and local progress use first-party files.
Blocked enhancement libraries retain readable fallbacks, but that fallback does not
count as successful diagram rendering during deployment acceptance.

For GitHub Pages, publish the prepared files through an artifact workflow or a dedicated
publishing branch/folder. Keep `.nojekyll` at that root to bypass Jekyll; the lessons use
`_overview.html` hub files. The repository's `docs/` directory contains maintainer guides,
not the dashboard's publishing root. [GitHub's publishing-source and `.nojekyll`
guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
describes the host options. This repository currently uses GitHub Pages branch publishing
from `deployment` at `/`. Pushing that branch triggers the Pages build; no repository-owned
Actions workflow is configured. Keep local reference files, credentials and verification
caches ignored and untracked. The explicit-root archive above remains available for
other static hosts.

## Check the deployed URL

Use a separate test browser profile so release checks do not change personal progress.
Run this short host smoke once after publication; the accepted catalog-wide evidence
does not need to be regenerated merely because identical bytes move to a host.

1. Open the actual site base and refresh a nested lesson URL directly. The sidebar,
   titles, styles and navigation must load without asset or module MIME errors.
2. Open `#/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/load-balancing?section=big-picture`.
   Choose **Route trace by round-robin**, then **Route trace by least outstanding work**.
   Compare requests and work on A/B; **Drain target A** changes eligibility; **Reset** restores
   the starting state. Check the actual drawing as well as the numbers.
3. Open the preserved pilot at
   `#/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals?section=big-picture`.
   Choose **Request data → Step**, then repeat that pair: the first read misses and the next usable hit
   leaves origin reads unchanged. Mermaid must render beside the native visual.
4. Toggle Light/Dark mode and use the controls by keyboard. At 360-pixel width, labels,
   named actions and the mobile sidebar must remain usable. Reduced motion keeps manual
   operation available; lack of autoplay is intentional.
5. Search for a lesson, expand an answer, rate a card, explicitly change mastery and
   reload in the test profile. Navigation and confidence alone must not imply mastery.
6. Export the test profile, inspect the import preview and confirm replacement in that
   same disposable profile. Check one full-answer Print preview for readable answers,
   Mermaid and visual-state explanations, without navigation controls.

Record the final base URL, archive SHA-256, date and these observed results in the
release handoff. The target URL and its host-specific settings remain unverified until
the site is actually published; local artifact success must not be relabeled as that check.

## Progress and rollback

Before changing the real learning address, use **Export** in the old dashboard. Open the
new address and **Import** that backup only after inspecting the replacement preview.
Stable topic/recall identities preserve meaning, but browser storage does not travel
between origins automatically. Protocol, hostname or port changes can change the storage
area. [MDN explains localStorage's origin and protocol scope](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

To roll back, republish the previous complete archive at the same base URL and revalidate
or invalidate cached runtime files. Preserve local storage; do not clear progress as a
deployment repair. This release keeps the learning-state schema and existing identities.
Run the two visual smoke checks against the restored version. Keep the exported backup
available if a user chooses to restore progress explicitly.

## If a visual appears missing

Open the lesson's **Big Picture** section, refresh once and try a named manual action.
Confirm `assets/visuals/catalog.json` and its module files return JSON/JavaScript from the
same release. An explanatory fallback indicates failed enhancement, not a working visual.
Check the base path, MIME type, stale host cache and allowed CDN access before changing
lesson content. Do not force autoplay or disable reduced-motion support.

For later content changes, follow [topic publishing](topic-publishing.md); for current
lesson acceptance and local evidence locations, use [the consistency handoff](topic-requests/constitutional-lesson-consistency-handoff.md).
The [earlier delivery report](../specs/006-migrate-anchored-lessons/delivery.md) remains historical context.

A fresh checkout can package and serve the runtime without historical caches. Replaying
the feature-006 historical release command also requires its original local
`.specify/state/` and intact `.cache/topic-checks/` evidence. Those are intentionally
excluded from Git and from the site archive. Preserve them separately for audit/reuse;
do not create replacement "originals" from current content. The portable handoff summary
identifies the accepted release but does not replace those detailed records.
