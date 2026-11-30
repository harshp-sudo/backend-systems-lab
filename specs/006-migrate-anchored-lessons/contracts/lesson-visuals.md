# Contract: Lesson Visuals and Rollout Delivery

Status: proposed extension of the existing constitutional/feature-005 contract. No inline execution or relaxation of safe partial loading is authorized. The caching pilot's existing markup and behavior remain supported.

## Authored declarations

A visual root retains `data-visual-widget="family-id"`. New families also declare `data-visual-model="model-id"` and optional `data-visual-config` containing bounded JSON data. Values select a host-approved model and parameters, never a script/module URL, callback or expression. The existing `cache-flow` root without new attributes resolves its explicit legacy default.

Each root contains a meaningful accessible title, plain-language instructions, a polite completed-result/status region, initially hidden native controls, a graphic mount point and complete authored fallback teaching. The big-picture module links clearly to the visual. Controls explain manual versus animated operation and the effect of reduced motion; no autoplay is required. Exact scene/config/state meanings are defined per lesson in [visual-map.md](../visual-map.md).

The host-owned `assets/visuals/catalog.json` supplies stable own-property family/model entries, fixed definition/model module paths, schema/contract revisions, acceptance-case references and verified dependency closures. New model IDs can select reviewed variants of reusable pure code; neither IDs nor lessons require separate renderer implementations.

Catalog paths are canonical repository-relative local assets under approved visual-code/schema directories. Reject absolute paths, schemes, query/fragment injection, traversal outside allowed roots, unknown families/models and invalid family/model pairings. Resolve trusted descriptors relative to the module/application base so root and `/backend-lab/` hosting work. Never concatenate the authored declaration into an import URL. Catch catalog/definition/model load failures independently of Mermaid/highlighting.

## Configuration validation

Use one restricted schema vocabulary that both Python and lightweight browser code implement consistently: closed objects (`properties`, `required`, `additionalProperties: false`), primitives with strict types, enums, bounded numbers/integers/strings and bounded arrays of those values or closed objects. No remote/external `$ref`, arbitrary schema execution, coercion or custom authored expressions. Catalog schemas themselves are validated against the approved subset. Current pinned Python jsonschema can perform the author-time check; browser code validates the same restricted rules without a new production dependency.

Bound authored JSON to 8 KiB, nesting depth four, arrays of at most 64 entries and display-label strings of at most 160 characters unless a reviewed contract revision justifies a different limit. Reject dangerous dictionary keys (`__proto__`, `constructor`, `prototype`), unsupported properties, non-finite numeric results and out-of-range values. Render text through text nodes, never authored HTML execution. Values are inert synthetic examples, not credentials, personal data, real tokens or business endpoints.

Validation must reject invalid declarations without executing the lesson. Runtime failure hides unusable controls and retains authored teaching with a clear local status. Missing catalog/model support remains unfinished acceptance work; the fallback is not a substitute for normal-mode success.

## Trusted family and pure-model interfaces

Definitions continue registering `window.LabVisuals[familyId] = {setup(root, context), cleanup(root)}` through trusted assets before mount. Preserve AbortSignal, `isCurrent`, `onDispose`, lifecycle `subscribe`, article/root generation and idempotent cleanup semantics from the existing contract.

For new families the host supplies an optional `context.visual` descriptor containing the validated family/model IDs, immutable config and trusted model exports. The legacy definition may ignore this extension. Trusted loaders check ownership after every await. No lesson can supply exports/functions through data.

Pure model exports have these responsibilities (signatures are the planned interface, not implementation bodies):

| Export | Contract |
| --- | --- |
| `initial(config)` | Deterministic bounded domain state with a stable reset point and explicit synthetic units/assumptions. |
| `transition(state, action)` | New domain state/events for an allowlisted action. No DOM, real clock, random/network or learner-storage side effects; seeded/simulated inputs are explicit. |
| `describe(state)` | Textual result, domain metrics, active semantic stage and accessible view data reflecting the model truth, not labels substituted onto another simulation. |
| `actions` | Reviewed names, allowed parameter bounds and conditions; not executable authored callbacks. |

A reviewed model adapter may share an algorithm implementation with other semantic IDs. Its config/schema and expected-result fixtures must establish the exact mapped behavior. Avoid a giant switch driven by arbitrary authored code or one identical graph/count animation for unrelated mechanisms.

The family renderer uses graph/data/timeline/chart primitives and native controls to display model view data. Animate only user-requested queued transitions; manual steps use the same transitions. Keep text results and focus independent from color/motion. Announce completed results, not each frame. Native controls have unique labels/references and at least 44-pixel touch targets. SVG/Canvas labels remain readable at 360 pixels. Any Canvas implementation must have an intentional printable/static explanation; native SVG is the default for these bounded scenes.

## Lifecycle, access and print

- Preserve surviving roots during same-lesson section navigation, theme changes and enhancement retries. Investigate pending Mermaid work during section jumps rather than confusing a cancelled ordinary diagram with a missing widget; correct an article-ownership defect only if reproduced.
- Mount once per root and isolate multiple instances. Dispose before removal; protect against late manager/model/setup completion and reuse of the same element by a newer instance.
- Effective playback requires user intent, current ownership, viewport/document/disclosure visibility, no reduced motion and no printing. Keep manual control available; do not override a learner's pause choice.
- Cancel all owned animation/timer work; abort/remove listeners, observers and subscriptions; release instance/root references even after partial setup or throwing cleanup. Fault fixtures remain outside the production catalog.
- Coordinate with the renderer's single disclosure-print snapshot. Print authored relevant states and the takeaway, complete deep dives, all answers, comparisons and Sources; hide enhancement/learning/navigation controls. Restore choices once subject to current motion/visibility settings.
- Theme comes from host CSS variables. Prefer generated trusted SVG; do not broadly enable authored SVG scripts, foreignObject, links or inline handlers/styles in partials.

## Visual acceptance evidence

Every changed lesson has a normal-mode scene check and a separate degraded-mode expectation. Normal acceptance requires:

1. Correct served project/lesson bytes and visible nonempty graphic geometry with readable essential labels; not merely a root, ready flag or blank canvas.
2. Documented learner inputs/actions producing at least two meaningful states, independently expected model results/counters and explanatory text. Verify reset and a relevant edge/failure path. No business network/storage operations.
3. Current lesson-specific semantic/source review tying the visual to the concept, domain example, assumptions and guarantee limits. Same labels or a generated screenshot cannot replace this finding.
4. Current keyboard/touch, reduced-motion/manual, desktop/mobile/light/dark integration and full-answer print evidence, with family lifecycle/failure evidence reusable only while relevant inputs match.
5. Before/after screenshots or a short controlled recording plus the exact action sequence and result. Shared family recordings may illustrate animation mechanics, but each lesson still has its own scene/result evidence and preview URL. No mandatory recording quota beyond what proves that behavior.

For the reported preview, inspect the supplied address when reachable, hash relevant served assets/lesson against the working tree, record effective motion/loading state and exercise the actual view. If unavailable/different, report that fact and the verified current-project endpoint with startup/reload instructions; do not label another temporary fixture as the same browser context or kill a user server to make a port fit.

## Complete authoring and research item

For each of the 134 rows, one authoring item delivers all six acts, the <=90-word opening mental model, section-specific purpose signposts, warm connected narrative, accurate anchor names and numbers, progressive mechanics/code, objective comparison, Symptom → Root Cause → Fix stories, Feynman prompt, all existing foundational recall and 5–7 complete independent production interview scenarios.

Retain all current titles/routes/topic/section/recall identities and decision meanings. Every interview answer includes its constraint, direct decision/reasoning and trade-offs/follow-up parts. Research the exact concept before selecting scenarios; verify primary technical claims; retain concise named Sources outside closed cards and honest maintainer records. Write each new revision at `research/topics/<topic-id>/v3.0.0.json`; batch integration switches only its research mapping. Existing top-level records and frozen mapped research remain unchanged. Do not add generic public provenance or invent interview frequency. No task may shorten a lesson to meet batch size.

Implementation creates one shared rollout record and its readable projection, with per-lesson identity/batch/model intent, stage, review findings, evidence references, actual preview and interaction instructions. Do not create per-lesson specs/contracts/checklist files. Stage and evidence are separate: authored/configured/targeting-v3 is not accepted. A batch release accepts all its members only after their required gates pass; full release reconciles all 134 plus pilot/hub preservation.
