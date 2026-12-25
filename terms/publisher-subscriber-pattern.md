---
id: mj-1q29dg1b
slug: publisher-subscriber-pattern
name:
  zh: 发布-订阅模式
  en: Publisher-Subscriber
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 发送方通过中间层异步广播事件，订阅者各自接收
  en: Broadcast events asynchronously to multiple interested consumers through an intermediary, without coupling the senders to the receivers.
checklist:
  - id: p1
    zh: 发送方与接收方不直接通信，只通过中间层交互
    en: Senders (publishers) and receivers (subscribers) never communicate directly; they interact only through an intermediary
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 消息异步传递，发布方不等待消费方
    en: Messaging is asynchronous, so publishers do not wait for consumers
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一个事件可投递给多个订阅者
    en: One published event can be delivered to many subscribers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 订阅者可增减，无需修改发布方
    en: Subscribers register interest and can be added or removed without changing the publisher
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 发布方不知道消费方的身份和地址
    en: Publishers do not know the identity or endpoint of consumers
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式中被观察对象直接持有并通知观察者，通常同步且无中间层
      en: Observer pattern has the subject hold and notify its observers directly, usually synchronously and without an intermediary
    src: ai-draft-claude-sonnet-5-5
  - term: polling-pub-sub-pattern
    boundary:
      zh: 轮询式发布订阅由消费者主动定期拉取，而不是由中间层推送
      en: Polling Pub/Sub has consumers periodically pull data rather than having the intermediary push events
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Publisher-Subscriber pattern
    lang: en
    src: azure-architecture-center
  - text: 发布订阅
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息广播模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Pub/Sub
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 通过消息中间件广播事件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: event broadcast through a message broker
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: publish subscribe messaging
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Publisher-Subscriber pattern: publishers send events asynchronously to an intermediary (message broker or topic), which delivers them to all interested subscribers. Publishers must not know subscriber identities, and subscribers can be added or removed without changing publishers.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用发布-订阅模式（Publisher-Subscriber）：发布方把事件异步发送给中间层（消息代理或主题），由中间层投递给所有感兴趣的订阅者。发布方不得知道订阅者是谁，增减订阅者无需修改发布方。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:publisher-subscriber
---

### Context and problem

Cloud-based and distributed applications often include system components that send information to other components as events occur. When a sender communicates directly with its consumers, it must know the identity and endpoint of every consumer, deliver messages to each consumer, and manage failures individually. Adding or removing a consumer requires changes to the sender, which limits how independently teams can develop and deploy components.

### Solution

Introduce an asynchronous messaging subsystem that includes the following components:

- An input messaging channel for the sender, also called the publisher, which packs events into messages of a known format.
- One output messaging channel for each consumer, also called a subscriber.
- A mechanism, usually a message broker or an event bus, that copies each message from the input channel to the output channels of all subscribers interested in it.

### When to use

- An application needs to broadcast information to a significant number of consumers.
- An application needs to communicate with independently developed applications or services. They might use different platforms, programming languages, or communication protocols.
- An application can send information to consumers without requiring real-time responses from them.
- The systems being integrated are designed to support an eventual consistency model for their data.
- An application needs to communicate information to multiple consumers that have different availability requirements or uptime schedules than the sender.

### When not to use

- An application has only a few consumers that need significantly different information from the producing application. The overhead of a broker adds complexity without any scaling benefit. Direct communication or separate queues might be more suitable.
- An application requires near real-time interaction with consumers. The pub/sub model introduces latency through the broker. Use a request-reply pattern when the publisher requires a synchronous response.
- Consumers must process messages in a specific, guaranteed order. Pub/sub systems generally don't guarantee ordering across subscribers, and maintaining order adds significant constraints to the broker and consumer design.
- The operation requires a single atomic transaction across the publisher and its consumers. Pub/sub messaging is inherently asynchronous and eventually consistent. If you need transactional guarantees, consider a direct database transaction or the Saga pattern for coordinating distributed transactions.

### Issues and considerations

- Existing technologies: Use messaging products and services that support a publish-subscribe model instead of building your own. In Azure, consider the following services:
  - Azure Service Bus for messaging that requires transactions, ordering, sessions, or dead-letter queues.
  - Azure Event Grid for event‑based, push‑delivered notifications, especially when Azure resources change state and need to notify subscribed components.
  - Azure Event Hubs for high-throughput event streaming scenarios like telemetry ingestion and log aggregation. Event Hubs uses a log-based streaming model rather than traditional pub/sub messaging, but it supports multiple consumer groups that read the same stream independently.
- Subscription handling: The messaging infrastructure must provide mechanisms that consumers use to subscribe to or unsubscribe from available channels.
- Security: Authenticate and authorize both publishers and subscribers on a per-topic basis. Unauthorized publishers that inject messages can damage a system as much as unauthorized subscribers that read them. Encrypt messages in transit, and if content is sensitive, encrypt them at rest in the broker to prevent eavesdropping.
