---
id: mj-kx1gh1vq
slug: reactor-pattern
name:
  zh: Reactor 模式（反应器模式）
  en: Reactor pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 用少量线程把并发请求分发给对应事件处理器的模式
  en: Waits for many concurrent service requests on a few threads and dispatches each to the handler that serves it.
checklist:
  - id: p1
    zh: 用单个或少量线程处理大量并发请求
    en: Uses a single thread or a small number of threads to serve many concurrent requests
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有分发器同时等待多个来源的事件
    en: A dispatcher waits for incoming events on many sources
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个事件被分发给对应的事件处理器
    en: Each event is routed to its matching event handler
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 处理器不阻塞事件循环
    en: Handlers run without blocking the event loop
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式是对象订阅状态变化并被通知，不涉及用少量线程多路复用 I/O 事件
      en: Observer pattern notifies subscribed objects of state changes; it does not multiplex I/O events across a few threads.
    src: ai-draft-claude-sonnet-5-5
  - term: event-driven-architecture
    boundary:
      zh: 事件驱动架构是围绕事件产生与消费的系统级风格，Reactor 模式是其中处理并发请求的具体分发模式
      en: Event-Driven Architecture is a system-wide style around producing and consuming events; Reactor pattern is a specific request-dispatching pattern.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dispatcher
    lang: en
    src: java-design-patterns
  - text: Notifier
    lang: en
    src: java-design-patterns
  - text: 事件分发循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单线程处理多连接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: IO 多路复用模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件循环加处理器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: event loop dispatching to handlers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: single-thread concurrent request handling
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Reactor
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Reactor pattern: a single thread or small thread pool runs an event loop that waits on many I/O sources and dispatches each event to its registered handler. Handlers must not block the loop.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用反应器模式（Reactor）：由单个线程或少量线程运行事件循环，同时等待多个 I/O 来源，并把每个事件分发给对应的已注册处理器。处理器不得阻塞事件循环。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - command-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:reactor
---

The Reactor pattern is designed to handle concurrent service requests efficiently, using a single or limited number of threads, making it a cornerstone for asynchronous, event-driven systems.

### In plain words

The Reactor pattern efficiently handles multiple concurrent service requests by dispatching them to appropriate event handlers using a single or a limited number of threads.

### Trade-offs

- Improves application performance by efficiently handling multiple simultaneous connections.
- Reduces resource consumption by using a small number of threads to handle many I/O operations.
- Enhances scalability by allowing applications to serve many clients with minimal threads.
- Increased complexity in managing state and event handling.
- Debugging and maintaining asynchronous code can be challenging.
- Potential difficulty in ensuring thread safety and avoiding race conditions.

Keywords: Asynchronous, Event-driven, Fault tolerance, Messaging, Reactive, Scalability, Synchronization, Thread management
