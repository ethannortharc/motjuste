---
id: mj-gtr1dtcg
slug: factory-kit-pattern
name:
  zh: 工厂套件模式（Factory Kit）
  en: Factory Kit pattern
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 先登记各类对象的构造方式，再据此生产对象的工厂
  en: A factory that is first configured with the ways to build different kinds of objects, then produces them on request.
checklist:
  - id: p1
    zh: 构建器接口与工厂接口相互分离
    en: Builder interface and factory interface are separate
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用构建器登记每种对象类型的创建方式
    en: A builder is used to register how each object type is created
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 构建器据此产出一个配置好的工厂
    en: The builder produces a factory configured with those registrations
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 工厂按键或类型名创建对象
    en: The factory creates objects by a key or type name
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可创建的类型定义在工厂类之外
    en: Supported types are defined outside the factory class
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂模式创建一族相关对象，其具体工厂在代码中固定，而非由外部注册
      en: Abstract Factory creates families of related objects via fixed concrete factories rather than externally registered creators.
    src: ai-draft-claude-sonnet-5-5
  - term: builder-pattern
    boundary:
      zh: 建造者模式分步骤构造单个复杂对象，而工厂套件模式构建的是工厂
      en: Builder pattern constructs a single complex object step by step, while Factory Kit pattern builds a factory.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Object Kit
    lang: en
    src: java-design-patterns
  - text: Toolkit
    lang: en
    src: java-design-patterns
  - text: 工厂的工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可配置对象构建器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先注册再生产的工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: factory that builds factories
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: configurable object factory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Factory Kit
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Factory Kit pattern: separate the builder and factory interfaces. Register creators for each object type through a builder, which then produces a configured factory that creates objects by key.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用工厂套件模式（Factory Kit）：将构建器与工厂接口分离。通过构建器登记各对象类型的创建方式，再产出配置好的工厂，按键创建对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - builder-pattern
    - prototype-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:factory-kit
---

The Factory Kit Pattern is a design pattern that helps in creating factories with separated builder and factory interfaces. This pattern is essential for managing complex object creation scenarios.

### In plain words

Factory kit is a configurable object builder, a factory to create factories.

### When to use

- The factory class cannot anticipate the types of objects it must create, and a new instance of a custom builder is needed.
- A new instance of a custom builder is needed instead of a global one.
- The types of objects that the factory can build need to be defined outside the class.
- The builder and creator interfaces need to be separated.
- Games and other applications let users customize the objects that are created.

### Trade-offs

- The Factory Kit Pattern promotes loose coupling by eliminating the need to bind application-specific classes into the code.
- It simplifies the code by shifting the responsibility of instantiation to a factory object, making the development process more efficient.
- Can introduce complexity into the code by requiring additional classes and interfaces.
- Sometimes can lead to dependency issues if not properly managed.

Keywords: Abstraction, Decoupling, Encapsulation, Generic, Instantiation, Object composition
