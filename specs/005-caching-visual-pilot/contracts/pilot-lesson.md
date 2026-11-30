# Contract: Caching Fundamentals Pilot and Adoption

## Immutable lesson boundary

Preserve topic `1d30f8cc-a5b4-4926-878a-544d77547108`, title Caching Fundamentals, current content path, route, taxonomy and all ten recall IDs listed in [spec.md](../spec.md). No new hub, manifest node, topic ID, section ID or learning-state key is required.

Six direct sections retain `hook-eli5`, `big-picture`, `mechanics`, `trade-offs`, `pitfalls`, `mastery`. Keep four foundational and six interview cards, the Feynman prompt, independent disclosures, three scenario-answer parts, Sources links outside closed cards, and related-topic destinations.

## Teaching design

- Hook: the Aggregation Service repeatedly asking a Vehicle Data Provider for the same vehicle facts; a nearby reusable reference copy is the analogy. Explain the problem and copy/authority distinction in no more than 90 opening words.
- Big picture: an accessible Mermaid cache-aside flow plus `cache-flow`, scoped to organization/vehicle/representation. Explain the visible path and counts.
- Mechanics: choose reusable work; construct safe keys; calculate normal/cold origin load; model freshness/absence/error separately; protect recovery and measure costs/tails. Put complete TypeScript or Python examples in progressive disclosures, not embedded executable lesson code.
- Trade-offs: no cache, local copy, shared cache and precomputed read view; explain fit, consistency and operating costs without ranking technologies universally.
- Pitfalls: high hits hiding slow paths; timeout mistaken for absence; cold-cache overload; scoping and durable-state errors connected to the six existing interview concepts.
- Mastery: preserve question meanings and identities while reanchoring examples to the standard domain. Label scoped assumptions alongside answers; no raw-project audit or public authoring-process paragraph.

Every teaching module/nested explanatory section starts with a specific friendly signpost; Sources is a reference group, not a teaching section requiring boilerplate. Review conversational tone, continuity, analogy limits and correctness manually.

## Scoped publication profile

Add `lessonStandards` to `tests/content/publishing.json`: map only the pilot ID to `3.0.0`. Validate mapping IDs, kinds and supported versions; no entry means existing baseline, not inferred v3 compliance. Keep `recallProfile: constitution-1.2` and `researchPresentation: sources-only-v1` unchanged.

For a mapped v3 lesson, require at least one registered declarative visual, meaningful authored fallback, matching v3 research metadata, six modules, preserved recall structure, and structural signpost/prose presence. Exact teaching quality and source correctness remain editorial gates. Accept v3 research only when its adoption mapping agrees; do not globally permit stale/unreviewed research or force unchanged lessons to acquire widgets.

Validate widget declarations generically, with a stable supported-name contract shared or consistency-tested between authoring checks and runtime. Reject unknown production widget names; runtime still provides fallback for stale or malformed content. Do not validate by executing lesson code.

## Research and editorial evidence

Update `research/topics/1d30f8cc-a5b4-4926-878a-544d77547108.json` with actual searches, primary technical verification, the six stable scenario mappings and v3 editorial review. See [research.md](../research.md) for source-supported design findings. Retain honest adapted-production classification unless new primary evidence establishes an exact stronger claim. Do not fabricate interviews or query dates.

Record one complete lesson-authoring item in the later task breakdown. Implementation acceptance records only this lesson as migrated, with pre-edit manifest/identity and recall inventory. Historical migration snapshots, unrelated lessons and raw project docs remain unchanged.

## Tool and workflow alignment

Update the current publishing guide and topic-publish skill to read the anchor, apply v3 teaching/visual requirements to new or substantively revised work, and distinguish legacy baselines from adopted lessons. Assess relevant spec/plan/task templates for missing acceptance coverage; update only active guidance that actually conflicts. Preserve historical spec/evidence files.

Extend `tools/validate_content.py`, its contract tests, and widget-aware browser/print checks. In `tools/check_topics.py`, include the anchor and new adoption/widget inputs in fingerprints, retain shared-asset catalog invalidation, and do not count hidden interactive control labels as mandatory PDF prose. Static fallback labels and explanations remain mandatory print content. Pending/failed tests never certify adoption.
