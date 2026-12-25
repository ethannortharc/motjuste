---
id: mj-nzpa7bzd
slug: half-sync-half-async-pattern
name:
  zh: 半同步/半异步（Half-Sync/Half-Async）
  en: Half-Sync/Half-Async
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 把异步事件处理和同步阻塞处理分成两层并用队列衔接
  en: Separates asynchronous event handling from synchronous blocking processing into two layers, connected through a queue.
checklist:
  - id: p1
    zh: 有一个异步层，处理事件时不阻塞
    en: An asynchronous layer handles events without blocking
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有独立的同步层，以有序、阻塞方式处理任务
    en: A separate synchronous layer processes tasks in an orderly, blocking style
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 两层相互解耦，通过队列通信
    en: The two layers are decoupled and communicate through a queue
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 同步任务可用多线程运行以利用多核
    en: Synchronous work can run on multiple threads to use multicore hardware
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: reactor-pattern
    boundary:
      zh: Reactor 模式在单个事件循环里多路分发事件并同步调用处理器，不分出阻塞的同步任务层
      en: Reactor pattern demultiplexes events and dispatches handlers in one event loop, without a separate blocking synchronous layer.
    src: ai-draft-claude-sonnet-5-5
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者模式只描述通过队列生产与消费数据，不要求异步/同步两层的划分
      en: Producer-Consumer only describes producing and consuming through a queue, with no async/sync layer split.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Half-Sync/Half-Async pattern
    lang: en
    src: java-design-patterns
  - text: Async-Sync Bridge
    lang: en
    src: java-design-patterns
  - text: Half-Synchronous/Half-Asynchronous
    lang: en
    src: java-design-patterns
  - text: 异步同步分层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步收事件同步处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件异步处理线程同步
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 同步异步桥接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: async layer plus sync worker layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: decouple async events from blocking processing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Half-Sync/Half-Async pattern: an asynchronous layer receives events without blocking and hands them through a queue to a separate synchronous layer that processes them in blocking, sequential style.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用半同步/半异步模式（Half-Sync/Half-Async）：异步层非阻塞地接收事件，并通过队列交给独立的同步层，以阻塞、顺序的方式处理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - leader-followers-pattern
    - producer-consumer-pattern
    - reactor-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:half-sync-half-async
---

The Half-Sync/Half-Async pattern aims to decouple asynchronous and synchronous processing in concurrent systems, enhancing efficiency and performance. This pattern is particularly useful for managing complex concurrent operations in software systems.

### In plain words

The Half-Sync/Half-Async pattern separates operations into asynchronous tasks that handle events without waiting, and synchronous tasks that process these events in an orderly and blocking manner.

### When to use

- High performance and efficient concurrency are crucial, such as in operating systems and network servers managing concurrent connections.
- The system needs to effectively utilize multicore architectures to balance tasks between asynchronous and synchronous processing.
- Decoupling of asynchronous tasks from synchronous processing is necessary to simplify the design and implementation.

### Trade-offs

- This pattern improves system responsiveness and throughput by isolating blocking operations from non-blocking ones.
- Simplifies programming model by isolating asynchronous and synchronous processing layers.
- Adds complexity in managing two different processing modes.
- Requires careful design to avoid bottlenecks between the synchronous and asynchronous parts.

Keywords: Asynchronous, Decoupling, Synchronization, Thread management
