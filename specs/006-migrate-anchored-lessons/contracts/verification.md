# Contract: Scoped Verification and Reusable Acceptance

Status: proposed; the new options/profiles below must be implemented before their commands are runnable. Retain existing explicit path/pre-edit-manifest workflows while migrating them to these shared services. No HTTP backend API is introduced.

## Public command interface

`python3 tools/check_topics.py` remains the orchestration command.

| Selector / option | Contract |
| --- | --- |
| `--capture-baseline FILE` | Standalone capture mode: immutable relevant-byte/identity/prior-work snapshot, no accepted-state claim. Refuse overwriting an existing snapshot. No lesson selection/profile execution in this mode. |
| `--baseline-state FILE` | Preservation snapshot or accepted checkpoint defining actual starting bytes/metadata. Accepts validated uncommitted work; never silently substitutes HEAD. |
| `--baseline FILE` | Existing pre-edit manifest snapshot remains supported for identity/context checks. This alone is not a validated full runtime checkpoint. |
| `--paths PATH...`, `--changed`, `--all`, `--batch ID` | Mutually exclusive subject-selection modes. Batch selection also requires `--rollout FILE`. Changed includes untracked files and compares relevant state with the checkpoint. Explicit paths cannot conceal other dirty shared inputs. |
| `--profile intrinsic\|content\|widgets\|application\|compatibility\|release` | Default content. Selects which required jobs may execute; it never changes what overall acceptance requires. |
| `--release-target platform\|batch\|rollout` | Release only. Default batch with `--batch`, otherwise rollout. Platform readiness must explicitly select platform; it cannot accept unauthored lessons. Batch target requires `--batch`; rollout target requires `--all`. |
| `--impact-only` | Emit impact/reasons/reuse eligibility/missing gates without browser execution; still run cheap intrinsic checks. Do not claim browser or editorial success. |
| `--rollout FILE` | Shared rollout definition/current accepted-checkpoint pointer; required for batch/final release. When `--baseline-state` is omitted, resolve its current accepted checkpoint; fail clearly if none exists. |
| `--evidence-dir DIR` | Default `.cache/topic-checks/v2/`; shared independently valid job records/artifacts/ownership leases. |
| `--report FILE`, `--pdf-dir DIR` | Explicit report and compatible PDF output location; PDFs are indexed by canonical job/artifact identity, not blindly duplicated per suite. |
| `--jobs 1\|2` | Bounded browser work; default two. One orchestrated pool/server, isolated browser contexts. |
| `--no-cache` | Explicit diagnostic rerun; label it. Normal no-duplicate guarantees do not prohibit an explicit fresh run. |
| `--preview-url URL` | Diagnose the actual supplied dashboard over loopback HTTP, compare served relevant assets/lesson to current inputs and exercise that view when reachable. Do not replace an existing service or claim an unrelated endpoint is the same view. |
| `--static-only` | Retained intrinsic-only compatibility alias; preserve its documented legacy zero exit on intrinsic pass, but keep overall browser/print acceptance pending in the report. |

Normal exit codes: `0` all requested-scope checks pass and no required acceptance coverage remains pending; `1` validation/test/configuration failure; `2` requested scope completed but broader required coverage remains pending or impact-only requested; `130` interrupted run after bounded cleanup. Reports remain authoritative about scope and pending work. The legacy `--static-only` exception above is explicit, not silent success conversion.

Low-level dashboard/widget scripts accept selected subjects and shared evidence references. Remove the widget runner's unconditional dashboard invocation. Retain legacy explicit commands as adapters, but their requests go through the same job identity/store so they cannot regenerate a matching PDF independently. The old explicitly named historical `MIGRATION` audit remains outside normal profiles and keeps frozen-input semantics.

## Profiles and job ownership

| Profile | Owns execution | Does not implicitly execute |
| --- | --- | --- |
| intrinsic | Full current catalog contracts, links, IDs, hub completeness, research/adoption/configuration consistency | Browser, PDF or editorial attestation |
| content | Changed lesson/hub integration and layout; lesson-specific visual behavior; both-theme full-answer print; current source/editorial evidence evaluation | Exhaustive unrelated application/compatibility/history journeys |
| widgets | Selected family/model pure tests, failure/access/motion/lifecycle fixtures and required consuming lesson visual integration | Full dashboard suite or unrelated lesson PDF generation |
| application | Current shared host scenarios, using deterministic representative routes and complete relevant catalog data | Frozen body audits or per-card rerating across every catalog lesson |
| compatibility | Current rollout-baseline/learning-state/backup fixtures, unknown records, explicit mastery/review/confidence behavior | Feature-003 prose hashes or duplicate content/print jobs |
| release | Union of all required current jobs; schedule only missing/invalid evidence, aggregate platform/batch/rollout status | Unrelated historical audits or repeated already-valid jobs |

Every normal profile reruns whole-catalog intrinsic validation. Content review remains a substantive gate even when recorded as an evidence job. A batch can pass release by consuming compatible platform/family evidence; it must not pretend to execute those checks again. An explicit platform target validates shared readiness against the current mixed-standard catalog and family fixtures; it does not require legacy lessons to be prematurely declared v3. Batch target validates its member lessons; only rollout target can declare the full inventory complete. Reports distinguish requested-profile result, selected-target acceptance and overall feature completion.

## Change-to-check matrix

| Actual change | Required subjects / coverage | Invalidation boundary |
| --- | --- | --- |
| Lesson prose/code/diagram/configuration | That lesson's content/editorial/source/visual and both-theme print | Its exact inputs and genuinely affected context; unchanged ancestor hubs may reuse evidence |
| Own standard or resolved research entry | That lesson's intrinsic/review and affected content/print contracts | Semantic per-topic entry/record, not the entire metadata document |
| Hub content/child tree | Changed hub and routes/descendant context actually affected | Relevant immediate-child/context projections |
| Isolated, verified model/case module | All model consumers; model assertions and contract/family evidence affected by that dependency | Complete verified model closure; no arbitrary label of isolation |
| Shared manager/family renderer/common UI/CSS/library | Catalog-wide render/mobile/theme/print plus affected family/application behavior | Shared runtime closure; broad gate required by constitution |
| Router/state/review/backup behavior or schema | Full relevant application/compatibility; catalog-wide presentation checks where affected | Behavior contracts, membership and seeded record inputs |
| Membership/count change | Affected catalog routes/hubs and shared progress-denominator checks | Membership-dependent jobs; unrelated unchanged PDFs stay reusable |
| Global policy/constitution/anchor/check-contract change | All jobs whose requirements/meaning change; unknown scope broadens | Relevant global rules and checker capability modules |
| Unknown import/asset role or unresolvable dependency | Conservative broad scope; reject incomplete dependency keys | Do not select all then accidentally reuse results keyed without the unknown input |
| Check tooling/browser version/artifact damage | Jobs using that check/environment or damaged output | Independent job keys and artifact integrity; no whole-report all-or-nothing reuse |

Content-only metadata declarations cannot certify acceptance. Pending/failed/stale source or editorial findings block the lesson even if its browser checks pass.

## Canonical jobs and reuse

- Cheap `catalog.intrinsic`: always executed, no cached substitute.
- `lesson.integration`, `lesson.visual`, `hub.integration`: exact subject/context and scene dependencies. Include original role/title/section/recall identity checks and per-card keyboard/disclosure/control integration once; do not repeat shared review/backups for every card.
- Layout matrix per lesson: desktop light/dark at root, 360 px light/dark at project base; family/application tests also verify both deployment bases and their imports. Keep test input dimensions explicit. Use normal motion for behavior proof and reduced-motion manual checks; family stress covers ongoing motion gates.
- `lesson.print.light`, `lesson.print.dark`, corresponding hub print jobs: full source text (including captions/static visual states/every hidden answer), rendered diagram labels, hidden controls, print geometry and disclosure/playback restoration. One canonical generator used by all suites.
- `visual.model`, `visual.contract`: deterministic expected transitions/edge cases, config/schema parity, actual graphic/value correspondence, reset, two independent instances, delayed/error cleanup, live visibility/motion/print and at least 20 lifecycle cycles per changed family contract at both bases. Every new semantic model/case has its independent expected-result fixtures before lesson acceptance.
- `application.<scenario>`: all rendered sidebar href/identity data plus representative real recursive navigation/history/error flows, search/shortcuts, themes, progress/home/review, storage truthfulness as affected. Catalog render jobs establish every entry loads; avoid another exhaustive click/reload loop of every route.
- `compatibility.<scenario>`: full current-baseline record fixtures and unknown keys, explicit learning/review/confidence transitions and UI backup replacement/export/reload against deterministic representatives. Pure learning-state tests cover transitions/latest-value behavior; each lesson still proves its own control integration.
- `lesson.editorial`, `lesson.sources`: exact authored/research inputs, substantive constitutional criteria and actual findings. No prose-style word-pattern proxy or synthetic all-pass reviewer.

A complete pass is reusable only if check identity/version, subject, all scope dimensions and verified dependency inputs match; required assertion fields exist; every artifact exists and hashes correctly; and inputs remained unchanged through completion. Report what executed versus what was reused. Imported pilot v1 evidence requires a lossless compatible mapping of inputs/coverage/assertions/artifacts; otherwise rerun the required jobs once in v2 rather than copying its success flag.

Store results atomically by job key. A per-key lease lets two callers consume one generated artifact. A cancelled owner leaves the job interrupted/pending; a replacement obtains the lease only after ownership/liveness verification. A diagnostic rerun has distinct provenance and cannot silently overwrite a valid canonical result with partial output.

## Baseline and completion protocol

1. Before runtime/content edits, preserve actual relevant starting bytes, untracked work and identity/recall evidence. Implementation bootstrap may use a task-local capture action before the new CLI exists; never substitute a post-edit capture for that original preservation point. Keep preservation metadata/source objects and accepted-checkpoint state outside the evictable evidence cache; see the data model. Missing original state must be reported, not silently replaced.
2. Assess inherited pilot/platform evidence against current inputs. Record captured/assessed/validated capability states separately.
3. Finish shared preparation, run required broad coverage once against stable inputs and produce an accepted platform checkpoint with evidence references. The preservation snapshot stays immutable.
4. For each batch, compare actual current inputs with the last accepted checkpoint and original preservation constraints. Select/reuse/execute required jobs. An unlisted shared edit is still detected and broadens coverage.
5. Release promotes only verified changes to a new immutable checkpoint and updates the one rollout record. Other unfinished edits remain pending; a completed batch is not full-rollout success.
6. Final release reconciles all 134 migration members, the preserved pilot, hubs, identities, research and current required evidence. Changed shared inputs reopen affected gates rather than being excused by a past preparation pass.

An explicit `--preview-url` also runs a fresh, non-reused `preview.context` diagnosis of the supplied current endpoint; static evidence cannot establish its present served state. Mark external/user servers as not owned.

## Owned cleanup

Supervisor owns a run token, worker, driver, browser groups and ephemeral server. Record PID and start identity before descendants can be reparented. Context/browser/server graceful close and checkpoint have a bounded first opportunity; escalate only for verified owned descendants/groups and finish within 30 seconds. Playwright may launch a detached Chromium group: worker-group termination alone is insufficient. Preserve unrelated sentinel/user services. Uncatchable host/supervisor death leaves incomplete evidence pending and requires verified abandoned-run recovery on next startup; never claim a signal handler can handle SIGKILL.
