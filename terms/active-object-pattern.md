---
id: mj-q2yt1jrs
slug: active-object-pattern
name:
  zh: 活动对象模式
  en: Active Object pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 让对象有自己的线程：调用方法只是排进队列，稍后才执行
  en: Gives each object its own thread of control, so calling a method only queues a request that runs later.
checklist:
  - id: p1
    zh: 对象拥有自己的控制线程
    en: The object has its own thread of control
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 方法调用作为消息入队，而非立即执行
    en: Method calls are queued as messages instead of running immediately
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 执行发生在对象自己的线程上，而非调用方线程
    en: Execution happens later on the object's own thread, not the caller's
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 调用方线程不会被阻塞
    en: The caller's thread stays unblocked
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: command-pattern
    boundary:
      zh: 命令模式把请求封装成对象，但本身不要求独立线程或队列
      en: Command pattern wraps a request as an object but does not itself require a separate thread or queue.
    src: ai-draft-claude-sonnet-5-5
  - term: promise-pattern
    boundary:
      zh: Promise 模式是异步结果的占位符，并不是自带线程的对象
      en: Promise pattern is a placeholder for an asynchronous result, not an object with its own thread.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自带线程的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步方法调用对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带消息队列的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调用与执行分离模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object with its own thread and queue
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: asynchronous method invocation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Active Object
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Active Object pattern: give the object its own thread and message queue, enqueue method calls as requests, and execute them asynchronously so the caller is never blocked.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用活动对象模式（Active Object）：让对象拥有自己的线程和消息队列，把方法调用作为请求入队并异步执行，调用方不被阻塞。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - promise-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:active-object
---

The Active Object pattern provides a reliable method for asynchronous processing, ensuring responsive applications and efficient thread management. It achieves this by encapsulating tasks within objects that have their own thread and message queue. This separation keeps the main thread responsive and avoids issues like direct thread manipulation or shared state access.

### In plain words

The Active Object pattern decouples method execution from method invocation to improve concurrency and responsiveness in multithreaded applications.

### When to use

- when you need to handle asynchronous tasks without blocking the main thread, ensuring better performance and responsiveness.
- When you need to interact with external resources asynchronously.
- When you want to improve the responsiveness of your application.
- When you need to manage concurrent tasks in a modular and maintainable way.

### Trade-offs

- Improves responsiveness of the main thread.
- Encapsulates concurrency concerns within objects.
- Promotes better code organization and maintainability.
- Provides thread safety and avoids shared state access problems.
- Introduces additional overhead due to message passing and thread management.
- May not be suitable for all types of concurrency problems.

Keywords: Asynchronous, Decoupling, Messaging, Synchronization, Thread management
