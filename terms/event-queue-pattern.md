---
id: mj-xryryd41
slug: event-queue-pattern
name:
  zh: 事件队列
  en: Event Queue
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 在发送方和接收方之间放一个队列，异步缓冲处理事件
  en: Buffers events in a line between those who raise them and those who handle them, so neither waits for the other.
checklist:
  - id: p1
    zh: 发送方与接收方之间有队列缓冲事件
    en: A queue buffers events between sender and receiver
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 发送方不等待接收方的响应
    en: Sender does not wait for a response from the receiver
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 事件被异步处理，不阻塞调用方
    en: Events are processed asynchronously, not blocking the caller
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发送方与接收方解耦，互不感知
    en: Sender and receiver are decoupled and unaware of each other
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 事件处理可分散到多个线程或处理器
    en: Handling can be spread across multiple threads or processors
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: priority-queue-pattern
    boundary:
      zh: 优先级队列模式按优先级决定处理顺序，而事件队列通常只是缓冲与解耦
      en: Priority Queue pattern orders processing by priority, whereas an event queue mainly buffers and decouples
    src: ai-draft-claude-sonnet-5-5
  - term: event-aggregator-pattern
    boundary:
      zh: 事件聚合器把事件按类型路由给多个处理方，不是缓冲排队
      en: Event Aggregator routes events to multiple handlers rather than buffering them in a queue
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Event Queue pattern
    lang: en
    src: java-design-patterns
  - text: Event Stream
    lang: en
    src: java-design-patterns
  - text: Message Queue
    lang: en
    src: java-design-patterns
  - text: 消息队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件缓冲队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先排队再慢慢处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步任务队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: message queue between sender and receiver
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: buffered async events
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Event Queue pattern: put a queue between sender and receiver so events are buffered and processed asynchronously, with the sender not waiting for a response and both sides decoupled.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用事件队列模式（Event Queue）：在发送方与接收方之间放置队列缓冲事件并异步处理，发送方不等待响应，双方相互解耦。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - observer-pattern
    - reactor-pattern
tasks:
  - id: code-pattern/game-sounds
    prompt: 'In a game, many systems (combat, menus, quests) play sound effects. Starting a sound takes the audio engine a few milliseconds, and it can play at most eight sounds at once. Write the Go code for the game''s sound system. Under 120 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 游戏里战斗、菜单、任务等很多系统都要播放音效；音频引擎启动一个音效要几毫秒，最多同时播放八个。写出游戏音效系统的 Go 代码，120 行以内，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:event-queue
---

The Event Queue pattern is designed to manage tasks in an asynchronous manner, allowing applications to handle operations without blocking user interactions or other processes. This improves scalability and system performance.

### In plain words

The buffer between sender and receiver improves maintainability and scalability of a system. Event queues are typically used to organize and carry out interprocess communication (IPC).

### When to use

- The sender does not require a response from the receiver.
- You wish to decouple the sender & the receiver.
- You want to process events asynchronously.
- A resource can serve only a few requests at a time, and it is acceptable to reach it asynchronously.

### Trade-offs

- Reduces system coupling.
- Enhances responsiveness of applications.
- Improves scalability by allowing event handling to be distributed across multiple threads or processors.
- Complexity in managing the event queue.
- Potential for difficult-to-track bugs due to asynchronous behavior.
- Overhead of maintaining event queue integrity and performance.
- Because the queue decouples the sender from the receiver, the pattern does not suit cases in which the sender needs a response.

Keywords: Asynchronous, Decoupling, Messaging, Event-driven, Scalability
