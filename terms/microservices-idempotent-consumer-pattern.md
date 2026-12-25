---
id: mj-7ezh0mw4
slug: microservices-idempotent-consumer-pattern
name:
  zh: 微服务幂等消费者
  en: Microservices Idempotent Consumer
type: code-pattern
domains:
  - engineering/patterns/messaging
definition:
  zh: 同一条消息被处理多次，结果也和处理一次相同
  en: Ensure that consuming the same message multiple times does not cause unintended side effects in a microservices-based architecture.
checklist:
  - id: p1
    zh: 消费者可能多次收到同一条消息
    en: The consumer may receive the same message more than once
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 重复处理消息的结果与处理一次相同
    en: Processing a message repeatedly yields the same outcome as processing it once
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 重复消息不会产生意外副作用
    en: Duplicates do not cause unintended side effects
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 重试对消费者是安全的
    en: Retries are safe for the consumer
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: idempotent-consumer-pattern
    boundary:
      zh: 通用的幂等消费者模式，不限于微服务场景
      en: The general Idempotent Consumer pattern, not limited to the microservices context
    src: ai-draft-claude-sonnet-5-5
  - term: idempotence
    boundary:
      zh: 幂等性是一般性质，指操作重复执行结果不变，而非针对消息消费者的模式
      en: Idempotence is the general property of an operation, not a pattern specific to message consumers
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices Idempotent Consumer pattern
    lang: en
    src: java-design-patterns
  - text: Idempotent Subscriber
    lang: en
    src: java-design-patterns
  - text: Repeatable Message Consumer
    lang: en
    src: java-design-patterns
  - text: Safe Consumer
    lang: en
    src: java-design-patterns
  - text: 消息防重复处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重复消息也安全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息去重消费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可重复消费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: safe duplicate message handling
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: process message once effect
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dedupe message consumer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Make the message consumer idempotent: processing the same message multiple times must produce the same outcome as processing it once, with no unintended side effects, so retries and duplicates are safe.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 让消息消费者具备幂等性（Idempotent Consumer）：同一条消息处理多次的结果必须与处理一次相同，不产生意外副作用，使重试和重复投递都安全。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:microservices-idempotent-consumer
---

Ensure that consuming the same message multiple times does not cause unintended side effects in a microservices-based architecture.

### In plain words

The Idempotent Consumer pattern prevents duplicate messages from causing unintended side effects by ensuring that processing the same message multiple times results in the same outcome. This makes message processing safe in distributed systems where duplicates may occur.

### When to use

- When messages can arrive more than once due to network glitches or retries
- When microservices must guarantee consistent state changes regardless of duplicates
- When fault-tolerant event-driven communication is critical to system reliability
- When a message broker promises delivery at least once, not exactly once

### Trade-offs

- Prevents duplicate side effects
- Increases reliability under repeated or delayed messages
- Simplifies error handling and retry logic
- Requires careful design to track processed messages
- Can add overhead for maintaining idempotency tokens or state
- May require additional storage or database transactions

Keywords: Asynchronous, Decoupling, Event-driven, Messaging, Microservices, Resilience, Retry
