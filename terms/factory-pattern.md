---
id: mj-pwrebwdz
slug: factory-pattern
name:
  zh: 工厂模式
  en: Factory pattern
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 把创建对象的逻辑封装起来，由工厂决定造哪种对象
  en: Encapsulates object creation in one place so callers request what they need and the code decides which concrete type to build.
checklist:
  - id: p1
    zh: 对象创建被封装在工厂中，而不是到处直接 new
    en: Object creation is encapsulated in a factory rather than scattered with new calls
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 调用方通过共同的父类型或接口获取对象
    en: Callers get objects through a common super type or interface
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 由工厂决定实例化哪个具体类
    en: The factory decides which concrete class to instantiate
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端代码不依赖具体类
    en: Client code does not depend on concrete classes
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 新增类型时无需修改客户端代码
    en: New types can be added without changing client code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂模式一次创建一整族相关对象，而不是单一类型的对象
      en: Abstract Factory pattern creates whole families of related objects rather than a single kind of object.
    src: ai-draft-claude-sonnet-5-5
  - term: builder-pattern
    boundary:
      zh: 建造者模式分步骤构造一个复杂对象，而不是一步返回某个类型的对象
      en: Builder pattern assembles one complex object step by step instead of returning a type-selected object in one call.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 简单工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 创建对象的工厂类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按参数返回对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一造对象的地方
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object creation factory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: simple factory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Factory
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Factory pattern: encapsulate object creation in a factory that returns instances through a common interface and decides the concrete class, so clients do not depend on concrete types.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用工厂模式（Factory）：把对象创建封装在工厂中，通过共同接口返回实例并由工厂决定具体类，使客户端不依赖具体类型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - singleton-pattern
    - builder-pattern
    - factory-kit-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:factory
---

The Factory Design Pattern is a creational pattern that puts object creation in one place. Callers say what they need, and the factory decides which concrete type to build. This pattern promotes flexibility and scalability in your codebase.

### When to use

- Use the Factory Design Pattern when the class does not know beforehand the exact types and dependencies of the objects it needs to create.
- When a method returns one of several possible classes that share a common super class and wants to encapsulate the logic of which object to create.
- The pattern is commonly used when designing frameworks or libraries to give the best flexibility and isolation from concrete class types.

### Trade-offs

- Implementing the Factory Pattern reduces coupling between the implementation and the classes it uses.
- New types can be added without changing the callers; only the factory itself has to change.
- The code can become more complicated due to the introduction of multiple additional classes.
- Overuse can make the code less readable if the underlying complexity of the object creation is low or unnecessary.

Keywords: Abstraction, Encapsulation, Gang of Four, Instantiation, Polymorphism
