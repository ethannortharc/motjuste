---
id: mj-y3p7w7sp
slug: promise-pattern
name:
  zh: Promise 模式
  en: Promise pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 先拿到一个占位对象，异步结果出来后再填入
  en: An object standing in for a result that is not yet known, which is filled in when an asynchronous operation finishes.
checklist:
  - id: p1
    zh: 异步操作一启动就立即返回一个占位对象
    en: Returns a placeholder object immediately when an asynchronous operation starts
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 占位对象的结果起初未知，之后才被兑现
    en: The placeholder's result is unknown at first and is resolved later
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 结果和错误通过统一的机制来处理
    en: Results and errors are handled through a unified mechanism
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发起操作的代码与处理结果的代码相互解耦
    en: Code that starts the operation is decoupled from code that handles the result
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可以在操作开始之后再挂接结果处理逻辑
    en: Handling can be attached after the operation has begun
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: callback-pattern
    boundary:
      zh: 回调模式是把函数作为参数传入，由异步操作完成时直接调用，而不是返回一个可传递的结果对象
      en: Callback pattern passes a function in to be invoked on completion, rather than returning a result object you can hold and chain.
    src: ai-draft-claude-sonnet-5-5
  - term: async-method-invocation-pattern
    boundary:
      zh: 异步方法调用强调让方法异步并发执行，Promise 模式只是承载其结果的占位对象
      en: Async Method Invocation is about running methods asynchronously and concurrently; a Promise pattern is just the placeholder for the result.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Deferred
    lang: en
    src: java-design-patterns
  - text: Future
    lang: en
    src: java-design-patterns
  - text: 异步结果占位符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先拿凭证后拿结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 承诺对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步占位对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: placeholder for async result
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: deferred result object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: future value
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Promise
    lang: en
    src: java-design-patterns
  - text: Promise
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Promise pattern: return a placeholder object immediately when starting the asynchronous operation, resolve it later with the result or error, and handle both through one unified mechanism, keeping the initiating code decoupled from the result-handling code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Promise（期约）模式：异步操作启动时立即返回一个占位对象，稍后用结果或错误来兑现它，并通过统一机制处理两者，使发起操作的代码与处理结果的代码解耦。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - callback-pattern
    - async-method-invocation-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:promise
---

The Promise design pattern is used to handle asynchronous operations by providing a placeholder for a result that is initially unknown but will be resolved in the future.

### In plain words

Promise is a placeholder for an asynchronous operation that is ongoing.

### When to use

- When you need to perform asynchronous tasks and handle their results or errors at a later point.
- In scenarios where tasks can be executed in parallel and their outcomes need to be handled once they are completed.
- Suitable for improving the readability and maintainability of asynchronous code.

### Trade-offs

- Improved Readability: Simplifies complex asynchronous code, making it easier to understand and maintain.
- Decoupling: Decouples the code that initiates the asynchronous operation from the code that processes the result.
- Error Handling: Provides a unified way to handle both results and errors from asynchronous operations.
- Complexity: Can add complexity to the codebase if overused or misused.
- Debugging: Asynchronous code can be harder to debug compared to synchronous code due to the non-linear flow of execution.

Keywords: Asynchronous, Decoupling, Messaging, Synchronization, Thread management
