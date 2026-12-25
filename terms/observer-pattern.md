---
id: mj-kwd7ffhk
slug: observer-pattern
name:
  zh: 观察者模式
  en: Observer pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
  - engineering/patterns/messaging
definition:
  zh: 一个对象状态变化时自动通知所有依赖它的对象
  en: Defines a one-to-many dependency so that when one object changes state, all its dependents are told automatically.
checklist:
  - id: p1
    zh: 一个主题对应多个依赖它的观察者
    en: One subject has many dependent observers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 主题状态变化时自动通知观察者
    en: Observers are notified automatically when the subject's state changes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 主题不预设观察者是谁，保持松耦合
    en: Subject does not assume who the observers are, keeping coupling loose
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 观察者可在运行时增删
    en: Observers can be added or removed at runtime
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: mediator-pattern
    boundary:
      zh: 中介者模式由中介者集中协调对象间的通信，而非主题向观察者单向广播
      en: Mediator pattern centralizes communication among objects through a coordinator, rather than a subject broadcasting to observers
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式是可互换的算法族，不涉及状态变化通知
      en: Strategy pattern is a family of interchangeable algorithms and involves no change notification.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dependents
    lang: en
    src: java-design-patterns
  - text: 订阅通知模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态变了自动通知
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发布订阅那种
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 监听者模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: notify dependents on change
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: subscribe to state changes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Observer Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: Publish-Subscribe
    lang: en
    src: semantic-anchors
  - text: Event-Listener
    lang: en
    src: semantic-anchors
  - text: Publish-Subscribe pattern
    lang: en
    src: java-design-patterns
  - text: 发布订阅模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件监听模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: event listener pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: notify subscribers on change
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pub/sub
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Observer
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Observer pattern: a subject keeps a list of observers and notifies them automatically when its state changes, without knowing their concrete types, so observers can be added or removed freely.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用观察者模式（Observer）：主题维护观察者列表，状态变化时自动通知它们，且不依赖观察者的具体类型，观察者可随时增删。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Apply the GoF Observer pattern: a subject keeps a list of observers who can subscribe and unsubscribe, and automatically notifies all of them on state change without knowing their concrete types.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 GoF 观察者模式（Observer Pattern）：被观察者维护观察者列表，支持订阅与取消订阅，状态变化时自动通知所有观察者，且不依赖其具体类型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - mediator-pattern
    - singleton-pattern
    - gof-design-patterns
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:observer
merged_from:
  - mj-z3dfdzxz
---

The Observer pattern defines a one-to-many relationship between objects, ensuring that when one object updates its state, all dependent observers are notified and updated automatically, enhancing system responsiveness and modularity.

### In plain words

Objects register with a subject, and the subject tells them whenever its state changes.

### When to use

- When an abstraction has two aspects, one dependent on the other. Encapsulating these aspects in separate objects lets you vary and reuse them independently.
- When a change to one object requires changing others, and you don't know how many objects need to be changed.
- When an object should be able to notify other objects without making assumptions about who these objects are. In other words, you don't want these objects tightly coupled.

### Trade-offs

- This pattern promotes loose coupling, allowing the subject and its observers to interact without tight dependencies, facilitating easier maintenance and scalability.
- Allows dynamic subscription and unsubscription of observers.
- Can lead to memory leaks if observers are not properly deregistered.
- The order of notification is not specified, leading to potential unexpected behavior.
- Potential for performance issues with a large number of observers.

Keywords: Decoupling, Event-driven, Gang of Four, Publish/subscribe

### More key points

- A subject maintains a list of observers
- Observers can subscribe and unsubscribe at runtime
- The subject notifies all observers automatically when its state changes
- The subject does not know the concrete types of its observers
