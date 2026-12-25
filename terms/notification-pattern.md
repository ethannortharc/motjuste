---
id: mj-1sma0ed7
slug: notification-pattern
name:
  zh: 通知模式
  en: Notification pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 对象订阅事件，事件发生时异步收到更新
  en: Lets objects subscribe to particular events and be told asynchronously when those events occur.
checklist:
  - id: p1
    zh: 对象可以订阅特定事件
    en: Objects can subscribe to specific events
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通知方维护感兴趣的观察者列表，不了解其细节
    en: The notifier keeps a list of interested observers without knowing their specifics
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 事件发生时订阅者异步收到更新
    en: Subscribers receive updates asynchronously when events occur
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 生产者与消费者解耦
    en: Producer and consumer are decoupled
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式是经典的一对多依赖，主体状态变化时直接通知观察者，不强调异步
      en: Observer pattern is the classic one-to-many dependency where subject state changes notify observers, without stressing asynchrony.
    src: ai-draft-claude-sonnet-5-5
  - term: mediator-pattern
    boundary:
      zh: 中介者模式由中介者集中协调对象间的交互，而非事件订阅
      en: Mediator pattern centralizes object interaction through an intermediary rather than event subscriptions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 事件订阅通知
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件监听那种模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发布事件通知订阅者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 监听器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: subscribe to events and get notified
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: event listener pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Notification
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Notification pattern: let objects subscribe to specific events and receive updates asynchronously when they occur. The notifier keeps a subscriber list and knows nothing about their specifics.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用通知模式（Notification）：让对象订阅特定事件，事件发生时异步收到更新。通知方只维护订阅者列表，不了解订阅者的具体细节。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - mediator-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:notification
---

The Notification design pattern aims to facilitate asynchronous communication between different parts of a system by allowing objects to subscribe to specific events and receive updates asynchronously when those events occur.

### In plain words

The Notification design pattern enables an object to automatically notify a list of interested observers about changes or events without knowing the specifics of the subscribers.

### When to use

- When a change to one object requires changing others, and you don’t know how many objects need to be changed.
- When an abstraction has two aspects, one dependent on the other. Encapsulating these aspects in separate objects lets you vary and reuse them independently.
- When a system component must be notified of events without making assumptions about the system’s other components.

### Trade-offs

- Reduces coupling between the producer and consumer of events.
- Enhances flexibility and reusability of components.
- Allows for dynamic subscription and unsubscription to events.
- Can lead to a complex system if not managed well, due to the dynamic nature of subscriptions.
- Debugging can be challenging due to the asynchronous and decoupled nature of events.
