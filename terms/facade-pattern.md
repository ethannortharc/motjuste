---
id: mj-c5a2kvw6
slug: facade-pattern
name:
  zh: 外观模式
  en: Facade pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 给复杂的子系统提供一个简单统一的入口
  en: Gives a subsystem one simplified, unified interface so clients do not have to deal with its many separate components.
checklist:
  - id: p1
    zh: 用一个类为复杂子系统提供简单统一的接口
    en: A single class exposes a simple, unified interface to a complex subsystem
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端调用外观类，而不是直接调用子系统各个类
    en: Clients call the facade instead of the subsystem classes directly
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 外观类把具体工作委托给底层子系统对象
    en: The facade delegates work to the underlying subsystem objects
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子系统类依然可单独访问，且不依赖外观类
    en: Subsystem classes remain accessible and do not depend on the facade
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 只暴露常用功能，而非子系统的全部能力
    en: It exposes only the commonly needed functionality, not the whole subsystem
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adapter-pattern
    boundary:
      zh: 适配器模式把一个接口转换成客户端期望的另一个接口，重点是兼容而非简化
      en: Adapter pattern converts one interface into another that clients expect, aiming at compatibility rather than simplification.
    src: ai-draft-claude-sonnet-5-5
  - term: mediator-pattern
    boundary:
      zh: 中介者模式协调同事对象之间的双向通信，而外观模式只是单向地简化对子系统的访问
      en: Mediator pattern coordinates two-way communication among peer objects, whereas Facade pattern only simplifies one-way access to a subsystem.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 门面模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一入口封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把复杂接口包一层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简化调用的封装类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: simple wrapper over complex subsystem
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: unified interface to subsystem
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Facade Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 统一入口模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给复杂系统包一层简单接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一键调用多个子系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: simple interface to complex subsystem
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: unified entry point pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: front wrapper class
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Facade
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Facade pattern: create one class that exposes a simple, unified interface to a complex subsystem and delegates to its classes. Clients should call only the facade, and the subsystem should not depend on it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用外观模式（Facade）：创建一个类，为复杂子系统提供简单统一的接口，并把工作委托给子系统内部的类。客户端只调用该外观类，子系统不应依赖它。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Facade pattern: add a single class exposing a simple, unified interface to the subsystem and delegating to its classes, so clients never call subsystem internals directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 外观模式（Facade Pattern）：增加一个类为子系统提供简单统一的接口并委托给内部类，客户端不再直接调用子系统内部。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - mediator-pattern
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
upstream_key: java-design-patterns:facade
merged_from:
  - mj-kpaecjcj
---

The Facade Design Pattern provides a unified interface to a set of interfaces in a subsystem. This design pattern simplifies complex system interactions.

### In plain words

Facade pattern provides a simplified interface to a complex subsystem.

### When to use

- You want to provide a simple interface to a complex subsystem.
- Subsystems are getting more complex and depend on multiple classes, but most clients only need a part of the functionality.
- There is a need to layer your subsystems. Use a facade to define an entry point to each subsystem level.
- You want to reduce dependencies and make the code easier to read.

### Trade-offs

- Isolates clients from subsystem components, making it easier to use and reducing dependencies.
- Promotes weak coupling between the subsystem and its clients.
- Often simplifies the API of complex systems.
- A facade can become a god object coupled to all classes of an app if not implemented correctly.

Keywords: Abstraction, API design, Code simplification, Decoupling, Encapsulation, Gang of Four, Interface, Object composition

### More key points

- A facade class exposes a simple unified interface to a subsystem
- Facade delegates requests to the appropriate subsystem classes
- Clients call the facade instead of subsystem classes directly
- Subsystem classes do not need to know about the facade
