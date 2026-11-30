# Constitutional lesson consistency — modification plan

Status: **Implemented and verified on 30 November 2026.** Branch: `feature/lesson-improvements`.
Authority: [constitution v3.0.0](../../.specify/memory/constitution.md),
[standardized anchor](../../.specify/memory/anchor-system.md) and
[publishing guidance](../topic-publishing.md). This is the one shared content checklist.

## Outcome and scope

Make every lesson feel like the same thoughtful teacher explaining a different engineering
problem: predictable navigation, coherent domain examples, precise decisions and complete
depth. Consistency means the same information structure and quality bar, with topic-specific
language and teaching devices. It does not mean repeating paragraphs or forcing identical
examples, code blocks or diagrams into unrelated concepts.

The manifest-derived starting inventory is **135 lessons across nine categories**, with
**46 separate roadmap hubs**. All lessons already declare v3.0.0. The confirmed repairs
are 15 generic interview-section signposts, one inconsistent DDD scenario, and 70 verbatim
copies of decision prose in active research rationales across 14 lessons. These were the
known starting defects. All 135 lessons and 46 hubs have now had substantive review; newly
found corrections remain attached to each lesson’s single work item below. All current lesson, hub and widget gates passed; see the dated handoff below.

- Preserve topic IDs, titles, routes, section IDs, recall keys and original question meanings.
- Keep all current foundational cards and six interview scenarios per lesson. Current
  totals are 541 foundational cards and 810 interview scenarios; derive verification
  expectations from the captured manifest rather than hard-coding permanent counts.
- Retain sound explanations, code, comparisons, failure analysis and answer depth.
  Improve clarity and disclosure instead of deleting content to meet a schedule.
- Keep the dashboard, learning-storage contract, visual APIs and taxonomy unchanged.
  Hubs retain their roadmap role and immediate-child links.
- Keep the constitution, anchor, prior research and frozen migration inputs unchanged.
  Do not weaken requirements or rewrite historical acceptance to manufacture a pass.
- Implementation is authorized. Commits, pushes and deployment require a subsequent
  explicit request.

## One common reader experience

Extend the existing publishing guide with this operational rubric. Keep the constitution
authoritative and use the existing HTML contract and visual vocabulary.

| Act | Required reading experience | Review question |
| --- | --- | --- |
| Hook & ELI5 — Why | A recognizable anchor-domain problem, a short intuitive analogy before jargon, and the consequence of getting the decision wrong. Keep the established first-paragraph mental model within 90 words; retain necessary explanation afterward. State where the analogy stops working. | Can a reader explain the problem and core idea after roughly 30 seconds? |
| Big Picture — What | Explain the standard solution, show the relevant owners/flow in Mermaid, and connect the drawing to one purposeful concept-specific visual. Give exact named actions, expected observations and reset instructions. | Can the reader predict what changes and explain why the diagram matters? |
| Mechanics — How | Follow one example through ordered steps. Introduce terms when needed, and place deeper derivations and complete code walkthroughs in labeled native details sections. Keep the closed-details story coherent. | Can the reader follow the mechanism without opening everything, then obtain full depth when needed? |
| Trade-offs — When | Use the same decision order: approach, gain, cost and choose when. Preserve clear existing labels such as “What you pay” or “What you give up” and the completed pilot’s equivalent wording. Explain a viable alternative and the constraint that changes the choice, including better tools outside the anchor stack. | Is the recommendation conditional and defensible rather than product promotion? |
| Pitfalls — What breaks | Keep the information order Symptom → Root Cause → Fix/Prevention. Explain the production consequence and the boundary of the fix using the existing supported callouts/tables. | Can the reader diagnose a plausible failure and choose an actionable correction? |
| Mastery — So what | A topic-specific purpose sentence, Feynman prompt, all foundational recall, and 5–7 distinct constrained scenarios; retain the current six. Each answer keeps Scenario & Constraint, Direct Answer & Architectural Decision, and Key Trade-Offs & Follow-Up Traps. Finish with a useful impact/takeaway. | Does each question test a different decision, include a viable alternative and explain what changes the answer? |

Apply these rules to top-level acts and nested explanatory sections:

1. Begin with a friendly sentence explaining why this particular detail matters. Avoid
   generic leads such as “Practice making a decision under a concrete constraint.”
2. Use one idea per paragraph and transitions that explain cause and consequence. Light
   humor and analogies help only where natural; no joke/catchphrase quota.
3. Reuse anchor names and their actual responsibilities. Keep authoritative state separate
   from estimates, drafts, projections, notifications and external outcomes. Preserve
   technical terms such as ordering rather than replacing words mechanically.
4. Place concrete assumptions next to the relevant numbers or claims. Distinguish synthetic
   widget values and illustrative sizing from measurements and business guarantees.
5. Standardize headings, labels and information order through the supported markup, while
   retaining topic-appropriate examples and diagrams. Preserve stable routing identities.
6. Each diagram must teach a relationship, constraint or failure path. Remove/merge only
   demonstrably redundant diagrams; retain distinct teaching coverage and explanations.
7. Use recognizable TypeScript/Node.js, Python/FastAPI and SQL examples where they clarify
   the mechanism, and explain unfamiliar syntax. Judge alternatives by the actual constraints.
8. Keep public Sources concise and visible. Keep authoring process, research dates and
   generic provenance/disclaimer prose out of the learner's reading path.

Example of topic-specific interview orientation for distributed systems:

> Use an uncertain Offer-save outcome to decide where retries, deduplication and
> reconciliation belong before they create a second business effect.

For DDD, orientation should instead explain how language/consistency boundaries change
an Offer or document-transfer decision. Reusing the first sentence across topics would
reintroduce the defect.

## Execution phases and dependencies

### 1. Lock the rubric and establish a usable verification path

- [X] S01 Capture the pre-edit manifest plus a **new, clearly named current pre-edit
  snapshot**, outside published content. Record current lesson/recall identities and
  counts. A capture is input context, not verified platform readiness or a replacement
  for an old migration baseline.
- [X] S02 Add the rubric and a short before/after example to `docs/topic-publishing.md`.
  Make its active instructions describe routine publishing; retain feature-006 material
  as historical context rather than the current default conversion. The publishing
  skill already refers to this guide; change the skill only if an actual conflict remains.
- [X] S03 Confirm the existing interpreter, browser, Node and PDF tools once. Keep browser
  concurrency at two, use one shared evidence directory, and freeze shared runtime/checkers
  during content batches. Do not reinstall dependencies per lesson or batch.
- [X] S04 Prove a one-lesson verification/review path before bulk authoring. The current
  `worker.input_review` reads only `rollout.lessons[id].reviews`; ordinary content runs
  cannot silently acquire valid review signoff from a research `state: reviewed` flag.
  Ordinary CLI content reports also retain pending overall acceptance; only the historical
  release path promotes it. The copied rollout has a missing checkpoint. Do not use it
  as an active release target. Use the existing content/widget/print adapters and current Store/Gate
  review APIs to bind actual source/editorial findings to exact inputs. If necessary,
  invoke `tools.check_topics.main` with `content_checks=('integration','print','visual')`
  for an explicitly scoped browser/print run and record the two substantive review jobs
  separately through the existing evidence store. Combine the required results through
  Gate only after all match. Report this as current lesson verification, distinct from
  historical rollout/CLI promotion. This is a bounded adapter invocation, not a new
  publishing framework or a claim that skipped/pending CLI reviews passed. An unresolved required
  review binding remains pending and must be reported before claiming completion.

### 2. Correct and validate one reference lesson

- [X] S05 Complete the DDD lesson item below first. Align the scenario heading, constraint,
  answer, Mermaid labels, research theme and editorial findings around one coherent
  anchor example. An additional business owner must be explicitly hypothetical. Preserve
  the bounded-context decision and stable question key; do not perform a heading-only rename.
- [X] S06 Review the reference twice: first the closed-details story and signposts, then
  the expanded mechanics, all answers, source mappings and visual explanation. Verify it
  through the actual dashboard plus keyboard, mobile, both themes, real visual action and
  full-answer light/dark PDFs. Freeze the successful lesson package before proceeding.

Reference verified: DDD current Store/Gate receipt is `.cache/lesson-consistency/ddd-verified.json`; all six lesson gates passed. The task-local adapter qualifies research-map-only metadata edits as content data after comparing all global policy/checker bytes; the stock classifier otherwise launches an unrelated historical compatibility test whose archived objects are absent. Raw CLI-style overall acceptance remains pending and is not represented as historical release acceptance.

### 3. Repair the remaining confirmed backend lessons

Complete the other 14 backend work items in two related groups of seven. Each item owns
its whole lesson package: story/anchor corrections, signposts, recall, visual explanation,
Sources, active research and current review. Do not split a lesson into isolated rename,
widget and interview passes that never get reconciled.

- [X] S07 For the 15 affected lessons, write a new active research revision such as
  `research/topics/<id>/v3.0.0-consistency-1.json`; retain `constitutionVersion: 3.0.0`.
  Preserve existing record files and change only each affected `researchRecords` mapping.
  Finish the DDD research revision in the reference phase and reuse it here unchanged;
  the remaining 14 lessons follow that established pattern. Keep all eight editorial
  criteria, real search/check dates, source roles, scenario keys,
  assumptions and limitations. Replace copied answer prose with brief criterion-specific
  findings and stable scenario/source references. One or two sentences is the usual target,
  not a reason to omit necessary evidence. Do not invent new searches or check dates.
- [X] S08 Recheck primary sources only for changed claims, a changed example whose meaning
  may have shifted, or real evidence gaps. Reuse still-applicable research honestly. Keep
  the learner's complete answer in the lesson, even when its maintainer rationale shrinks.
- [X] S09 Run each group against stable files; repair real failures and reuse the reference
  lesson's matching evidence. Keep one shared integration/verification pass per ready group.

### 4. Review the remaining catalog for the same quality bar

- [X] S10 Work through the other eight manifest categories, 15 lessons at a time. Read every
  lesson's closed story and expanded decision answers. Check consistency against the rubric
  rather than assuming a validator proves it. Mark a lesson reviewed unchanged only when
  the substantive review supports that status. Author and verify necessary repairs within
  the same lesson item; do not mass-rewrite sound text for cosmetic uniformity.
- [X] S11 Check Sources/research alignment and concise active rationales for every reviewed
  lesson. Any newly revised lesson receives an appropriate new research version and current
  review; historical research stays intact. Inspect the 46 hubs for orientation and child-link
  consistency, retaining their lightweight roadmap format.

### 5. Verify the final scope and resolve the evidence boundary

- [X] S12 Always run whole-catalog intrinsic validation. For every changed lesson, require
  fresh-or-intact-matching browser, keyboard, mobile, both-theme, actual graphic/action and
  full-answer light/dark PDF checks, plus substantive source/editorial findings. Include
  affected hubs only when their content or child context changes.
- [X] S13 For a whole-catalog conformance claim, inventory current evidence for **all 135
  lessons**. The clean checkout currently lacks 939 historical evidence targets and its
  old checkpoint. Validate reusable evidence against actual relevant inputs and artifact
  hashes; regenerate missing/stale required lesson browser/visual/PDF evidence once using
  the existing canonical producers. Review source/editorial coverage for every lesson and
  require current model/family/access/failure/lifecycle coverage where applicable. Do not
  infer that four publication-smoke cases certify the entire catalog. Do not regenerate
  unchanged hub PDFs or repeat historical migration/persistence journeys solely for ordinary
  lesson edits. If current whole-catalog evidence is incomplete, report the narrower verified
  scope and the remaining gaps instead of declaring full constitutional compliance.
- [X] S14 Keep content, widget, application and compatibility coverage proportional. Retain
  pure model/state checks and relevant existing proof; broaden only for actual changed
  shared behavior or missing required coverage. A prose/research change does not automatically
  trigger a full dashboard redesign/regression. A genuine shared runtime/style/library change
  reopens required broad checks and the full Spec Kit scope assessment before proceeding.
- [X] S15 Re-run the audit detectors against the **active** research mappings: zero known
  generic signpost leads, zero unexplained scenario/answer naming mismatches, zero active
  verbatim decision-body rationales, valid evidence pointers and no broken source links in
  changed packages. Detectors are triage tools; human-readable semantic review remains required.

### 6. Handoff and future consistency

- [X] S16 Finish this checklist with per-lesson reviewed/changed status and evidence links;
  retain one shared current summary with precise checked scope, remaining limits and timings.
  Distinguish historical records from current acceptance. Supply preview URLs and exact
  manual actions, before/after graphics and current full-answer outputs for revised lessons.
- [X] S17 Check the final diff, stable identities/recall meanings, complete answers, protected
  files and unrelated work. Keep the working branch `feature/lesson-improvements`; commit,
  push, merge or publish only after a subsequent explicit request.

## Per-lesson completion contract

Every checkbox below represents **one complete authoring/review item**. To check it off:
review all six acts and the anchor story; repair confirmed defects; preserve existing
knowledge targets and identities; reconcile active research/Sources; verify applicable
current delivery evidence. Record `reviewed unchanged` or `revised`, the concrete review
finding and evidence reference on that item. A review-only item does not force an HTML edit.

The first category is the confirmed repair set. All other categories begin as review-first.
Expected source placement remains `System Design → existing category → existing subcategory
→ lesson`; no new taxonomy or manifest nodes are planned.

### Backend Architecture — 15 lessons

- [X] L001 [Distributed System Fundamentals](../../topics/system-design/backend-architecture/core-system-topologies/distributed-system-fundamentals.html) — replace generic interview signpost; condense 4 copied decision rationales.
- [X] L002 [Monolithic Architecture](../../topics/system-design/backend-architecture/core-system-topologies/monolithic-architecture.html) — replace generic interview signpost; condense 3 copied decision rationales.
- [X] L003 [Modular Monolith](../../topics/system-design/backend-architecture/core-system-topologies/modular-monolith.html) — replace generic interview signpost.
- [X] L004 [Service-Oriented Architecture (SOA)](../../topics/system-design/backend-architecture/core-system-topologies/service-oriented-architecture.html) — replace generic interview signpost; condense 4 copied decision rationales.
- [X] L005 [Microservices Architecture](../../topics/system-design/backend-architecture/core-system-topologies/microservices-architecture.html) — replace generic interview signpost; condense 3 copied decision rationales.
- [X] L006 [Layered Architecture](../../topics/system-design/backend-architecture/code-and-domain-organization/layered-architecture.html) — replace generic interview signpost; condense 6 copied decision rationales.
- [X] L007 [Clean Architecture](../../topics/system-design/backend-architecture/code-and-domain-organization/clean-architecture.html) — replace generic interview signpost; condense 6 copied decision rationales.
- [X] L008 [Hexagonal Architecture](../../topics/system-design/backend-architecture/code-and-domain-organization/hexagonal-architecture.html) — replace generic interview signpost; condense 6 copied decision rationales.
- [X] L009 [Domain-Driven Design (DDD)](../../topics/system-design/backend-architecture/code-and-domain-organization/domain-driven-design.html) — replace generic interview signpost; condense 5 copied decision rationales; align the complete bounded-context example.
- [X] L010 [Event-Driven Architecture](../../topics/system-design/backend-architecture/communication-and-routing/event-driven-architecture.html) — replace generic interview signpost; condense 5 copied decision rationales.
- [X] L011 [API Gateway Pattern](../../topics/system-design/backend-architecture/communication-and-routing/api-gateway-pattern.html) — replace generic interview signpost; condense 4 copied decision rationales.
- [X] L012 [Backend for Frontend (BFF)](../../topics/system-design/backend-architecture/communication-and-routing/backend-for-frontend.html) — replace generic interview signpost; condense 6 copied decision rationales.
- [X] L013 [Service Discovery](../../topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/service-discovery.html) — replace generic interview signpost; condense 6 copied decision rationales.
- [X] L014 [Service Mesh](../../topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/service-mesh.html) — replace generic interview signpost; condense 6 copied decision rationales.
- [X] L015 [Multi-Tenant Architecture](../../topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/multi-tenant-architecture.html) — replace generic interview signpost; condense 6 copied decision rationales.

### Database Design & Management — 15 lessons

- [X] L016 [SQL vs NoSQL](../../topics/system-design/database-design-management/data-modeling-and-schema-design/sql-vs-nosql.html) — complete consistency review; revise only confirmed defects.
- [X] L017 [Relational Database Design](../../topics/system-design/database-design-management/data-modeling-and-schema-design/relational-database-design.html) — complete consistency review; revise only confirmed defects.
- [X] L018 [Database Normalization](../../topics/system-design/database-design-management/data-modeling-and-schema-design/database-normalization.html) — complete consistency review; revise only confirmed defects.
- [X] L019 [Database Denormalization](../../topics/system-design/database-design-management/data-modeling-and-schema-design/database-denormalization.html) — complete consistency review; revise only confirmed defects.
- [X] L020 [Indexing Strategies](../../topics/system-design/database-design-management/query-performance-and-indexing/indexing-strategies.html) — complete consistency review; revise only confirmed defects.
- [X] L021 [Composite Indexes](../../topics/system-design/database-design-management/query-performance-and-indexing/composite-indexes.html) — complete consistency review; revise only confirmed defects.
- [X] L022 [Connection Pooling](../../topics/system-design/database-design-management/query-performance-and-indexing/connection-pooling.html) — complete consistency review; revise only confirmed defects.
- [X] L023 [Database Partitioning](../../topics/system-design/database-design-management/scaling-and-high-availability/database-partitioning.html) — complete consistency review; revise only confirmed defects.
- [X] L024 [Sharding](../../topics/system-design/database-design-management/scaling-and-high-availability/sharding.html) — complete consistency review; revise only confirmed defects.
- [X] L025 [Replication](../../topics/system-design/database-design-management/scaling-and-high-availability/replication.html) — complete consistency review; revise only confirmed defects.
- [X] L026 [Master-Slave Architecture](../../topics/system-design/database-design-management/scaling-and-high-availability/master-slave-architecture.html) — complete consistency review; revise only confirmed defects.
- [X] L027 [ACID Properties](../../topics/system-design/database-design-management/consistency-transactions-and-operations/acid-properties.html) — complete consistency review; revise only confirmed defects.
- [X] L028 [CAP Theorem](../../topics/system-design/database-design-management/consistency-transactions-and-operations/cap-theorem.html) — complete consistency review; revise only confirmed defects.
- [X] L029 [Database Transactions](../../topics/system-design/database-design-management/consistency-transactions-and-operations/database-transactions.html) — complete consistency review; revise only confirmed defects.
- [X] L030 [Database Migration Strategies](../../topics/system-design/database-design-management/consistency-transactions-and-operations/database-migration-strategies.html) — complete consistency review; revise only confirmed defects.

### API Design & Communication — 15 lessons

- [X] L031 [REST API Design](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/rest-api-design.html) — complete consistency review; revise only confirmed defects.
- [X] L032 [GraphQL](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/graphql.html) — complete consistency review; revise only confirmed defects.
- [X] L033 [gRPC](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/grpc.html) — complete consistency review; revise only confirmed defects.
- [X] L034 [SOAP](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/soap.html) — complete consistency review; revise only confirmed defects.
- [X] L035 [WebSockets](../../topics/system-design/api-design-and-communication/real-time-and-async-communication/websockets.html) — complete consistency review; revise only confirmed defects.
- [X] L036 [Server-Sent Events (SSE)](../../topics/system-design/api-design-and-communication/real-time-and-async-communication/server-sent-events.html) — complete consistency review; revise only confirmed defects.
- [X] L037 [Long Polling](../../topics/system-design/api-design-and-communication/real-time-and-async-communication/long-polling.html) — complete consistency review; revise only confirmed defects.
- [X] L038 [API Gateway](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/api-gateway.html) — complete consistency review; revise only confirmed defects.
- [X] L039 [Rate Limiting](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/rate-limiting.html) — complete consistency review; revise only confirmed defects.
- [X] L040 [Idempotency](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/idempotency.html) — complete consistency review; revise only confirmed defects.
- [X] L041 [Request Validation](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/request-validation.html) — complete consistency review; revise only confirmed defects.
- [X] L042 [API Versioning](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/api-versioning.html) — complete consistency review; revise only confirmed defects.
- [X] L043 [Pagination Strategies](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/pagination-strategies.html) — complete consistency review; revise only confirmed defects.
- [X] L044 [Error Handling & Status Codes](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/error-handling-and-status-codes.html) — complete consistency review; revise only confirmed defects.
- [X] L045 [API Documentation (OpenAPI/Swagger)](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/api-documentation.html) — complete consistency review; revise only confirmed defects.

### Caching Architecture — 15 lessons

- [X] L046 [Caching Fundamentals](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html) — complete consistency review; revise only confirmed defects.
- [X] L047 [Client-Side vs Server-Side Caching](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/client-side-vs-server-side-caching.html) — complete consistency review; revise only confirmed defects.
- [X] L048 [In-Memory Caching](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/in-memory-caching.html) — complete consistency review; revise only confirmed defects.
- [X] L049 [Redis](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/redis.html) — complete consistency review; revise only confirmed defects.
- [X] L050 [Memcached](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/memcached.html) — complete consistency review; revise only confirmed defects.
- [X] L051 [Cache-Aside Pattern](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/cache-aside-pattern.html) — complete consistency review; revise only confirmed defects.
- [X] L052 [Read-Through Cache](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/read-through-cache.html) — complete consistency review; revise only confirmed defects.
- [X] L053 [Write-Through Cache](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/write-through-cache.html) — complete consistency review; revise only confirmed defects.
- [X] L054 [Write-Behind Cache](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/write-behind-cache.html) — complete consistency review; revise only confirmed defects.
- [X] L055 [Cache Invalidation](../../topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/cache-invalidation.html) — complete consistency review; revise only confirmed defects.
- [X] L056 [TTL & Eviction Policies](../../topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/ttl-and-eviction-policies.html) — complete consistency review; revise only confirmed defects.
- [X] L057 [Cache Consistency](../../topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/cache-consistency.html) — complete consistency review; revise only confirmed defects.
- [X] L058 [Distributed Caching](../../topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/distributed-caching.html) — complete consistency review; revise only confirmed defects.
- [X] L059 [CDN Caching](../../topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/cdn-caching.html) — complete consistency review; revise only confirmed defects.
- [X] L060 [Cache Stampede](../../topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/cache-stampede.html) — complete consistency review; revise only confirmed defects.

### Distributed Systems & Scalability — 15 lessons

- [X] L061 [Horizontal vs Vertical Scaling](../../topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/horizontal-vs-vertical-scaling.html) — complete consistency review; revise only confirmed defects.
- [X] L062 [Load Balancing](../../topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/load-balancing.html) — complete consistency review; revise only confirmed defects.
- [X] L063 [Consistent Hashing](../../topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/consistent-hashing.html) — complete consistency review; revise only confirmed defects.
- [X] L064 [CAP Theorem](../../topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/cap-theorem.html) — complete consistency review; revise only confirmed defects.
- [X] L065 [Eventual Consistency](../../topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/eventual-consistency.html) — complete consistency review; revise only confirmed defects.
- [X] L066 [Strong Consistency](../../topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/strong-consistency.html) — complete consistency review; revise only confirmed defects.
- [X] L067 [Distributed Transactions](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/distributed-transactions.html) — complete consistency review; revise only confirmed defects.
- [X] L068 [Two-Phase Commit (2PC)](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/two-phase-commit.html) — complete consistency review; revise only confirmed defects.
- [X] L069 [Saga Pattern](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/saga-pattern.html) — complete consistency review; revise only confirmed defects.
- [X] L070 [Leader Election](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/leader-election.html) — complete consistency review; revise only confirmed defects.
- [X] L071 [Distributed Locking](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/distributed-locking.html) — complete consistency review; revise only confirmed defects.
- [X] L072 [Fault Tolerance](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/fault-tolerance.html) — complete consistency review; revise only confirmed defects.
- [X] L073 [Circuit Breaker Pattern](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/circuit-breaker-pattern.html) — complete consistency review; revise only confirmed defects.
- [X] L074 [Bulkhead Pattern](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/bulkhead-pattern.html) — complete consistency review; revise only confirmed defects.
- [X] L075 [Retry & Backoff Strategies](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/retry-and-backoff-strategies.html) — complete consistency review; revise only confirmed defects.

### Message Queues & Event-Driven Systems — 15 lessons

- [X] L076 [Message Queue Fundamentals](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/message-queue-fundamentals.html) — complete consistency review; revise only confirmed defects.
- [X] L077 [Apache Kafka](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/apache-kafka.html) — complete consistency review; revise only confirmed defects.
- [X] L078 [RabbitMQ](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/rabbitmq.html) — complete consistency review; revise only confirmed defects.
- [X] L079 [AWS SQS](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/aws-sqs.html) — complete consistency review; revise only confirmed defects.
- [X] L080 [Publish-Subscribe Pattern](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/publish-subscribe-pattern.html) — complete consistency review; revise only confirmed defects.
- [X] L081 [Event Streaming](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/event-streaming.html) — complete consistency review; revise only confirmed defects.
- [X] L082 [Event Sourcing](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/event-sourcing.html) — complete consistency review; revise only confirmed defects.
- [X] L083 [CQRS](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/cqrs.html) — complete consistency review; revise only confirmed defects.
- [X] L084 [Message Ordering](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/message-ordering.html) — complete consistency review; revise only confirmed defects.
- [X] L085 [At-Least-Once Delivery](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/at-least-once-delivery.html) — complete consistency review; revise only confirmed defects.
- [X] L086 [At-Most-Once Delivery](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/at-most-once-delivery.html) — complete consistency review; revise only confirmed defects.
- [X] L087 [Exactly-Once Processing](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/exactly-once-processing.html) — complete consistency review; revise only confirmed defects.
- [X] L088 [Consumer Groups](../../topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/consumer-groups.html) — complete consistency review; revise only confirmed defects.
- [X] L089 [Dead Letter Queues (DLQ)](../../topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/dead-letter-queues.html) — complete consistency review; revise only confirmed defects.
- [X] L090 [Backpressure Handling](../../topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/backpressure-handling.html) — complete consistency review; revise only confirmed defects.

### Authentication & Backend Security — 15 lessons

- [X] L091 [Authentication vs Authorization](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/authentication-vs-authorization.html) — complete consistency review; revise only confirmed defects.
- [X] L092 [Session-Based Authentication](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/session-based-authentication.html) — complete consistency review; revise only confirmed defects.
- [X] L093 [JWT Authentication](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/jwt-authentication.html) — complete consistency review; revise only confirmed defects.
- [X] L094 [Refresh Token Rotation](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/refresh-token-rotation.html) — complete consistency review; revise only confirmed defects.
- [X] L095 [OAuth 2.0](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/oauth-2-0.html) — complete consistency review; revise only confirmed defects.
- [X] L096 [OpenID Connect](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/openid-connect.html) — complete consistency review; revise only confirmed defects.
- [X] L097 [Role-Based Access Control (RBAC)](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/role-based-access-control.html) — complete consistency review; revise only confirmed defects.
- [X] L098 [Attribute-Based Access Control (ABAC)](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/attribute-based-access-control.html) — complete consistency review; revise only confirmed defects.
- [X] L099 [Password Hashing (bcrypt / Argon2)](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/password-hashing.html) — complete consistency review; revise only confirmed defects.
- [X] L100 [API Key Management](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/api-key-management.html) — complete consistency review; revise only confirmed defects.
- [X] L101 [Encryption at Rest & In Transit](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/encryption-at-rest-and-in-transit.html) — complete consistency review; revise only confirmed defects.
- [X] L102 [Secrets Management](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/secrets-management.html) — complete consistency review; revise only confirmed defects.
- [X] L103 [SQL Injection](../../topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/sql-injection.html) — complete consistency review; revise only confirmed defects.
- [X] L104 [Cross-Site Scripting (XSS)](../../topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/cross-site-scripting.html) — complete consistency review; revise only confirmed defects.
- [X] L105 [CSRF Protection](../../topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/csrf-protection.html) — complete consistency review; revise only confirmed defects.

### Performance & Reliability — 15 lessons

- [X] L106 [Database Query Optimization](../../topics/system-design/performance-reliability/database-and-data-access-efficiency/database-query-optimization.html) — complete consistency review; revise only confirmed defects.
- [X] L107 [N+1 Query Problem](../../topics/system-design/performance-reliability/database-and-data-access-efficiency/n-plus-one-query-problem.html) — complete consistency review; revise only confirmed defects.
- [X] L108 [Connection Pooling](../../topics/system-design/performance-reliability/database-and-data-access-efficiency/connection-pooling.html) — complete consistency review; revise only confirmed defects.
- [X] L109 [Asynchronous Processing](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/asynchronous-processing.html) — complete consistency review; revise only confirmed defects.
- [X] L110 [Thread Pools](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/thread-pools.html) — complete consistency review; revise only confirmed defects.
- [X] L111 [Non-Blocking I/O](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/non-blocking-io.html) — complete consistency review; revise only confirmed defects.
- [X] L112 [Memory Management](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/memory-management.html) — complete consistency review; revise only confirmed defects.
- [X] L113 [CPU Profiling](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/cpu-profiling.html) — complete consistency review; revise only confirmed defects.
- [X] L114 [Load Testing](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/load-testing.html) — complete consistency review; revise only confirmed defects.
- [X] L115 [Stress Testing](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/stress-testing.html) — complete consistency review; revise only confirmed defects.
- [X] L116 [Rate Limiting & Throttling](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/rate-limiting-and-throttling.html) — complete consistency review; revise only confirmed defects.
- [X] L117 [Fault Isolation](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/fault-isolation.html) — complete consistency review; revise only confirmed defects.
- [X] L118 [Graceful Shutdown](../../topics/system-design/performance-reliability/lifecycle-and-production-observability/graceful-shutdown.html) — complete consistency review; revise only confirmed defects.
- [X] L119 [Health Checks](../../topics/system-design/performance-reliability/lifecycle-and-production-observability/health-checks.html) — complete consistency review; revise only confirmed defects.
- [X] L120 [Performance Monitoring](../../topics/system-design/performance-reliability/lifecycle-and-production-observability/performance-monitoring.html) — complete consistency review; revise only confirmed defects.

### DevOps, Deployment & Observability — 15 lessons

- [X] L121 [CI/CD Pipelines](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/ci-cd-pipelines.html) — complete consistency review; revise only confirmed defects.
- [X] L122 [Blue-Green Deployment](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/blue-green-deployment.html) — complete consistency review; revise only confirmed defects.
- [X] L123 [Canary Deployment](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/canary-deployment.html) — complete consistency review; revise only confirmed defects.
- [X] L124 [Rolling Deployments](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/rolling-deployments.html) — complete consistency review; revise only confirmed defects.
- [X] L125 [Docker & Containerization](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/docker-and-containerization.html) — complete consistency review; revise only confirmed defects.
- [X] L126 [Kubernetes](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/kubernetes.html) — complete consistency review; revise only confirmed defects.
- [X] L127 [Container Orchestration](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/container-orchestration.html) — complete consistency review; revise only confirmed defects.
- [X] L128 [Infrastructure as Code](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/infrastructure-as-code.html) — complete consistency review; revise only confirmed defects.
- [X] L129 [Horizontal Pod Autoscaling](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/horizontal-pod-autoscaling.html) — complete consistency review; revise only confirmed defects.
- [X] L130 [Centralized Logging](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/centralized-logging.html) — complete consistency review; revise only confirmed defects.
- [X] L131 [Metrics & Monitoring](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/metrics-and-monitoring.html) — complete consistency review; revise only confirmed defects.
- [X] L132 [Distributed Tracing](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/distributed-tracing.html) — complete consistency review; revise only confirmed defects.
- [X] L133 [OpenTelemetry](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/opentelemetry.html) — complete consistency review; revise only confirmed defects.
- [X] L134 [Alerting & Incident Management](../../topics/system-design/devops-deployment-observability/incident-response-and-business-continuity/alerting-and-incident-management.html) — complete consistency review; revise only confirmed defects.
- [X] L135 [Disaster Recovery & Backup Strategies](../../topics/system-design/devops-deployment-observability/incident-response-and-business-continuity/disaster-recovery-and-backup-strategies.html) — complete consistency review; revise only confirmed defects.

## Acceptance and verification commands

- [X] All manifest-derived lessons have a substantive, specific review; no unreviewed
  topic is reported compliant. All identified defects are repaired or explicitly pending.
- [X] Every affected lesson meets all six acts, purpose signposts, coherent anchor naming,
  progressive disclosure, objective alternatives, failure analysis and complete recall.
- [X] Current foundational/scenario keys and decision meanings match the pre-edit capture;
  all current answer parts and teaching depth remain available and printable.
- [X] The 15 known generic leads and the DDD mismatch are gone. Active rationales no longer
  duplicate complete decision prose; preserved historical records are not rewritten.
- [X] Visuals remain concept-appropriate, actually change their graphics and correct values,
  support manual/keyboard/touch/reduced-motion use and have readable print states.
- [X] Required current review, browser/visual/PDF and relevant shared-contract evidence is
  complete and linked. No failed, stale or pending required gate is called passed.
- [X] Hubs, IDs, paths, saved-state contracts, constitution, anchor and frozen history remain
  intact. The final report states exactly what was checked and what evidence is unavailable.

Use the existing suitable Python environment, here represented by `LAB_PYTHON`; prepare a
local environment once only if one is unavailable. Capture before implementation edits:

```sh
LAB_PYTHON=.venv/bin/python
mkdir -p .cache/lesson-consistency
cp manifest.json .cache/lesson-consistency/manifest-before.json
"$LAB_PYTHON" tools/check_topics.py --capture-baseline .cache/lesson-consistency/before.json --report .cache/lesson-consistency/capture.json
"$LAB_PYTHON" -m tools.validate_content --report .cache/lesson-consistency/intrinsic.json
```

For the single reference lesson, inspect actual impact first. A capture-only baseline
supports change comparison; it does not establish accepted platform capabilities:

```sh
"$LAB_PYTHON" tools/check_topics.py --profile content --paths topics/system-design/backend-architecture/code-and-domain-organization/domain-driven-design.html --baseline-state .cache/lesson-consistency/before.json --impact-only --report .cache/lesson-consistency/ddd-impact.json
```

Use the ordinary focused content invocation after S04 establishes review intake; without
current input-bound reviews this command can correctly return **pending**, not acceptance:

```sh
"$LAB_PYTHON" tools/check_topics.py --profile content --paths topics/system-design/backend-architecture/code-and-domain-organization/domain-driven-design.html --baseline-state .cache/lesson-consistency/before.json --jobs 2 --report .cache/lesson-consistency/ddd-content.json
```

For ready groups, pass their actual changed paths with the same pre-edit context. For
final catalog evidence, select the required missing subjects/checks and let matching
canonical evidence be reused. Do not routinely run content then release to regenerate
outputs, use `--no-cache` as a quality badge, invoke the old rollout to bypass a missing
checkpoint, or substitute a passing status flag for actual review/graphic/print proof.
The ordinary CLI's historical review-only intake limitation is explicit in S04; a scoped
adapter result and the separate reviewed Store/Gate result must be reported as such.

## Execution budget and stop conditions

Planning target: roughly **four hours of active execution**, measured after the reference
lesson establishes actual throughput. Suggested allocation: shared setup/rubric 20 minutes,
DDD reference 20 minutes, remaining confirmed repairs 60 minutes, other-category reviews
60–75 minutes, current-evidence collection and closing review 45–75 minutes. These activities
can overlap only where inputs are independent; the numbers are a planning estimate, not a
waiver or a guaranteed completion time. Report revised estimates if new substantive defects
or missing required evidence exceed this budget.

Keep one stable set of shared files and browser concurrency at two. Research only actual
claim gaps; reuse valid primary work with its dates. Resolve copy/style/scene-fit problems
before expensive checks. If shared behavior must change, isolate that change and its broad
regression rather than mixing it into every content batch. Missing historical evidence is
not an invitation to recreate historical originals or repeat unrelated acceptance journeys.

Implementation is authorized; progress and current findings are recorded in this checklist.
Commits, pushes, merges and publication remain outside this implementation request.

## Implementation handoff

Completed 30 November 2026, 07:54 IST. See [current review, preview and evidence index](constitutional-lesson-consistency-handoff.md) for every lesson, actual visual actions and full-answer outputs. Current Gate acceptance is distinct from the unmodified archived rollout. No commit, push or deployment performed.
