---
id: mj-p0fgg7z2
slug: transactional-outbox-pattern
name:
  zh: 事务发件箱（Transactional Outbox）
  en: Transactional Outbox
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 业务数据和待发消息同事务入库，再异步发出
  en: Saves outgoing messages in the same database transaction as the business data, then publishes them reliably afterwards.
checklist:
  - id: p1
    zh: 业务数据与发件箱事件在同一个数据库事务中写入
    en: Business data and an outbox event are written in the same database transaction
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 独立的后台进程读取待发事件并发布到消息代理
    en: A separate background process reads pending outbox events and publishes them to the broker
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不使用分布式事务，也不直接对数据库和代理双写
    en: No distributed transaction (XA/2PC) and no direct dual-write to database and broker
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发布后标记或删除事件；可能重复投递，消费方需容忍重复
    en: Events are marked or removed after publishing, so delivery may repeat and consumers should tolerate duplicates
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: polling-pub-sub-pattern
    boundary:
      zh: 轮询发布订阅指通过轮询解耦生产者与消费者，Outbox 则强调与业务数据同事务写入事件
      en: Polling Pub/Sub decouples producers and consumers via polling; Outbox stresses writing events in the same transaction as business data.
    src: ai-draft-claude-sonnet-5-5
  - term: saga-pattern
    boundary:
      zh: Saga 模式协调跨服务的多步事务及补偿，Outbox 只保证单个服务可靠发布事件
      en: Saga pattern coordinates multi-step cross-service transactions with compensation; Outbox only ensures one service publishes events reliably.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Transactional Outbox pattern
    lang: en
    src: java-design-patterns
  - text: Outbox Pattern
    lang: en
    src: java-design-patterns
  - text: Application Event Outbox
    lang: en
    src: java-design-patterns
  - text: Transactional Event Outbox
    lang: en
    src: java-design-patterns
  - text: 本地消息表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发件箱模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先入库再异步发消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事务消息表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: outbox table for events
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: avoid dual writes to database and broker
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Transactional Outbox pattern: write the business entity and an outbox event in one database transaction, then let a background publisher relay pending events to the broker. Avoid dual writes and make consumers idempotent.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用事务发件箱模式（Transactional Outbox）：在同一个数据库事务里写入业务实体和发件箱事件，再由后台发布器把待发事件转发到消息代理。避免双写，并让消费方幂等。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - polling-pub-sub-pattern
    - saga-pattern
    - microservices-idempotent-consumer-pattern
    - event-driven-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:transactional-outbox
---

The Transactional Outbox pattern reliably publishes events in microservices architectures without requiring distributed transactions (XA/2PC). By persisting business data and event notifications in the same database transaction, it guarantees that message publishing always stays consistent with database changes.

### In plain words

Instead of updating the database and publishing a message directly to a message broker in two separate network calls, a service writes both the business entity and an outbox event into the database within a single database transaction. A separate background process periodically reads pending outbox events and publishes them to the message broker.

### When to use

- You need to update a database and publish messages to an event broker without data loss or inconsistent dual-writes.
- Distributed transactions (XA 2-phase commit) are not supported, perform poorly, or add unwanted complexity.
- You are building event-driven microservices requiring at-least-once event delivery guarantees.

### Trade-offs

- No Dual-Write Inconsistency: Prevents lost messages or phantom events caused by network/broker outages.
- At-Least-Once Delivery: Guarantees event delivery to message consumers.
- No Distributed Transactions: Avoids expensive and fragile XA/2PC transactions across services.
- Near Real-time Latency: Polling intervals add slight delay before events are dispatched.
- Duplicate Message Handling: Consumers must implement idempotent processing to handle potential message redeliveries.
- Outbox Table Cleanup: Outbox entries must be periodically archived or purged to prevent uncontrolled table growth.

Keywords: Microservices, Event-Driven, Messaging, Persistence
