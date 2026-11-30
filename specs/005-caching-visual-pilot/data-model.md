# Data Model: Widget Sessions and Cache Demonstration

This design adds transient client-side teaching state, not a business database or learning-storage migration. See [widget contracts](contracts/visual-widgets.md) for interfaces and [lesson acceptance](contracts/pilot-lesson.md) for immutable identities.

## Entities and ownership

| Entity | Fields / relationships | Rules |
| --- | --- | --- |
| Visual definition | Stable kebab-case name; `setup`, `cleanup`; fixed trusted module loader. | Own-property allowlist only; no lesson-supplied import URLs or executable configuration. |
| Article session | Article identity/reference, ownership generation, disposed flag, instance set. | Survives section-only navigation; replaced on actual article removal. Never use only `routeSerial` to determine survival. |
| Widget instance | Root, definition name, status, AbortController, disposer bag, lifecycle subscribers, generation. | At most one instance per root; multiple roots remain independent. Status: declared → loading → mounting → ready, or failed; any active status → disposed. No resurrection after disposal. |
| Lifecycle snapshot | Theme, reduced-motion flag, viewport/disclosure/page visibility, printing. | Effective visibility is the conjunction of all visibility conditions. Motion requires user intent, visibility, no reduced motion, and no printing. |
| Cache model | Simulated `nowSeconds`, TTL=30 seconds, `cacheAvailable`, fixed scope key, optional entry, request/origin counters, pending request/path cursor. | Reset: time/counters zero, cache available, no entry/pending request, manual mode. No network or storage reads/writes. |
| Cache entry | Organization, vehicle identifier, representation version, fetched time, expiry, illustrative value. | Usable only for matching scope and `nowSeconds < expiresAt`; a found but expired/mismatched value is not a hit. |
| Simulation result | Cold miss / usable hit / expired miss / unavailable; path; explanatory text. | Absence and timeout are not conflated. Cache-unavailable results bypass population but show a bounded single-request origin path. |
| Adoption record | Pilot topic ID → `3.0.0` in publishing profile `lessonStandards`. | Exact ID must exist and be a topic; unknown standard values fail. Unmapped topics retain prior acceptance, not implicit v3 compliance. |

## Demonstration transitions

- **Request data:** If idle, increment requests once, capture inputs, and queue the path. Duplicate clicks while pending are disabled/ignored. Compute outcome from scope, availability, and freshness, not from animation speed.
- **Step:** Finish the pending request's remaining stages without animation. Origin work increments once when its stage executes; cache population occurs only after a successful available-cache miss. Repeated Step after completion is a no-op.
- **Play/Pause:** Play animates only the queued path, without generating an endless request stream. Pause preserves its cursor and explicit user intent; resumption respects lifecycle gates. Step remains available under reduced motion.
- **Advance time:** When idle, advance 31 simulated seconds. Expiry follows simulated time only, never wall-clock animation duration.
- **Cache availability:** When idle, toggle availability. Cache-unavailable reads do not fill or erase the retained entry; a restored cache must still pass freshness/scope validation.
- **Reset:** Cancel in-flight animation and restore the complete deterministic starting state. Preserve learning records and user accessibility preferences.

| Initial state | Request path | Origin delta | Entry after completion |
| --- | --- | --- | --- |
| Empty, cache available | Lookup → miss → origin → populate → response | +1 | Fresh, scoped entry. |
| Fresh matching entry | Lookup → usable hit → response | 0 | Same entry. |
| Expired entry | Lookup → expired miss → origin → replace → response | +1 | Fresh replacement. |
| Cache unavailable | Lookup failure → bounded origin read → degraded response | +1 | Unchanged; no population. |

A single request is active at a time. The visual explicitly states that this is not a concurrency/load benchmark; the mechanics and scenarios explain fleet-level admission and cold-cache demand.

## Resource and print state

A disposed instance aborts listeners/work where cancellable, runs all registered disposers even if one throws, and rejects later mutations. `onDispose` invoked after disposal executes its callback immediately, preventing late setup from retaining new resources. Repeated cleanup is safe.

Printing snapshots disclosure/playback state once, freezes motion, and displays authored fallback states. After printing, restore the snapshot without automatically overriding a new reduced-motion setting or hidden-page restriction. Nested/repeated print notifications must not overwrite the original snapshot.

## Persisted state remains unchanged

Topic status, visits, confidence, review intervals/sessions, and JSON backup structure retain their existing definitions. No simulation field, widget generation, or playback state is added to `localStorage`. Research remains in the pilot's existing stable-ID record; frozen evidence remains untouched.
