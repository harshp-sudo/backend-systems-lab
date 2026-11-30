# Topic publishing

Ordinary topic requests use the existing dashboard and one end-to-end content pass.
Full Spec Kit remains appropriate for application behavior, storage/schema changes,
new learning requirements, or an explicitly requested migration/full feature cycle.
The constitution is authoritative; presentation changes do not reduce lesson depth.
The markup/recall profile remains `constitution-1.2`; `sources-only-v1` remains the
public research presentation. Constitution v3.0.0 adoption is explicit through
`lessonStandards` in `tests/content/publishing.json`: map each newly authored or fully
migrated topic ID to `"3.0.0"` and use a matching reviewed v3 research record. Unmapped
legacy lessons retain their prior acceptance and are not certified as v3. Hubs do not
receive lesson-standard entries. A standard entry declares the target contract; it does
not certify source/editorial, graphic, browser or print acceptance. Feature 006 records
its catalog migration in `specs/006-migrate-anchored-lessons/rollout.json`; that is a
feature-specific checklist, not a prerequisite ledger for future ordinary topics.
Historical feature-006 rollout records describe that migration only. Current lesson
revisions use the compact workflow below and current input-bound review/evidence; copied
acceptance statuses do not replace missing local verification artifacts.
Before freezing candidates, keep one final newline, run `git diff --check`, and confirm
each model's scene kind fits its family's declared graph/grid/timeline/chart support.
Include new lesson/model files with `git diff --no-index --check /dev/null <file>`;
the ordinary diff check omits untracked files.
Check these cheap requirements before browser/PDF work: later formatting changes alter
exact-input keys even when the rendered article stays identical.
For explicitly staged requests, keep one compact
`docs/topic-requests/<request-slug>.md` checklist across stages: placement, one row per
lesson, research notes and shared acceptance checks. Reuse it instead of generating
separate spec/plan/data-model/contracts documents; create no request file unless needed.

## Authoring and delivery

1. Read the constitution, `.specify/memory/anchor-system.md`, current `manifest.json`, and one relevant lesson and hub.
   Capture the pre-edit manifest outside the publication tree, for example:
   `cp manifest.json /tmp/backend-lab-manifest-before.json`. Keep that snapshot for reruns.
2. Audit taxonomy, reuse aligned categories, choose kebab-case paths, allocate UUIDv4 IDs
   only for new nodes. Preserve existing IDs/recall keys. Create every missing parent
   `_overview.html`; update affected child lists and meaningful roadmap diagrams.
3. Research each exact concept in batches of independent searches. Verify technical
   decisions with primary sources; record unverified frequency or unavailable search in maintainer research records. Do not
   add generic research/disclaimer paragraphs to the website. Reuse a credible source across scenarios where it actually
   supports their decisions. Do not repeat identical searches across planning/authoring.
4. Author every lesson in full with a warm conversational voice, a section-specific
   purpose sentence for each teaching section, and a connected Why → What → How → So What
   story. Use standardized anchor names/workflows and familiar syntax, teach general
   trade-offs objectively, and keep the opening mental model within 90 words. ELI5 first; six story modules; explained Mermaid diagram;
   collapsible mechanics; decision matrix; concrete failure stories; Feynman prompt;
   3–5 foundational cards; 5–7 distinct production interview scenarios with all three
   constitutional answer parts. Include a purposeful interactive widget plus a complete
   authored fallback; see the declaration below. Use the existing `.kb-*` vocabulary and host controls.
   Every process/system needs appropriate visual coverage, but several scenarios may
   reference the same explained diagram. Add another diagram when it teaches a different
   relationship or failure path; repeated generic four-box charts add no quality.
5. Review content for correctness, narrative, assumptions, distinct decisions, costs and
   follow-up traps. Keep one complete authoring task per lesson for a batch and a compact
   per-lesson result. Do not copy complete answers into research/review evidence files.
6. Run the checks below; fix failures and rerun affected checks. Deliver the placement
   justification, applied manifest snippet and links to complete lesson/hub partials,
   plus verification results and any explicit limitations. Repository file links may
   carry complete HTML instead of repeating the same file contents in chat.

## Editorial consistency rubric

Use the same six-act information order while explaining each topic in its own words.
Begin every teaching section, including the interview subsection, with one friendly,
topic-specific sentence about why the next detail matters. Tie each act to the preceding
decision instead of repeating generic “practice a production constraint” introductions.

| Act | Reader should receive |
| --- | --- |
| Hook & ELI5 | A familiar anchor-domain problem, intuitive analogy before jargon, and its limit. Keep the opening mental model within 90 words; retain necessary depth afterward. |
| Big Picture | Explained Mermaid, clear authority/flow, and a concept-specific visual with exact actions, observable results and reset instructions. |
| Mechanics | One example followed in sequence; brief connecting prose plus complete optional details/code walkthroughs. The closed-details story must still make sense. |
| Trade-offs | Keep the column order approach → gain → cost → choose when (for example, Approach; What you gain; What you pay; Choose when). Retain clear existing wording, including the completed pilot. Compare objective alternatives and the constraint that changes the decision. |
| Pitfalls | Symptom → Root Cause → Fix/Prevention, including production consequences and the fix's limits. |
| Mastery | Topic-specific orientation, Feynman practice, all foundational cards, and 5–7 distinct constrained scenarios with all three complete answer parts. |

For example, replace “Practice making a decision under a concrete production constraint”
with “Use an uncertain Offer-save outcome to decide where retries, deduplication and
reconciliation belong before they create a second business effect.” A DDD introduction
should instead orient the reader to model meaning and consistency boundaries.

Use one idea per paragraph, natural transitions and useful analogies. Keep the anchor's
service responsibilities and words consistent across headings, examples, diagrams and
answers. Do not rename a heading while leaving another domain inside the answer. Any
extra owner/workflow must be explicitly hypothetical. Preserve technical terminology
such as ordering, distinguish an estimate from an accepted fact, and keep concrete
assumptions beside the affected values. Retain all sound explanations and answer depth.

Write current research reviews as concise criterion-specific findings with scenario and
source references, rather than copying complete answer prose into rationales. Preserve
older research files and actual search/check dates; revisions get a new versioned path
and only their own active mapping changes. These editorial checks require reading the
lesson and its reasoning; a structural pass or `state: reviewed` is not editorial proof.

## Supported partial contract

The current executable contract is `tools/validate_content.py` plus the constitution.
The base envelope/style vocabulary is described in
`specs/001-backend-architecture/contracts/content-contract.md`; its statement that the
production dashboard is absent is historical. Inspect a current lesson for final markup.

- One `<article class="kb-topic" data-node-id="UUID">`, exact manifest-title `<h1>`.
- Six direct `<section data-section="KEY" id="node-UUID-KEY">` modules, in the order
  `hook-eli5`, `big-picture`, `mechanics`, `trade-offs`, `pitfalls`, `mastery`.
- Mastery contains a direct nested `<section data-interview-scenarios
  aria-labelledby="node-UUID-interview-scenarios">` with matching `<h3 id="...">`
  titled `Tricky & Most-Asked Interview Scenarios`.
- Each scenario is a direct `<details class="kb-question" data-recall-kind="interview"
  data-recall-id="interview-STABLE-KEBAB-KEY" data-scenario-basis="adapted-production">`.
  Use lowercase stable keys and an accurate basis (`reported-recurring`,
  `adapted-production`, `knowledge-based`). Never set `open` or a shared `name`.
- After the scenario `<summary>`, use three direct `<div data-scenario-part="...">`
  elements: `scenario`, `decision`, `trade-offs`. Each starts with `<p><strong>LABEL</strong></p>`
  followed by complete explanatory paragraphs. Labels are exactly `The Scenario & Constraint`,
  `The Direct Answer & Architectural Decision`, `Key Trade-Offs & Follow-Up Traps`.
- One visible `<aside data-interview-research>` outside the scenario cards contains an
  `h4` Sources label and named HTTPS source links; no generic introductory paragraph.
  New lessons need no migration markers. Keep contextual assumptions in answers.
- Related internal links use a concise Related topics label and wrapping list. Omit empty
  groups; preserve meaningful prose and external Sources and further reading footers.
- The host supplies one compact Progress selector/review area; do not embed duplicate
  controls or a promotional mastery banner in partials. Preserve Feynman practice.
- Hubs use `.kb-hub`, matching identity/title, ELI5 orientation, Mermaid roadmap, reading
  guidance and `[data-child-links]` with every immediate child in manifest order.
- No embedded scripts/styles/storage, inline handlers, extra document shell or host controls.

## Safe interactive declarations

Choose a reviewed family/model from the host-owned `assets/visuals/catalog.json`.
Families provide graph, grid, timeline or chart presentation; each model defines the
actual mechanism, constraints, actions and independently expected results. The twelve
families cover boundaries, requests, data layout, cache policy, replica/ownership state,
commits, messages, identity policy, resource scheduling, resilience, telemetry and release
lifecycle. A family shell is not permission to relabel another concept's simulation.
Supply the mapped semantic case with its lesson; add a reviewed pure model/variant if
the existing one cannot demonstrate the intended guarantee. Changing shared runtime,
rendering or schema behavior requires Spec Kit assessment and broader verification.

New declarations select both family and model, with optional inert JSON configuration:

```html
<figure data-visual-widget="request-flow" data-visual-model="partial-failure"
        data-visual-config="{}">
  <h3>Let one Quote dependency run late</h3>
  <p>Send both requests, advance simulated time, and compare their completion order.</p>
  <p data-visual-status role="status" aria-live="polite">Choose a request action below.</p>
  <div data-visual-controls hidden></div>
  <div data-visual-graphic></div>
  <div data-visual-fallback><!-- Complete authored state table and explanation. --></div>
</figure>
```

The preserved `data-visual-widget="cache-flow"` declaration without model/config retains
its explicit cache-flow default. Use it only for that scoped fresh-copy/expiry/bypass
mechanism. New families require an explicit compatible model; the host never guesses.
Configuration uses the model's closed strict schema: at most 8 KiB JSON, four container
levels, 64 array entries and 160 Unicode characters per label. No arbitrary keys,
coercion, nonfinite values, prototype keys, remote schema refs or authored module paths.

Never put scripts, inline handlers/styles, executable JSON/configuration, module URLs or
SVG execution into partials. Trusted modules register setup/cleanup through
`window.LabVisuals`; `app.js` owns article lifetime. Use the context's AbortSignal,
`isCurrent`, `onDispose` and `subscribe` for every owned resource. Animation requires
explicit play, effective visibility, no reduced motion and no printing. Keep manual
controls, theme/mobile accessibility, and full printable fallback explanations. Consult
`specs/006-migrate-anchored-lessons/contracts/lesson-visuals.md` and the preserved pilot
contract before implementing a definition. Add independent normal/edge/reset vectors
at the model's declared acceptance-case path. Check actual SVG geometry and visible
labels against their expected values; setup flags or a static fallback cannot prove
normal enhancement. Record preview/action instructions and before/after graphic evidence.

## Compact research records

New topics may use `research/topics/<immutable-topic-id>.json`. Preserve every historical
record when revising a lesson: this migration writes
`research/topics/<immutable-topic-id>/v3.0.0.json` and changes only that topic's
`researchRecords` mapping. The current
`tests/content/publishing.json` maps existing lessons to their already reviewed historical
records; new topics use the default directory without adding another registry entry.
Do not alter those historical records for an unrelated topic addition. When revising a
legacy lesson, write a new versioned record instead of overwriting its prior evidence.

The record follows `check_research` in `tools/validate_content.py`. Required fields:

- `topicId`, exact `title`, repository-relative `path`, `constitutionVersion` (`3.0.0`
  for adopted/new lessons), ISO `researchedOn`, `state: "reviewed"` after review.
- `searches`: actual `{query, date, result}` rows, including failures/limitations.
- `sources`: `{id, title, url, roles, checkedOn, supportRationale}`; roles are
  `technical-primary` and/or `interview-evidence`; record limitations where applicable.
- `scenarios`: one ordered row per interview key with `key`, `theme`, `basis`,
  `selectionSources`, `technicalSources`, `supportedInterviewClaim` (`"none"` for
  adaptations), `assumptions`, `limitations`, and `editorial`.
- `editorial`: eight criteria (`concept-specificity`, `distinctness`, `production-prompt`,
  `direct-answer`, `decision-costs`, `follow-up`, `evidence`, `full-delivery`), each
  `{status: "pass"|"fail", rationale: "brief concrete finding"}`. Reviewed records have
  no failed findings. State why the criterion holds; do not duplicate the lesson prose.
- `sourceNoteUrls`: visible named source URLs in exact order, covering recorded sources.
  Existing `publicDisclosure` values are archived provenance, not rendered text. New
  sources-only records may omit the field; never rewrite historical research to match UI.

For `reported-recurring`, identify the precise claim the interview evidence supports.
Technical documentation alone cannot prove interview frequency. Record limitations in
maintainer evidence without public boilerplate; preserve honest contextual claims. Existing records provide
schema examples, not a required word count. A validator pass checks structure/consistency;
substantive source and editorial review still belong to the author/reviewer.

## Verification commands

Use the existing suitable environment; installing tooling is not a publication step.
`tools/check_topics.py` always reruns whole-catalog intrinsic checks and separates the
following independently reusable jobs:

| Profile | Executes | Does not implicitly execute |
| --- | --- | --- |
| `intrinsic` | Catalog, partial, identity, research and declaration contracts | Browser, PDF or application journeys |
| `content` | Affected lesson/hub layouts, card controls, scene evidence, full-answer light/dark PDFs and required reviews | Exhaustive application or historical migration journeys |
| `widgets` | Affected model vectors, actual graphics, family failure/access/motion/lifecycle and affected scene checks | Content PDFs or application suites |
| `application` | Current relevant dashboard behavior | Content PDFs or the frozen migration audit |
| `compatibility` | Current identity, complete progress/review/confidence and backup compatibility | Frozen historical body acceptance |
| `release` | Required capabilities, verified evidence and explicit platform/batch/rollout promotion | Automatic commit or push |

Focused success is separate from overall release acceptance. Reports expose
`scopeResult`, `acceptanceResult` and `featureResult`; unexecuted/failed/stale work remains
pending or failed. Exit codes are 0 for completed requested acceptance, 1 for failure,
2 for pending work and 130 for interruption. Legacy `--static-only` exits 0 with explicit
pending browser/print gates; it is never publication acceptance.

Inspect impact before expensive execution, especially while shared files are dirty:

```sh
.venv/bin/python tools/check_topics.py --profile content --changed --impact-only \
  --baseline-state PATH-TO-ACCEPTED-CHECKPOINT.json --report /tmp/topic-impact.json
```

Use the actual accepted snapshot path from the last verified release report. A new
`--capture-baseline` file records bytes only and cannot replace verified platform
readiness or the immutable migration originals. Explicit paths cannot hide dirty shared
runtime; unknown dependencies broaden scope and disable reuse until resolved.

Cheap focused development commands (choose the relevant check; release already executes its current contract set, so this is not a mandatory second pass):

```sh
.venv/bin/python -m tools.validate_content --report /tmp/content-static.json
python3 -m unittest discover -s tests/content -q
node --experimental-default-type=module tests/dashboard/test_catalog.mjs
node --experimental-default-type=module tests/dashboard/test_learning_state.mjs
```

For one content request, use the pre-edit manifest and the actual changed paths:

```sh
python3 tools/check_topics.py \
  --baseline /tmp/backend-lab-manifest-before.json \
  --paths manifest.json topics/system-design/backend-architecture/communication-and-routing/new-topic.html
```

The runner selects new/renamed/moved entries and hubs whose child trees changed by comparing
manifest snapshots. Own content/research/adoption changes select their lesson; affected
hub/context or membership changes select their actual consumers.
A manifest change without a baseline conservatively selects the whole catalog and reports
history as pending. `--changed` includes staged, unstaged **and untracked** files; if the
checkout has no clean Git baseline, use explicit paths with the pre-edit manifest to avoid
classifying all existing untracked application files as newly changed runtime.
`--all` selects the catalog. Deleted/unregistered HTML fails static validation.

The runner starts and stops its own HTTP server with an OS-assigned port and serves the
real app at `/` and `/backend-lab/`. Isolated browser contexts check identity,
all diagrams, independent keyboard disclosure and every card's confidence integration,
mobile light/dark layouts and affected hub-child navigation. Shared mastery/review/backup
journeys have one current application/compatibility owner, not a repeated loop per lesson. Each selected
partial produces actual light/dark PDFs with full text/diagram-label comparison, hidden
controls and disclosure-state restoration. Review layout when new content introduces a
new visual pattern; text completeness is not a substitute for visual review.

Install pinned development tooling once (the published site still needs no build):

```sh
python3 -m venv .venv
.venv/bin/pip install -r tests/dashboard/requirements.txt
.venv/bin/python -m playwright install --with-deps chromium
# pdftotext must also be installed (Debian/Ubuntu: poppler-utils).
.venv/bin/python tools/check_topics.py --all
```

Reports/PDFs live in ignored `.cache/topic-checks/`. Atomic checkpoints preserve completed
node results if interrupted; unfinished checks remain pending. Successful complete reports
can reuse a node only when its content, relevant manifest entry/ancestors, research record,
relevant metadata, actual semantic model/family closure, check contract and applicable
tool/browser versions match and required artifact bytes/assertions remain valid. Light and
dark PDFs have separate keys; corrupt dark output does not discard valid light output.
Each subject projects its own adoption/research/catalog entries, not the entire maps.
One canonical PDF producer serves every requesting adapter and output folder without
regeneration. `--no-cache` is a diagnostic fresh run, not stronger automatic acceptance. An unrelated manifest entry
does not invalidate unchanged lesson rendering. Cheap catalog checks always rerun.
`--static-only` explicitly reports browser/print as pending; it is not publication acceptance.

The supervisor checkpoints useful job progress and resumes matching complete evidence.
Cancellation leaves unfinished jobs pending and closes ownership-verified worker/browser
resources within 30 seconds. Existing external preview services are never killed.
`--preview-url http://127.0.0.1:8000/` freshly checks served bytes; when showing a visual,
also exercise the real supplied dashboard URL. In the caching pilot's Big Picture section,
find **Try the same lookup twice**, choose **Request data → Step**, repeat and confirm
two requests with one origin read. Reduced motion intentionally uses manual controls.

## When to broaden verification

| Change | Required additional scope |
| --- | --- |
| Only lesson/research/taxonomy/hubs | Whole-catalog static + affected lesson/hub browser and both-theme print checks; concise editorial review. |
| Shared renderer, layout CSS, libraries | Entire catalog render/mobile/theme/PDF regression + affected dashboard behavior. |
| Router, progress, backups, review state | Full relevant application regression; print when output changes. |
| Manifest schema or learning standard | Full Spec Kit assessment, validator alignment and explicitly scoped migration if needed. |

`tests/dashboard/check_dashboard.py` retains the original dashboard/backfill acceptance
stories and fixtures. They retain original named lessons and backup fixtures; they are platform/historical
regression tools, not the default topic publishing gate. Counts derive from the current manifest. Select appropriate stories for
platform changes and update those application expectations deliberately when behavior or
fixtures change. Do not weaken or regenerate migration preservation evidence.

The original backfill remains explicitly verifiable while its frozen inputs are unchanged:

```sh
.venv/bin/python -m tools.validate_content --expect tests/content/backend-architecture.json
```

Its repository-bound integration tests are also explicit (they are excluded from general
content test discovery):

```sh
python3 -m unittest discover -s tests/migrations -p 'check_*.py' -q
```

After intentional catalog growth, that frozen migration audit is expected to reject the
new catalog. The publishing profile must pass instead. Never refresh a preservation
snapshot merely to make new content appear part of the old migration.
