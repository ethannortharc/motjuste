---
id: mj-6sxzr91r
slug: producer-consumer-pattern
name:
  zh: 生产者-消费者模式
  en: Producer-Consumer
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 生产方放数据、消费方取数据，两边通过缓冲区解耦
  en: Decouples the parts that create data from those that process it, linking them through a shared buffer so both run concurrently.
checklist:
  - id: p1
    zh: 一个或多个生产者生成数据并放入共享的缓冲区或队列
    en: One or more producers generate data and put it into a shared buffer or queue
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 一个或多个消费者从缓冲区取出数据并处理
    en: One or more consumers take data from the buffer and process it
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 生产者和消费者之间不直接相互调用
    en: Producers and consumers do not call each other directly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 对共享缓冲区的访问是同步的
    en: Access to the shared buffer is synchronized
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 生产者和消费者可以按不同速度运行
    en: Producers and consumers can run at different rates
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: competing-consumers-pattern
    boundary:
      zh: 竞争消费者模式强调多个消费者从同一通道竞争处理消息，侧重消费端并行
      en: Competing Consumers pattern focuses on multiple consumers competing to process messages from one channel.
    src: ai-draft-claude-sonnet-5-5
  - term: observer-pattern
    boundary:
      zh: 观察者模式是状态变化时通知所有订阅者，而不是经缓冲区传递数据
      en: Observer pattern notifies all subscribers of a state change rather than passing data through a buffer.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Producer-Consumer pattern
    lang: en
    src: java-design-patterns
  - text: Bounded Buffer
    lang: en
    src: java-design-patterns
  - text: Consumer-Producer
    lang: en
    src: java-design-patterns
  - text: 队列两端生产和处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 生产消费模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 缓冲队列模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一边放一边取
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: producer consumer queue
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: shared buffer between threads
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Producer-Consumer pattern: producers put items into a shared, synchronized queue or buffer, and consumers take and process them concurrently, with no direct calls between the two sides.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用生产者-消费者模式（Producer-Consumer）：生产者把数据放入共享的同步队列或缓冲区，消费者并发取出处理，两边不直接相互调用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:producer-consumer
---

The Producer-Consumer design pattern decouples the tasks of producing and consuming data, enabling a producer to generate data and a consumer to process that data concurrently without direct dependency on each other.

### In plain words

It provides a way to share data between multiple loops running at different rates.

### When to use

- When you need to manage a buffer or queue where producers add data and consumers take data, often in a multithreaded environment.
- When decoupling the production and consumption of data is beneficial for the application's design, performance, or maintainability.
- Suitable for scenarios requiring synchronized access to a shared resource or data structure.

### Trade-offs

- Decoupling: Producers and consumers can operate independently, simplifying the system design.
- Improved Performance: Allows multiple producer and consumer threads to work concurrently, improving throughput.
- Flexibility: Easily extendable to add more producers or consumers without significant changes to the existing system.
- Complexity: Requires careful handling of synchronization and potential deadlocks.
- Resource Management: Properly managing the buffer size to avoid overflow or underflow conditions.

Keywords: Asynchronous, Buffering, Decoupling, Messaging, Synchronization, Thread management
