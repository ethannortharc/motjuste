---
id: mj-nsefgqms
slug: async-method-invocation-pattern
name:
  zh: 异步方法调用（Async Method Invocation）
  en: Async Method Invocation
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 调用方启动耗时任务后不用等待，结果好了再取
  en: Lets a caller start a long-running task without waiting for it, picking up the outcome when it is ready.
checklist:
  - id: p1
    zh: 调用后任务启动并立即返回
    en: Calling the method starts the task and returns immediately.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 任务运行时调用线程不被阻塞
    en: The caller thread is not blocked while the task runs.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 任务结果稍后交给调用方
    en: The task result is delivered to the caller later.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 调用方期间可继续做其他事
    en: The caller can continue with other work in the meantime.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: promise-pattern
    boundary:
      zh: Promise 模式是代表未来结果的占位对象，而不是整套启动并稍后回传的调用方式
      en: Promise pattern is a placeholder object for a future result, not the whole start-now, deliver-later invocation approach
    src: ai-draft-claude-sonnet-5-5
  - term: half-sync-half-async-pattern
    boundary:
      zh: 半同步/半异步把系统分成同步层和异步层，而不是单次方法调用
      en: Half-Sync/Half-Async splits a system into synchronous and asynchronous layers rather than a single method call
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Async Method Invocation pattern
    lang: en
    src: java-design-patterns
  - text: Asynchronous Procedure Call
    lang: en
    src: java-design-patterns
  - text: 异步调用方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调用后不等结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 后台执行再回传结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 非阻塞调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: call a method without waiting for the result
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fire task and get result later
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Async Method Invocation pattern: starting a task returns immediately without blocking the caller, and the result is delivered to the caller later. Let the caller continue other work meanwhile.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用异步方法调用（Async Method Invocation）模式：启动任务后立即返回、不阻塞调用方，结果稍后再交给调用方，期间调用方可继续做其他事。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - observer-pattern
    - promise-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:async-method-invocation
---

The Async Method Invocation pattern is designed to enhance concurrency by allowing methods to be called asynchronously. This pattern helps in executing parallel tasks, reducing wait times, and improving system throughput.

### In plain words

Asynchronous method invocation starts task processing and returns immediately before the task is ready. The results of the task processing are returned to the caller later.

### When to use

- When operations do not need to complete before proceeding with the next steps in a program.
- For tasks that are resource-intensive or time-consuming, such as IO operations, network requests, or complex computations, where making the operation synchronous would significantly impact performance or user experience.
- In GUI applications to prevent freezing or unresponsiveness during long-running tasks.
- In web applications for non-blocking IO operations.

### Trade-offs

- Improved Responsiveness: The main thread or application flow remains unblocked, improving the user experience in GUI applications and overall responsiveness.
- Better Resource Utilization: By enabling parallel execution, system resources (like CPU and IO) are utilized more efficiently, potentially improving the application's throughput.
- Scalability: Easier to scale applications, as tasks can be distributed across available resources more effectively.
- Complexity: Introducing asynchronous operations can complicate the codebase, making it more challenging to understand, debug, and maintain.
- Resource Management: Requires careful management of threads or execution contexts, which can introduce overhead and potential resource exhaustion issues.
- Error Handling: Asynchronous operations can make error handling more complex, as exceptions may occur in different threads or at different times.

Keywords: Asynchronous, Decoupling, Reactive, Scalability, Thread management
