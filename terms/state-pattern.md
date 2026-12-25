---
id: mj-nkky8snn
slug: state-pattern
name:
  zh: 状态模式
  en: State pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 对象的内部状态改变时，行为也跟着变，好像换了一个类
  en: Lets an object change its behaviour when its internal condition changes, as if it had switched class.
checklist:
  - id: p1
    zh: 每个状态封装在各自的类或对象中
    en: Each state is encapsulated in its own class or object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 上下文对象把行为委托给当前状态对象
    en: A context object delegates behavior to its current state object
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 状态在运行时切换，行为随之改变
    en: The state changes at runtime, changing the behavior
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用多态取代依赖状态的大段条件判断
    en: Large state-dependent conditionals are replaced by polymorphism
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式由客户端选择可互换的算法，通常不自行切换；状态模式由对象内部状态自动切换行为
      en: Strategy pattern lets the client pick an interchangeable algorithm and usually does not switch itself, while State pattern switches behavior automatically as internal state changes.
    src: ai-draft-claude-sonnet-5-5
  - term: finite-state-machine
    boundary:
      zh: 有限状态机是描述状态与转换的行为模型；状态模式是用对象实现这类行为的代码结构
      en: Finite State Machine is a model of states and transitions, while the State pattern is one object-oriented way to implement such behavior.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Objects for States
    lang: en
    src: java-design-patterns
  - text: 状态设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用对象表示状态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态切换行为模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 去掉大段if状态判断
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object changes behavior by state
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: replace state conditionals with classes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF State Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 状态对象化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用类表示状态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态机的面向对象写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 去掉if状态判断
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态模式（GoF State）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: State
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the State pattern: put each state in its own class behind a common interface, and have the context delegate to its current state object. Transitions happen at runtime and replace large state-based conditionals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用状态模式（State pattern）：把每个状态放进各自的类并实现统一接口，上下文把行为委托给当前状态对象。状态在运行时切换，用它取代大段基于状态的条件判断。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF State pattern: give the context a reference to a current state object, define each state as a class with a shared interface, delegate behavior to it, and switch by replacing the state object.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用状态模式（GoF State）：上下文持有当前状态对象，每个状态是实现共同接口的类，行为委托给它，并通过替换状态对象完成切换。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - flyweight-pattern
    - singleton-pattern
    - strategy-pattern
    - gof-design-patterns
    - memento-pattern
    - finite-state-machine
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:state
merged_from:
  - mj-g9khh0s0
---

Enable an object to alter its behavior dynamically as its internal state changes.

### In plain words

State pattern allows an object to change its behavior.

### When to use

- An object's behavior depends on its state, and it must change its behavior at runtime depending on that state.
- Operations have large, multipart conditional statements that depend on the object's state.

### Trade-offs

- Localizes state-specific behavior and partitions behavior for different states.
- Makes state transitions explicit.
- Reusable State objects can be efficiently shared among various contexts, which saves memory.
- Can result in a large number of classes for states.
- Context class can become complicated with the state transition logic.

Keywords: Decoupling, Gang of Four, State tracking

### More key points

- A context object holds a reference to a current state object
- Each state is its own class sharing a common state interface
- The context delegates state-dependent operations to the current state
- State changes by swapping the state object at runtime
- Large state-based conditionals are replaced by polymorphism
