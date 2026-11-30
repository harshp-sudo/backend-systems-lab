# Data Model: Rollout and Verification

Status: proposed design, not implemented storage. Keep existing `manifest.json`, topic IDs, recall keys, learning-state format and backup schema. Introduce maintainer-only rollout/evidence data, not a new application backend or learner-state schema.

## 1. Rollout definition and lesson entry

Implementation creates one `specs/006-migrate-anchored-lessons/rollout.json` and a generated/readable `rollout.md` projection, not independently edited duplicate checklists. Planning's [inventory](inventory.md) and [visual map](visual-map.md) define initial membership and teaching intent.

| Field | Meaning / validation |
| --- | --- |
| `schemaVersion`, `featureId` | Versioned record; this feature only. |
| `inventorySource` | Manifest/adoption snapshot digests and original membership. New/removed/moved members require explicit reconciliation history. |
| `preservationSnapshot`, `currentCheckpoint` | Immutable source snapshot and latest accepted checkpoint references. These are distinct and never rewrite historical feature baselines. |
| `platformReadiness` | `pending`, `verified`, `stale` or `failed`, with current job/evidence references. A captured baseline is not readiness. |
| `batches` | B01–B19, ordered members, family prerequisites and shared verification references. See visual map. |
| `lessons[topicId]` | Unique original topic ID; exact title/path/section/recall identities and preservation reference; batch; family/model/configuration; stage; review/evidence references; working preview and action instructions. |
| `exceptions` | Concrete defect, affected preserved constraint, rationale and required validation. No silent pilot reauthoring or key repurposing. |

Lesson stages: `pending → researching → authored → reviewing → verifying → accepted`. A failed gate records failure and returns the relevant stage to work; interruption leaves the current stage pending, not accepted. Any relevant input change makes affected accepted evidence `stale` and the entry unaccepted until reverified. Separate `targetStandard: 3.0.0` from accepted status; the publication map declares required standard, not delivery certification.

Every existing foundational/interview key and decision meaning is retained. Exact text may change; semantic preservation is reviewed against captured prompts/answers and source bytes rather than a requirement that the old body hash stay equal. A lesson cannot be accepted with unfinished sections, an unimplemented model or a missing required source/editorial finding.

## 2. Preservation snapshot and accepted checkpoint

Keep the original metadata at `specs/006-migrate-anchored-lessons/preservation-baseline.json` and content-addressed original source objects/accepted checkpoints in ignored, non-evictable `.specify/state/006-migrate-anchored-lessons/`. Use Git blob references only where actual captured bytes match. These are durable rollout state, separate from disposable browser/PDF cache; never silently recreate them after loss. Source backups exclude themselves and raw ignored project docs. Clearing evidence cache may require revalidation but must not erase original preservation inputs.

| Field | Meaning / validation |
| --- | --- |
| `id`, `kind`, `capturedAt`, `rootIdentity` | Content-addressed snapshot; `kind` is preservation or accepted checkpoint. Root identity uses normalized relevant paths/content, not host-specific port/absolute path alone. |
| `gitProvenance`, `priorWork` | Current branch/HEAD/status and pre-existing tracked/untracked work classification; provenance only, not evidence of acceptance. |
| `files` | Relevant relative paths with byte digests and durable original-source object references; explicit missing-file tombstones. Include untracked runtime/content inputs and protected frozen-file digests; exclude credentials, raw ignored project docs, temporary output, mutable report/checkpoint pointers and unrelated user files. Project per-lesson intent/review inputs where relevant; never hash a checkpoint into its own identity. |
| `catalog`, `recall` | Node kind/ID/title/path/context, topic membership and exact recall inventory plus preservation references. |
| `semanticMetadata` | Per-topic standard/research projections and relevant global policy values. |
| `validationRefs`, `capabilities`, `parent` | Current completed job references, accepted capabilities and previous accepted checkpoint. Captured-only entries have no validated capabilities. |

Capture never executes or invents acceptance. A release run creates a new accepted checkpoint only when the required current coverage is complete. Accepted overlays include only checked changes; another unfinished working-tree edit cannot be incorporated unnoticed. Recompute the proposed checkpoint's inputs immediately before promotion. Original preservation input remains immutable even after all 19 batches finish.

## 3. Visual catalog and declaration

A host-owned `assets/visuals/catalog.json` is the authoritative allowlist used by the browser and Python validator. Its entries are independently projected for impact/reuse; the catalog's loader/schema semantics remain shared inputs.

| Field | Meaning / validation |
| --- | --- |
| `schemaVersion`, `contractVersion` | Catalog and common declaration contract versions. Unsupported values fail validation. |
| `families[id]` | Stable kebab-case name, fixed definition module path, family schema/revision and complete shared dependency closure. Registers the constitutional setup/cleanup interface. |
| `models[id]` | Stable semantic model ID, compatible family, reviewed module/variant reference, config schema, deterministic acceptance-case ID and model dependency closure. A model ID does not require its own file. |
| `defaultModel` | Optional explicitly declared legacy/default model; keep the pilot's existing `cache-flow` default. No guessing an arbitrary model. |
| `configSchema` | Closed, bounded subset described in the visual contract. No executable values, module URLs, external schema references or arbitrary object properties. |

Lesson declarations identify family/model and bounded configuration in the partial. The HTML bytes and canonical parsed configuration are lesson inputs. The registry selects trusted code; authored names cannot become import paths. Resolve dependencies transitively and check all fixed imports against the declared closure. A model with unknown dependencies has no safe narrow acceptance key.

Pure semantic model state is instance-local: bounded inputs, synthetic time/seed, domain state/history, metrics and pending/completed outcome. Pure transitions return state/events/descriptive results. A family renders that state using reusable graph/table/timeline/chart primitives; the model, not the labels, determines permitted transitions and invariants. No business requests, credentials or learner-storage effects.

## 4. Check definition and required coverage

A check definition has `checkId`, `contractVersion`, subject kind, scope dimensions, exact checker modules, input projection rule and required assertions/artifacts. Job identity includes the current definition. Subjects include lesson, hub, family, model, application scenario, compatibility scenario and editorial/source review.

- Lesson integration/visual cases include topic identity, content, own standard/research values, declared visual/model dependencies, relevant shared runtime and the specific checker/browser versions.
- Print jobs are separate by theme and carry the source-print and diagram/fallback assertion contracts.
- Application progress jobs include current topic membership/count; unrelated PDFs do not.
- Compatibility jobs include preservation identities, learning-state/backup contract inputs and complete seeded/unknown record fixtures.
- Editorial/source records include the exact lesson/research inputs, reviewed criteria and concise substantive findings. Browser success cannot manufacture these attestations.

An impact plan contains the normalized changed inputs, affected subjects, selected profiles, required job IDs and reasons, eligible evidence references, unknown-impact reasons and required gates not requested for execution. Dependency uncertainty conservatively broadens coverage and prevents reuse based on an incomplete key.

## 5. Immutable job result and artifacts

| Field | Meaning / validation |
| --- | --- |
| `jobKey` | Digest of check identity/version, subject, normalized inputs, base/theme/viewport/motion dimensions and applicable browser/tool versions. |
| `inputDigests`, `coverage` | Auditable actual dependencies and required assertion coverage, not just a single success flag. |
| `executionStatus`, `outcome` | `queued/running/complete/interrupted`; `pending/pass/fail/stale`. Only complete pass is reusable. |
| `artifacts` | Required PDF/image/recording/report paths with byte hashes, type, purpose and validation assertions. Existence alone is insufficient. |
| `startedAt`, `finishedAt`, `seconds`, `runId` | Actual execution metrics and ownership. Reuse records retain original execution provenance and record the consuming run separately. |
| `review` | Where applicable, reviewed semantics, source mapping and criteria with actual findings. No generic all-pass placeholder. |

State: `queued → running → complete(pass|fail)`; cancellation leaves interrupted/pending; input mutation during execution yields stale. Commit results atomically only after final-input and artifact checks. A keyed lock prevents duplicate simultaneous generation. Reused is consumption provenance, not a new execution outcome. Corrupt dark print evidence need not invalidate independent light evidence.

## 6. Run ownership and aggregate report

A run record contains nonce, supervisor/worker PID and OS start identity, discovered driver/browser process identities/groups, server address/port plus owned-versus-external status, heartbeats, per-key leases and job references. Discovery records only this run's verified descendants/token; do not log unrelated environment values. Detect PID reuse before signaling. A root killed uncatchably leaves incomplete evidence pending and ownership-verified recovery work for next startup.

The aggregate report records `releaseTarget` and separates `scopeResult`, selected-target `acceptanceResult` and overall `featureResult`, lists required/executed/reused/failed/pending/stale coverage, selection reasons, timings, artifact references and cleanup results. A focused passing profile can have pending overall acceptance. Only a successful release promotes platform/batch/whole-rollout acceptance, and whole-rollout completion still requires all 134 migration entries plus preservation checks.
