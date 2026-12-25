---
id: mj-h5nxe4w7
slug: event-aggregator-pattern
name:
  zh: 事件聚合器
  en: Event Aggregator
type: code-pattern
domains:
  - engineering/patterns/messaging
definition:
  zh: 集中收集各处事件并转发给对应处理方的中间层
  en: A central object that collects events from many sources and forwards them to interested subscribers, so sources need not know them.
checklist:
  - id: p1
    zh: 事件源和处理方之间有一个集中的聚合器对象
    en: A central aggregator object sits between event sources and handlers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 来自多个事件源的事件汇集到同一处
    en: Events from multiple sources are collected in one place
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 聚合器把每个事件路由给合适的处理方
    en: The aggregator routes each event to the appropriate handlers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发布方和订阅方之间没有直接引用
    en: Publishers and subscribers do not reference each other directly
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 新增发布方或订阅方时无需改动现有组件
    en: New publishers or subscribers can be added without changing existing ones
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: mediator-pattern
    boundary:
      zh: 中介者模式协调组件间的交互逻辑，而不只是收集并转发事件
      en: Mediator pattern coordinates interaction logic between components, rather than just collecting and routing events
    src: ai-draft-claude-sonnet-5-5
  - term: observer-pattern
    boundary:
      zh: 观察者模式的观察者直接订阅某个被观察对象，中间没有集中的聚合器
      en: Observer pattern has observers subscribe directly to one subject, with no central aggregator in between
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Event Aggregator pattern
    lang: en
    src: java-design-patterns
  - text: Event Channel
    lang: en
    src: java-design-patterns
  - text: Event Central
    lang: en
    src: java-design-patterns
  - text: Message Hub
    lang: en
    src: java-design-patterns
  - text: 事件总汇
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集中分发事件的中间层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件中转站
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一事件中心
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: central event hub
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: event routing middleman
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use an Event Aggregator: a central object that collects events from multiple sources and routes them to the appropriate handlers, so publishers and subscribers never reference each other directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用事件聚合器（Event Aggregator）：用一个集中对象收集多个来源的事件并路由给相应的处理方，发布方与订阅方之间不直接相互引用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - mediator-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:event-aggregator
---

An Event Aggregator is a design pattern used for handling events in a system. It centralizes the event handling logic, making it easier to manage and maintain. The Event Aggregator design pattern aims to decouple event generation from event handling. This design pattern collects events from multiple sources and routes them to the appropriate handlers.

### When to use

- You have multiple event sources and handlers.
- You want to decouple the event generation and handling logic.
- You need a centralized event management system.

### Trade-offs

- Decoupling: By centralizing event handling, the Event Aggregator minimizes direct interaction between components, leading to a more modular and easier-to-manage system.
- Improves Flexibility and Scalability: Adding new publishers or subscribers involves less effort since the central aggregator handles all routing.
- Simplifies Component Interface: Components need to know only about the Event Aggregator, not about other components.
- Centralizes event management: Makes the system easier to maintain.
- Complexity of the Aggregator: The Event Aggregator itself can become a complex and high-maintenance component if not properly designed.
- Potential Performance Bottleneck: If not scaled properly, the central event handling mechanism can become a bottleneck in the system.

Keywords: Decoupling, Event-driven, Messaging, Publish/subscribe, Reactive
