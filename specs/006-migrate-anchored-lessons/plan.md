# Implementation Plan: Anchored Lesson Migration and Efficient Publishing

**Branch**: `feature/document-style-improvements` | **Date**: 2026-11-25 | **Spec**: [spec.md](spec.md)

**Feature key**: `006-migrate-anchored-lessons`. Setup resolved this key as `BRANCH`; the actual Git branch above remains unchanged. No branch hook is configured.

**Input**: Feature specification in `specs/006-migrate-anchored-lessons/spec.md`.

**Status**: Implementation in progress: T001–T037 complete; 134 lesson conversions pending.
The execution amendment below reflects the owner's 2026-11-28 request to prioritize
conversion of existing content within a few hours. It supersedes the earlier serial
scheduling guidance, while retaining the constitution and honest acceptance gates.

## Current Execution Plan — Four-Hour Conversion Target, Five-Hour Budget

### Deliverable and starting point

Convert all 134 existing lessons to constitution v3.0.0 and the standardized anchor.
The source inventory already contains about 298,650 words (median 2,028 per lesson),
six-section lessons and existing interview cards. Preserve useful teaching, recall
meanings, correct technical reasoning and supporting research; this is a conversion
pass, not 134 new lesson commissions. The 12 visual families, legacy pilot and focused
widget checks are already implemented. The remaining shared platform gate is pending.

The target is all lesson conversions by hour four and complete current acceptance by
hour five, measured from the next implementation run. This is a budgeted execution
target, not evidence that unfinished work has passed. It depends on three concurrent
conversion lanes and one integrator/reviewer. Do not substitute the prior serial
authoring estimate for this plan or imply that planning has launched those workers.

### Fixed work boundaries

- Reuse the existing feature, 134 lesson tasks, 19 logical batches, preservation snapshot,
  research records, visual families, checker commands and one rollout record.
- Freeze shared application, styling, family renderers, configuration contract and
  verification infrastructure. Change them only for a reproduced defect that blocks a
  required lesson; implement the smallest correction and reopen its actual checks.
- Finish T038 as guidance/skill alignment. A new general publication-review API or other
  future publishing enhancement is not a prerequisite for this feature's existing
  rollout-based reviews and must not delay conversion.
- No new feature cycle, framework, per-lesson specification, duplicate evidence ledger,
  prose-pattern test suite, benchmark project or fault-injection framework. Existing
  mandatory checks remain; reuse current proof or execute missing coverage once.
- Keep the pilot, manifest identities, routes, section IDs, recall keys/meanings, saved
  learning data, historical research and frozen evidence intact. Hubs remain roadmaps.

### Conversion recipe for every lesson

1. Read the complete current lesson and its reviewed research; identify only the gaps.
   Keep correct explanations, algorithms, trade-offs, failures and all existing recall
   decisions. Do not rewrite sound material to satisfy a new word-count target.
2. Adapt the worked example coherently to the anchor: problem, entities, workflow,
   diagram, code where useful, failure and interview decisions must agree. A vocabulary
   replacement alone does not count. Reuse valid sources and scenario selections;
   batch required exact-concept searches and verify changed/new claims or evidence gaps.
   Preserve real query/check dates and limitations; invent no research or frequency claims.
3. Add or revise the friendly short hook, section-specific purpose sentences, natural
   transitions and progressive disclosure. Preserve all six acts, complete foundational
   recall, Feynman practice and the 5–7 distinct three-part interview scenarios.
4. Attach the mapped concept-specific visual through an existing family. Reuse a model
   or reviewed algorithm variant only when its semantics fit. Add small isolated pure
   models/cases where needed, with independent normal/edge/reset expectations. Do not
   build a new renderer per lesson or relabel an unrelated demonstration.
5. Supply meaningful instructions, real state/value changes and authored print fallback.
   Write the new versioned research record and concise substantive review findings.
   The author checks the whole lesson; the integrator checks its coherence, changed
   technical decisions, sources and visual correspondence before accepting it.

Mechanical markup/identity operations may be automated. Teaching, domain adaptation,
technical decisions and review findings require substantive work; no blanket rewrite,
truncation or automatically generated all-pass review is acceptable.

### Three conversion lanes and one shared owner

| Lane | Exclusive lesson ownership | Existing batches | Count |
| --- | --- | --- | ---: |
| A | Backend Architecture; Database Design & Management; Caching Architecture | B01–B05, B08–B09 | 44 |
| B | API Design & Communication; Message Queues & Event-Driven Systems; Authentication & Backend Security | B06–B07, B12–B15 | 45 |
| C | Distributed Systems & Scalability; Performance & Reliability; DevOps, Deployment & Observability | B10–B11, B16–B19 | 45 |

Authors own their lesson HTML, versioned research and isolated model/case outputs.
They stage completed files under ignored `.cache/topic-conversion/lane-a/`, `lane-b/`
and `lane-c/`, preserving repository-relative destinations. They do not mutate shared
files or launch browser/PDF/application suites. The integrator alone owns catalog and
adoption mappings, review binding, live integration, the rollout and acceptance commands.
Keep the browser pool at two jobs; authoring concurrency does not multiply browser suites.

While T039 checks the stable live catalog, authors can read originals and write staging
outputs. No staged lesson is integrated or accepted before that platform gate passes.
This overlaps useful conversion with verification without modifying files under test.

### Clock and delivery checkpoints

| Elapsed time | Work and required output |
| --- | --- |
| 0:00–0:15 | Freeze scope/assets; align only necessary publishing instructions; assign all lesson IDs to the lanes; start from existing preservation/research. |
| 0:15–1:00 | Run T039 once against stable live files. In parallel, authors convert staging outputs and the integrator reviews completed drafts. By 0:30 inspect the first nine complete candidates and actual throughput. |
| 0:15–3:15 | Three lanes perform the bounded conversion recipe, keeping related lessons together. Submit ready 5–8 lesson batches for review as they finish. |
| By 2:00 | Wave 1: 45 accepted lessons — Backend (B01–B03), APIs (B06–B07), Distributed Systems (B10–B11). |
| By 3:00 | Wave 2: 90 accepted total — add Databases (B04–B05), Messaging (B12–B13), Performance (B16–B17). |
| By 4:00 | Wave 3: 134 accepted total — add Caching (B08–B09), Security (B14–B15), DevOps (B18–B19). |
| 4:00–5:00 | Reserved rework and final coverage/identity reconciliation, outstanding required checks, working previews and final release aggregation. No speculative tooling work. |

Wave counts are targets, never prefilled acceptance. All 19 logical batch gates remain.
Coalesce execution over the ready wave's changed paths, then let its logical batch gates
consume the same verified artifacts. Do not run a fresh browser/PDF suite per batch gate.
Finish an active validation group before changing its live inputs or shared registrations;
authors can continue staging and the integrator can review the next group meanwhile.

### Verification budget and ownership

| Coverage | Execution rule |
| --- | --- |
| Whole-catalog intrinsic | Always run through the existing commands; cheap and never replaced by cached success. |
| Source/editorial quality | Review every changed lesson; reuse supported existing reasoning/research and record actual changed findings. No duplicate prose in several review ledgers. |
| Changed lesson/hub browser and PDF | One consolidated group per ready wave: real graphic/actions/results, keyboard, mobile, both themes, full-answer PDFs and relevant hub checks. |
| Pure model/case | Run for each new/changed semantic model and all actual consumers. Keep independent expected results. |
| Shared family stress, application/state/backup | Consume matching current evidence; run missing/invalid required coverage once. Reopen broad coverage for actual shared behavior changes. |
| Final reconciliation | Aggregate current wave/platform proofs and check preservation/coverage. Regenerate only missing or stale outputs; no third PDF set or ordinary historical migration audit. |

T193–T200 use current evidence and existing helpers. Additional experiments must not
become a separate engineering workstream. Any genuinely uncovered mandatory assertion
is run once in the final window; otherwise link its matching proof instead of recreating
the experiment. Never convert a required pending or failed gate into a pass.

### Stop rules and progress

- Give a local blocker one focused ten-minute investigation, then record the exact
  defect and move an independent lesson forward. The integrator owns one repair queue.
- At 0:30, use measured candidate completion/review rates to check the five-hour target.
  If it is slipping, rebalance lane work and reduce redundant activity immediately;
  report the real throughput/gap instead of silently extending infrastructure work.
- Report accepted lessons `/134`, ready candidates, blockers and outstanding checks at
  each wave. Task count is not a percentage of converted lesson content.
- At five hours, stop open-ended work and report the actual completed inventory and any
  remaining exceptions. Only a complete, verified 134/134 is a completed migration.
  No commit or push follows automatically.

## Summary

Prepare a stable shared visual/publishing platform once, then migrate the exact 134 remaining lessons in 19 related batches. Preserve the accepted caching lesson, all topic/section/recall identities and meanings, learning-state/backup semantics and the 46 overview hubs' roadmap role. Every revised lesson receives complete six-act authorship, exact-concept research and editorial review, meaningful Mermaid plus a real concept-specific visual, accessible interaction and full-answer print evidence.

Keep the existing zero-build application and Python/Playwright tooling. Replace whole-working-tree/global-asset invalidation with validated uncommitted checkpoints, verified dependency projections and reusable check-specific evidence. Separate content, widgets, application and current compatibility profiles; release aggregates required current work instead of launching overlapping historical suites. Use one canonical print generator/result store. Unknown impact broadens safely; shared runtime changes still receive the constitution's catalog-wide gates.

Twelve migration visual families share native graphics/control primitives but use distinct pure semantic models and bounded configuration. The existing `cache-flow` pilot remains compatible separately. [visual-map.md](visual-map.md) provides every lesson ID, family/model, learner action/result and batch; it is not a substitute for model implementation or research.

## Technical Context

**Language/Version**: Existing browser ES modules (ES2020 features), HTML5/CSS; Python 3.10-compatible tooling (observed 3.10.12); Node 20 (observed 20.19.4) for pure JavaScript tests.

**Primary Dependencies**: Retain Mermaid 12.3.0, Highlight.js 11.11.1 and existing Tailwind/static styles; development pins Playwright 1.56.0 and jsonschema 4.25.1. Native SVG/HTML and CSS variables are sufficient for bounded scenes; no new production chart/schema framework or build pipeline.

**Storage**: Existing learner localStorage and backup format unchanged. One maintainer rollout definition/readable projection; ignored content-addressed verification records/PDFs/images/ownership metadata in `.cache/topic-checks/v2/`; durable original preservation/checkpoint state outside the evictable evidence cache. No database/backend.

**Testing**: Python unittest for intrinsic/dependency/cache/profile/ownership fixtures; existing Node catalog/learning-state/model tests, extended with per-model independent vectors; isolated Playwright contexts for actual dashboard/family/lesson scenarios; actual PDFs and `pdftotext` comparisons plus substantive source/editorial/visual review.

**Target Platform**: Modern browsers, root and repository-subdirectory static hosting, desktop and 360-pixel layouts, Light/Dark/reduced-motion/print. Tool process supervision targets the current Linux/WSL environment; other platforms must fail clearly or provide an ownership-safe adapter rather than claim an untested cleanup guarantee.

**Project Type**: Static educational dashboard plus development CLI; a full learning-standard rollout with one platform-preparation phase and content batches, not a new web service.

**Performance Goals**: Normal unchanged reruns execute intrinsic checks and zero still-valid expensive lesson jobs. One adoption/research entry does not invalidate unrelated lesson browser/PDF evidence. Generate a canonical required PDF at most once per matching job key; default browser concurrency two. Catchable cancellation/failure cleans owned work within 30 seconds. Record actual timings, no unsupported end-to-end speedup target.

**Constraints**: Full lesson depth, semantic correctness and all required gates; no inline executable partial content, arbitrary module selection, automatic mastery/review events, frozen-baseline rewrites, scope-hidden skips or unauthorized commits/pushes. Preserve existing uncommitted pilot work. Manual/native visual paths must retain the same learning value as motion. Real graphics/state changes are required; fallback-only and ready flags cannot pass normal visual acceptance.

**Scale/Scope**: Current manifest: 181 nodes, 135 lessons and 46 hubs across nine categories. Migrate 134 lessons, preserve one pilot. Nineteen batches of 5–8 lessons; twelve migration family renderers plus the existing legacy visual. Semantic model IDs do not imply 134 engine files. Counts are current inventory facts, not validator constants.

## Constitution Check

*Pre-research and post-design checks are design assessments, not claims that proposed behavior or lessons have passed implementation acceptance.*

| Gate | Pre-research | Post-design rationale |
| --- | --- | --- |
| Full workflow and stage boundary | PASS | Explicit migration/runtime scope uses one feature; this command produces design only, no tasks or implementation. |
| Universal concept, friendly ELI5, anchor accuracy | PASS | Per-lesson research/full authoring and substantive signpost/narrative review remain required; illustrative assumptions stay explicit. |
| Six acts, full recall/interview depth | PASS | One complete authoring item per lesson; 3–5 foundational cards and 5–7 distinct fully structured interview cases; exact keys/meanings preserved. |
| Purposeful visuals and safe lifecycle | PASS | Twelve appropriate families, independent semantic cases, trusted catalog/closed config, real rendering/result evidence and old pilot compatibility. |
| Access, themes, mobile, print | PASS | Native/manual controls, motion/visibility gates, actual desktop/360 theme checks and both-theme full-answer/static-state PDFs. |
| Static incremental application | PASS | Native assets and current modules; no backend, heavy build, state-schema migration or per-topic router branch. |
| Proportional verification without weakened gates | PASS | Always intrinsic; changed lesson/hub coverage; required catalog-wide shared-render/style/library regression; relevant full application/state coverage. |
| Source honesty and historical preservation | PASS | Exact-concept research and primary verification during authorship; new stable-ID research preserves older mappings/evidence. Frozen historical `MIGRATION` remains opt-in and unchanged. |
| Reuse integrity and honest progress | PASS | Capability/job keys, dependency closure, artifact hashes, post-run input checks, partial reports, immutable accepted checkpoints and bounded ownership cleanup. |
| Manifest/state/pilot/hub compatibility | PASS | Snapshot before edits; no new topics/taxonomy/state format; overview hubs remain roadmaps; pilot reauthoring only for a documented defect. |

No constitutional violation or standards amendment is proposed. Later shared changes must reopen their actual gates; prior preparation is not an exemption.

## Project Structure

### Documentation (this feature)

```text
specs/006-migrate-anchored-lessons/
├── spec.md
├── inventory.md                 # specification membership, preserved
├── checklists/requirements.md   # specification-quality gate, preserved
├── plan.md
├── research.md
├── data-model.md
├── visual-map.md                # 134 teaching intents, 12 families, B01–B19
├── contracts/
│   ├── verification.md
│   └── lesson-visuals.md
├── quickstart.md
├── tasks.md                     # next stage; not generated by this command
├── preservation-baseline.json   # implementation: immutable original identity/hash/source references
├── rollout.json                 # implementation: one canonical rollout record
└── rollout.md                   # implementation: readable projection, no manual duplicate ledger
```

### Source Code (repository root; planned changes)

```text
.gitignore                              # ignore local durable source/checkpoint objects
.specify/state/006-migrate-anchored-lessons/ # implementation: durable local originals/checkpoints, not cache
app.js                                  # preserve route/state; narrow visibility defect fixes only if reproduced
index.html                              # shared loading only if needed, no lesson-specific scripts
assets/
├── js/visual-widgets.js                 # trusted catalog/config/model integration; retain ownership/context
├── js/visuals/
│   ├── cache-flow.js                    # existing pilot preserved
│   ├── shared/                         # small schema/control/scene primitives
│   ├── families/                       # twelve renderer families
│   └── models/                         # pure semantic model/variant modules, not one engine per topic
├── styles/visual-widgets.css            # stabilize common responsive/theme/print rules in preparation
└── visuals/catalog.json                # host-owned family/model allowlist, schemas and dependencies
tools/
├── check_topics.py                      # single profile/impact/release CLI
├── validate_content.py                  # current contracts plus visual catalog/config/adoption validation
└── verification/
    ├── baseline.py                     # source capture, prior work and accepted overlays
    ├── impact.py                       # verified closures, semantic projections, required jobs
    ├── evidence.py                     # canonical keys, artifacts, leases and aggregate reports
    └── run_owner.py                    # supervisor/worker/descendant ownership and deadlines
tests/
├── content/                            # isolated fixtures for impact, reuse, baseline, schemas and reports
└── dashboard/
    ├── check_dashboard.py              # compatible entry; historical audit remains explicit
    ├── check_visual_widgets.py         # selected visual adapter; no automatic full dashboard
    ├── content_checks.py               # per-lesson/hub integration and visual behavior
    ├── print_checks.py                 # sole full-answer print producer/assertion contract
    ├── widget_checks.py                # models/family failure/access/lifecycle
    ├── application_checks.py           # shared host behavior, deterministic representatives
    ├── compatibility_checks.py         # rollout-baseline records/backup compatibility
    ├── test_visual_widgets.mjs         # aggregate all current model vectors plus legacy cache cases
    └── visual-cases/                   # independently expected pure-model fixtures by family
research/topics/<topic-id>/v3.0.0.json   # new revision; preserve all existing mapped records
topics/.../<existing-lesson>.html         # exactly inventory members, full authoring item each
docs/topic-publishing.md                 # implemented scope/reuse/preview instructions
.agents/skills/topic-publish/SKILL.md     # aligned workflow after implementation
```

**Structure Decision**: Extend existing application/tooling seams. Split verification by capability to avoid hashing an unrelated search test into every PDF result. Keep production and maintainer data separate; avoid a per-lesson spec/data model/contract. No generated production assets, rollout records or tests are created at planning time.

## Phase 0 — Research Decisions

Resolved in [research.md](research.md): retain current stack; separate profiles and final required coverage; validate uncommitted baselines; project per-topic metadata/dependencies; use atomic per-job evidence; separate current compatibility from frozen historical audits; choose concept-specific families/models; use a trusted data-only catalog; prove actual visual behavior/viewing context; supervise detached driver/browser groups safely.

Primary sources are linked there, including pinned Playwright 1.56 process-launch behavior, Python cancellation/process semantics, browser isolation and bounded object-schema validation. No unresolved technical clarification remains. Exact lesson scenario/claim research belongs to each implementation authoring item and is not fabricated by this platform research.

## Phase 1 — Design and Contracts

### Validation architecture and readiness

1. **Preserve before edits.** First implementation task captures relevant tracked/untracked source, original identities/recall meanings and prior-work provenance outside publication. Capture is immutable but not accepted. The new capture CLI later supports reproductions without overwriting that first source snapshot.
2. **Assess current baseline.** Verify old pilot artifacts only when inputs/assertions/output integrity can be mapped to the new contract; otherwise establish fresh required evidence once. Do not reclassify old uncommitted work as each batch's new change or assume old reports certify current code.
3. **Determine impact separately.** Build complete dependency closures and semantic metadata projections, derive required job coverage, then execute the selected profile. Unknown impact broadens and disables unsafe cache reuse. Explicit paths cannot hide a dirty shared input outside that list.
4. **Share evidence.** Independently key integration, scene, light/dark print, model/family, host, compatibility and editorial/source jobs. A result passes only with complete assertions, valid artifacts and unchanged post-execution inputs. One locked canonical print producer serves all consumers. Aggregate reports list required/executed/reused/failed/pending scope.
5. **Supervise work.** One owned alias server/browser pool per invocation, isolated contexts, maximum two browser jobs initially. Track driver/browser descendant identities and detached groups, then graceful close followed by ownership-verified termination/escalation within 30 seconds. Recover hard-stopped abandoned runs conservatively; never kill by generic process names.
6. **Release deliberately.** Only full required current coverage promotes a platform or batch checkpoint. Every accepted overlay excludes unverified edits. Final release reconciles all members and can reuse intact evidence rather than generate another catalog's PDFs.

The exact option/profile matrix, check identities, exit semantics, baseline progression and broadening rules are in [contracts/verification.md](contracts/verification.md); record fields and transitions are in [data-model.md](data-model.md).

### Visual preparation and actual preview

Keep `data-visual-widget`, shared setup/cleanup registration and the existing context intact. Add schema-bounded model/configuration selection through a host-owned JSON catalog and lazy fixed-path imports; no authored scripts, callbacks or module URLs. Shared primitives render native SVG/control/timeline/data views. Pure semantic models provide deterministic transitions and descriptions; every mapped lesson case has independent expected invariants and source-grounded explanation.

Preparation supplies all twelve family shells, representative semantic models and failure/access/lifecycle fixtures, then stabilizes shared assets before the broad readiness gate. It does not prebuild all 134 lesson-specific cases. Those cases/configurations can be completed with their lesson item under the validated family contract. A case needing shared engine/render/style changes reopens the relevant broad gate.

For missing visuals, inspect the supplied real URL, served version/assets, visible geometry, effective motion and named actions. The current `8000`/`8010` observation is only context. Supply a verified working URL and readable action/motion help, with actual outcome evidence. Do not claim another temporary fixture resolves the learner's address. Add a targeted regression for pending ordinary-diagram enhancement through same-lesson section jumps; change ownership logic only if the defect is reproduced. Preserve caching lesson markup/content otherwise.

The exact declaration/schema/model/scene/access/print and authoring contracts are in [contracts/lesson-visuals.md](contracts/lesson-visuals.md).

### Content rollout and completion

Use the nineteen batch memberships in [visual-map.md](visual-map.md); unrelated ready batches can be scheduled independently, without skipping readiness or preservation checks. Each lesson has one complete authoring item covering exact-concept research, full narrative and answers, semantic scene/config/case assertions, integration, sources and editorial review. Group shared checks once per batch. Do not create separate per-lesson feature cycles or shorten answers to fit the batch.

Before authoring, examine existing cards and their decision meanings, the anchor and supported markup. Reuse verified sources only where relevant; research before scenario selection and primary-check new technical claims. Many current lessons already have `research/topics/<topic-id>.json` records. Write this rollout's new records at `research/topics/<topic-id>/v3.0.0.json` and switch only the relevant mapping during batch integration, leaving all old records intact. Retain honest adaptation/frequency limits in concise maintainer records, not generic public boilerplate. Review all six acts, a <=90-word opening, specific friendly signposts, appropriate analogy boundaries, progressive mechanics, objective alternatives and failure fixes. Preserve complete 3–5 foundational and 5–7 distinct three-part interview answers.

Each content batch always runs catalog intrinsic validation. Browser work proves its own card/disclosure/control identities and actual visual results; layout/access cases cover desktop/mobile/light/dark. Full-answer PDFs include all hidden answers, diagram labels and intentional visual states, with actual layout review. Model/family and shared state/backup coverage is reused only under matching inputs. No inferred all-pass editorial review or fallback-only enhancement success.

After all required member results pass, update the single rollout record/readable projection with current IDs/stages, preview/actions and evidence, and accept a new checkpoint. Targeted v3 metadata alone is not acceptance. Finish all 134 entries, revalidate the pilot as dependencies require, preserve 46 hubs and frozen historical inputs, and report all required current gates. Stop before commit/push unless separately requested.

## Validation Strategy and Future Task Shape

- **Preparation tests first**: impact/reuse behavior for own versus unrelated adoption/research entries, isolated consumers, shared/unknown dependencies, missing/tombstoned files, membership-sensitive progress jobs and no automatic cross-profile execution.
- **Evidence tests**: one print key/two consumers, independent corrupt dark output, post-run mutation, per-capability checker/browser changes, captured versus validated baseline, uncommitted/unfinished overlay exclusion and interrupted-result honesty.
- **Ownership tests**: cancel during loading/printing/cleanup, stubborn detached browser-like child, ownership/PID-reuse validation and unrelated sentinel service; verify the 30-second bound and resumability.
- **Visual tests**: schema parity/invalid declarations, real rendered geometry and independently expected state changes, model boundaries and relevant failures; shared two-instance/20-cycle/access/motion/print fixtures plus lesson-specific fit, not screenshots alone.
- **Application tests**: retain full relevant shared route/search/progress/review/persistence/backup coverage using complete data fixtures and deterministic representative browser flows. Keep frozen feature-003 audits explicit and separate; do not weaken them to accept new prose.
- **Content execution**: preserve the existing one-task-per-lesson inventory and 19 logical batch gates. Follow the current three-lane conversion amendment; staged authorship overlaps stable platform verification, while live acceptance requires readiness.

Runnable commands, prerequisites and expected outcomes are in [quickstart.md](quickstart.md).
The CLI and shared visual implementation now exist; [delivery.md](delivery.md) records
actual completed checks. The bounded execution amendment does not pre-approve any
remaining lesson, platform or release acceptance, and does not change checklist markers.

## Execution adjustment after complete staging (2026-11-28)

All 134 conversions and independent cross-reviews finished early enough to combine the remaining integration windows. The first 45-lesson run retained its valid evidence and three observed scene failures; their model/graphic defects were repaired. All 134 final candidates are now integrated for one stable shared release run. The 19 existing logical batch gates still consume current complete proof, followed by the final whole-catalog release; no content, visual, accessibility, source, print or compatibility requirement is removed. A real-preview probe found and reproduced a JSON-null comparison defect in the widget checker; its narrow correction deliberately invalidates visual proof so all current widget contracts/scenes rerun, while unrelated print/application evidence remains reusable.
