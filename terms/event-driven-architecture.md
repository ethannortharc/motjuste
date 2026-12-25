---
id: mj-0se1dcwe
slug: event-driven-architecture
name:
  zh: 事件驱动架构
  en: Event-Driven Architecture
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/architectural
  - infrastructure/cloud-native
definition:
  zh: 各组件靠发出、接收和响应事件来协作，而不是直接互相调用的软件架构
  en: A software design where components communicate by producing, detecting and reacting to events instead of calling each other directly.
checklist:
  - id: p1
    zh: 事件生产者与消费者：组件通过发出和响应事件通信，而非直接调用
    en: 'Event producers and consumers: Components communicate by emitting and reacting to events rather than direct calls'
  - id: p2
    zh: 发布-订阅：生产者发布事件，不知道由哪些消费者处理
    en: 'Publish-subscribe: Producers publish events without knowing which consumers will process them'
  - id: p3
    zh: 异步解耦：发送方与接收方在时间上相互独立，没有阻塞式请求-响应
    en: 'Asynchronous decoupling: Sender and receiver operate independently in time; no blocking request-response'
  - id: p4
    zh: 消息队列：在生产者与消费者之间缓冲事件的中间件（SQS、RabbitMQ、Kafka）
    en: 'Message queue: Intermediary that buffers events between producers and consumers (SQS, RabbitMQ, Kafka)'
  - id: p5
    zh: 至少一次投递：多数消息系统保证送达但可能重复，消费者需要幂等
    en: 'At-least-once delivery: Most messaging systems guarantee delivery but may deliver duplicates, requiring idempotent consumers'
  - id: p6
    zh: 最终一致性：系统状态随时间趋于一致，而非每次操作后立即一致
    en: 'Eventual consistency: System state converges over time rather than being immediately consistent after each operation'
  - id: p7
    zh: 事件通知：轻量信号告知某事发生，由消费者决定是否处理
    en: 'Event notification: Lightweight event signals that something happened; consumers decide whether to act'
  - id: p8
    zh: 事件携带状态传递：事件带足数据，消费者无需回调生产者即可处理
    en: 'Event-carried state transfer: Events carry enough data for consumers to process without calling back to the producer'
confusables:
  - term: microservices-messaging-pattern
    boundary:
      zh: 微服务消息通信只讲微服务间的异步消息通信，EDA 是围绕事件组织整个系统行为的架构风格
      en: Microservices Messaging covers only asynchronous messaging between microservices, while EDA organizes whole-system behavior around events
    src: ai-draft-claude-sonnet-5-5
  - term: enterprise-integration-patterns
    boundary:
      zh: 企业集成模式是一套消息集成模式目录，而非一种架构风格
      en: Enterprise Integration Patterns is a catalog of messaging integration patterns, not an architectural style
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: EDA
    lang: en
    src: semantic-anchors
  - text: Message-Driven Architecture
    lang: en
    src: semantic-anchors
  - text: Event-Driven Architecture pattern
    lang: en
    src: java-design-patterns
  - text: Event-Driven System
    lang: en
    src: java-design-patterns
  - text: Event-Based Architecture
    lang: en
    src: java-design-patterns
  - text: 消息驱动架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发布订阅式架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 靠事件通信的系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步事件架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pub/sub architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use an Event-Driven Architecture: components publish and react to events via a broker or queue, with asynchronous decoupling, idempotent consumers for at-least-once delivery, and eventual consistency.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用事件驱动架构（Event-Driven Architecture）：组件通过消息队列或代理发布并响应事件，异步解耦，消费者需幂等以应对至少一次投递，系统保持最终一致。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-driven-design
    - hexagonal-architecture
    - clean-architecture
    - enterprise-integration-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-opus-5-6
  name.zh: cncf-glossary
upstream_key: semantic-anchors:event-driven-architecture
---

### Core concepts

- **Event producers and consumers:** Components communicate by emitting and reacting to events rather than direct calls
- **Publish-subscribe:** Producers publish events without knowing which consumers will process them
- **Asynchronous decoupling:** Sender and receiver operate independently in time; no blocking request-response
- **Message queue:** Intermediary that buffers events between producers and consumers (SQS, RabbitMQ, Kafka)
- **At-least-once delivery:** Most messaging systems guarantee delivery but may deliver duplicates, requiring idempotent consumers
- **Eventual consistency:** System state converges over time rather than being immediately consistent after each operation
- **Event notification:** Lightweight event signals that something happened; consumers decide whether to act
- **Event-carried state transfer:** Events carry enough data for consumers to process without calling back to the producer
- **Choreography vs. orchestration:** Events can trigger distributed workflows implicitly (choreography) or via a central coordinator (orchestration)

### When to use

- Systems requiring loose coupling between components
- Workloads with asynchronous processing pipelines
- Architectures that need independent scaling of producers and consumers
- Distributed systems where components must evolve independently

### Key proponents

Gregor Hohpe, Bobby Woolf ("Enterprise Integration Patterns", 2003), Martin Fowler ("What do you mean by Event-Driven?", 2017)

Keywords: eda, events, async, messaging, publish-subscribe, decoupling, eventual-consistency, feedback, emergence

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

Event-Driven Architecture (EDA) is designed to orchestrate behavior around the production, detection, consumption of, and reaction to events. This architecture enables highly decoupled, scalable, and dynamic interconnections between event producers and consumers.

### In plain words

Event-Driven Architecture is a design pattern where system behavior is dictated by the occurrence of specific events, allowing for dynamic, efficient, and decoupled responses.

### When to use

- Systems where change detection is crucial.
- Applications that require real-time features and reactive systems.
- Systems needing to efficiently handle high throughput and sporadic loads.
- When integrating with microservices to enhance agility and scalability.

### Trade-offs

- Scalability: Efficiently processes fluctuating loads with asynchronous processing.
- Flexibility and Agility: New event types and event consumers can be added with minimal impact on existing components.
- Responsiveness: Improves responsiveness by decoupling event processing and state management.
- Complexity in Tracking: Can be challenging to debug and track due to loose coupling and asynchronous behaviors.
- Dependency on Messaging Systems: Heavily relies on robust messaging infrastructures.
- Event Consistency: Requires careful design to handle event ordering and consistency.

Keywords: Asynchronous, Decoupling, Enterprise patterns, Event-driven, Messaging, Publish/subscribe, Reactive, Scalability

---

*From [Cloud Native Glossary (CNCF)](https://glossary.cncf.io/) (CC-BY-4.0)*

Event-driven architecture is a software architecture that promotes the creation, processing, and consumption of events. An event is any change to an application's state. For example, hailing a ride on a ride-sharing app represents an event. This architecture creates the structure in which events can be properly routed from their source (the app requesting a ride) to the desired receivers (the apps of available drivers nearby).

### Problem it addresses

As more data becomes real-time, finding reliable ways to ensure that events are captured and routed to the appropriate service that must process event requests gets increasingly challenging. Traditional methods of handling events often have no way to guarantee that messages are appropriately routed or were actually sent or received. As applications begin to scale, it becomes more challenging to orchestrate events.

### How it helps

Event-driven architectures establish a central hub for all events (e.g., Kafka). You then define the event producers (source) and consumers (receiver), and the central event hub guarantees the flow of events. This architecture ensures that services remain decoupled and events are properly routed from the producer to the consumer. The producer will take the incoming event, usually by HTTP protocol, then route the event information.
