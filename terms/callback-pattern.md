---
id: mj-y0vsmd2w
slug: callback-pattern
name:
  zh: 回调模式
  en: Callback pattern
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把一段代码当参数传入，由对方在合适时机调用
  en: Passes a piece of executable code to another routine, which is expected to run it later at a suitable moment.
checklist:
  - id: p1
    zh: 把函数或可执行代码作为参数传给另一段代码
    en: A function or executable code is passed as an argument to another piece of code
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由接收方（执行者）在约定时刻调用，而不是调用者
    en: The receiving code (executor) invokes the passed code at a defined moment, not the caller
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 调用者提供回调，但不控制其具体执行时间
    en: The caller supplies the callback but does not control exactly when it runs
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 操作本身的逻辑与通知或后续处理逻辑相分离
    en: The operation's logic is decoupled from the notification or follow-up logic
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式是一对多订阅，主题状态变化时通知多个观察者对象；回调只是传入的一段代码
      en: Observer pattern is a one-to-many subscription where a subject notifies many observer objects; a callback is just a single piece of code passed in
    src: ai-draft-claude-sonnet-5-5
  - term: promise-pattern
    boundary:
      zh: Promise 模式是代表未来结果的占位对象，可链式处理；回调是直接传入的函数
      en: Promise pattern is a placeholder object for a future result that can be chained; a callback is a function passed in directly
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Call-After
    lang: en
    src: java-design-patterns
  - text: Event-Subscription
    lang: en
    src: java-design-patterns
  - text: Listener
    lang: en
    src: java-design-patterns
  - text: 传个函数过去等它调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 完成后通知我的函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件处理函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 回头再调用的函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: function passed as argument to be called later
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: call me back when done
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: event handler function
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Callback
    lang: en
    src: java-design-patterns
  - text: 回调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Callback pattern: pass a function as an argument to the executor, which invokes it at a defined moment such as on completion or on an event. Keep the operation logic decoupled from the notification logic.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用回调（Callback）模式：把函数作为参数传给执行者，由执行者在约定时刻（如完成或事件触发时）调用。让操作逻辑与通知逻辑保持解耦。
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
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:callback
---

The Callback Design Pattern is a piece of executable code passed as an argument to other code, which is expected to call back (execute) the argument at a convenient time.

### In plain words

Callback is a method passed to an executor which will be called at a defined moment.

### When to use

- Asynchronous event handling in GUI applications or event-driven systems
- Implementing notification mechanisms where certain events need to trigger actions in other components.
- Decoupling modules or components that need to interact without having a direct dependency on each other

### Trade-offs

- Decouples the execution logic of an operation from the signaling or notification logic, enhancing modularity and reusability
- Facilitates asynchronous processing, improving the responsiveness and scalability of applications
- Enables a reactive programming model where components can react to events as they occur
- Callback hell or pyramid of doom: Deeply nested callbacks can lead to code that is hard to read and maintain
- Inversion of control can lead to harder-to-follow code flow, making debugging more challenging
- Potential issues with error handling, especially in languages or environments where exceptions are used, as errors might need to be propagated through callbacks

Keywords: Asynchronous, Decoupling, Idiom, Reactive
