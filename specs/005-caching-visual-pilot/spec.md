# Feature Specification: Caching Fundamentals Visual Pilot

**Feature Branch**: `feature/document-style-improvements` (existing branch; no branch hook configured)
**Created**: 2026-11-25
**Status**: Implemented and validated
**Input**: Refactor `topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html` as a pilot lesson strictly following the updated constitution and `.specify/memory/anchor-system.md`, and ensure the dashboard (`index.html` and `app.js`) supports interactive visual widgets.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand caching through a familiar story (Priority: P1)

As a learner, I want a friendly explanation of why caching exists, grounded in the vehicle-sales domain, so I can explain the universal idea and reason about its costs without memorizing a particular project's implementation.

**Why this priority**: The pilot must establish the new teaching standard; animation alone cannot make an incomplete or confusing lesson successful.

**Independent Test**: Read the pilot with all optional technical details closed and its visual in fallback mode. Review the narrative, diagram, comparisons, and complete question answers against the six-act teaching criteria.

**Acceptance Scenarios**:

1. **Given** the opening section, **When** I read its first 30 seconds, **Then** a relatable repeated vehicle-data lookup explains the problem, a simple analogy introduces a reusable copy, and the explanation distinguishes that copy from the authoritative answer before introducing jargon.
2. **Given** any teaching section, **When** I enter it, **Then** its first sentence explains why the detail matters and connects it to the story; the main narrative remains understandable with optional deep dives closed.
3. **Given** the entire lesson, **When** I follow it in order, **Then** I encounter the hook, big picture, step-by-step mechanics, comparison table, production pitfalls, and mastery check without disconnected topic jumps or a seventh top-level module.
4. **Given** examples and trade-offs, **When** I compare no cache, local cache, shared cache, and a precomputed read view, **Then** I can identify when each fits, what it costs, and what correctness/freshness assumptions change the answer. The lesson neither audits legacy shortcuts nor presents the familiar stack as universally best.
5. **Given** the mastery section, **When** I test myself, **Then** the Feynman prompt, four foundational questions, and six distinct domain-anchored interview scenarios are available, with complete independently collapsible answers, decisions, alternatives, and follow-up traps.

### User Story 2 - See what a cache changes (Priority: P1)

As a learner, I want to control a cache demonstration and watch its state change, so I can connect a request's path to freshness, reuse, and origin work.

**Why this priority**: The pilot must demonstrate a meaningful interactive visual and establish a reusable capability for future lessons.

**Independent Test**: Open the demonstration in the pilot, reset it, and step through the defined request states. Compare visible outcomes with the accompanying explanation and request/origin-work counts.

**Acceptance Scenarios**:

1. **Given** a reset demonstration with an empty cache, **When** I request vehicle data, **Then** it shows a miss, an origin lookup, and population of a reusable copy in a clear sequence, and the origin-read count increases once.
2. **Given** a fresh entry for the same organization, vehicle, and representation, **When** I repeat the request, **Then** it shows a usable hit and the origin-read count does not increase.
3. **Given** a populated entry, **When** I advance the demonstration's time beyond its displayed lifetime and request it again, **Then** the expired copy is distinguished from a usable hit and the defined refresh/origin path is visible.
4. **Given** the cache-unavailable setting, **When** I request data, **Then** cache failure is distinguished from confirmed absence, the bounded degraded/origin path is explained, and the visual does not imply that unlimited bypass is safe.
5. **Given** any demonstration state, **When** I pause, step, or reset as appropriate, **Then** I control the explanation's pace and can return to a deterministic initial state. Counters and captions describe simulated work rather than real project telemetry.

### User Story 3 - Navigate without broken visuals or lost learning (Priority: P1)

As a returning learner, I want visuals to behave correctly as I move around the library, so they never interfere with reading, navigation, or my saved progress.

**Why this priority**: Widget support changes the shared dashboard and must not introduce duplicate activity, stale updates, or learning-state regressions.

**Independent Test**: Exercise the pilot, ordinary lessons, hubs, home, theme changes, enhancement retries, and rapid route changes with a saved learning record. Separately exercise two widget instances and an unavailable/failing widget through verification fixtures.

**Acceptance Scenarios**:

1. **Given** the pilot or another lesson declaring a supported visual, **When** I open it, **Then** each visual starts once after its content is available, without a lesson-specific navigation change. Two instances of the same visual remain independent.
2. **Given** an active or still-initializing visual, **When** I navigate to another lesson, home, a hub, or an error view, **Then** its work stops, late results cannot alter the destination, and returning creates a usable single instance.
3. **Given** a visible visual, **When** I repeatedly switch themes or retry enhancements, **Then** controls and colors stay usable without duplicate activity. Question disclosure, confidence, and explicit learning status remain intact.
4. **Given** an unknown widget, unavailable asset, or setup failure, **When** the lesson loads, **Then** a useful static/text explanation remains, the rest of the lesson works, partial activity is released, and another valid widget is unaffected.
5. **Given** existing status, confidence, and review history, **When** I operate a visual, reveal an answer, navigate, reload, or export/import progress, **Then** those records remain compatible. Mastery and review completion still require their existing explicit actions.

### User Story 4 - Learn with keyboard, reduced motion, or print (Priority: P2)

As a learner on a small screen or with different access needs, I want the same explanation without needing a mouse, continuous motion, or a particular theme.

**Why this priority**: Accessible and printable delivery is part of accepting the pilot, not an optional later enhancement.

**Independent Test**: Complete the demonstration by keyboard and touch in both themes at desktop and 360-pixel widths; repeat with reduced motion and produce full-answer print output from several visual states.

**Acceptance Scenarios**:

1. **Given** keyboard-only use, **When** I operate every visual control, **Then** labels, focus, state changes, and relevant results are understandable without color alone or precision pointer movement.
2. **Given** a 360-pixel display in either theme, **When** I read and operate the pilot, **Then** the page has no new horizontal overflow, essential labels are legible, and controls do not overlap or become clipped.
3. **Given** reduced motion, a closed disclosure, an off-screen visual, or a hidden page, **When** playback would otherwise run, **Then** unnecessary motion stops and manual/static explanations preserve the learning objective.
4. **Given** print output from any visual state, **When** I print the pilot, **Then** relevant visual states, the explanatory takeaway, diagrams, comparisons, sources, and all answers appear without interaction controls, a blank graphic, or an arbitrary animation frame replacing the explanation. Returning to reading preserves disclosure and pause/play choices, subject to visibility and reduced-motion settings.

### Edge Cases

- A request finds the right key but the wrong organization, representation, or freshness policy: it must not be taught as a usable hit.
- A network failure must not become a cached “not found” result; no-eligible-program, absence, and technical failure remain distinct concepts.
- A fast back/forward sequence or repeated same-route open must not leave detached work or duplicate controls. Section-only navigation must not unnecessarily restart an existing visual.
- The learner leaves while visual setup or an optional dependency is pending; completion must not affect the new route.
- A missing, malformed, or unregistered widget declaration must fail locally with useful reading content rather than block the entire lesson.
- Setup fails after acquiring some resources; cleanup fails in one instance; other cleanup and ordinary navigation must still proceed.
- Several instances use the same widget name; their controls, counts, and accessibility labels must not collide.
- A visual is inside a closed disclosure or its page becomes hidden; returning must not create stacked playback loops.
- A theme or reduced-motion preference changes while the visual is active; the visual remains understandable without losing learning records.
- The learner prints before an optional visual asset is ready or while playback is paused; a meaningful fallback must still print.
- Graphics or an optional dependency are unavailable; plain explanations and the full-answer lesson remain readable.
- Storage is blocked or an imported backup includes unknown topics/questions; existing truthful failure feedback and compatibility behavior remain unchanged.
- Cold-cache demand exceeds normal origin capacity; examples explain controlled recovery rather than assume that every miss can safely bypass the cache.
- Simulation averages must not be presented as measured tail latency, guaranteed performance, or real project activity.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Reauthor the named Caching Fundamentals lesson as the only lesson migrated to constitution v3.0.0 in this feature. Preserve its title, placement, route, immutable topic identity, section identities, recall identities, and working related-topic links.
- **FR-002**: Use a warm, direct, conversational voice with a relatable analogy, natural transitions, and purposeful insight callouts. Define terms before depending on them; keep humor relevant and optional. Every teaching section must begin with a specific one-sentence signpost, and each paragraph must develop a connected idea rather than a dense fact dump.
- **FR-003**: Use the standardized anchor domain, component names, entities, and workflows consistently across the narrative, diagrams, demonstration, code examples, and interview scenarios. Keep the universal concept central; exclude private project details, raw-document references, and rationalizations of legacy design choices.
- **FR-004**: Deliver the six constitutional modules in order, including an explained big-picture diagram, at least one purposeful interactive/animated demonstration, progressively disclosed mechanics, an objective comparison matrix, and Symptom → Root Cause → Fix pitfalls. Keep the main narrative understandable with deep dives closed; do not shorten substantive answers to make the pilot appear simpler.
- **FR-005**: Preserve four foundational recall cards and six independently collapsible interview scenarios, satisfying the constitutional ranges of three–five and five–seven respectively, plus the Feynman prompt. Each scenario must include a domain-specific production constraint, an explicit “what will you do and why?” decision prompt, a direct decision with reasoning, and alternatives and follow-up traps in all three required answer parts.
- **FR-006**: Cover reusable versus authoritative state; usable hits versus mere key presence; keys and organization/representation scope; cacheable units; misses and origin capacity; freshness and invalidation; confirmed absence versus failures; average versus tail latency; measurement; and safe recovery from cache loss. Teach no-cache and alternative read strategies objectively, including better-suited tools outside the anchor stack where relevant.
- **FR-007**: Research the exact concept's debugging and architectural interview patterns before authoring the revised scenario set, verify technical reasoning against primary documentation, and update the pilot's stable-identity maintainer research record for v3.0.0. Keep concise named Sources links available outside closed cards. Record actual searches, dates, scenario basis, limitations, and editorial findings without unsupported frequency/company claims or public process boilerplate.
- **FR-008**: Anchor the demonstration in a repeated vehicle-data lookup by the Aggregation Service, with a disposable cached copy and a clearly identified authoritative provider. Explain the example's permitted freshness and reuse scope. Use simulated requests and time; do not call business services, expose credentials, or imply a quote/credit approval.
- **FR-009**: The demonstration must support a cold miss, fresh reusable hit, expiry, and cache unavailability; show the active request path, cache/freshness state, origin-read count, and an accessible explanatory result. The counts and state transitions must match the described model.
- **FR-010**: Provide labeled controls sufficient to request data, advance expiry, select cache availability, control any playback, and reset. Keep a deterministic starting state; manual steps must communicate the same concept as motion. Explain bounded fallback and the risk of concurrent cold requests without representing a sequential demonstration as a complete load benchmark.
- **FR-011**: Extend the shared dashboard entry and navigation lifecycle so a supported widget declaration is discovered, initialized once its lesson is available, and released before that content is replaced or removed. The capability must be reusable beyond this lesson without hard-coded route cases, independent of ordinary diagram/code enhancement availability.
- **FR-012**: Comply with the constitution's established declarative hook and shared setup/cleanup registration contract. Lesson content must not embed executable scripts, inline handlers, executable configuration, or direct learning-storage operations. Multiple roots using the same visual must maintain independent state and names.
- **FR-013**: Repeated enhancement requests and theme changes must not duplicate instances or event handling. Any replacement of widget content must release the previous instance. Ordinary section navigation must preserve a surviving widget's current state; route revisit may reset its transient demonstration state.
- **FR-014**: Release visual-owned timers, animation work, listeners, observers, subscriptions, workers, chart instances, and retained element references on removal, including partial-setup failure. Ignore noncancelable late completions; isolate cleanup failure so it cannot prevent release of other instances or navigation.
- **FR-015**: Unknown widgets, invalid declarations, and asset/setup failures must retain a useful static/text explanation and leave navigation, other visuals, disclosures, and learning controls operational. A normal lesson with no widgets must need no additional declarations or content changes.
- **FR-016**: Provide keyboard-operable, touch-usable controls with descriptive names, visible focus, and non-color state information. Important results must have a readable textual equivalent. Avoid flashing and timing-dependent reading; applicable focus/contrast expectations must hold in both themes.
- **FR-017**: Respect reduced-motion preference, including changes during a visit, and pause ongoing animation when its visual is hidden, off-screen, inside a closed disclosure, or on a hidden page. Restore activity only when visibility, user playback choice, and motion preferences permit it.
- **FR-018**: Adapt visuals and labels to host themes and mobile layouts without clipping essential content or causing page-level overflow. Preserve existing disclosure state and learning records during theme changes; update or remount visual content only through its managed lifecycle.
- **FR-019**: Supply a useful static/text fallback independently of successful visual initialization. Printed output must include intentional relevant states and their explanation, all deep-dive and question answers, sources, and diagrams while hiding playback/learning controls; restore the reading state afterward.
- **FR-020**: Preserve the existing client-side learning model: topic status, explicit mastery, review scheduling/start/completion, confidence, visits, persistence, and backup import/export. Widget use must not create completion, confidence, or review events, nor persist transient demo state as learning history.
- **FR-021**: Keep recursive navigation, breadcrumbs, fuzzy search/shortcuts, source/related links, home/review displays, themes, and existing non-widget lessons usable at both root and repository-subdirectory deployment paths. Existing records and unknown imported entries must remain compatible.
- **FR-022**: Keep hosting static and lightweight. Reuse shared visual assets; do not require a backend, new learning-state schema, mandatory heavy build, or a particular third-party visual library. Any chosen optional library must follow constitutional shared-loading and fallback requirements.
- **FR-023**: Align current publication guidance, supported-content validation, research-version acceptance, and relevant feature templates/skills where needed for this bounded v3 pilot. Enforce its new requirements explicitly while allowing unchanged lessons to retain their recorded baseline; do not silently certify the whole catalog as migrated or weaken existing checks globally.
- **FR-024**: Preserve frozen migration evidence, historical research, unrelated topic content, and manifest identities. Capture the pre-implementation inventory/baseline and record the pilot's acceptance separately; catalog growth must not depend on rewriting historical snapshots.
- **FR-025**: Acceptance must combine substantive editorial/source review, whole-catalog intrinsic checks, pilot interaction/accessibility/state checks, and the catalog-wide rendering/mobile/theme/print and relevant dashboard regression required by shared runtime changes. Derive the inventory from the current manifest; unexecuted, failed, or interrupted checks remain pending.

### Scope and Inherited Compatibility Constraints

- **Pilot placement:** System Design → Caching Architecture → Caching Foundations & Technologies → Caching Fundamentals. Reuse the existing taxonomy; no new topic or parent hub is needed.
- **Topic identity:** `1d30f8cc-a5b4-4926-878a-544d77547108`; route `/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals`; content path named in Input. These identities are existing compatibility constraints, not a new storage design.
- **Foundational recall keys:** `hit-usable`, `miss-load`, `cache-authority`, `average-tail`.
- **Interview recall keys:** `interview-unhelpful-hit-rate`, `interview-cold-origin-capacity`, `interview-negative-timeout`, `interview-personalized-copy`, `interview-durable-dedup-state`, `interview-no-reuse`. Reanchor their existing concepts—tail latency, cold recovery, absence/failure, scoped reuse, durable operation identity, and low reuse—without repurposing keys for unrelated concepts.
- **Mandated integration boundary:** Constitution v3.0.0 specifies `data-visual-widget="<widget-name>"`, shared `window.LabVisuals[widgetName]` registration with `setup(root, context)` and `cleanup(root)`, and host-managed lifecycle. These are imposed contracts. The plan chooses the visual rendering approach, modules, loading strategy, and verification instrumentation.
- **Dashboard boundary:** `index.html` and `app.js` must support the shared capability; supporting renderer, styles/assets, tests, and publication-contract files may require compatible changes during implementation. The familiar stack in the anchor describes teaching examples and does not replace the dashboard's lightweight runtime.
- **Migration boundary:** One existing lesson receives substantive reauthoring. Shared capability and regression work may span the catalog, but this feature does not authorize bulk rewriting other lessons, raw project docs, historical evidence, or the constitution. Hubs may change only if shared-contract compatibility requires it.

### Key Entities *(include if feature involves data)*

- **Pilot lesson:** Existing topic identity, ordered teaching modules, disclosure content, stable questions, named sources, and related destinations; newly reviewed against the v3 teaching standard.
- **Visual declaration and instance:** A named lesson visual, its explanatory fallback, scoped controls, transient simulation state, visibility/playback preferences, and lifecycle ownership. Instances share a capability without sharing learner-controlled state.
- **Demonstration request and cached copy:** An illustrative organization/vehicle/representation identity, lookup outcome, freshness lifetime, cache-availability state, and request/origin-work counters. No real customer data is involved.
- **Learning record:** Existing topic status, confidence, visits, and review history/session; visual activity neither replaces nor modifies its semantics.
- **Research and adoption evidence:** The pilot's supporting sources, scenario mappings, editorial review, declared standard, scoped baseline, and completed/pending acceptance results; separate from frozen historical evidence.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Editorial review confirms all six learning acts, a specific opening signpost for every teaching section, consistent standard-domain naming, a complete readable narrative with deep dives closed, and no private-project or generic research-process boilerplate. The initial problem and reusable-copy mental model fit a 30-second read, using a 90-word maximum opening core explanation.
- **SC-002**: From reset, a learner can demonstrate each of the four required states—cold miss, fresh hit, expiry, and cache unavailability—in no more than five deliberate control actions per state, without reading code or using developer tools. Every exercised state produces the specified path, count, and explanatory result.
- **SC-003**: All visual controls work by keyboard and touch in both themes at 360-pixel and desktop widths; no essential visual labels or controls are clipped and there is no new horizontal page overflow. The same learning outcomes are available with reduced motion.
- **SC-004**: Across at least 20 repeated open/leave cycles, rapid navigation, theme changes, and retries, every visual responds once per action, the destination page has no lingering motion or stale updates, and visual-related background activity returns to its pre-visit idle baseline after leaving. No journey produces a visual-induced unhandled page error.
- **SC-005**: Unknown-widget, delayed-load, unavailable-asset, partial-setup-failure, and cleanup-failure cases all retain readable explanations and functioning navigation and learning controls. Failure in one of two instances does not disable the other.
- **SC-006**: The pilot retains its title, route, topic identity, all ten existing recall identities, four complete foundational cards, and six complete structured interview cards. Status, confidence, review, and backup round-trips preserve existing records and consistent progress displays in every tested journey.
- **SC-007**: Full-answer light/dark print output for the pilot contains all six modules, comparisons, diagrams, meaningful visual states, explanations, source links, and every answer, with no blank-graphic substitute or obstructive controls. Returning from print preserves the earlier reading/playback choices under current accessibility preferences.
- **SC-008**: Every current catalog lesson/hub passes the required shared-runtime rendering/mobile/theme/print regression, and all applicable navigation, search, progress, review, persistence, and backup checks pass under both supported deployment bases. Only the pilot is recorded as v3-migrated; unchanged content retains its baseline and historical preservation checks are not rewritten.

## Assumptions

- This invocation requests the specification stage only. Planning, research execution, authoring, widget implementation, test changes, commits, and pushes are subsequent work, not completed by this specification.
- Because the request changes shared dashboard behavior and pilots a new learning standard, the full feature workflow applies instead of the compact unchanged-contract content profile. Continue on the existing branch; feature numbering is independent of branch naming.
- The current constitution and anchor-system reference are authoritative. The pilot's older public-product example can be replaced with the domain's repeated vehicle-data lookup while retaining its universal caching concepts and stable recall identities.
- There is no widget lifecycle in the current dashboard. Existing renderer/content checks reject executable partial content; the new capability must extend the supported declarative contract safely instead of bypassing those checks. Research acceptance currently recognizes earlier constitution versions and requires deliberate v3 alignment.
- The initial visual is a deterministic local teaching model. Its request paths, time, counters, and capacity assumptions are illustrative; latency samples are not claimed as production evidence or a complete load simulator.
- No particular chart library or rendering technique is required. The smallest compatible approach that satisfies the learning, access, lifecycle, and print outcomes is the default.
- Transient demonstration state may reset after leaving the lesson. While its content survives, section navigation preserves it; theme, print, and motion changes preserve meaningful user choices. Existing learning history always uses its current persistence rules.
- Reusable runtime support must be tested for multiple instances and failure cases, but building a second production lesson/widget is outside the pilot scope; verification fixtures can exercise those contracts.
- All four user stories are required for feature acceptance; P2 indicates ordering, not permission to omit accessibility or print. No unresolved product decision requires clarification before planning.
