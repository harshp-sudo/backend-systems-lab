# Research: Anchored Lesson Rollout

Date: 2026-11-25. Status: planning decisions resolved; proposed interfaces and acceptance jobs are not implemented by this document. This is platform/rollout research, not a replacement for exact-concept research during each lesson's authoring.

## Observed starting point

- The manifest contains 135 lessons and 46 hubs. [inventory.md](inventory.md) identifies 134 migration subjects and the separately preserved caching pilot.
- The existing Python/Playwright runner already owns an alias-capable server, bounds page work to two jobs and validates PDF hashes. Retain these capabilities.
- Current selection treats every asset and the complete publication profile as global. Every lesson fingerprint includes all assets and the entire adoption/research mapping document. Correct dependency scope before relying on batch reuse.
- Widget acceptance automatically calls the complete dashboard suite. Dashboard `run()` reads frozen runtime metadata even for nonhistorical scenarios; `current_inventory(preserve=True)` enforces feature-003 body hashes. Intentional lesson rewrites will correctly violate that historical audit. It must remain opt-in, not become rollout acceptance.
- Catalog and dashboard commands each produce complete catalog PDFs. Local prior reports record 1,320.19 seconds for the catalog and 2,327.98 seconds for dashboard scenarios; jobs overlapped, so these are not additive wall time. Expensive repeated card/state journeys dominate the dashboard total.
- Current source has one working visual, `cache-flow`; prior current-project previews operated it successfully. The learner's supplied port was not reachable from the validation environment. No code defect or resolution of that browser's view is inferred from a different endpoint.

## Decision 1 — Retain the static runtime and current development stack

**Decision:** Keep ES modules, native SVG/HTML controls and CSS variables. Keep Python 3.10-compatible tooling, Node's existing ESM test command, Playwright 1.56.0 and jsonschema 4.25.1. No new production library/build/backend is required. The anchor's stack supplies lesson examples, not a replacement dashboard architecture.

**Rationale:** Existing code and environments already support the required host lifecycle and checks. Removing duplicate work matters more than a test-framework migration.

**Alternatives:** Replacing the runner with a new browser-test framework or adding charting dependencies adds migration/setup cost without fixing incorrect selection or reuse. Static images alone cannot fulfill the visual standard.

## Decision 2 — Separate impact, execution profiles and final acceptance

**Decision:** Extend `tools/check_topics.py` as the single public orchestration entry, backed by small `tools/verification/` modules. Define independent content, widget, application and compatibility profiles plus intrinsic-only and release aggregation. Low-level dashboard/widget scripts remain callable adapters; a widget check never silently launches dashboard work.

**Rationale:** Required coverage is a dependency-derived set of jobs, not an instruction to rerun every historical scenario. Focused commands expose missing required gates. Release schedules/consumes the union and certifies a batch or platform checkpoint only when its required set is complete.

**Alternatives:** Always invoking the 13-scenario suite repeats unaffected behavior. A global `fast` switch or sampling changed lessons could suppress real requirements. See [verification contract](contracts/verification.md) for exact CLI/report semantics.

## Decision 3 — Capture bytes and semantic identities without requiring a commit

**Decision:** Implementation's first action records an immutable pre-edit preservation snapshot, including relevant untracked files and current Git provenance. The new capture interface subsequently supports reproducible snapshots. Preserve original metadata/source objects outside the evictable browser/PDF cache so local restarts/cache cleanup do not erase the pre-edit truth. Captured is not validated. A platform checkpoint becomes validated only through current passing evidence. Accepted batch overlays advance through immutable checkpoints; pending edits never become accepted merely by moving a baseline pointer.

**Rationale:** Git HEAD predates working pilot changes; cumulative Git diff would repeatedly classify old work as new runtime changes. Snapshot actual relevant bytes, missing-file tombstones, manifest/recall identities and explicit prior-work provenance. Keep old frozen inputs untouched.

**Alternatives:** Requiring a commit violates the publication boundary. Replacing frozen baselines hides intentional changes. Advancing a baseline after a failed batch launders incomplete work.

## Decision 4 — Use check-specific dependency closures

**Decision:** Project semantic inputs from shared metadata: a lesson's own standard, resolved research mapping and record; hubs have no lesson-standard/research dependency. Include relevant manifest identity/path/context, not unrelated entries. Static-import/dependency declarations must be verifiable; unknown imports/asset roles cause conservative broad selection and disable unsafe reuse until resolved. Shared host/render/style/library changes retain catalog-wide constitutional gates.

**Rationale:** Physical co-location is not a semantic dependency. Conversely, shared progress-denominator jobs depend on actual topic membership/count, so those jobs must invalidate when membership changes even if individual PDFs do not.

**Alternatives:** Hashing all assets or the full profile globally defeats incremental verification. Ignoring transitive imports or mutable metadata can certify stale evidence. Function-source hashing is too fragile; split capability helpers into explicit modules.

## Decision 5 — Store one independently reusable result per job

**Decision:** Separate lesson integration, visual interaction, print-light, print-dark, family model/lifecycle, application scenarios, compatibility scenarios and source/editorial attestations. Persist atomic content-addressed result records under ignored `.cache/topic-checks/v2/`; aggregate reports reference them. Per-key ownership locks prevent concurrent callers from generating one PDF twice. Recheck inputs after execution; edited-during-run output becomes stale.

**Rationale:** A valid light PDF can survive a corrupt dark artifact. A print helper change need not invalidate unrelated model checks. Execution, reuse and review are distinct provenance; pending or stale is never a pass.

**Alternatives:** One monolithic report/checkpoint loses large unfinished scenarios, repeats independent outputs and makes duplicate suite consumption hard to detect. File existence alone is not an integrity check.

## Decision 6 — Retain exhaustive data coverage without repeating the shared UI engine per lesson

**Decision:** Each changed lesson receives all card/disclosure/control integration, actual visual behavior, responsive/theme and full-answer print coverage. Shared application scenarios use deterministic representatives, complete in-memory record sets and old/new/unknown backup fixtures. New compatibility uses rollout identities and fixtures. The old named `MIGRATION` and frozen body audit retain their historical meaning and are never default requirements for this rollout.

**Rationale:** The unchanged learning-state engine does not acquire a new transition implementation for each prose edit. Whole-record fixture assertions can cover all preserved IDs while browser scenarios prove the shared user actions. Catalog-wide rendering still covers every entry when shared presentation changes.

**Alternatives:** Dropping state/backup coverage weakens compatibility; rating every card repeatedly in multiple suites consumes time without adding equivalent independent coverage.

## Decision 7 — Separate visual families from semantic models

**Decision:** Use 12 proposed renderer families with distinct pure model IDs and schema-bounded configurations; [visual-map.md](visual-map.md) assigns all 134 lessons, learner actions/results and 19 related batches. Model IDs are semantic contracts, not a requirement for 134 JavaScript files. Reuse genuine algorithm/model primitives while retaining independently testable concept-specific transitions and limitations.

**Rationale:** Queues, token verification, index traversal and deployment state cannot be taught by relabeling a cache demonstration. Preparation delivers each family shell and representative models; a lesson's isolated cases may be completed inside its single authoring item, before acceptance. A case requiring shared behavior changes reopens the applicable broad gate.

**Alternatives:** One generic graph with label substitutions fails concept accuracy. One entirely independent engine per lesson duplicates lifecycle code and expands future global regression. Building all lesson-specific content before validating host primitives creates a large unreviewable dependency cliff.

## Decision 8 — Use a trusted visual catalog and bounded declarative configuration

**Decision:** A host-owned `assets/visuals/catalog.json` is the shared browser/validator source for family/model names, fixed repository module paths, schemas, dependencies and contract revisions. Lesson data selects names and bounded JSON values, never module URLs or executable expressions. Keep the pilot's existing `cache-flow` declaration and default behavior compatible.

**Rationale:** Controlled module imports can remain lazy and caught. A restricted JSON Schema subset with closed properties, enums and bounds can be validated consistently in Python and lightweight browser code. No new runtime schema-library dependency is needed. Unknown catalog structures/imports fail closed. See [visual contract](contracts/lesson-visuals.md).

**Alternatives:** Arbitrary authored module URLs or evaluated callbacks violate the constitution. Editing a hard-coded manager/validator allowlist for every lesson unnecessarily turns content work into repeated shared-runtime changes.

## Decision 9 — Prove the rendered behavior and viewing context

**Decision:** Normal enhancement acceptance requires visible nonempty geometry, usable named controls and independently expected state/counter changes. Store before/after visual evidence and a semantic reviewer finding for each lesson. Shared lifecycle stress/failure cases run per current family/model contract; a fallback-only run is separately successful degradation, not enhanced acceptance.

**Rationale:** A root's existence, ready flag or decorative screenshot cannot establish teaching value. Inspect the actual supplied preview when reachable; compare served asset/lesson bytes with the working tree, report stale/different/unreachable context, and supply a verified current-project URL and exact controls/motion instructions. Do not silently replace user services or claim a different fixture resolves their endpoint.

**Alternatives:** Autoplay would conflict with learner control and reduced motion. UI debug panels exposing initialization internals do not improve the lesson; keep diagnostics in maintainer reports and domain-focused help in the product.

## Decision 10 — Supervise owned processes and preserve test isolation

**Decision:** Keep isolated Playwright contexts, two concurrent browser jobs by default and one orchestrated browser pool/server per invocation. A supervisor tracks run token, PID plus start time, driver/browser descendants and process groups while alive. Gracefully checkpoint/close contexts, browser and server; escalate TERM/KILL only for ownership-verified descendants/groups within 30 seconds. Own-job locks/heartbeats allow verified abandoned-run recovery without touching unrelated processes.

**Rationale:** Playwright 1.56 starts Chromium detached on POSIX, so killing only the Python worker's group can leave browsers. An async cancellation timeout alone is not a hard cleanup deadline. Budget approximately 10 seconds graceful, terminate/escalate by 20 seconds, and use the remaining bound for reaping, port checks and truthful reporting. A supervisor killed by SIGKILL/host loss cannot execute handlers: mark missing completion pending and perform ownership-verified recovery next start, rather than claiming impossible instant cleanup.

**Alternatives:** Broad process-name kills endanger user services. Only `finally` or an unbounded async wait does not meet reliable cleanup. Increasing concurrency before fixing scope increases contention without eliminating duplicated work.

## Primary references checked

- [Playwright Python isolation](https://playwright.dev/python/docs/browser-contexts): fresh contexts isolate cookies/storage without requiring a new browser per lesson.
- [Playwright browser cleanup](https://playwright.dev/python/docs/api/class-browser): close contexts before closing the browser.
- [Pinned Playwright 1.56 process launcher](https://raw.githubusercontent.com/microsoft/playwright/v1.56.0/packages/playwright-core/src/server/utils/processLauncher.ts): POSIX detached browser spawning and process-group cleanup.
- [Python 3.10 subprocess](https://docs.python.org/3.10/library/subprocess.html): session/process ownership and timeout/termination behavior.
- [Python 3.10 async timeouts](https://docs.python.org/3.10/library/asyncio-task.html#timeouts): cancellation completion can exceed a requested timeout.
- [Python process-group signaling](https://docs.python.org/3.10/library/os.html#os.killpg): explicit group signaling for recorded ownership.
- [Dynamic import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import): asynchronous module-loading behavior; the allowlist and ownership design above are project decisions.
- [JSON Schema objects](https://json-schema.org/understanding-json-schema/reference/object): required properties and closed-object validation; the restricted browser subset is a project decision.

All planning unknowns are resolved by the decisions above. Exact-concept scenario research, semantic model assertions and source/editorial review remain required implementation work for every lesson. No current acceptance result is claimed for proposed features.

## Implementation verification references (2026-11-28)

- [Node 20 VM documentation](https://nodejs.org/download/release/latest-v20.x/docs/api/vm.html): the maintainer dependency inspector parses SourceTextModule declarations and reads dependency specifiers without linking or evaluating them. Dynamic imports with unknown expressions prevent narrow reuse. This tooling uses the existing Node installation and is separate from the dashboard runtime.
- [JSON Schema object reference](https://json-schema.org/understanding-json-schema/reference/object): the visual configuration subset uses explicitly closed objects. The implementation will compare Python/browser decisions on the same fixtures and apply the additional constitutional byte/depth/array/label limits.
