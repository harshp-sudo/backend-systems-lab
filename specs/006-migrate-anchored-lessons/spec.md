# Feature Specification: Anchored Lesson Migration and Efficient Publishing

**Feature Branch**: `feature/document-style-improvements` (existing branch; specification directory is independent)

**Created**: 2026-11-25

**Status**: Implementation in progress; 2026-11-28 execution priority amendment recorded below.

**Input**: Migrate every remaining topic lesson to constitution v3.0.0 and the standardized anchor, preceded by one-time visual/platform and publishing-workflow preparation. Improve verification efficiency through correct scope and evidence reuse while preserving teaching depth, compatibility and every mandatory quality gate.

**Execution priority update (2026-11-28)**: The owner requests completion within a few
hours by converting existing lessons rather than commissioning new ones, avoiding ad hoc
engineering and bottleneck verification. Follow the [bounded execution plan](plan.md#current-execution-plan--four-hour-conversion-target-five-hour-budget): four-hour
conversion target, five-hour execution budget, three staging lanes and one shared
integrator. Staged authoring may overlap the one-time stable platform check; live
integration/acceptance still requires its pass. Reuse supported existing content,
research and matching verification evidence. Do not introduce unrelated workflow
enhancements or weaken the constitutional lesson/visual/preservation requirements.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Verify the Work That Actually Changed (Priority: P1)

As the maintainer, I want a content batch to receive complete, relevant checks without automatically repeating unrelated catalog-wide interaction and compatibility journeys, so verification time supports better lesson authoring.

**Why this priority**: The previous pilot introduced necessary shared capabilities, but its overlapping verification is unsuitable as the default for 134 further lessons.

**Independent Test**: Against a validated starting point, change one lesson, then its adoption entry, then an isolated visual dependency, and finally shared rendering behavior. Inspect selected work and results: each change must receive its required coverage, unrelated valid results must remain reusable, and the shared change must trigger the broad constitutional gate.

**Acceptance Scenarios**:

1. **Given** a lesson-only edit, **When** its batch is verified, **Then** whole-catalog intrinsic checks run, the changed lesson and genuinely affected hubs receive their required browser/print/editorial checks, and unrelated exhaustive application or historical migration journeys do not launch automatically.
2. **Given** a change to one lesson's declared standard or research mapping, **When** impact is assessed, **Then** that lesson's evidence is reconsidered without invalidating other lessons solely because they share the mapping document.
3. **Given** a verified visual used by a known set of lessons, **When** its isolated behavior changes, **Then** all consuming lessons and relevant visual-contract checks are selected; unknown impact is treated conservatively rather than assumed local.
4. **Given** a shared renderer, layout, lifecycle or library change, **When** verification runs against stable files, **Then** all constitutionally required catalog rendering/print and relevant application checks run, with no duplicate production of an already-valid required artifact.
5. **Given** a successful unchanged verification, **When** it is repeated, **Then** cheap catalog checks rerun, reusable expensive work is identified honestly, and no still-valid browser/PDF work is repeated by default.

---

### User Story 2 - Find and Use a Real Visual (Priority: P1)

As a learner, I want a clearly discoverable visual in the actual dashboard, with understandable controls and a meaningful result, so I can see the concept instead of guessing whether an enhancement loaded.

**Why this priority**: The learner reported missing visuals despite a completed pilot; validating the actual viewing context and visible behavior is essential before broad migration.

**Independent Test**: Open the documented working preview in a fresh browser, navigate to the big-picture module, locate the graphic without developer tools, and perform its documented interaction. Repeat using manual controls with reduced motion and at mobile width in both themes.

**Acceptance Scenarios**:

1. **Given** the reported local dashboard address, **When** visibility is investigated, **Then** the served project/version, lesson, asset availability, loading failures and motion preference are distinguished; an unreachable or different endpoint is identified explicitly and a verified current preview address is supplied.
2. **Given** a lesson with enhancement available, **When** its visual is inspected and operated, **Then** a real, nonblank graphic is visible and the action produces the concept's correct, observable change with an explanatory takeaway. A declaration, setup-success flag or fallback-only display does not pass this scenario.
3. **Given** playback is manual or motion is reduced, **When** the learner reaches the visual, **Then** instructions explain how to start or step it, control availability is understandable, and equivalent learning remains possible without animation.
4. **Given** an asset/setup failure, **When** the lesson opens, **Then** useful static teaching remains, failure is distinguishable from enhanced success, other lesson features work, and acceptance does not misreport that fallback as a working visual.
5. **Given** several lessons reuse a visual family, **When** each is reviewed, **Then** its inputs, behavior and takeaway explain that exact concept; unrelated caching behavior or cosmetic label changes do not satisfy the requirement.

---

### User Story 3 - Learn a Complete Concept Through the Familiar Project (Priority: P1)

As a learner, I want every migrated lesson to read like a friendly, coherent explanation of a universal engineering concept, using the standardized project as a familiar example, so I can understand and defend the reasoning in an interview.

**Why this priority**: Teaching quality is the primary deliverable; faster validation must not reduce depth or replace substantive revision with a superficial template.

**Independent Test**: Review each lesson first with deep dives closed, then with every answer open. Check the six-act story, source-grounded decisions, example accuracy, meaningful diagrams/visuals and complete printed answers.

**Acceptance Scenarios**:

1. **Given** a migrated lesson, **When** the reader follows its main narrative, **Then** an intuitive opening precedes jargon, specific purpose signposts connect the six acts, and deeper mechanics remain available through progressive disclosure without breaking the initial story.
2. **Given** the concept's technical explanation, **When** its examples and alternatives are reviewed, **Then** standardized anchor names and appropriately labeled assumptions make the universal reasoning clearer; the lesson neither exposes private system detail nor rationalizes legacy choices.
3. **Given** mastery practice, **When** all cards are opened, **Then** existing foundational practice remains complete and five to seven distinct production interview scenarios each contain an explicit decision prompt, all three constitutional answer parts, costs, alternatives and follow-up traps.
4. **Given** the reader prints the lesson in either theme, **When** the full-answer output is inspected, **Then** diagrams, comparisons, purposeful visual-state explanations, sources and every answer are readable while obstructive controls are absent.
5. **Given** concise named Sources outside closed cards, **When** technical reasoning and scenario provenance are reviewed, **Then** sources support the actual claims and maintainer evidence records real research and limitations without public authoring boilerplate or invented interview-frequency claims.

---

### User Story 4 - Keep Familiar Navigation and Learning History (Priority: P1)

As a returning learner, I want revised lessons and new visuals to preserve my place, confidence and review history, so improving the library does not reset or reinterpret what I have learned.

**Why this priority**: Existing identities and saved records are compatibility boundaries, not migration conveniences.

**Independent Test**: Compare the rollout inventory and recall meanings with the starting point; exercise representative saved records, unknown imported entries, review activity and backup round trips under the required impact-based application coverage.

**Acceptance Scenarios**:

1. **Given** existing topics and recall cards, **When** their prose/examples are revised, **Then** topic titles, placement, routes, section identities, recall keys and question meanings remain compatible, with no silent repurposing of a key.
2. **Given** saved progress, confidence, review history, visits and unknown imported records, **When** the learner operates visuals, navigates, reloads or restores a backup, **Then** records remain compatible and only the existing explicit learning actions change mastery/confidence/review state; normal visits may update visit timestamps.
3. **Given** the completed caching pilot, **When** the rollout proceeds, **Then** its lesson is preserved unless a concrete defect is documented; shared changes may require revalidation without reauthoring it.
4. **Given** an overview hub, **When** nearby lessons are migrated, **Then** it remains a roadmap with valid child links and its existing identity, rather than being converted into a six-act lesson.

---

### User Story 5 - Resume Batches and Finish the Entire Inventory (Priority: P2)

As the maintainer, I want one clear rollout record with independently reviewable batches and trustworthy progress, so interruption or a failed lesson does not lose accepted work or hide unfinished scope.

**Why this priority**: Catalog migration spans sustained work; a complete first batch is useful progress but not completion of this feature.

**Independent Test**: Interrupt a partly verified batch, invalidate one artifact and one lesson input, then resume. Verify that valid completed work is retained, affected work is retried, task-owned processes are cleaned up, and the final inventory reconciles without omissions.

**Acceptance Scenarios**:

1. **Given** the manifest-derived inventory, **When** work is organized, **Then** related lessons are grouped into manageable batches with one complete authoring item per lesson and shared setup/integration/verification grouped once.
2. **Given** an interrupted run, **When** it stops and resumes, **Then** its owned resources are released, valid completed checks remain reusable, incomplete checks remain pending, and unrelated user services remain intact.
3. **Given** a changed input or missing/corrupt output, **When** saved acceptance is considered, **Then** stale evidence is rejected and affected work is rerun before completion is reported.
4. **Given** a batch declared complete, **When** its delivery is reviewed, **Then** every lesson has the required source/editorial/browser/print results, a working preview address, concise interaction instructions and meaningful visual evidence.
5. **Given** all planned batches, **When** feature completion is assessed, **Then** every inventoried migration lesson has passed, the pilot remains accepted, hubs remain compatible, and no failed, skipped or unexecuted required gate is presented as success.

### Edge Cases

- Prior pilot/application changes are present but uncommitted; treating the entire working-tree diff as a new batch would wrongly broaden its scope.
- The learner's address serves a different checkout or is not reachable from the validation environment; a passing temporary fixture cannot establish that the reported viewing problem is resolved.
- A graphic exists but is hidden, empty, clipped, occluded or unable to demonstrate a meaningful change; ready status and screenshot existence alone are insufficient.
- Motion is reduced, the visual is off-screen or its disclosure/page is hidden; manual teaching must remain correct and unnecessary animation must pause.
- A shared visual works in one lesson but its configuration, assumptions or explanation misteach another concept.
- A family does not fit a lesson; the capability gap must be addressed rather than filled with an unrelated widget or decorative motion.
- A later batch requires a shared behavior change; previous evidence affected by that change becomes invalid and the broad gate must run again as required.
- One adoption/research entry changes inside a shared document; unrelated entries and valid lesson artifacts must not be invalidated solely by document co-location.
- A dependency is unknown, a cache artifact is damaged, a browser/contract changes or a batch resumes after edits; reuse must fail conservatively for affected work.
- A run is cancelled during setup, printing or cleanup; partial outputs must not certify acceptance or leave abandoned task-owned jobs.
- Existing titles, sources or recall prompts need substantive clarification; keep established identities and decision meanings, retain historical provenance and document any concrete defect.
- New/removed/moved catalog entries appear during rollout; reconcile inventory explicitly without silently changing the completion denominator or rewriting the original scope snapshot.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The rollout MUST derive lesson membership and overview-hub exclusions from the current manifest and adoption declarations, record an explicit starting inventory, and reconcile that inventory at completion. The initial scope is 134 migration lessons, one preserved pilot and 46 overview hubs; these counts describe the reviewed snapshot, not permanent validation constants.
- **FR-002**: Preparation MUST establish a validated starting point that distinguishes existing pilot/platform work, new shared changes and subsequent lesson-batch changes. This MUST work without requiring an automatic commit or treating unrelated uncommitted work as a new platform modification on every batch.
- **FR-003**: Existing topic/hub identities, titles, placements, routes, six section identities, recall keys and question meanings MUST be preserved. Saved progress, review history, confidence, visit semantics and backup compatibility MUST remain intact. Concrete defects requiring an exception MUST be identified and scoped explicitly rather than silently renamed or repurposed.
- **FR-004**: The completed caching pilot MUST remain unchanged unless a concrete defect requires correction; shared dependencies may require its revalidation. Overview hubs MUST retain their roadmap role and valid links and MUST NOT be assigned six-act lesson/adoption requirements.
- **FR-005**: Preparation MUST investigate the learner's actual local viewing context, distinguish endpoint/version/loading/motion issues from lesson defects, and deliver a verified current preview and clear recovery/start instructions. Successful testing at a different temporary endpoint alone MUST NOT be reported as resolution of the reported address.
- **FR-006**: Every migrated lesson MUST include at least one explained, concept-appropriate interactive or animated visual in addition to the constitutionally required explained Mermaid coverage. It MUST have a visible real graphic, a meaningful learner action, a correct observable consequence and a clear takeaway; placeholders, readiness flags, prose-only reveals and fallback-only output MUST NOT count as enhanced success.
- **FR-007**: Reusable visual families MUST cover the inventoried concepts through accurate lesson-specific behavior and assumptions. Reuse MUST be based on teaching fit, not cosmetic renaming; caching behavior MUST NOT be substituted for unrelated mechanisms. Missing capabilities MUST remain explicit unfinished work until delivered and checked.
- **FR-008**: Visuals MUST comply with the existing constitutional safety and host-lifecycle contract, including independent instances, setup-failure isolation, disposal, late-result protection and no direct learning-state side effects. This feature MUST retain the lightweight static dashboard architecture.
- **FR-009**: Every visual MUST offer clear labeled keyboard/touch controls, visible focus, non-color-only results, understandable playback/motion restrictions, equivalent reduced-motion interaction, responsive layouts and readable Light/Dark presentation. Hidden/off-screen work MUST pause and route replacement MUST release owned resources.
- **FR-010**: Every lesson MUST teach the universal concept through the standardized anchor's names, workflows and appropriately scoped illustrative numbers. Analogies MUST state their limits; private names, raw-document provenance, invented project capabilities and justifications of sub-optimal legacy patterns MUST be excluded.
- **FR-011**: Every lesson MUST use a warm conversational voice, intuitive ELI5 introduction before jargon, purposeful analogies/transitions and a specific one-sentence purpose signpost for each teaching section. The opening core mental model MUST fit within the pilot's established 90-word budget; full depth MUST remain available after it.
- **FR-012**: Every lesson MUST deliver all six constitutional acts in order: Hook/ELI5, Big Picture, Mechanics, Trade-Offs, Pitfalls and Mastery. The closed-deep-dive narrative MUST remain coherent; mechanics/code MUST use progressive disclosure, comparisons MUST be objective, and pitfalls MUST explain Symptom → Root Cause → Fix. Familiar example syntax MUST aid understanding without limiting better industry-standard alternatives.
- **FR-013**: Every lesson MUST retain complete foundational recall within the constitutional three-to-five range, the Feynman prompt, and the dedicated Tricky & Most-Asked Interview Scenarios subsection with five to seven distinct scenarios. Each scenario MUST have explicit production constraints, a decision-and-reasoning prompt, an independent collapsible answer and all three labeled parts: The Scenario & Constraint; The Direct Answer & Architectural Decision; Key Trade-Offs & Follow-Up Traps. Debugging/failure and architectural trade-offs MUST be covered where applicable.
- **FR-014**: Research MUST target each exact concept before scenario selection, verify technical claims against primary sources, and retain concise visible named Sources outside closed cards. Maintainer records MUST preserve actual queries/dates, scenario mappings, basis, assumptions, limitations and substantive editorial findings. Unsupported frequency/company claims and public authoring boilerplate MUST NOT be introduced; already-valid research may be reused honestly without duplicating searches across stages.
- **FR-015**: Full lesson content, answers, explained diagrams, comparisons, sources and intentional visual-state teaching MUST remain readable in both-theme full-answer print output, with interaction/navigation controls removed and prior reading/play choices restored subject to current accessibility settings.
- **FR-016**: Preparation and content migration MUST be distinct phases within this feature. Bulk acceptance of dependent lessons MUST follow verified platform readiness; no lesson may be accepted against a merely planned visual capability. Organize related lessons into manageable batches, with one complete authoring task per lesson and one shared rollout checklist; do not create a separate feature, data model, contract or evidence ledger per lesson.
- **FR-017**: Verification MUST support independently selected content, visual, application and compatibility coverage. A focused request MUST NOT implicitly launch all other suites; its report MUST identify required coverage that remains unexecuted rather than imply complete feature acceptance. A documented change-to-check matrix MUST make required scope, broadening triggers and coverage responsibilities explicit.
- **FR-018**: Selection and evidence invalidation MUST follow actual dependencies and affected catalog context. A lesson's content, research or adoption-entry change MUST NOT force unrelated browser/PDF work solely because records share a document. Isolated visual changes MUST cover all consumers and relevant contract checks; uncertain impact MUST broaden conservatively. Existing uncommitted work MUST NOT be repeatedly misclassified as a fresh batch change.
- **FR-019**: Reuse MUST require matching relevant lesson/manifest context, research, declared standard, visual dependencies, shared behavior, contracts, verification tooling and browser inputs plus intact outputs. Missing, corrupt, stale or failed evidence MUST be rejected. No valid result may be inferred from a success flag alone.
- **FR-020**: Required browser/print evidence MUST have one reusable result for the same verified inputs and check scope. Suites MUST share valid completed results instead of independently regenerating the same full-catalog PDFs or repeating equivalent journeys. Explicit diagnostic reruns are permitted but MUST be labeled and not silently added to routine acceptance.
- **FR-021**: Runs MUST retain completed verifiable work, report actual progress/timings and resume without rerunning unrelated still-valid checks. Cancellation, timeout and failure MUST release task-owned servers, browser work and other resources, protect unrelated services, and leave unexecuted/partial work pending.
- **FR-022**: Whole-catalog intrinsic contracts, links, hub completeness, identities and research/adoption consistency MUST be checked for each batch regardless of cached browser/print evidence. Structural success MUST NOT substitute for editorial, source or visual-behavior review.
- **FR-023**: Each changed lesson and genuinely affected hub MUST receive its required browser, keyboard, mobile, theme and full-answer print checks. Each lesson's visual fit and observable behavior MUST be checked; shared-family model/failure/lifecycle checks may be reused across lessons only while their relevant inputs remain unchanged and lesson-level integration is verified.
- **FR-024**: Shared renderer/style/library/lifecycle changes MUST receive the constitution's catalog-wide rendering/print regression and relevant application coverage against stable inputs. Routing/state/backup changes MUST receive full relevant application regression. Later changes invalidate affected evidence again; preparation is not a permanent waiver. Ordinary lesson edits MUST NOT automatically rerun exhaustive unrelated persistence or historical migration journeys.
- **FR-025**: Compatibility coverage MUST verify explicit mastery, review start/completion/scheduling, confidence, visits, navigation/search/themes and old/new backups including unknown records as affected. Reuse complete relevant coverage when these behaviors and their dependencies are unchanged; do not multiply identical shared-state checks across every lesson without a dependency-based reason.
- **FR-026**: Publishing guidance, relevant skills/templates, supported content/adoption validation and acceptance reporting MUST agree with this bounded rollout and the existing constitution. A targeted-standard declaration identifies intended requirements; it MUST NOT by itself certify completed migration. Only lessons with all required gates passed may be reported accepted.
- **FR-027**: One shared rollout record MUST reconcile per-lesson identity, batch, intended visual teaching, research/editorial findings, applicable verification evidence and final acceptance. Delivery MUST include working preview addresses for the actual served project, concise interaction instructions and meaningful visual evidence. Shared visual evidence may demonstrate family behavior, but MUST NOT hide missing lesson-level proof.
- **FR-028**: Frozen historical inputs and existing research provenance MUST remain unchanged. Revised lesson research MUST remain traceable without erasing its prior evidence. This feature MUST NOT weaken the constitution, alter the anchor to excuse a poor analogy, redesign unrelated application behavior, or create new topics/taxonomy as incidental migration work. No commit, push or external publication is authorized by this specification request.

### Scope, Starting Evidence and Phase Boundaries

- **Inventory**: [inventory.md](inventory.md) enumerates all 134 remaining lesson identities and paths from the reviewed manifest. The preserved pilot is `1d30f8cc-a5b4-4926-878a-544d77547108` at Caching Architecture → Caching Foundations & Technologies → Caching Fundamentals. The source manifest, not a fixed number in a test, remains authoritative.
- **Phase 1 — preparation**: establish the validated starting point; investigate actual preview visibility; align proportional verification, dependency reuse, interruption handling and reusable visual coverage. Readiness must be evidenced before dependent batches are accepted. The plan will choose visual families and technical designs.
- **Phase 2 — migration**: fully author, integrate, review and verify every inventory lesson in related batches using the prepared capabilities. Preserve complete lessons and report gaps instead of truncating work to fit a batch. Feature completion requires the entire inventory, not only preparation or the first batch.
- **Prior evidence**: [pilot delivery](../005-caching-visual-pilot/delivery.md) records passed acceptance for the pilot and shared capability. Available local reports show a 1,320.19-second catalog run covering 181 entries/362 PDFs and 2,327.98 seconds across 13 dashboard scenarios, including another catalog PDF pass. These overlapping timings are diagnostic context, not additive elapsed-time promises or acceptance of new work.
- **Visibility observation**: the preceding investigation found the supplied `127.0.0.1:8000` endpoint unreachable from this workspace while a current-project `8010` preview rendered and operated the pilot. This is not confirmation of what the learner's browser served. Preparation must verify the actual current endpoint and resolve or clearly explain the mismatch; no port is a permanent requirement.
- **Preserved work**: prior pilot/platform edits are present in the working tree and are not automatically part of this feature's new changes. Preparation must assess their current validity without overwriting that work or requiring an unauthorized commit. Historical pilot reports are not sufficient when their relevant inputs no longer match.
- **Exclusions**: specification stage implementation, new subject areas, unrelated dashboard redesign, a new learning-state schema, blanket hub reauthoring, automated publishing, constitutional relaxation and edits to frozen migration baselines.

### Key Entities *(include if feature involves data)*

- **Rollout inventory**: the manifest-derived lesson identities and locations requiring migration, the separately preserved pilot and excluded overview hubs.
- **Validated starting point**: the assessed content/platform state, existing-work classification and valid prior evidence used to distinguish subsequent changes.
- **Lesson batch**: a manageable related subset with one complete authoring item per lesson and shared integration/verification responsibilities.
- **Lesson teaching package**: narrative, analogy, six acts, mechanics, diagrams, visual demonstration, recall, interview answers and named Sources for one stable topic.
- **Visual family and lesson use**: reusable behavior plus the exact concept, allowed inputs, meaningful states and takeaway it demonstrates in each consuming lesson.
- **Verification requirement and result**: required coverage, relevant inputs, output integrity, actual execution/reuse and passed/failed/pending outcome.
- **Research and editorial record**: traceable sources, searches, scenario basis, assumptions and substantive review findings, separate from public lesson prose.
- **Learning record**: the existing status, confidence, review, visit and backup data whose semantics and identities the rollout preserves.
- **Preview and visual evidence**: the served project/version and lesson address, interaction instructions, actual graphic/result and reviewable evidence of that experience.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the manifest-derived migration inventory is reconciled and accepted at completion: initially 134 migrated lessons plus the preserved accepted pilot, with zero overview hubs incorrectly treated as lessons and zero silently omitted entries.
- **SC-002**: Every migrated lesson passes substantive review for all six acts, a core opening of at most 90 words, specific teaching-section signposts, a coherent closed-deep-dive story, standardized examples and complete depth. No placeholder, private-system disclosure, unsupported project capability or legacy-design rationalization remains in accepted content.
- **SC-003**: Every migrated lesson retains its complete foundational practice and five-to-seven distinct interview scenarios, each with explicit production constraints, a decision prompt, all three answer parts, a viable alternative and follow-up reasoning. All existing recall identities retain their meanings.
- **SC-004**: Every migrated lesson contains an explained big-picture diagram and a working concept-appropriate visual. A learner can locate and operate it from documented instructions without developer tools, observe at least two meaningful states and understand the takeaway. No fallback-only, empty or decorative result is counted as enhanced success.
- **SC-005**: Every migrated lesson's visual works with keyboard and touch, at desktop and 360-pixel widths in both themes, with readable essential labels/controls and no new page-level horizontal overflow. Equivalent learning remains available under reduced motion and documented failure conditions.
- **SC-006**: For the local visibility report, preparation provides a verified current-project preview, confirms a real graphic and meaningful interaction there, and explains any mismatch with the supplied endpoint rather than claiming that an unrelated fixture resolves the reported view. Failed enhancement remains visibly distinct from successful enhancement.
- **SC-007**: Every accepted changed lesson has reviewed research, matching named Sources, and complete readable light/dark print evidence containing every answer and intentional visual-state explanations, with no obstructive controls and with reading/play choices correctly restored.
- **SC-008**: In controlled single-lesson content, research and adoption-entry changes, zero unrelated lessons are assigned new expensive acceptance work solely because they share storage documents. An isolated visual change covers every identified consumer; a shared-behavior change receives every constitutionally required broad check. Unknown impact is never silently skipped.
- **SC-009**: An unchanged successful normal verification repeats zero still-valid expensive lesson checks while always rerunning whole-catalog intrinsic validation. The same required print artifact is generated at most once for the same verified inputs during normal acceptance; another suite can consume it without weakening its checks.
- **SC-010**: After interruption, all completed still-valid results remain usable, all incomplete results remain pending, and zero task-owned servers/browser jobs remain abandoned more than 30 seconds after cancellation or failure initiates shutdown. Changed or damaged evidence is rejected; unrelated user services remain available.
- **SC-011**: The final inventory comparison shows zero unintended changes to existing identities, routes, placements, recall meanings, frozen evidence or the preserved pilot. Applicable seeded-state and backup journeys preserve existing and unknown records without visual actions creating learning events.
- **SC-012**: Every accepted lesson has a working preview address, concise reproducible interaction instructions and reviewable evidence of meaningful visual behavior linked from the shared rollout record. The final record has zero unresolved required gates and reports actual run/reuse timings; no reduction in content or check completeness is used to claim efficiency.

## Assumptions

- The target is every existing topic lesson not already adopted as v3.0.0 in the reviewed catalog. The starting snapshot contains 135 lessons, one adopted pilot and 46 hubs; inventory changes require explicit reconciliation rather than a frozen-count workaround.
- The constitution and anchor are the existing authoritative standards. Their named technologies and widget/partial contracts are inherited compatibility constraints, not new implementation selections made by this specification. The plan chooses implementation techniques and visual-family designs.
- Existing scope, titles, routes and taxonomy are suitable for this teaching migration. Any concrete defect or unavoidable capability gap is documented before changing its scope; no mass reorganization is assumed.
- Batches should normally contain roughly five to eight related lessons, adjusted during planning for concept complexity and shared visual readiness. Batch size never changes the requirement to finish all inventory lessons or author each one completely.
- Useful primary sources and prior research may be shared where they genuinely support the exact concepts. New claims/scenarios require appropriate research; no repeated-search or source-count quota substitutes for relevance and correctness.
- A validated starting point may include uncommitted work. This request authorizes specification artifacts only; planning, implementation and Git publication remain separate stages/actions.
- Existing successful evidence may be reused only after relevant-input and artifact checks. Missing historical local reports are not proof of failure or success; the required current coverage must be established honestly.
- Both root and repository-subdirectory dashboard deployments remain supported. The learner needs a verified serving context and understandable controls, not a fixed port number or automatic playback.
- A 30-second cleanup bound is the default for verification-owned background work after cancellation/failure; it does not authorize stopping unrelated user services.
- Efficiency is measured through relevant scope, avoided duplicate work, successful reuse, resumability and actual timings. No unsupported fixed end-to-end speedup or shorter authoring-time guarantee is assumed.
