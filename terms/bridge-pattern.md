---
id: mj-6mh7smh1
slug: bridge-pattern
name:
  zh: 桥接模式
  en: Bridge pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 把抽象部分和实现部分分开，让两边可以各自变化
  en: Separates a high-level interface from its underlying implementation so the two can be developed and changed independently.
checklist:
  - id: p1
    zh: 抽象与实现位于各自独立的类层次中
    en: Abstraction and implementation are in separate class hierarchies
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 抽象持有实现者接口的引用
    en: Abstraction holds a reference to an implementor interface
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 实现可在运行时选择或切换
    en: Implementation can be chosen or switched at runtime
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 任一侧可通过子类扩展而不影响另一侧
    en: Either side can be extended by subclassing without affecting the other
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 客户端只依赖抽象
    en: Clients depend only on the abstraction
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adapter-pattern
    boundary:
      zh: 适配器模式事后转换已有的不兼容接口，桥接模式则在设计之初就把两个维度分开
      en: Adapter pattern retrofits an existing incompatible interface, while Bridge pattern separates two dimensions up front by design.
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式只封装可互换的算法，桥接模式则分离整套抽象层次与实现层次
      en: Strategy pattern only encapsulates interchangeable algorithms, while Bridge pattern separates whole abstraction and implementation hierarchies.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Handle/Body
    lang: en
    src: java-design-patterns
  - text: 抽象与实现分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 两层继承拆开
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Bridge 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 桥接设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: decouple abstraction from implementation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: separate hierarchies pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Bridge Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 两个维度独立变化的设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用组合代替继承爆炸
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Handle/Body 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: avoid subclass explosion with two hierarchies
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Bridge
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Bridge pattern: split the abstraction and its implementation into separate hierarchies, with the abstraction holding a reference to an implementor interface. Both sides must be extendable independently and the implementation switchable at runtime.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用桥接模式（Bridge）：把抽象与实现拆成两个独立的类层次，抽象持有实现者接口的引用。两边可独立扩展，实现可在运行时切换。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Bridge pattern: split the abstraction and implementation into separate hierarchies, have the abstraction hold a reference to the implementor interface and delegate to it, so each can be extended independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 桥接模式（Bridge）：将抽象与实现拆成两个独立层次，抽象持有实现者接口并委托调用，使两边可独立扩展。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - adapter-pattern
    - composite-pattern
    - strategy-pattern
    - gof-design-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:bridge
merged_from:
  - mj-fw9ymnv6
---

The Bridge design pattern is a structural pattern that decouples an abstraction from its implementation, allowing both to vary independently. This pattern is essential for developing flexible and extensible software systems.

### When to use

- You need to avoid a permanent binding between an abstraction and its implementation, such as when the implementation must be chosen or switched at runtime.
- Both the abstractions and their implementations should be extendable via subclassing, allowing independent extension of each component.
- Changes to the implementation of an abstraction should not affect clients, meaning their code should not require recompilation.
- You encounter a large number of classes in your hierarchy, indicating the need to split an object into two parts, a concept referred to as "nested generalizations" by Rumbaugh.
- You want to share an implementation among multiple objects, potentially using reference counting, while keeping this detail hidden from the client, as exemplified by Coplien's String class, where multiple objects can share the same string representation.

### Trade-offs

- Decoupling Interface and Implementation: The Bridge pattern enhances modularity by separating the interface (the high-level operations) from the implementation (the low-level operations).
- Improved Extensibility: You can extend the abstraction and implementation hierarchies independently.
- Hiding Implementation Details: Clients only see the abstraction's interface, not its implementation.
- Increased Complexity: The pattern can complicate the system architecture and code, especially for clients unfamiliar with the pattern.
- Runtime Overhead: The extra layer of abstraction can introduce a performance penalty, although it is often negligible in practice.

Keywords: Abstraction, Decoupling, Extensibility, Gang of Four, Object composition

### More key points

- An abstraction class hierarchy is separate from an implementor hierarchy
- The abstraction holds a reference to an implementor interface
- The abstraction delegates its work to the implementor
- Either hierarchy can be extended by subclassing without changing the other
- Clients are unaffected by implementation changes
