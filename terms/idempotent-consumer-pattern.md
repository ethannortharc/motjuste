---
id: mj-4p8qsqs1
slug: idempotent-consumer-pattern
name:
  zh: 幂等消费者
  en: Idempotent Consumer
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 消息重复投递时，只处理一次的消费者设计
  en: Design message consumers so that processing the same message more than once has the same effects as processing it once.
checklist:
  - id: p1
    zh: 消费者记录已成功处理消息的标识
    en: The consumer records identifiers of messages it processed successfully
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 标识稳定，重新投递后仍不变
    en: Identifiers are stable and survive redelivery
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 处理前先查询持久化的标识存储
    en: The consumer checks a persistent store before processing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 已处理过的消息作为重复项被跳过
    en: Already-processed messages are skipped as duplicates
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: idempotence
    boundary:
      zh: 幂等性是通用性质，指操作重复执行结果不变，不限于消息消费
      en: Idempotence is the general property of repeatable operations, not limited to message consumption.
    src: ai-draft-claude-sonnet-5-5
  - term: competing-consumers-pattern
    boundary:
      zh: 竞争消费者模式是多个消费者并行处理同一通道的消息，不负责去重
      en: Competing Consumers pattern has several consumers process one channel in parallel, without deduplication.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Idempotent Consumer pattern
    lang: en
    src: azure-architecture-center
  - text: 消息去重消费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重复消息只处理一次
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消费端去重
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防重复消费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: deduplicate messages on consumer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: handle duplicate messages
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement an Idempotent Consumer: store a stable message identifier in a persistent store, check it before processing, and skip messages already processed.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现幂等消费者（Idempotent Consumer）：把稳定的消息标识存入持久化存储，处理前先检查，已处理的消息直接跳过。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:idempotent-consumer
---

### Context and problem

Distributed applications commonly exchange work through a message broker instead of using direct synchronous calls. Most brokers, including Service Bus, Event Hubs, Apache Kafka, and RabbitMQ, provide *at-least-once* delivery. This guarantee ensures that a message reaches a consumer even when failures occur, but also means that the broker can deliver the same message more than once.

### Solution

Create an idempotent consumer by having the consumer keep a record of messages it successfully processes and skip any messages it already processed, based on a stable identifier that survives redelivery. The consumer checks the persistent identifier store to determine whether it already processed that identifier, and then either processes the message or discards it as a duplicate.

### When to use

- You consume messages from a broker that provides at-least-once delivery, which is the default for most brokers.
- Reprocessing a message can produce incorrect results, such as duplicate financial transactions, duplicate resource creation, or repeated notifications.
- Multiple competing consumers process the same channel, which makes concurrent duplicate delivery more likely.

### When not to use

- The operations the consumer performs are already naturally idempotent, so reprocessing is harmless and deduplication bookkeeping adds cost without benefit.
- The workload can tolerate the effects of occasional duplicate processing, and the cost of a deduplication store outweighs the effect of a duplicate.

### Issues and considerations

- Prefer naturally idempotent operations. Some operations are inherently idempotent and don't need deduplication bookkeeping. An upsert keyed on a business identifier, a write that sets an absolute value rather than an increment, or an HTTP PUT to a resource identifier produce the same results whether they run once or many times.
- Use a messaging framework instead of configuring deduplication. Correctly implementing deduplication storage, commit, and cleanup is error-prone. Message-based frameworks provide this pattern as a built-in feature.
- Manage the lifecycle of deduplication records. Deduplication records accumulate unless you set them to expire. Retain each record at least as long as the broker can still redeliver the original message. The size of this window depends on the broker's maximum delivery attempts, its lock or visibility timeout, and the message time-to-live.
- Don't substitute broker deduplication for idempotent consumer logic. Some platforms filter duplicates at the transport layer. For example, Service Bus duplicate detection discards messages that repeat a MessageId within a configured time window, which suppresses duplicate producer send retries.
- Account for message ordering. Deduplication removes duplicates, but doesn't guarantee order. If the consumer depends on processing order, combine this pattern with an ordering mechanism such as Service Bus message sessions, or include sequence or version data so the consumer can reject stale messages.
- Instrument for observability. Emit the deduplication key and a correlation identifier in structured logs, and track a metric for detected duplicates. A rising duplicate rate can indicate producer misconfiguration, an undersized acknowledgment or lock window, or unhealthy consumers. Use distributed tracing and correlation to follow a message across services.
