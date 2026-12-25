---
id: mj-w1cpgnv9
slug: data-bus-pattern
name:
  zh: 数据总线模式
  en: Data Bus pattern
type: code-pattern
domains:
  - engineering/patterns/messaging
definition:
  zh: 组件通过中央通道按消息类型收发数据的模式
  en: Lets components exchange messages through one shared channel without knowing each other, typically by subscribing to message types.
checklist:
  - id: p1
    zh: 有一个中央总线作为共享通信通道
    en: A central bus acts as the shared communication channel
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 组件向总线发布消息或事件，而不是互相直接调用
    en: Components publish messages or events to the bus instead of calling each other
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 组件订阅自己关心的消息类型
    en: Components subscribe to the message types they care about
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发布者和订阅者之间没有直接依赖
    en: Publishers and subscribers have no direct dependencies on each other
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: mediator-pattern
    boundary:
      zh: 中介者模式由中介者对象协调特定一组对象的交互，而不是按消息类型广播
      en: Mediator pattern has a coordinating object control interactions among a specific group of objects, rather than routing by message type
    src: ai-draft-claude-sonnet-5-5
  - term: observer-pattern
    boundary:
      zh: 观察者模式中观察者直接向被观察对象注册，两者之间没有中央总线
      en: In Observer pattern, observers register directly with the subject, with no central bus in between
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Event Bus
    lang: en
    src: java-design-patterns
  - text: Message Bus
    lang: en
    src: java-design-patterns
  - text: 事件总线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息总线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 组件通信中转站
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全局消息通道
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: central message channel
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Data Bus
    lang: en
    src: java-design-patterns
  - text: 数据总线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Data Bus: components publish messages to a central bus and subscribe by message type, never calling each other directly. Publishers and subscribers must stay decoupled.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用数据总线（Data Bus）：组件把消息发布到中央总线，并按消息类型订阅，彼此不直接调用。发布者和订阅者必须保持解耦。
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
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:data-bus
---

The Data Bus design pattern aims to provide a centralized communication channel through which various components of a system can exchange data without being directly connected, thus promoting loose coupling and enhancing scalability and maintainability.

### In plain words

Data Bus is a design pattern that connects components of an application for communication based on the type of message or event being transferred. This pattern promotes decoupling, making it easier to scale and maintain the system by allowing components to communicate without direct dependencies.

### When to use

- When multiple components need to share data or events but direct coupling is undesirable.
- In complex, event-driven systems where the flow of information varies dynamically.
- In distributed systems where components might be deployed across different environments.
- In microservices architectures for inter-service communication.

### Trade-offs

- Loose Coupling: Components can interact without having direct dependencies on each other.
- Flexibility: New subscribers or publishers can be added without impacting existing components.
- Scalability: The pattern supports scaling components independently.
- Reusability: The bus and components can be reused across different systems.
- Complexity: Introducing a data bus can add complexity to the system architecture.
- Performance Overhead: The additional layer of communication may introduce latency.
- Debugging Difficulty: Tracing data flow through the bus can be challenging, especially in systems with many events.

Keywords: Decoupling, Event-driven, Messaging, Publish/subscribe, Scalability
