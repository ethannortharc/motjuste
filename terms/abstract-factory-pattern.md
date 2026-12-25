---
id: mj-6z5ywq0t
slug: abstract-factory-pattern
name:
  zh: 抽象工厂模式
  en: Abstract Factory
type: code-pattern
domains:
  - engineering/patterns/creational
  - engineering/design-principles
definition:
  zh: 用一个接口创建一整组相关的对象，调用方不必知道具体的类
  en: An interface for creating groups of related objects, so client code never has to name the concrete classes it receives.
checklist:
  - id: p1
    zh: 抽象工厂接口为产品族中的每种产品声明创建方法
    en: An abstract factory interface declares creation methods for each product in a family
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个具体工厂生产一整套相互一致的相关产品
    en: Each concrete factory produces a complete, consistent family of related products
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端代码只依赖抽象工厂和抽象产品接口
    en: Client code depends only on the abstract factory and abstract product interfaces
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 替换具体工厂即可切换整个产品族，无需改客户端代码
    en: Swapping the concrete factory switches the whole product family without changing client code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: factory-method-pattern
    boundary:
      zh: 工厂方法由子类决定创建单个产品，而不是一整套相关产品
      en: Factory Method lets subclasses decide how to create a single product, not a whole family of related products.
    src: ai-draft-claude-sonnet-5-5
  - term: factory-kit-pattern
    boundary:
      zh: 工厂套件通过注册各自独立的构建器来创建对象，并不强调产品族的一致性
      en: Factory Kit pattern registers separate builders to create objects and does not enforce consistency across a product family.
    src: ai-draft-claude-sonnet-5-5
  - term: builder-pattern
    boundary:
      zh: 建造者分步骤组装一个复杂对象，而不是一次产出多种相关对象
      en: Builder pattern assembles one complex object step by step rather than producing several related objects
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Abstract Factory pattern
    lang: en
    src: java-design-patterns
  - text: Kit
    lang: en
    src: java-design-patterns
  - text: 工厂的工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 产品族工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 成套创建对象的工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按主题换整套组件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: factory of factories
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: family of related objects factory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Abstract Factory Pattern (Creational)
    lang: en
    src: semantic-anchors
  - text: 成套创建对象的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Kit 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跨平台控件工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: factory of related object families
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: create families of objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Kit pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Abstract Factory pattern: define an abstract factory interface with a creation method for each related product, and implement one concrete factory per family. Client code must depend only on the interfaces so whole families can be swapped.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用抽象工厂模式（Abstract Factory）：定义一个抽象工厂接口，为每种相关产品声明创建方法，并为每个产品族实现一个具体工厂。客户端只依赖接口，以便整体切换产品族。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Abstract Factory pattern: define an abstract factory interface with one creation method per product type, implement a concrete factory per product family, and have client code depend only on the abstract interfaces.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 抽象工厂模式（Abstract Factory）：定义为每种产品提供创建方法的抽象工厂接口，每个产品族实现一个具体工厂，客户端只依赖抽象接口。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - singleton-pattern
    - factory-kit-pattern
    - gof-design-patterns
    - builder-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:abstract-factory
merged_from:
  - mj-129ymed3
---

The Abstract Factory pattern has one interface with a method for each kind of object in a family. Every concrete factory makes a whole family that fits together, and the code that uses it never names the concrete classes.

### In plain words

A factory of factories; a factory that groups the individual but related/dependent factories together without specifying their concrete classes.

### When to use

- The system should be independent of how its products are created, composed, and represented.
- You need to configure the system with one of multiple families of products.
- A family of related product objects must be used together, enforcing consistency.
- You want to provide a class library of products, exposing only their interfaces, not their implementations.
- The lifetime of dependencies is shorter than the consumer's lifetime.
- Dependencies need to be constructed using runtime values or parameters.
- You need to choose which product to use from a family at runtime.
- Adding a new family should not require changes to existing code.

### Trade-offs

- Flexibility: Easily switch between product families without code modifications.
- Decoupling: Client code only interacts with abstract interfaces, promoting portability and maintainability.
- Reusability: Abstract factories and products facilitate component reuse across projects.
- Maintainability: Changes to individual product families are localized, simplifying updates.
- Complexity: Defining abstract interfaces and concrete factories adds initial overhead.
- Indirectness: Client code interacts with products indirectly through factories, potentially reducing transparency.

Keywords: Abstraction, Decoupling, Gang of Four, Instantiation, Polymorphism

### More key points

- An abstract factory interface declares a creation method for each product type in a family
- Each concrete factory produces a complete, consistent family of products
- Abstract product interfaces exist for each kind of product
- Client code depends only on the abstract factory and product interfaces, not concrete classes
- Switching the concrete factory swaps the entire product family
