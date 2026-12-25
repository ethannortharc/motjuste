---
id: mj-a84a1ztt
slug: polling-pub-sub-pattern
name:
  zh: 轮询发布订阅（Polling Pub/Sub）
  en: Polling Pub/Sub
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 一个服务定时轮询数据源，把变化发到消息队列供其他服务消费
  en: The Polling Publisher-Subscriber pattern decouples data producers from consumers by enabling asynchronous, message-driven communication.
checklist:
  - id: p1
    zh: 发布方服务定期轮询数据源以获取更新
    en: A publisher service polls a data source at regular intervals for updates
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 发布方把变化作为消息发送到 Kafka 等消息代理
    en: The publisher sends the changes as messages to a broker such as Kafka
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一个或多个订阅方服务从代理异步消费消息
    en: One or more subscriber services consume the messages from the broker asynchronously
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 生产者和消费者解耦，彼此不直接交互
    en: Producers and consumers are decoupled and know nothing of each other directly
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 用于数据源无法实时推送的场景
    en: Used when the source cannot push updates in real time
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: publisher-subscriber-pattern
    boundary:
      zh: 发布订阅模式是通过中介向多个消费者异步广播事件，不要求发布方靠轮询数据源获取变化
      en: Publisher-Subscriber broadcasts events through an intermediary and does not require the publisher to poll a data source
    src: ai-draft-claude-sonnet-5-5
  - term: observer-pattern
    boundary:
      zh: 观察者模式是对象之间直接的一对多通知，没有消息代理，也不涉及轮询
      en: Observer pattern is direct one-to-many notification between objects, with no broker and no polling
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Polling Pub/Sub pattern
    lang: en
    src: java-design-patterns
  - text: Asynchronous Pub/Sub Pattern
    lang: en
    src: java-design-patterns
  - text: Message Queue-Based Polling System
    lang: en
    src: java-design-patterns
  - text: 定时查询再发消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 轮询后推到Kafka
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拉取变化再发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 轮询加消息队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: poll then publish to Kafka
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: polling publisher
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Polling Pub/Sub pattern: one service polls the data source on a schedule and publishes changes as messages to a broker such as Kafka, and one or more subscriber services consume them asynchronously.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用轮询发布订阅（Polling Pub/Sub）模式：一个服务定时轮询数据源，把变化作为消息发布到 Kafka 等消息代理，由一个或多个订阅服务异步消费。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - mediator-pattern
    - event-queue-pattern
tasks:
  - id: code-pattern/legacy-stock
    prompt: 'A legacy inventory database cannot send notifications. The search, pricing and warehouse services all need to know when stock changes. Write the design and the core Go code. Approach: {{term}}.'
    output: outline
    zh: 一个旧库存数据库发不出通知，搜索、定价、仓库三个服务都要知道库存变化，写出设计和核心 Go 代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:polling-publisher
---

The Polling Publisher-Subscriber pattern decouples data producers from consumers by enabling asynchronous, message-driven communication. A service polls a data source and publishes messages to a message broker (e.g., Kafka), which are then consumed by one or more subscriber services.

### In plain words

One service regularly checks for updates (polls) and sends messages to Kafka. Another service listens to Kafka and processes the messages asynchronously.

### When to use

- Real-time push from the producer is not possible.
- Loose coupling between producers and consumers is desired.
- You need asynchronous, scalable event processing.
- You are building an event-driven microservices architecture.

### Trade-offs

- Loose coupling between services
- Asynchronous and scalable architecture
- Fault-tolerant with message persistence in Kafka
- Easy to extend with new consumers or publishers
- Polling introduces latency between data generation and consumption
- Requires managing and configuring Kafka (or other brokers)
- Slightly more complex deployment and infrastructure setup

Keywords: Kafka, Microservices, Asynchronous messaging, Decoupling
