# Rollout Scope Inventory

**Captured**: 2026-11-25
**Feature**: [Anchored Lesson Migration and Efficient Publishing](spec.md)

This is the specification’s membership snapshot, not an implementation checklist, a
new frozen historical baseline, or evidence that any pending lesson has passed. Planning
must produce one complete authoring item per listed lesson and one shared rollout checklist.
Capture/reconcile the actual preservation baseline during platform preparation; do not
replace frozen earlier migration inputs. New, removed or moved catalog entries require
explicit reconciliation against this snapshot.

## Source and membership

- Source: [manifest.json](../../manifest.json); only nodes whose kind is `topic` are lessons.
- Adoption declaration: [publishing.json](../../tests/content/publishing.json), `lessonStandards`.
- Reviewed snapshot: 181 nodes; 135 lessons; 46 overview hubs.
- Remaining scope: 134 lessons. Preserve the one previously accepted pilot; its declaration alone is not current validation.
- All 46 hubs are outside six-act lesson migration; genuinely affected hubs still require appropriate checks.
- Manifest bytes SHA-256: `99114903e942e037c66a9442ac58f4fc6aabb66b54580e5cde95faac28334a16`.
- Adoption-profile bytes SHA-256: `fb73f41ea5fb2b08ee728e557639da944f94f86d656f1c58fbef5426659b2d6e`.

## Category summary

| Existing category | Lessons | Remaining |
| --- | ---: | ---: |
| Backend Architecture | 15 | 15 |
| Database Design & Management | 15 | 15 |
| API Design & Communication | 15 | 15 |
| Caching Architecture | 15 | 14 |
| Distributed Systems & Scalability | 15 | 15 |
| Message Queues & Event-Driven Systems | 15 | 15 |
| Authentication & Backend Security | 15 | 15 |
| Performance & Reliability | 15 | 15 |
| DevOps, Deployment & Observability | 15 | 15 |
| **Total** | **135** | **134** |

## Preserved pilot

- **Caching Fundamentals** — `1d30f8cc-a5b4-4926-878a-544d77547108`; [topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html).
  Revalidate shared dependencies when required; reauthor only for a documented concrete defect.

## Migration lessons

Rows follow current manifest order. Category groups organize membership; the plan may
split them into smaller related batches without omitting or duplicating a lesson.

### Backend Architecture

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `a1cef6f2-5f76-4376-980d-64af99310ec8` | Distributed System Fundamentals | [topics/system-design/backend-architecture/core-system-topologies/distributed-system-fundamentals.html](../../topics/system-design/backend-architecture/core-system-topologies/distributed-system-fundamentals.html) |
| `1901acc7-9225-428a-9397-072cff3d36d0` | Monolithic Architecture | [topics/system-design/backend-architecture/core-system-topologies/monolithic-architecture.html](../../topics/system-design/backend-architecture/core-system-topologies/monolithic-architecture.html) |
| `ab88a9ad-48ea-4968-becb-b0641aa6321d` | Modular Monolith | [topics/system-design/backend-architecture/core-system-topologies/modular-monolith.html](../../topics/system-design/backend-architecture/core-system-topologies/modular-monolith.html) |
| `11d759b2-bda9-45ba-a34d-0a0326cabd56` | Service-Oriented Architecture (SOA) | [topics/system-design/backend-architecture/core-system-topologies/service-oriented-architecture.html](../../topics/system-design/backend-architecture/core-system-topologies/service-oriented-architecture.html) |
| `04eae1bf-07bc-4646-8ce4-db2871fcfada` | Microservices Architecture | [topics/system-design/backend-architecture/core-system-topologies/microservices-architecture.html](../../topics/system-design/backend-architecture/core-system-topologies/microservices-architecture.html) |
| `012a24bf-b2d7-4824-9a52-016ed4399c5e` | Layered Architecture | [topics/system-design/backend-architecture/code-and-domain-organization/layered-architecture.html](../../topics/system-design/backend-architecture/code-and-domain-organization/layered-architecture.html) |
| `d257fdd8-8532-4138-839b-7295ae2e2994` | Clean Architecture | [topics/system-design/backend-architecture/code-and-domain-organization/clean-architecture.html](../../topics/system-design/backend-architecture/code-and-domain-organization/clean-architecture.html) |
| `7db3e3c3-10aa-4709-bf33-63848952d81f` | Hexagonal Architecture | [topics/system-design/backend-architecture/code-and-domain-organization/hexagonal-architecture.html](../../topics/system-design/backend-architecture/code-and-domain-organization/hexagonal-architecture.html) |
| `a612a2d8-260a-4e97-82e7-b2851459e0c7` | Domain-Driven Design (DDD) | [topics/system-design/backend-architecture/code-and-domain-organization/domain-driven-design.html](../../topics/system-design/backend-architecture/code-and-domain-organization/domain-driven-design.html) |
| `0b36c2d3-9c94-47df-adce-d80bf6c3f720` | Event-Driven Architecture | [topics/system-design/backend-architecture/communication-and-routing/event-driven-architecture.html](../../topics/system-design/backend-architecture/communication-and-routing/event-driven-architecture.html) |
| `a5b7beee-bdbd-4987-9a41-8e16471b0a32` | API Gateway Pattern | [topics/system-design/backend-architecture/communication-and-routing/api-gateway-pattern.html](../../topics/system-design/backend-architecture/communication-and-routing/api-gateway-pattern.html) |
| `1be329da-9367-4c1c-a4c8-0eff6ec862e1` | Backend for Frontend (BFF) | [topics/system-design/backend-architecture/communication-and-routing/backend-for-frontend.html](../../topics/system-design/backend-architecture/communication-and-routing/backend-for-frontend.html) |
| `5522e024-f6dd-471e-a3e4-41d0a60a5d2f` | Service Discovery | [topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/service-discovery.html](../../topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/service-discovery.html) |
| `84458963-012b-4a80-828a-2da27d8b509d` | Service Mesh | [topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/service-mesh.html](../../topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/service-mesh.html) |
| `689dd587-de37-4e22-9412-bd42b118da79` | Multi-Tenant Architecture | [topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/multi-tenant-architecture.html](../../topics/system-design/backend-architecture/infrastructure-and-multi-tenancy/multi-tenant-architecture.html) |

### Database Design & Management

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `651ff4c7-44ee-4cec-bc4d-895730ec3cb3` | SQL vs NoSQL | [topics/system-design/database-design-management/data-modeling-and-schema-design/sql-vs-nosql.html](../../topics/system-design/database-design-management/data-modeling-and-schema-design/sql-vs-nosql.html) |
| `3c35bc85-2f09-4a65-91a5-94bda1301b68` | Relational Database Design | [topics/system-design/database-design-management/data-modeling-and-schema-design/relational-database-design.html](../../topics/system-design/database-design-management/data-modeling-and-schema-design/relational-database-design.html) |
| `eaee23bf-dd70-41e1-bc5b-4b8a1e07b62d` | Database Normalization | [topics/system-design/database-design-management/data-modeling-and-schema-design/database-normalization.html](../../topics/system-design/database-design-management/data-modeling-and-schema-design/database-normalization.html) |
| `f26e98b3-db3a-47a1-9492-460e31758354` | Database Denormalization | [topics/system-design/database-design-management/data-modeling-and-schema-design/database-denormalization.html](../../topics/system-design/database-design-management/data-modeling-and-schema-design/database-denormalization.html) |
| `f6aa87b1-65e6-48d8-81f9-52363a5eaaf3` | Indexing Strategies | [topics/system-design/database-design-management/query-performance-and-indexing/indexing-strategies.html](../../topics/system-design/database-design-management/query-performance-and-indexing/indexing-strategies.html) |
| `9a9e2e97-75ff-47e4-8f80-3fd408917cb6` | Composite Indexes | [topics/system-design/database-design-management/query-performance-and-indexing/composite-indexes.html](../../topics/system-design/database-design-management/query-performance-and-indexing/composite-indexes.html) |
| `3e0d9e12-176f-4271-8c7b-ee1b5c37d411` | Connection Pooling | [topics/system-design/database-design-management/query-performance-and-indexing/connection-pooling.html](../../topics/system-design/database-design-management/query-performance-and-indexing/connection-pooling.html) |
| `5733db2c-4b92-4f6c-9a3f-b09321227cc0` | Database Partitioning | [topics/system-design/database-design-management/scaling-and-high-availability/database-partitioning.html](../../topics/system-design/database-design-management/scaling-and-high-availability/database-partitioning.html) |
| `f94feea8-8c7e-41b3-a110-39e69714b0d4` | Sharding | [topics/system-design/database-design-management/scaling-and-high-availability/sharding.html](../../topics/system-design/database-design-management/scaling-and-high-availability/sharding.html) |
| `2d228451-de51-44a1-9b17-06942413e9f8` | Replication | [topics/system-design/database-design-management/scaling-and-high-availability/replication.html](../../topics/system-design/database-design-management/scaling-and-high-availability/replication.html) |
| `dd9a8690-fac2-458d-8e05-a5aa4ab19577` | Master-Slave Architecture | [topics/system-design/database-design-management/scaling-and-high-availability/master-slave-architecture.html](../../topics/system-design/database-design-management/scaling-and-high-availability/master-slave-architecture.html) |
| `e240299e-afaa-4545-a556-094f3e0a95d3` | ACID Properties | [topics/system-design/database-design-management/consistency-transactions-and-operations/acid-properties.html](../../topics/system-design/database-design-management/consistency-transactions-and-operations/acid-properties.html) |
| `8e929724-b8ec-4b58-81ea-af34e571d414` | CAP Theorem | [topics/system-design/database-design-management/consistency-transactions-and-operations/cap-theorem.html](../../topics/system-design/database-design-management/consistency-transactions-and-operations/cap-theorem.html) |
| `fbf4ecdd-1825-4cf8-aa36-005ffc30b159` | Database Transactions | [topics/system-design/database-design-management/consistency-transactions-and-operations/database-transactions.html](../../topics/system-design/database-design-management/consistency-transactions-and-operations/database-transactions.html) |
| `069e1478-6ed8-4647-b3a0-5c13fb5fcdfa` | Database Migration Strategies | [topics/system-design/database-design-management/consistency-transactions-and-operations/database-migration-strategies.html](../../topics/system-design/database-design-management/consistency-transactions-and-operations/database-migration-strategies.html) |

### API Design & Communication

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `227c2d53-79a4-4aad-be44-3f66ff8f4a51` | REST API Design | [topics/system-design/api-design-and-communication/api-styles-and-protocols/rest-api-design.html](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/rest-api-design.html) |
| `8000d56f-7190-4efa-a69d-8a20d46f458f` | GraphQL | [topics/system-design/api-design-and-communication/api-styles-and-protocols/graphql.html](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/graphql.html) |
| `d4401a5f-8f6f-4734-8476-396856cfd4c7` | gRPC | [topics/system-design/api-design-and-communication/api-styles-and-protocols/grpc.html](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/grpc.html) |
| `c4fb1005-27de-420c-a24f-cf090223fe1d` | SOAP | [topics/system-design/api-design-and-communication/api-styles-and-protocols/soap.html](../../topics/system-design/api-design-and-communication/api-styles-and-protocols/soap.html) |
| `5065665a-6e3d-4fdd-a1ab-16c4b410685c` | WebSockets | [topics/system-design/api-design-and-communication/real-time-and-async-communication/websockets.html](../../topics/system-design/api-design-and-communication/real-time-and-async-communication/websockets.html) |
| `a7cb0502-f4f4-4afd-9f24-369bcea1f618` | Server-Sent Events (SSE) | [topics/system-design/api-design-and-communication/real-time-and-async-communication/server-sent-events.html](../../topics/system-design/api-design-and-communication/real-time-and-async-communication/server-sent-events.html) |
| `5641f7bf-1b25-428e-a426-2589a624d0d9` | Long Polling | [topics/system-design/api-design-and-communication/real-time-and-async-communication/long-polling.html](../../topics/system-design/api-design-and-communication/real-time-and-async-communication/long-polling.html) |
| `87a2e67c-dc5f-4a8e-944f-9bad681f9699` | API Gateway | [topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/api-gateway.html](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/api-gateway.html) |
| `374a5a99-6e3b-4f03-97ec-3f6853d5c14b` | Rate Limiting | [topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/rate-limiting.html](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/rate-limiting.html) |
| `1c67ad11-919b-4fe7-980b-b82699e7b549` | Idempotency | [topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/idempotency.html](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/idempotency.html) |
| `e0906628-551b-45db-8816-a6575c1604e9` | Request Validation | [topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/request-validation.html](../../topics/system-design/api-design-and-communication/reliability-security-and-traffic-control/request-validation.html) |
| `0352ff64-d857-454c-9bbe-55c27a9dab92` | API Versioning | [topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/api-versioning.html](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/api-versioning.html) |
| `149f04a9-cdda-494f-851c-e267fc118f03` | Pagination Strategies | [topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/pagination-strategies.html](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/pagination-strategies.html) |
| `b1e035b0-a98f-4b6f-b5e3-052286dded23` | Error Handling & Status Codes | [topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/error-handling-and-status-codes.html](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/error-handling-and-status-codes.html) |
| `ca2f9d41-dd62-4b59-89b2-bb8f946fb697` | API Documentation (OpenAPI/Swagger) | [topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/api-documentation.html](../../topics/system-design/api-design-and-communication/api-lifecycle-data-and-developer-experience/api-documentation.html) |

### Caching Architecture

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `c4c3eb6a-629a-495a-a619-77856040cb9a` | Client-Side vs Server-Side Caching | [topics/system-design/caching-architecture/caching-foundations-and-technologies/client-side-vs-server-side-caching.html](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/client-side-vs-server-side-caching.html) |
| `201c66d6-03d3-43dc-97e5-feae00f82029` | In-Memory Caching | [topics/system-design/caching-architecture/caching-foundations-and-technologies/in-memory-caching.html](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/in-memory-caching.html) |
| `c47ba2d8-cfc4-456f-ad35-ac623df43ab4` | Redis | [topics/system-design/caching-architecture/caching-foundations-and-technologies/redis.html](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/redis.html) |
| `a8fba99e-22a9-4926-8e3e-7aec33d2d602` | Memcached | [topics/system-design/caching-architecture/caching-foundations-and-technologies/memcached.html](../../topics/system-design/caching-architecture/caching-foundations-and-technologies/memcached.html) |
| `6dc74c43-8a26-4102-85ad-57cd75f22882` | Cache-Aside Pattern | [topics/system-design/caching-architecture/read-and-write-caching-patterns/cache-aside-pattern.html](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/cache-aside-pattern.html) |
| `4dfb44bc-6877-45a2-9d6c-3efadfd3e83d` | Read-Through Cache | [topics/system-design/caching-architecture/read-and-write-caching-patterns/read-through-cache.html](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/read-through-cache.html) |
| `7b524700-f769-4cae-abba-35320830caa2` | Write-Through Cache | [topics/system-design/caching-architecture/read-and-write-caching-patterns/write-through-cache.html](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/write-through-cache.html) |
| `061611a4-5cb5-424c-8f12-c712e942fe36` | Write-Behind Cache | [topics/system-design/caching-architecture/read-and-write-caching-patterns/write-behind-cache.html](../../topics/system-design/caching-architecture/read-and-write-caching-patterns/write-behind-cache.html) |
| `919d1138-71dd-4c5e-a406-c42534617c8d` | Cache Invalidation | [topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/cache-invalidation.html](../../topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/cache-invalidation.html) |
| `ef286990-a311-4249-947a-7af1a4238abc` | TTL & Eviction Policies | [topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/ttl-and-eviction-policies.html](../../topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/ttl-and-eviction-policies.html) |
| `3699cb2c-4cb0-41cd-9d7e-3665d2c39b3d` | Cache Consistency | [topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/cache-consistency.html](../../topics/system-design/caching-architecture/lifecycle-eviction-and-consistency/cache-consistency.html) |
| `65e04270-0521-48e9-a9ac-163519e7ec1a` | Distributed Caching | [topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/distributed-caching.html](../../topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/distributed-caching.html) |
| `10d50ab8-3b59-4f67-ac05-f0c9d388dfca` | CDN Caching | [topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/cdn-caching.html](../../topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/cdn-caching.html) |
| `064e6c3c-d9a7-449c-ac5e-4c8afeffcf54` | Cache Stampede | [topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/cache-stampede.html](../../topics/system-design/caching-architecture/distributed-caching-and-edge-scaling/cache-stampede.html) |

### Distributed Systems & Scalability

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `7018d866-3bba-4b0d-9eda-b2f9dccee551` | Horizontal vs Vertical Scaling | [topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/horizontal-vs-vertical-scaling.html](../../topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/horizontal-vs-vertical-scaling.html) |
| `ccdbf5c1-599c-4b49-992e-1d0c0a3773fb` | Load Balancing | [topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/load-balancing.html](../../topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/load-balancing.html) |
| `7696fe07-3043-4f12-b9fb-e0fba472934d` | Consistent Hashing | [topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/consistent-hashing.html](../../topics/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/consistent-hashing.html) |
| `5e383f18-b808-4a06-a6bc-172086450a64` | CAP Theorem | [topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/cap-theorem.html](../../topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/cap-theorem.html) |
| `d3264675-ea60-4faa-822e-9113345836ae` | Eventual Consistency | [topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/eventual-consistency.html](../../topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/eventual-consistency.html) |
| `a8e8f310-fc69-46f5-84d0-3bea09b266c8` | Strong Consistency | [topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/strong-consistency.html](../../topics/system-design/distributed-systems-scalability/consistency-models-and-trade-offs/strong-consistency.html) |
| `e771361a-494b-4381-9f03-f9b768f81a5f` | Distributed Transactions | [topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/distributed-transactions.html](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/distributed-transactions.html) |
| `263bac5a-9c8e-4ae4-a620-f53d2aec914b` | Two-Phase Commit (2PC) | [topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/two-phase-commit.html](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/two-phase-commit.html) |
| `78a62b42-80f8-4480-a5e3-f3759a802e15` | Saga Pattern | [topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/saga-pattern.html](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/saga-pattern.html) |
| `c31b35c2-6b12-47eb-ba67-e941c79131dd` | Leader Election | [topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/leader-election.html](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/leader-election.html) |
| `bc144bae-d486-4b91-8331-faf24bd1e12b` | Distributed Locking | [topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/distributed-locking.html](../../topics/system-design/distributed-systems-scalability/distributed-transactions-and-coordination/distributed-locking.html) |
| `72a46518-8b6b-4359-80ff-ed946697b6ff` | Fault Tolerance | [topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/fault-tolerance.html](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/fault-tolerance.html) |
| `140db8b9-35a6-4fe6-b2b8-cd27cf62428c` | Circuit Breaker Pattern | [topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/circuit-breaker-pattern.html](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/circuit-breaker-pattern.html) |
| `0e405867-9057-4501-a031-82a7294baf04` | Bulkhead Pattern | [topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/bulkhead-pattern.html](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/bulkhead-pattern.html) |
| `0812c6c5-e954-4362-b97a-d6e818aa0237` | Retry & Backoff Strategies | [topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/retry-and-backoff-strategies.html](../../topics/system-design/distributed-systems-scalability/resilience-and-fault-tolerance-patterns/retry-and-backoff-strategies.html) |

### Message Queues & Event-Driven Systems

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `fa0ad0e8-a1ff-43f2-85e2-0542706bc220` | Message Queue Fundamentals | [topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/message-queue-fundamentals.html](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/message-queue-fundamentals.html) |
| `bec9d26a-d810-410d-8bb2-4090f3095d3e` | Apache Kafka | [topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/apache-kafka.html](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/apache-kafka.html) |
| `8ccf62a5-0515-4aa7-9019-6d1a90d0b5e9` | RabbitMQ | [topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/rabbitmq.html](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/rabbitmq.html) |
| `7161059c-e0a9-45e7-8811-b554905227ba` | AWS SQS | [topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/aws-sqs.html](../../topics/system-design/message-queues-event-driven/queue-foundations-and-brokers/aws-sqs.html) |
| `b4d6818a-21d1-45e0-b320-f033cc38d793` | Publish-Subscribe Pattern | [topics/system-design/message-queues-event-driven/messaging-and-event-patterns/publish-subscribe-pattern.html](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/publish-subscribe-pattern.html) |
| `d93cf373-8d7f-4066-a04d-02be7c79c039` | Event Streaming | [topics/system-design/message-queues-event-driven/messaging-and-event-patterns/event-streaming.html](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/event-streaming.html) |
| `a03c2009-7241-4c3b-beab-af8b7155e6cb` | Event Sourcing | [topics/system-design/message-queues-event-driven/messaging-and-event-patterns/event-sourcing.html](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/event-sourcing.html) |
| `aa059746-e25e-409e-b671-337b7c7b58a0` | CQRS | [topics/system-design/message-queues-event-driven/messaging-and-event-patterns/cqrs.html](../../topics/system-design/message-queues-event-driven/messaging-and-event-patterns/cqrs.html) |
| `9df63d61-0e6a-41e9-812d-779f46876ba0` | Message Ordering | [topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/message-ordering.html](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/message-ordering.html) |
| `b07e19c5-67dd-4128-9ead-388c633b1756` | At-Least-Once Delivery | [topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/at-least-once-delivery.html](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/at-least-once-delivery.html) |
| `a422b8b5-7b25-4493-90d3-986355f394ff` | At-Most-Once Delivery | [topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/at-most-once-delivery.html](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/at-most-once-delivery.html) |
| `9feb17c6-53b8-40b8-a2e9-3c7aac7d8a7e` | Exactly-Once Processing | [topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/exactly-once-processing.html](../../topics/system-design/message-queues-event-driven/delivery-guarantees-and-ordering/exactly-once-processing.html) |
| `f2b1bc96-5928-436a-8963-0767481f952f` | Consumer Groups | [topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/consumer-groups.html](../../topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/consumer-groups.html) |
| `628fa4bf-df33-4a5a-b519-8eb68787a6c8` | Dead Letter Queues (DLQ) | [topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/dead-letter-queues.html](../../topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/dead-letter-queues.html) |
| `e9cbfe7e-a1f9-443f-bc12-172c034825f2` | Backpressure Handling | [topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/backpressure-handling.html](../../topics/system-design/message-queues-event-driven/scaling-reliability-and-flow-control/backpressure-handling.html) |

### Authentication & Backend Security

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `d76f36d2-5f16-4ee8-b1ce-85e91c3c8290` | Authentication vs Authorization | [topics/system-design/authentication-backend-security/identity-and-token-authentication/authentication-vs-authorization.html](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/authentication-vs-authorization.html) |
| `e549d388-02ef-40ac-b5ae-be62477f52bb` | Session-Based Authentication | [topics/system-design/authentication-backend-security/identity-and-token-authentication/session-based-authentication.html](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/session-based-authentication.html) |
| `5cd89282-500f-4b6c-b55a-1e4bb3d2d12f` | JWT Authentication | [topics/system-design/authentication-backend-security/identity-and-token-authentication/jwt-authentication.html](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/jwt-authentication.html) |
| `d9cf9dbc-14b5-4040-bc94-bc5101ff1bff` | Refresh Token Rotation | [topics/system-design/authentication-backend-security/identity-and-token-authentication/refresh-token-rotation.html](../../topics/system-design/authentication-backend-security/identity-and-token-authentication/refresh-token-rotation.html) |
| `1b420c09-ea67-433f-a9ac-d98f510a9fdc` | OAuth 2.0 | [topics/system-design/authentication-backend-security/federated-identity-and-access-control/oauth-2-0.html](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/oauth-2-0.html) |
| `edf712a1-aa89-4636-89a5-1196650896f2` | OpenID Connect | [topics/system-design/authentication-backend-security/federated-identity-and-access-control/openid-connect.html](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/openid-connect.html) |
| `e6576320-0358-4d26-9a83-be3045125360` | Role-Based Access Control (RBAC) | [topics/system-design/authentication-backend-security/federated-identity-and-access-control/role-based-access-control.html](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/role-based-access-control.html) |
| `2e5da957-9623-4478-8a9c-388ac35e7d8c` | Attribute-Based Access Control (ABAC) | [topics/system-design/authentication-backend-security/federated-identity-and-access-control/attribute-based-access-control.html](../../topics/system-design/authentication-backend-security/federated-identity-and-access-control/attribute-based-access-control.html) |
| `9aebfca9-2a3e-4b50-a18f-e22e91685bb6` | Password Hashing (bcrypt / Argon2) | [topics/system-design/authentication-backend-security/cryptography-and-secrets-management/password-hashing.html](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/password-hashing.html) |
| `b9057d85-f10b-497f-9469-9f45417f3a6a` | API Key Management | [topics/system-design/authentication-backend-security/cryptography-and-secrets-management/api-key-management.html](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/api-key-management.html) |
| `cb035cf6-271e-48b6-8561-86d42b1ae621` | Encryption at Rest & In Transit | [topics/system-design/authentication-backend-security/cryptography-and-secrets-management/encryption-at-rest-and-in-transit.html](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/encryption-at-rest-and-in-transit.html) |
| `21ac5532-632d-4c85-ad75-8dd2e116b347` | Secrets Management | [topics/system-design/authentication-backend-security/cryptography-and-secrets-management/secrets-management.html](../../topics/system-design/authentication-backend-security/cryptography-and-secrets-management/secrets-management.html) |
| `e3175c62-8182-4d2f-a5f5-71d76556d102` | SQL Injection | [topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/sql-injection.html](../../topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/sql-injection.html) |
| `b4e2e63a-4696-4da7-b71d-d701aeb62924` | Cross-Site Scripting (XSS) | [topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/cross-site-scripting.html](../../topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/cross-site-scripting.html) |
| `70048dd8-c45b-454b-b17f-0554073d531e` | CSRF Protection | [topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/csrf-protection.html](../../topics/system-design/authentication-backend-security/common-web-and-api-vulnerabilities/csrf-protection.html) |

### Performance & Reliability

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `4085d706-c197-4fc6-a038-a7926f37e749` | Database Query Optimization | [topics/system-design/performance-reliability/database-and-data-access-efficiency/database-query-optimization.html](../../topics/system-design/performance-reliability/database-and-data-access-efficiency/database-query-optimization.html) |
| `614b7b22-8689-4fd6-aff8-925163133b2d` | N+1 Query Problem | [topics/system-design/performance-reliability/database-and-data-access-efficiency/n-plus-one-query-problem.html](../../topics/system-design/performance-reliability/database-and-data-access-efficiency/n-plus-one-query-problem.html) |
| `95487716-369f-4937-a500-beaffce378a8` | Connection Pooling | [topics/system-design/performance-reliability/database-and-data-access-efficiency/connection-pooling.html](../../topics/system-design/performance-reliability/database-and-data-access-efficiency/connection-pooling.html) |
| `5a5d865f-bdfd-4a7a-ab55-0fe7e73fc4ea` | Asynchronous Processing | [topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/asynchronous-processing.html](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/asynchronous-processing.html) |
| `ab52ba74-c3fa-4c2d-b7d6-bd2e0a84c143` | Thread Pools | [topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/thread-pools.html](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/thread-pools.html) |
| `c632e6a8-808a-4b73-8d01-eb74675c01c1` | Non-Blocking I/O | [topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/non-blocking-io.html](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/non-blocking-io.html) |
| `e1101fed-51d0-420f-888e-848d4affffd5` | Memory Management | [topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/memory-management.html](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/memory-management.html) |
| `139fa1f6-f123-47ae-83e5-677ec708867c` | CPU Profiling | [topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/cpu-profiling.html](../../topics/system-design/performance-reliability/concurrency-and-runtime-resource-management/cpu-profiling.html) |
| `db141fa7-63f6-4756-85a7-5ed1f5c8bc17` | Load Testing | [topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/load-testing.html](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/load-testing.html) |
| `30d3ebe2-f42f-41f4-a4fb-dfa1fe77f02b` | Stress Testing | [topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/stress-testing.html](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/stress-testing.html) |
| `517f2384-e081-44f8-9644-9d306b13d80c` | Rate Limiting & Throttling | [topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/rate-limiting-and-throttling.html](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/rate-limiting-and-throttling.html) |
| `5eddde3b-fd4a-4443-8cbe-9e8e512fe426` | Fault Isolation | [topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/fault-isolation.html](../../topics/system-design/performance-reliability/testing-traffic-shaping-and-resilience/fault-isolation.html) |
| `fb4f6ee5-00a3-4c38-9c74-1805e220912e` | Graceful Shutdown | [topics/system-design/performance-reliability/lifecycle-and-production-observability/graceful-shutdown.html](../../topics/system-design/performance-reliability/lifecycle-and-production-observability/graceful-shutdown.html) |
| `e66bf481-00b7-4273-8c00-81575ca0cf27` | Health Checks | [topics/system-design/performance-reliability/lifecycle-and-production-observability/health-checks.html](../../topics/system-design/performance-reliability/lifecycle-and-production-observability/health-checks.html) |
| `20994b9a-22ea-4b17-8b3b-ca71c6238497` | Performance Monitoring | [topics/system-design/performance-reliability/lifecycle-and-production-observability/performance-monitoring.html](../../topics/system-design/performance-reliability/lifecycle-and-production-observability/performance-monitoring.html) |

### DevOps, Deployment & Observability

| Topic ID | Lesson | Existing partial |
| --- | --- | --- |
| `f5c730b3-fe65-46d1-b191-cd7192cb61c5` | CI/CD Pipelines | [topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/ci-cd-pipelines.html](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/ci-cd-pipelines.html) |
| `33a50887-bb06-4085-814a-dde4a2b61a53` | Blue-Green Deployment | [topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/blue-green-deployment.html](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/blue-green-deployment.html) |
| `c6704130-66bf-4232-a331-1695631889dd` | Canary Deployment | [topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/canary-deployment.html](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/canary-deployment.html) |
| `d32e3029-f5ad-4d25-b091-4c40ea027263` | Rolling Deployments | [topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/rolling-deployments.html](../../topics/system-design/devops-deployment-observability/ci-cd-and-release-strategies/rolling-deployments.html) |
| `676c2386-d2c6-4cd3-bae0-6a800bd84725` | Docker & Containerization | [topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/docker-and-containerization.html](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/docker-and-containerization.html) |
| `a5bf7a71-cd5f-4c06-a3f4-3a5e0d95989d` | Kubernetes | [topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/kubernetes.html](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/kubernetes.html) |
| `c300697e-b064-4e73-b675-160cb8cc5e39` | Container Orchestration | [topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/container-orchestration.html](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/container-orchestration.html) |
| `41822f50-775b-4a8f-8130-ab816c42f7fc` | Infrastructure as Code | [topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/infrastructure-as-code.html](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/infrastructure-as-code.html) |
| `f1de0b67-a92d-4d2f-88cd-596e51cef369` | Horizontal Pod Autoscaling | [topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/horizontal-pod-autoscaling.html](../../topics/system-design/devops-deployment-observability/containers-orchestration-and-infrastructure/horizontal-pod-autoscaling.html) |
| `408c31b5-a1af-4709-9973-b785fa261bcb` | Centralized Logging | [topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/centralized-logging.html](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/centralized-logging.html) |
| `b96d23dc-db15-49b7-a1e0-773b3b72f7e9` | Metrics & Monitoring | [topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/metrics-and-monitoring.html](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/metrics-and-monitoring.html) |
| `48743329-a4b3-47ec-b769-26ca72c5d055` | Distributed Tracing | [topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/distributed-tracing.html](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/distributed-tracing.html) |
| `e1eabb1f-2f49-4678-a5e6-be63753d763e` | OpenTelemetry | [topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/opentelemetry.html](../../topics/system-design/devops-deployment-observability/observability-and-telemetry-pillars/opentelemetry.html) |
| `63fcfe67-764e-4f4f-a62c-97a566c16206` | Alerting & Incident Management | [topics/system-design/devops-deployment-observability/incident-response-and-business-continuity/alerting-and-incident-management.html](../../topics/system-design/devops-deployment-observability/incident-response-and-business-continuity/alerting-and-incident-management.html) |
| `afec6446-5ca6-43e1-8932-ca38c72a4028` | Disaster Recovery & Backup Strategies | [topics/system-design/devops-deployment-observability/incident-response-and-business-continuity/disaster-recovery-and-backup-strategies.html](../../topics/system-design/devops-deployment-observability/incident-response-and-business-continuity/disaster-recovery-and-backup-strategies.html) |
