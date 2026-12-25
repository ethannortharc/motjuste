---
id: mj-4bq33tdf
slug: command-pattern
name:
  zh: 命令模式
  en: Command pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 把请求封装成对象，可排队、传递或撤销
  en: Wraps a request as an object so it can be queued, passed around, logged or undone.
checklist:
  - id: p1
    zh: 请求被封装成一个对象
    en: A request is encapsulated as an object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 命令对象带有执行（execute）操作
    en: The command object has an execute operation
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 命令可排队、存储或稍后执行，独立于原始请求
    en: Commands can be queued, stored or run later, independent of the original request
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通过保存状态并提供撤销操作来支持撤销
    en: Supports undo by storing state and providing an un-execute operation
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: memento-pattern
    boundary:
      zh: 备忘录只保存和恢复对象内部状态，不封装请求
      en: Memento pattern only captures and restores an object's internal state and does not encapsulate a request
    src: ai-draft-claude-sonnet-5-5
  - term: chain-of-responsibility-pattern
    boundary:
      zh: 责任链让请求沿处理者链传递，而命令是把请求本身做成对象
      en: Chain of Responsibility pattern passes a request along a chain of handlers, whereas Command pattern turns the request itself into an object
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Action
    lang: en
    src: java-design-patterns
  - text: Transaction
    lang: en
    src: java-design-patterns
  - text: 请求对象化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 操作封装成对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 撤销重做模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 动作对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: request as an object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: undoable action object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: action queue pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Command Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 动作封装成对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 操作队列模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: undo redo pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: action object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Command
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Command pattern: encapsulate each request as an object with an execute method so it can be queued, stored, or run later. Where undo is needed, have the command store state and provide an un-execute operation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用命令模式（Command）：把每个请求封装成带 execute 方法的对象，以便排队、存储或稍后执行。需要撤销时，让命令保存状态并提供撤销操作。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Command pattern: encapsulate each action as a command object with an execute method bound to a receiver, so an invoker can queue, log, or undo them.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 命令模式（Command）：把每个动作封装为带 execute 方法并绑定接收者的命令对象，使调用者可排队、记录或撤销。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - memento-pattern
    - observer-pattern
    - gof-design-patterns
    - chain-of-responsibility-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:command
merged_from:
  - mj-t3dx20z4
---

The Command design pattern is a behavioral pattern. It encapsulates a request as an object, so clients can be parameterized with different requests, and requests can be queued or logged. This pattern also supports undoable operations, enhancing flexibility in managing and executing commands.

### In plain words

Storing requests as command objects allows performing an action or undoing it at a later time.

### When to use

- Parameterize objects with actions to perform, offering an object-oriented alternative to callbacks found in procedural languages. Commands can be registered and executed later.
- Specify, queue, and execute requests at different times, allowing commands to exist independently of the original request and even be transferred across processes.
- Support undo functionality, where the Command’s execute operation stores state and includes an un-execute operation to reverse previous actions. This allows for unlimited undo and redo capabilities by maintaining a history list.
- Log changes to reapply them after a system crash. By adding load and store operations to the Command interface, you can maintain a persistent log of changes and recover by reloading and re-executing commands from this log.
- Structure a system around high-level operations built on primitive operations, which is common in transaction-based systems. The Command pattern models transactions by providing a common interface for invoking and extending operations.
- Keep a history of requests.
- Implement callback functionality.
- Implement undo functionality.

### Trade-offs

- Decouples the object that invokes the operation from the one that knows how to perform it.
- It's easy to add new Commands, because you don't have to change existing classes.
- You can assemble a set of commands into a composite command.
- Increases the number of classes for each individual command.
- Can complicate the design by adding multiple layers between senders and receivers.

Keywords: Decoupling, Extensibility, Gang of Four, Undo

### More key points

- A command interface declares an execute method
- Concrete commands bind an action to a receiver
- An invoker triggers commands without knowing their details
- Commands can be stored, queued, or logged as objects
- Commands can support undo/redo
