---
id: mj-v75fk6t0
slug: poison-pill-pattern
name:
  zh: 毒丸模式（Poison Pill）
  en: Poison Pill pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 用一条特殊消息通知消费者停止的关闭方式
  en: A way to shut down a producer-consumer system gracefully by sending a special message that tells consumers no more work is coming.
checklist:
  - id: p1
    zh: 用一条特殊的已知消息标记消息流结束
    en: A special, known message marks the end of the message stream
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 生产者通过同一个消息队列发送它
    en: The producer sends it through the same message queue
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 消费者检查每条消息，遇到该消息就终止
    en: Consumers check each message for the pill and terminate when they see it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 消费者在关闭前先处理完剩余消息
    en: Pending messages are processed before consumers shut down
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者模式是生产与消费的整体结构，毒丸只是其中用于关闭的手段
      en: Producer-Consumer is the overall structure; the poison pill is just one way to shut it down.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Shutdown Signal
    lang: en
    src: java-design-patterns
  - text: 毒药消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 停止信号消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 结束标记消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 优雅关闭消费者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: shutdown message for queue consumers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: end-of-stream marker
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Poison Pill
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Poison Pill pattern: the producer puts a special end-of-stream message on the queue, and each consumer finishes pending messages, then terminates when it sees that message.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用毒丸模式（Poison Pill）：生产者向队列发送一条特殊的结束消息，消费者处理完剩余消息后，遇到该消息即终止。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - producer-consumer-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:poison-pill
---

The Poison Pill design pattern is used to gracefully shut down a service or a producer-consumer system by sending a special message (the "poison pill") to the message queue, which indicates that no more messages will be sent, allowing the consumers to terminate.

### In plain words

Poison Pill is a known message structure that ends the message exchange.

### When to use

- Systems require robust fault tolerance and seamless consumer shutdown in multithreaded environments.
- In producer-consumer scenarios where consumers need to be informed about the end of message processing.
- To ensure that consumers can finish processing remaining messages before shutting down.

### Trade-offs

- Simplifies the shutdown process of consumers.
- Ensures that all pending tasks are completed before termination.
- Decouples the shutdown logic from the main processing logic.
- Requires consumers to check for the poison pill, adding some overhead.
- If not managed properly, could lead to consumers not recognizing the poison pill, causing indefinite blocking.

Keywords: Decoupling, Fault tolerance, Messaging, Thread management
