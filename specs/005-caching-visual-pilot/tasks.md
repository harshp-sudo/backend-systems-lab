# Tasks: Caching Fundamentals Visual Pilot

**Input**: Design documents in `specs/005-caching-visual-pilot/`: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), and [contracts](contracts/visual-widgets.md).
**Scope**: One lesson migrated to constitution v3.0.0, reusable dashboard visual support, and required shared-runtime regression. Implementation complete; all acceptance results are recorded in [delivery.md](delivery.md).
**Tests**: Required by FR-025 and SC-001–SC-008. Write the specified behavior tests before their implementations and confirm the intended failure, then make them pass. Editorial/source review cannot be inferred from a test pass.

## Format: `[ID] [P?] [Story] Description`

Each task has a sequential ID and exact repository-relative file paths; `/tmp/` paths are local verification artifacts. `[P]` means a task may run with its listed partner after the stated prerequisites, not permission to ignore dependencies. Story labels match the four journeys in the specification. Setup, foundation, and final tasks have no story label.

## Phase 1: Setup (Baseline and Validation Environment)

**Purpose**: Establish preservation evidence before implementation without introducing a new application stack.

- [X] T001 Capture `manifest.json`, the pilot's topic/section/recall identities, existing publication mapping, and unrelated working-tree changes before edits; preserve the manifest at `/tmp/backend-lab-caching-pilot-manifest-before.json` and the inventory outside the publication tree, and initialize `specs/005-caching-visual-pilot/delivery.md` with baseline references and pending gates. Preserve any existing implementation baseline on reruns; do not regenerate frozen historical evidence.
- [X] T002 Verify Python, Node, the pins in `tests/dashboard/requirements.txt`, Playwright Chromium and `pdftotext` against `specs/005-caching-visual-pilot/quickstart.md`; prepare `.venv/` only if no suitable environment exists, and record actual prerequisites or blockers in `specs/005-caching-visual-pilot/delivery.md` without claiming unexecuted browser/PDF checks.

## Phase 2: Foundational (Shared Contract and Lifecycle Prerequisites)

**Purpose**: Establish safe declarations, instance ownership and bounded adoption support. Complete this phase before story implementation; existing non-widget lessons must remain usable.

- [X] T003 [P] Add failing contract tests in `tests/content/test_visual_widget_contract.py` for supported/unknown/malformed widget names, executable partial content, fallback requirements, and the `lessonStandards` adoption map: “Exact ID must exist and be a topic; unknown standard values fail. Unmapped topics retain prior acceptance, not implicit v3 compliance.” Cover research-version agreement without weakening legacy checks.
- [X] T004 [P] Create `tests/dashboard/fixtures/visual-widgets.html` with accessible declarative roots, always-readable fallbacks, and separate test-only definitions for two instances, unknown/malformed names, throwing/delayed setup and throwing cleanup. Establish a runnable self-hosted fixture harness in `tests/dashboard/check_visual_widgets.py` with ephemeral-port root/project aliases, readiness/cleanup, `--report` and optional `--story US2` subset selection so early story checks can execute before full integration. Keep fault fixtures outside the production catalog, use the public widget contract, and label subset reports as partial acceptance; do not add a second production lesson.
- [X] T005 Align safe authored-markup rejection in `assets/js/content-renderer.js` with `tools/validate_content.py`: allow declarative roots/controls/fallbacks while rejecting executable scripts, inline handlers and executable configuration; do not broadly allow arbitrary SVG scripts, external references or foreignObject. Generated SVG remains trusted module output, not a partial-content escape hatch.
- [X] T006 Implement reusable registry/loading/session primitives in `assets/js/visual-widgets.js` per `specs/005-caching-visual-pilot/contracts/visual-widgets.md`: stable kebab-case names; own-property allowlist; caught fixed-loader imports; shared `window.LabVisuals` setup/cleanup registration; root ownership/generation; AbortSignal, `isCurrent`, `onDispose`, and `subscribe`. Enforce “At most one instance per root; multiple roots remain independent” and “declared → loading → mounting → ready, or failed; any active status → disposed. No resurrection after disposal.” Dispose partial resources, run every disposer despite failures, and immediately run disposers registered after disposal; no learning-storage access.
- [X] T007 Implement scoped v3/declaration validation in `tools/validate_content.py` and optional `lessonStandards` support in `tests/content/publishing.json` so T003 passes. Keep `constitution-1.2` recall and `sources-only-v1` presentation; require v3 research only for matching adopted topics, share or consistency-test supported widget names against `assets/js/visual-widgets.js`, and leave the pilot activation for T011. Reject unsafe declarations without executing lesson code.

**Checkpoint**: Contract tests pass against fixtures and unchanged legacy content; shared primitives are available. Application mounting, production visuals and v3 lesson acceptance are not yet delivered.

## Phase 3: User Story 1 — Understand Caching Through a Familiar Story (P1)

**Goal**: A complete concept-first lesson using the standardized domain, with its authored visual fallback readable even without enhancement.
**Independent Test**: Read all six acts with deep dives closed and enhancement unavailable; then inspect every full answer, source and stable identity. SC-001 and the content/identity portion of SC-006 must hold. Active-visual acceptance depends on later stories.

### Tests and Research

- [X] T008 [P] [US1] Add pilot structural/preservation cases to `tests/content/test_visual_widget_contract.py` for the existing title/topic/section IDs, all ten recall keys, four foundational cards, six independently collapsible structured scenarios, explained Mermaid, visual declaration/fallback, and no embedded execution. Include missing/reordered content and research mismatch failures; keep prose-quality findings for editorial review rather than a word-pattern proxy.
- [X] T009 [P] [US1] Research and recheck the six retained scenario themes using `specs/005-caching-visual-pilot/research.md` and primary technical sources; update `research/topics/1d30f8cc-a5b4-4926-878a-544d77547108.json` with actual queries/dates, supporting sources, scenario mappings, limitations and provisional editorial findings. Keep adapted-production classification unless new evidence supports a stronger claim; distinguish typed error caching from falsely caching timeout as absence, and keep the record unreviewed until T012.

### Complete Authoring and Integration

- [X] T010 [US1] Reauthor the entire `topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html` as one complete lesson: friendly signposts, no-more-than-90-word opening mental model, six connected acts, standardized Aggregation Service/Vehicle Data Provider example, explained Mermaid plus `cache-flow` declarative controls and static four-state fallback, full progressive-disclosure mechanics/code, objective no-cache/local/shared/precomputed comparison, Symptom → Root Cause → Fix pitfalls, Feynman prompt, four foundational cards and six complete domain scenarios with all three answer parts. Preserve topic `1d30f8cc-a5b4-4926-878a-544d77547108`, title, placement, route, section IDs and all ten existing recall keys from `specs/005-caching-visual-pilot/spec.md`; retain source/related links and never shorten answers for convenience.
- [X] T011 [US1] Activate only the pilot's `3.0.0` entry in `tests/content/publishing.json` and synchronize the lesson's ordered Sources/recall mapping with `research/topics/1d30f8cc-a5b4-4926-878a-544d77547108.json`. Leave `manifest.json`, unrelated topic content and frozen research/migration snapshots unchanged; retain the same scenario meanings when reanchoring them.
- [X] T012 [US1] Perform substantive narrative, technical and primary-source review of `topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html`; verify each teaching section's purpose signpost, closed-details reading continuity, accurate analogy limits, all complete scenario decisions/traps and appropriate alternatives. Correct findings, mark the stable-ID research record reviewed only when justified, run the applicable content tests, and record honest SC-001/content-SC-006 results in `specs/005-caching-visual-pilot/delivery.md`; keep runtime/print acceptance pending.

**Checkpoint**: The reading/fallback increment is reviewable. It is not a shippable v3 pilot until US2–US4 and cross-cutting gates pass.

## Phase 4: User Story 2 — See What a Cache Changes (P1)

**Goal**: A deterministic local demonstration with visible scope, freshness, request paths and origin counts.
**Independent Test**: Exercise the visual in the fixture without dashboard routing: cold miss in two actions; hit in four; expiry in five; unavailable in three, all from reset as specified in `quickstart.md`. No business network or storage operations occur.

### Tests

- [X] T013 [P] [US2] Add failing pure transition tests in `tests/dashboard/test_visual_widgets.mjs` for the cache model from `specs/005-caching-visual-pilot/data-model.md`: “TTL=30 seconds”; “Reset: time/counters zero, cache available, no entry/pending request, manual mode”; “Usable only for matching scope and `nowSeconds < expiresAt`.” Cover the exact expiry boundary, scope mismatch, requests/origin counters, pending-input rejection, duplicate completion no-op, retained entry during unavailability and reset cancellation.
- [X] T014 [P] [US2] Add four-state fixture journeys in `tests/dashboard/check_visual_widgets.py` using `tests/dashboard/fixtures/visual-widgets.html`; assert named controls, selected path, freshness/counters/result text, five-action bound, deterministic reset, no automatic request stream and fallback readability. These fixtures must fail before the production `cache-flow` definition is supplied.

### Implementation and Verification

- [X] T015 [US2] Implement/export the pure sequential model in `assets/js/visuals/cache-flow.js` with fixed organization/vehicle/representation scope, optional entry, simulated `nowSeconds`, availability, request/origin counts and pending path/cursor. Enforce “A single request is active at a time”; Request increments once and captures inputs, Step finishes remaining work without animation, Play traverses only the queued path, origin increments once at its stage, and Advance time adds 31 seconds only while idle. Unavailable reads neither fill nor erase retained entries; keep simulation errors distinct from authoritative absence and make T013 pass.
- [X] T016 [US2] Implement the `cache-flow` setup/cleanup definition in `assets/js/visuals/cache-flow.js`: trusted generated SVG with native Request/Step/Play-Pause/Advance time/availability/Reset controls, scoped visible state and completed-result output. Use the same model for manual and animated paths; respect context ownership/disposal, avoid duplicate counters, preserve always-authored fallback, and explicitly explain that the sequential illustration is not a load benchmark or guaranteed quote/approval.
- [X] T017 [US2] Add base flow/layout and enhancement/fallback selectors to `assets/styles/visual-widgets.css` using existing semantic CSS variables; keep authored fallback available before setup and on failure, and avoid inline styles or additional visual libraries. Coordinate production root/control naming with the single lesson-authoring item T010 rather than creating another lesson-authoring task.
- [X] T018 [US2] Run `tests/dashboard/test_visual_widgets.mjs` and `tests/dashboard/check_visual_widgets.py --story US2 --report /tmp/caching-pilot-us2.json` using the fixture harness established in T004; verify SC-002 and FR-008–FR-010, fix failures in their owning files, and record executed results in `specs/005-caching-visual-pilot/delivery.md` without marking lifecycle or inclusive-print gates complete.

## Phase 5: User Story 3 — Navigate Without Broken Visuals or Lost Learning (P1)

**Goal**: Reusable host integration that isolates failed visuals, stops obsolete work and preserves learning records.
**Independent Test**: Navigate among the pilot, non-widget lessons, hubs, home and error views while exercising two-instance/failure fixtures and seeded saved records. Observe one response per control action and no resource accumulation through at least 20 cycles.

### Tests

- [X] T019 [US3] Extend `tests/dashboard/check_visual_widgets.py` with failing lifecycle cases: same-lesson section navigation, repeated enhancement/theme updates, every content-replacement path, delayed manager/definition/setup after leaving, unknown/malformed declarations, unavailable assets, setup before/after resource acquisition, throwing cleanup and two isolated instances. Instrument widget-owned callbacks/listeners/observers/disposers against the pre-mount baseline for at least 20 cycles, rather than using global heap fluctuations as a leak verdict.

### Host Integration and Verification

- [X] T020 [US3] Integrate caught dynamic manager loading in `app.js`, a nonessential relative module preload and stylesheet link in `index.html`, and article/root ownership checks around async initialization. Dispose before loading/home/error/boot/lesson/hub replacements; preserve surviving roots during section navigation, themes and retries instead of binding validity solely to `routeSerial`. Keep widget setup independent of Mermaid/highlight success, and provide useful fallback when manager loading fails.
- [X] T021 [US3] Complete the acceptance runner in `tests/dashboard/check_visual_widgets.py` with `--report`, `--dashboard-report` and `--dashboard-pdf-dir`: own an ephemeral-port server with `/` and `/backend-lab/` aliases, readiness, isolated contexts and cleanup, run widget fixtures/journeys plus the existing full `tests/dashboard/check_dashboard.py` against the live bases, write both reports and propagate failed/pending results. The CLI must work without an external server or an undefined environment variable.
- [X] T022 [US3] Add seeded status/confidence/review/visit and backup round-trip journeys to `tests/dashboard/check_visual_widgets.py`, reusing existing `tests/dashboard/check_dashboard.py` invariants where applicable. Include unknown imported records and storage-error truthfulness; assert no widget action writes learning state, completes mastery/review, or changes existing learning-state schemas/identities.
- [X] T023 [US3] Run the lifecycle/failure and learning-state journeys from `tests/dashboard/check_visual_widgets.py` on both bases; confirm SC-004, SC-005 and state preservation in SC-006, fix defects in the owning runtime/tests, and record reports plus any still-pending US4/full-catalog gates in `specs/005-caching-visual-pilot/delivery.md`.

## Phase 6: User Story 4 — Learn With Keyboard, Reduced Motion, or Print (P2)

**Goal**: Equivalent learning with keyboard/touch, mobile themes, reduced motion, hidden content and full-answer PDFs. This story is mandatory for delivery despite its lower implementation priority.
**Independent Test**: Complete the four-state exercise at 360 pixels and desktop in both themes; change visibility/motion during playback; print before setup and from paused/running/completed states, then verify restoration.

### Tests

- [X] T024 [US4] Add failing keyboard/touch, accessible-name/focus/non-color-state, mobile overflow, live reduced-motion, off-screen/hidden-page/closed-disclosure and print-restoration cases to `tests/dashboard/check_visual_widgets.py`; include print before setup, unavailable assets, repeated print notifications and a changed motion preference during printing. Require actual pilot PDFs with every answer and authored visual-state explanation.

### Accessibility, Motion and Print Implementation

- [X] T025 [US4] Complete lifecycle observation/subscriptions in `assets/js/visual-widgets.js` using viewport, document and ancestor disclosure/hidden state plus live motion preference; enforce “Effective visibility is the conjunction of all visibility conditions” and “Motion requires user intent, visibility, no reduced motion, and no printing.” Dispose shared subscriptions when unused; use a conservative manual/paused fallback if APIs are unavailable, and never resume against a learner's pause choice.
- [X] T026 [US4] Finish access/theme/mobile behavior in `assets/js/visuals/cache-flow.js` and `assets/styles/visual-widgets.css`: unique per-instance SVG/label references, meaningful graphic names or decorative hiding with equivalent text, polite announcements only on completed results, visible focus, at least 44-pixel touch targets, readable CSS-variable colors and no clipped labels/controls at 360 pixels. Do not add frame-by-frame announcements, flashing or mandatory motion.
- [X] T027 [US4] Coordinate widget and disclosure print snapshots in `assets/js/content-renderer.js` and `assets/js/visual-widgets.js`, with print presentation in `assets/styles/visual-widgets.css`: “Printing snapshots disclosure/playback state once, freezes motion, and displays authored fallback states.” Restore choices once afterward subject to current visibility/motion restrictions; keep all answers/static states available even if widget initialization never succeeds.
- [X] T028 [US4] Update `source_print_texts()` and associated print assertions in `tests/dashboard/check_dashboard.py` so only explicitly scoped enhancement controls/counters are excluded from PDF-text expectations; keep static state tables, captions, explanations, source labels and complete answers mandatory. Add focused extraction regression cases to `tests/content/test_visual_widget_contract.py`; do not broadly drop buttons' surrounding educational text or bypass diagram checks.
- [X] T029 [US4] Execute the access/motion/visibility/print journeys in `tests/dashboard/check_visual_widgets.py`, inspect light/dark pilot PDFs and restoration behavior, correct defects in owning files and record SC-003/SC-007 results in `specs/005-caching-visual-pilot/delivery.md`; do not treat extracted-text agreement alone as layout review.

## Phase 7: Polish & Cross-Cutting Acceptance

**Purpose**: Align future authoring and verify the complete shared change. No task here permits unrelated reauthoring, automatic commits or deployment.

- [X] T030 Update `docs/topic-publishing.md` and `.agents/skills/topic-publish/SKILL.md` for anchor reading, v3 voice/signposts/visuals, safe widget declarations and scoped legacy-versus-adopted acceptance; assess `.specify/templates/spec-template.md`, `.specify/templates/plan-template.md` and `.specify/templates/tasks-template.md` and change only active guidance that actually conflicts with this feature's standards. Preserve the constitution and frozen historical artifacts.
- [X] T031 Extend `tools/check_topics.py` and relevant assertions in `tests/content/test_topic_publishing.py` for widget-aware acceptance selection and cache fingerprints, including `.specify/memory/anchor-system.md`, adoption/profile changes, new widget assets and test/contract inputs. Preserve catalog-wide invalidation on shared changes and non-success status until relevant dashboard regression is recorded; verify changed-input cache misses and unchanged-input reuse only with intact artifacts.
- [X] T032 Run all cheap content/model/catalog/learning-state checks and whole-catalog intrinsic validation from `specs/005-caching-visual-pilot/quickstart.md`, using `/tmp/backend-lab-caching-pilot-manifest-before.json`; verify only the pilot's `lessonStandards` v3 entry, all preserved identities and unrelated-content/baseline integrity, then record results in `specs/005-caching-visual-pilot/delivery.md`. A static-only report cannot close browser/print gates.
- [X] T033 Run `tools/check_topics.py --all` with the pre-implementation manifest snapshot, actual catalog-derived inventory and both-theme PDFs as described in `specs/005-caching-visual-pilot/quickstart.md`; fix shared rendering/mobile/theme/PDF regressions without rewriting unrelated lessons or frozen snapshots, and record every executed result/artifact in `specs/005-caching-visual-pilot/delivery.md`.
- [X] T034 Run the complete `tests/dashboard/check_visual_widgets.py` command from `specs/005-caching-visual-pilot/quickstart.md`, including its full dashboard regression, both deployment bases, lifecycle/failure probes, backup/review journeys and at least 20 navigation cycles. Combine its reports with the catalog report to assess SC-004–SC-008; rerun affected checks after fixes and leave interrupted/unexecuted gates pending in `specs/005-caching-visual-pilot/delivery.md`.
- [X] T035 Perform final substantive source/editorial review of `topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html` and visual layout review of its full-answer PDFs; reconcile named sources with `research/topics/1d30f8cc-a5b4-4926-878a-544d77547108.json`, confirm every six-act/recall/interview requirement and the meaningful four-state explanation, and document the final findings in `specs/005-caching-visual-pilot/delivery.md`.
- [X] T036 Reconcile all FR-001–FR-025 and SC-001–SC-008 outcomes in `specs/005-caching-visual-pilot/delivery.md`, update `specs/005-caching-visual-pilot/quickstart.md` to the verified commands and report locations, and update `specs/005-caching-visual-pilot/spec.md` status only if every required gate passes. Confirm only the pilot is declared migrated; report remaining risks/pending work accurately and do not commit or push without a new explicit request.

## Dependencies & Execution Order

### Phase Dependencies

Setup T001 → T002 precedes foundation. T003 and T004 may run together; then T005 → T006 → T007 completes foundation. Test-first instructions mean a red test for the intended absent behavior is expected; checkpoints require the applicable completed behavior to pass.

After foundation, US1 reading/research and US2 fixture/model work can proceed independently. Production integration in US3 waits for US1 markup and the US2 definition. US4 tests can be drafted against fixtures earlier, but its implementation and final acceptance follow US2/US3 to avoid overlapping edits. Final acceptance requires all four stories.

```mermaid
flowchart TD
    SETUP["T001–T002: Setup"] --> FOUNDATION["T003–T007: Foundation"]
    FOUNDATION --> US1["T008–T012: US1 reading and fallback"]
    FOUNDATION --> US2["T013–T018: US2 visual in fixtures"]
    US1 --> US3["T019–T023: US3 host and saved-state journeys"]
    US2 --> US3
    US3 --> US4["T024–T029: US4 inclusive and print delivery"]
    US4 --> FINAL["T030–T036: Full acceptance"]
```

### User Story Dependencies and Checkpoints

| Story | Entry dependencies | Independent checkpoint |
| --- | --- | --- |
| US1 | Foundation; T008/T009 before T010; T011 before T012. | Complete lesson is understandable in fallback mode; all content/identity/source criteria reviewed. |
| US2 | Foundation; T013/T014 before T015/T016; T017 before T018. | Four deterministic states in fixtures, each within five actions from reset; model counts agree. |
| US3 | US1 and US2 for integrated pilot; T019 before T020; T020–T022 before T023. | All routes and failure cases preserve destination content and learning history through 20 cycles. |
| US4 | US3 integration; T024 before T025–T028; all before T029. | Keyboard/touch, 360-pixel themes, motion/visibility and complete print/restoration pass. |

### Within Each Story

Write requested tests and observe the intended failure before implementation. Complete related models before visual integration, then execute that story's independent checkpoint. Tasks editing the same file are serialized even when assertions differ. T018 may run its fixture subset before the full self-hosted CLI is completed in T021; T023/T029 run the relevant implemented subsets, and T034 runs the complete CLI.

### Parallel Opportunities

- T003 and T004 operate on separate foundation files after setup.
- After foundation, T008 (contract tests) and T009 (research record) may run together.
- After foundation, T013 (Node model tests) and T014 (browser fixture cases) may run together.
- US1 T010 and US2 T015–T017 use different production files and may overlap once their test/research prerequisites are ready. Agree on the existing declarative contract; do not create competing markup.
- US3 and US4 modify overlapping runtime and browser-test files: no intra-story parallel edit task is marked `[P]`. Parallel work there is limited to review of completed artifacts; implementation remains sequential.
- Serialize updates to the shared `specs/005-caching-visual-pilot/delivery.md` even when independent story code is developed concurrently.
- Run final validation with bounded existing runner concurrency; do not launch competing catalog-wide PDF runs.

## Parallel Examples per User Story

| Story | Safe example | Constraint |
| --- | --- | --- |
| US1 | Run T008 and T009 together, then T010 → T011 → T012. | Both require foundation; research precedes complete authorship. |
| US2 | Run T013 and T014 together, then T015 → T016 → T017 → T018. | Node and browser test files differ; do not edit the visual module concurrently. |
| US3 | Implement T019–T023 sequentially while another reviewer inspects completed US1 source evidence. | No parallel implementation of `app.js`/manager/browser runner. |
| US4 | Implement T024–T029 sequentially; layout inspection may accompany a completed PDF run. | Print/motion changes share files; no simultaneous edits or premature gate closure. |

## Implementation Strategy

### MVP First

Deliver setup, foundation and US1 as the first **reviewable reading/fallback increment**. It demonstrates the teaching style but must not be published or certified as the complete v3 pilot. The smallest releasable scope is all four stories plus final shared-runtime acceptance, because interactive behavior, lifecycle safety, accessibility and print are constitutional requirements.

### Incremental Delivery

1. Establish preservation evidence and passing shared contract primitives.
2. Author/review the full lesson once while building the independently testable visual.
3. Integrate the host and prove resource/learning-state preservation.
4. Finish motion/access/print behavior and verify inclusive delivery.
5. Align publishing guidance and fingerprints, run all catalog/dashboard gates, then record actual acceptance.

## Requirement Coverage

| Requirement group | Owning tasks |
| --- | --- |
| FR-001–FR-007; SC-001 and content/identity SC-006 | T008–T012, T035. |
| FR-008–FR-010; SC-002 | T013–T018. |
| FR-011–FR-015; SC-004–SC-005 | T004–T006, T019–T023. |
| FR-016–FR-019; SC-003 and SC-007 | T024–T029. |
| FR-020–FR-021; saved-state SC-006 and shared SC-008 | T020–T023, T033–T034. |
| FR-022 | T005–T007, T015–T017, T020. |
| FR-023–FR-024 | T001, T003, T007, T011–T012, T030–T032, T036. |
| FR-025; complete SC-008 | T032–T036. |

## Notes

All 36 tasks are future work: 2 setup, 5 foundation, 5 US1, 6 US2, 5 US3, 6 US4 and 7 final tasks. `[P]` indicates safe file-level concurrency only after prerequisites. There is exactly one complete lesson-authoring item (T010). No application implementation, research execution, task completion, commit or deployment is performed by generating this file.
