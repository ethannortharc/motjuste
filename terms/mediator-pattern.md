---
id: mj-sfxkezba
slug: mediator-pattern
name:
  zh: 中介者模式
  en: Mediator pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 让对象都通过一个中间对象来沟通
  en: Makes objects communicate through a central intermediary instead of referring to each other directly, reducing coupling between them.
checklist:
  - id: p1
    zh: 由一个中心中介者对象处理一组类之间的交互
    en: A central mediator object handles the interactions between a set of classes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对象之间的通信都经过中介者
    en: Communication between the objects flows through the mediator
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 这些对象之间没有彼此的直接引用
    en: The objects have no direct references to each other
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 交互逻辑集中在中介者里，而不是分散在各个类中
    en: Interaction logic lives in the mediator, not distributed across the classes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者是一对多的订阅通知，中介者是多个对象经由中心协调的双向交互
      en: Observer pattern is one-to-many subscription and notification; Mediator pattern coordinates many-way interaction through a central object.
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式为子系统提供简化的单向入口，子系统并不知道它；中介者则让同事对象互相通过它通信
      en: Facade pattern offers a simplified one-way entry to a subsystem; Mediator pattern is the channel colleague objects use to talk to each other.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Controller
    lang: en
    src: java-design-patterns
  - text: 中间人模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调停者模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一转发对象的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 聊天室那种模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: central hub between objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: object communication coordinator
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: mediator class
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Mediator Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 中间协调者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象通信中枢
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 聊天室式协调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hub that coordinates objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: central communication coordinator
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: object communication hub
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Mediator
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Mediator pattern: introduce a central mediator object through which a set of classes communicate, so they hold no direct references to each other and the interaction logic lives in the mediator.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用中介者模式（Mediator）：引入一个中心中介者对象，让一组类都通过它通信，彼此不直接引用，交互逻辑集中在中介者中。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Apply the GoF Mediator pattern: route all communication between related objects through a central mediator, so colleagues hold only a reference to the mediator and never reference each other directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 GoF 中介者模式（Mediator Pattern）：让相关对象的所有通信都经过一个中心中介者，各对象只持有中介者引用，彼此不直接引用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - facade-pattern
    - command-pattern
    - gof-design-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:mediator
merged_from:
  - mj-apd9xadw
---

The Mediator design pattern is intended to reduce the complexity of communication between multiple objects or classes in a system. It achieves this by providing a centralized mediator class that handles the interactions between different classes, thus reducing their direct dependencies on each other.

### In plain words

Mediator decouples a set of classes by making them communicate through a mediating object.

### When to use

- A set of objects communicate in well-defined but complex ways. The resulting interdependencies are unstructured and difficult to understand
- Reusing an object is difficult because it refers to and communicates with many other objects
- A behavior that's distributed between several classes should be customizable without a lot of subclassing

### Trade-offs

- Reduces coupling between components of a program, fostering better organization and easier maintenance.
- Centralizes control. The mediator pattern centralizes the control logic, making it easier to comprehend and manage.
- Mediator can become a god object coupled with all classes in the system, gaining too much responsibility and complexity.

Keywords: Decoupling, Gang of Four, Messaging, Object composition

### More key points

- A mediator object centralizes communication among colleague objects
- Colleagues do not reference each other directly
- Colleagues only hold a reference to the mediator
- Interaction logic can be changed by editing or replacing the mediator
