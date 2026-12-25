---
id: mj-nze21jfh
slug: builder-pattern
name:
  zh: 建造者模式
  en: Builder pattern
type: code-pattern
domains:
  - engineering/patterns/creational
  - engineering/design-principles
definition:
  zh: 一步步构造复杂对象，同样的构造过程可以得到不同的结果
  en: Constructs a complex object step by step, so the same construction process can produce different results.
checklist:
  - id: p1
    zh: 对象通过多个分步调用来构造
    en: Object is constructed through separate step-by-step calls
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 构造逻辑与最终对象的表示分离
    en: Construction logic is separate from the final object's representation
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 同一构造过程可产生不同表示
    en: The same process can produce different representations
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 避免参数过多的构造函数
    en: Avoids constructors with many parameters
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 最后通过build步骤返回成品对象
    en: A final build step returns the finished object
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂模式一次性创建一族相关对象，而建造者模式分步骤构造单个复杂对象
      en: Abstract Factory creates families of related objects in one call, while Builder pattern assembles one complex object step by step.
    src: ai-draft-claude-sonnet-5-5
  - term: step-builder-pattern
    boundary:
      zh: 分步构建者模式是建造者模式的变体，用接口强制规定调用顺序
      en: Step Builder pattern is a variant that uses interfaces to enforce the order of build calls.
    src: ai-draft-claude-sonnet-5-5
  - term: factory-method-pattern
    boundary:
      zh: 工厂方法一步直接返回对象，不涉及分步构造过程
      en: Factory Method returns an object in a single call with no step-by-step construction process
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 生成器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 链式构造对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Builder 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一步步创建对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: step-by-step object construction
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fluent object builder
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Builder Pattern (Creational)
    lang: en
    src: semantic-anchors
  - text: 分步构建对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 复杂对象组装模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Builder
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Builder pattern: construct the complex object step by step through a builder, separating construction from representation. Avoid long constructors, and finish with a build() call that returns the object.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用建造者模式（Builder）：通过建造者分步骤构造复杂对象，把构造过程与对象表示分离。避免冗长的构造函数，最后调用 build() 返回对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Builder pattern: define builder steps that construct a complex object part by part, keep the construction process separate from the parts, and fetch the finished object at the end.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 建造者模式（Builder）：定义分步构造复杂对象的建造者，将构造流程与部件分离，最后获取成品对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - prototype-pattern
    - step-builder-pattern
    - gof-design-patterns
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:builder
merged_from:
  - mj-xtc1ny1c
---

The Builder design pattern, a creational pattern, allows for the step-by-step construction of complex objects. It separates the construction of a complex object from its representation so that the same construction process can create different representations.

### In plain words

Allows you to create different flavors of an object while avoiding constructor pollution. Useful when there could be several flavors of an object. Or when there are a lot of steps involved in creation of an object.

### When to use

- The application needs to create complex objects.
- The algorithm for creating a complex object should be independent of the parts that make up the object and how they're assembled
- The construction process must allow different representations for the object that's constructed
- It's particularly useful when a product requires a lot of steps to be created and when these steps need to be executed in a specific sequence

### Trade-offs

- More control over the construction process compared to other creational patterns
- Supports constructing objects step by step, deferring steps or running them recursively
- Can construct objects that require a complex assembly of sub-objects. The final product is detached from the parts that make it up, as well as their assembly process
- Single Responsibility Principle. You can isolate complex construction code from the business logic of the product
- The overall complexity of the code can increase since the pattern requires creating multiple new classes
- May increase memory usage due to the necessity of creating multiple builder objects

Keywords: Gang of Four, Instantiation, Object composition

### More key points

- A builder interface declares steps for constructing parts of the object
- Concrete builders implement the steps and produce different representations
- The construction algorithm is separate from the parts it assembles
- A director or the caller controls the order of steps
- The finished object is retrieved at the end
