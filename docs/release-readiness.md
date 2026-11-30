# Release Readiness — Anchored Lessons

**Ready for static deployment.** All 134 remaining lessons are accepted, the deployment
archive is prepared, and the extracted public files pass browser smoke checks.
Publication has not been performed; the final host URL must be checked after deployment.

## Accepted scope

| Item | Final state |
| --- | --- |
| Remaining lessons | 134/134 accepted across 19 batches, constitution v3.0.0 |
| Completed caching pilot | Preserved and revalidated |
| Overview hubs | All 46 preserved as roadmaps |
| Manifest | 181 nodes: 135 lessons and 46 hubs; no catalog drift |
| Learning compatibility | Existing IDs, routes, recall meanings, progress, reviews, confidence and backups preserved |
| Implementation checklist | All 203 tasks complete |
| Git publication | No commit or push performed |
| Public deployment | Pending operator publication and final-host smoke |

[Implementation delivery](../specs/006-migrate-anchored-lessons/delivery.md) maps all
functional requirements and success criteria to substantive reviews and actual evidence.
[The rollout](../specs/006-migrate-anchored-lessons/rollout.md) supplies each lesson's
preview, action instructions, graphic evidence, source/editorial findings and full-answer PDFs.

## Prepared package

Run the exact commands in [the deployment guide](deployment.md) to reproduce these local
artifacts. They live in ignored `dist/`; upload only the extracted site archive contents.
The checksum files and portable evidence summary belong with the operator's handoff.

| Artifact | Purpose |
| --- | --- |
| `dist/backend-lab-site.tar.gz` | Public dashboard: 310 files; 1,008,382 compressed bytes |
| `dist/backend-lab-site.tar.gz.sha256` | Archive integrity check |
| `dist/backend-lab-site.files.sha256` | Exact SHA-256 for every public file |
| `dist/backend-lab-release-evidence.json` | Portable result summary, check counts, action results and source-report hashes |

Archive SHA-256:

```text
56135b6f6cdafc0247d964707485f2c5c169008a712a3beaaf70d069237aa356
```

Public-file checksum-list SHA-256:

```text
9303c5d5231614a0239cba412218ae119336df1b17331da112789ab87b2e7e86
```

All 310 extracted files match the final accepted checkpoint exactly, totaling
4,036,941 uncompressed bytes. The archive preserves `.nojekyll`, neutralizes archive
owner/timestamp metadata and contains no repository metadata, raw `docs/project/`,
research, specifications, tests, local settings or verification cache. No runtime or
lesson content changed during this handoff check. These checksums identify this release;
a changed runtime needs the appropriate new verification and new package checksums.

## Verification carried into handoff

| Check | Actual result |
| --- | --- |
| Final complete catalog gate | Pass: 1,105 distinct required checks, zero failed/pending/stale |
| Evidence reuse | 1,241 matching consumer results and 362 PDFs reused; zero new jobs in final aggregation |
| Editorial/source review | All 134 changed lessons have current substantive findings and verified technical sources |
| Lesson visuals | All 135 lesson scenes and models plus 13 family contracts passed before release |
| Handoff intrinsic check | Fresh pass: 181 nodes, 273 diagrams and 1,351 recall questions |
| Extracted-archive browser smoke | 8 cases: two representative lessons × root/project-prefix hosting × desktop/light and 360px/dark |
| Real action checks | Routing policies, drain eligibility, cold/usable/expired/bypass cache states, reset and actual changing graphics |
| Diagram and serving checks | Actual Mermaid SVGs rendered; JavaScript/JSON MIME types and served bytes matched |
| Isolation and cleanup | Visual actions did not write learning state; route cleanup released instances; browser/fixture server closed; existing preview preserved |
| Documentation handoff | Six documents reviewed, 51 local links checked, packaging command reproduced the same archive; all 739 declared verification input files unchanged |
| Extra full-catalog work | No duplicate PDF generation or unrelated persistence/history journey for these documentation/package changes |

The archive smoke took 11.554 seconds and used the extracted public package, without
serving repository tests or research. Full per-lesson editorial, keyboard/mobile/theme,
print, lifecycle and compatibility coverage remains the existing accepted evidence;
matching all public bytes to its checkpoint is why that evidence remains applicable.

Detailed reports are workspace-local:

- `.cache/topic-checks/006-final.json`
- `.cache/topic-checks/006-handoff-intrinsic.json`
- `.cache/topic-checks/006-handoff-artifact/archive-check.json`
- `.cache/topic-checks/006-handoff-artifact/browser-smoke.json`
- `.cache/topic-checks/006-handoff-artifact/final-doc-check.json`

The portable JSON exports results and those reports' hashes, without absolute workstation
paths. It is a release summary, not a replacement for the canonical rollout, detailed
source/artifact records or original preservation objects. A fresh checkout can deploy
the public files without those local verification stores; replaying historical migration
acceptance needs the originals. Do not recapture a historical baseline from current content.

## Final operator steps

1. Follow [deployment](deployment.md): verify the archive checksum, extract it and publish
   the complete site at the chosen root or project-prefix URL.
2. Export personal progress before changing origins; use the dashboard's import preview
   to restore it at the new address when needed.
3. Run the short final-host smoke in that guide, including actual visual actions and
   Mermaid rendering. Record the public URL, archive checksum, date and observed results.
4. Retain the previous complete archive and progress backup for rollback.

The destination host and URL have not been selected or contacted for publication.
No implementation or documentation gate remains open; deployment and its host smoke
are the remaining operational steps.
