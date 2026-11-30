# Implementation Plan: Caching Fundamentals Visual Pilot

**Branch**: `feature/document-style-improvements` | **Date**: 2026-11-25 | **Spec**: [spec.md](spec.md)
**Feature directory**: `specs/005-caching-visual-pilot` (the resolver's logical feature identifier is independent of the Git branch).
**Status**: Phase 0 research and Phase 1 design complete; implementation and software acceptance not started.

## Summary

Reauthor one existing caching lesson against constitution v3.0.0 and the standardized vehicle-sales anchor. Add a reusable, fault-isolated widget manager and a deterministic native SVG/HTML cache-flow demonstration. Preserve lesson/recall identities, learning state, existing non-widget lessons, static hosting and historical evidence. Extend current publishing acceptance for this explicitly mapped pilot and run catalog-wide rendering/print regression for shared runtime changes.

The learner steps through a miss, fresh hit, expiry and cache loss; a permanently authored fallback explains the same states. Widget code lives in trusted shared assets, not lesson scripts. Optional asset failures remain independent of dashboard boot and Mermaid/highlight enhancements.

## Technical Context

**Language/Version**: Existing browser ES modules and HTML5/CSS; Python 3 for validation; Node with the repository's ES-module test invocation. Anchor TypeScript/Python syntax is teaching content only.
**Primary Dependencies**: Existing Mermaid 12.3.0 and Highlight.js 11.11.1; native SVG, HTML controls, AbortController, IntersectionObserver, visibility/media-query APIs. No new chart library. Existing Playwright 1.56.0/jsonschema 4.25.1 pins remain the browser-check basis.
**Storage**: No new durable store or learning schema. Weakly owned session/widget state; existing progress/backups unchanged. One scoped adoption mapping in the publishing profile and an updated stable-ID lesson research record.
**Testing**: Node model/lifecycle tests, Python contract tests, Playwright visual and dashboard journeys, actual PDFs with text/diagram comparison, manual editorial/source/layout review.
**Target Platform**: Existing static dashboard under `/` and `/backend-lab/`; desktop and 360-pixel mobile, both themes, keyboard/touch, reduced motion and print.
**Project Type**: Static browser learning application plus authoring/acceptance tooling.
**Performance Goals**: At most one active instance per root; no widget-owned ongoing work after disposal; unchanged ownership through section navigation; deterministic four-state exercise within SC-002's five-action bound; stable behavior through at least 20 navigation cycles.
**Constraints**: No embedded executable partials, dynamic imports from author configuration, backend, heavy build, new learning-state format, or full-catalog content migration. No unverified benchmarks or exact-question interview-frequency claims.
**Scale/Scope**: One pilot lesson with four foundational and six interview cards; shared host behavior and manifest-derived full-catalog regression. Domain traffic figures remain illustrative, not runtime workload requirements for this dashboard.

## Constitution Check

**Pre-research gate:** PASS for the bounded proposed scope. The absent widget runtime is explicitly planned work; no existing page is claimed v3-conformant.

| Gate | Planned compliance |
| --- | --- |
| Friendly, concept-first teaching | Relatable vehicle-data copy analogy, accurate limits, one-sentence section signposts, light main narrative and full disclosed detail. |
| Purposeful visuals | Explained Mermaid plus a controllable four-state native SVG demonstration; no decorative-only compliance. |
| Six-act structure and recall | Preserve six section identities, four foundational cards, six researched structured interview cards, Feynman prompt and Sources. |
| Learning-state preservation | Widget state never reaches learning storage; preserve IDs, confidence, review semantics and backups. |
| Lightweight architecture | Host-managed declarative hooks; caught optional-module loading; static assets and no new service/build dependency. |
| Accessible, mobile, printable delivery | Visibility/motion gating, native controls, host variables, authored static states and coordinated print restoration. |
| Standardized lens and objective trade-offs | Canonical component names; no raw-project audit; no-cache/local/shared/precomputed alternatives and scoped assumptions. |
| Controlled adoption | Pilot-ID v3 mapping, legacy acceptance retained, no rewritten frozen evidence, current workflow/tool alignment. |

**Post-design gate:** PASS. The linked data model/contracts satisfy each gate without a waiver. Passing this design review does not satisfy future editorial, browser, PDF, lifecycle or migration acceptance gates. There are no unresolved design clarifications.

## Project Structure

### Documentation (this feature)

```text
specs/005-caching-visual-pilot/
├── spec.md
├── checklists/requirements.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   ├── visual-widgets.md
│   └── pilot-lesson.md
└── quickstart.md
```

`tasks.md` belongs to the subsequent tasks stage and is not generated here.

### Source Code (repository root)

Planned implementation boundaries, not files created by this planning command:

```text
index.html                              # Widget stylesheet and optional module preload
app.js                                  # Caught loading, article ownership, mount/dispose/update calls
assets/js/content-renderer.js           # Safe partial checks and coordinated print lifecycle
assets/js/visual-widgets.js              # New manager, allowlisted loaders and registry
assets/js/visuals/cache-flow.js          # New pure state transitions + registered visual definition
assets/styles/visual-widgets.css         # New theme/mobile/print visual styles
assets/visuals/                          # Only if additional authored static assets are needed
topics/system-design/caching-architecture/caching-foundations-and-technologies/
  caching-fundamentals.html              # Only substantively reauthored lesson
research/topics/1d30f8cc-a5b4-4926-878a-544d77547108.json
tests/content/publishing.json           # Pilot lessonStandards mapping
tools/validate_content.py               # Safe declarations and scoped v3 checks
tools/check_topics.py                   # Widget-aware acceptance and fingerprints
tests/content/test_visual_widget_contract.py
tests/dashboard/test_visual_widgets.mjs
tests/dashboard/check_visual_widgets.py
tests/dashboard/fixtures/visual-widgets.html
```

Current publishing guide/skill and relevant active templates receive only necessary alignment. Extend existing dashboard/PDF checks where their completeness logic must understand enhancement-only controls; preserve full educational fallback text. No new manifest entries, hubs or source-document changes.

**Structure Decision**: Keep the existing static architecture. Separate reusable lifecycle management from the cache-specific model/renderer. Generate SVG only from trusted code; authored partials remain declarative. Link a separate stylesheet after existing styles rather than introduce a build requirement.

## Phase 0: Research Decisions

Completed in [research.md](research.md): native SVG versus third-party charting; failure-isolated loading; article/root ownership versus route serials; explicit disposal; visibility/motion/print coordination; six source-grounded caching scenario themes; scoped adoption and verification changes. Research agents inspected integration points and opened primary references. Exact interview frequency remains unverified and is not claimed.

## Phase 1: Design

1. **Host session:** Dynamically acquire the optional manager with caught errors. Capture article ownership before waiting, then recheck it; mount nothing after that session leaves. Dispose before every content replacement. Do not bind survival solely to `routeSerial`, which changes during same-lesson navigation today.
2. **Registry:** Maintain an explicit trusted loader map and own-property registry lookup. Load a definition, register its setup/cleanup, and mount per root once. Catch failures per instance. No author-controlled executable imports or ad hoc scripts.
3. **Resources:** Provide AbortSignal, ownership guard, disposer registration and lifecycle subscription as specified in [visual-widgets.md](contracts/visual-widgets.md). Release partial resources, handle late completion, and isolate failing cleanup.
4. **Visual:** Use the state machine in [data-model.md](data-model.md). Request queues a path; Step completes it without motion; Play animates its remaining stages and stops. Controls prevent conflicting input while pending. Time and cache availability are explicit simulation inputs, not network activity.
5. **Reading/access:** Default manual mode, native controls, accessible textual results, generated named/decorative SVG as appropriate, CSS-variable colors and responsive layout. Keep fallback prose/state tables independent of setup. Merge print behavior with existing disclosure restoration instead of installing competing snapshots.
6. **Pilot authoring:** One complete authoring item retains all identities and applies the six-act design in [pilot-lesson.md](contracts/pilot-lesson.md). Research the exact scenario concepts, refresh source mappings, and review all answers and analogy limits.
7. **Adoption and tooling:** Add only the pilot's v3 standard mapping; maintain recall/source presentation formats. Validate safe declarations, explicit adoption and research agreement, align current guidance, and include new inputs in render fingerprints.

## Delivery Sequence and Requirement Coverage

| Work boundary | Requirements | Completion evidence required later |
| --- | --- | --- |
| Shared runtime and fault isolation | FR-011–FR-015, FR-022 | Fixtures for two instances, unknown names, failed/delayed setup/load/cleanup, all replacement paths. |
| Cache model and access/print behavior | FR-008–FR-010, FR-016–FR-019 | Deterministic transition tests, four-state interaction, motion/visibility tests and meaningful full-answer PDFs. |
| One complete pilot lesson and research record | FR-001–FR-007 | Editorial/source review, exact identity preservation and six complete scenario mappings. |
| Adoption/workflow and regression | FR-020–FR-025 | Profile validation, old progress/backup round-trips, full current catalog render/print and dashboard checks. |

These are design work boundaries, not a generated task checklist or permission to begin implementation.

## Validation Scope

Use [quickstart.md](quickstart.md) as the implementation acceptance run guide. Whole-catalog intrinsic checks always run. Shared runtime/style changes require full current catalog rendering/mobile/theme/light-dark PDFs plus all relevant dashboard stories, including progress/review/backup and both deployment bases. Widget-specific tests add lifecycle/failure fixtures and 20-cycle resource-baseline checks; they do not replace catalog regression.

Acceptance remains pending until every relevant gate runs and passes. Cache reuse is permitted only with complete relevant fingerprints and intact artifacts. New source/widget/profile/anchor inputs must invalidate affected cached checks. Frozen historical migration baselines are never regenerated.

## Complexity Tracking

No constitutional violations or waivers. Two small shared modules, one stylesheet, a scoped adoption map and fixture-based tests are justified by the reusable lifecycle and bounded migration. A general simulation framework, chart library and bulk lesson rewrite were rejected as unnecessary.
