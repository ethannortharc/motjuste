---
id: mj-yz0c2hqz
slug: event-based-asynchronous-pattern
name:
  zh: 基于事件的异步模式
  en: Event-Based Asynchronous pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 耗时任务在后台执行，完成后用事件通知，不阻塞主流程
  en: Runs a time-consuming task in the background and signals its completion through an event, so the main flow is not blocked.
checklist:
  - id: p1
    zh: 耗时任务启动后不阻塞调用线程
    en: A long-running task is started without blocking the calling thread
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 任务完成通过事件或回调通知
    en: Completion is signaled through an event or callback
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 多个任务可以并行且互相独立地运行
    en: Multiple tasks can run in parallel and independently
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 等待期间调用方（如界面）保持可响应
    en: The caller stays responsive while waiting, e.g. a UI
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 错误以异步方式上报，例如通过完成事件
    en: Errors are reported asynchronously, e.g. via the completion event
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: asynchronous-request-reply-pattern
    boundary:
      zh: 异步请求-响应是客户端提交请求后通过状态端点轮询获取结果，而非靠事件通知
      en: Asynchronous Request-Reply has the client submit a request and then poll a status endpoint for the result, rather than relying on completion events
    src: ai-draft-claude-sonnet-5-5
  - term: observer-pattern
    boundary:
      zh: 观察者模式是对象间一对多的状态变化通知，不针对耗时任务的非阻塞执行
      en: Observer pattern is one-to-many state-change notification between objects, not about non-blocking execution of slow tasks
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Asynchronous Event Handling
    lang: en
    src: java-design-patterns
  - text: 异步事件处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 做完再通知的异步
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 后台任务完成触发事件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: EAP
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: async completion events
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: non-blocking task with event callback
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Event-Based Asynchronous
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Event-Based Asynchronous pattern: start long-running tasks without blocking the calling thread, let independent tasks run in parallel, and signal completion or errors through events or callbacks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用基于事件的异步模式（Event-Based Asynchronous）：耗时任务启动后不阻塞调用线程，独立任务可并行运行，并通过事件或回调通知完成或错误。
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
upstream_key: java-design-patterns:event-based-asynchronous
---

The Event-Based Asynchronous pattern allows a system to handle tasks that might take some time to complete without blocking the execution of the program. It enables better resource utilization by freeing up a thread that would otherwise be blocked waiting for the task to complete.

### When to use

- When multiple tasks can be processed in parallel and independently.
- Systems that require responsiveness and cannot afford to have threads blocked waiting for an operation to complete.
- In GUI applications where user interface responsiveness is critical.
- Distributed systems where long network operations are involved.

### Trade-offs

- Improves application scalability and responsiveness.
- Reduces the resources wasted on threads that would simply wait for I/O operations.
- Enhances fault tolerance through isolation of process execution.
- Increases complexity of error handling as errors may occur in different threads or at different times.
- Can lead to harder-to-follow code and debugging challenges due to the non-linear nature of asynchronous code execution.

Keywords: Asynchronous, Decoupling, Event-driven, Fault tolerance, Messaging, Reactive, Scalability
