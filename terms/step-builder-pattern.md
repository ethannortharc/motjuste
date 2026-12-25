---
id: mj-1cyb4dm3
slug: step-builder-pattern
name:
  zh: 分步构建者模式（Step Builder）
  en: Step Builder
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 构建者模式的扩展：由编译器一步步引导调用方填完必填项，不会漏掉
  en: An extended form of stepwise object construction where the compiler guides callers through each required step, leaving no room for mistakes.
checklist:
  - id: p1
    zh: 对象通过一系列明确定义的步骤逐步构建
    en: The object is constructed incrementally through a series of defined steps
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每一步都被明确暴露，引导使用者按顺序构建
    en: Each step is exposed so the user is guided through construction in order
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 适用于需要多个初始化步骤或很多参数的对象
    en: It targets objects needing multiple initialization steps or many parameters
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 最后一步产出完成的对象
    en: The final step produces the finished object
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: builder-pattern
    boundary:
      zh: 建造者模式的设置步骤顺序自由，分步构建者模式则规定固定的步骤顺序
      en: Builder pattern lets you set parts in any order; Step Builder pattern guides construction through defined steps.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Step Builder pattern
    lang: en
    src: java-design-patterns
  - text: Fluent Builder
    lang: en
    src: java-design-patterns
  - text: 分步骤建造者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 强制顺序的Builder
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 链式分步构建
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 引导式构建器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: step-by-step builder
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fluent builder with enforced order
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Step Builder pattern: construct the complex object through a series of defined steps, each exposing only the next valid step, so callers are guided in order to a final build step that returns the object.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用分步构建者模式（Step Builder）：通过一系列明确定义的步骤构建复杂对象，每一步只暴露下一个合法步骤，引导调用者按顺序走到最后的构建步骤并返回对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - builder-pattern
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:step-builder
---

The Step Builder pattern is an advanced technique to create complex objects with clarity and flexibility. It is perfect for scenarios requiring meticulous step-by-step object construction.

### In plain words

The Step Builder pattern constructs complex objects incrementally through a series of defined steps, ensuring clarity and flexibility in the creation process.

### When to use

- When constructing an object that requires multiple initialization steps.
- When object construction is complex and involves many parameters.
- When you want to provide a clear, readable, and maintainable way to construct an object in a step-by-step manner.

### Trade-offs

- Improves code readability and maintainability by providing a clear and concise way to construct objects.
- Required steps cannot be skipped or called in the wrong order, because the compiler checks them.
- Encourages immutability by separating the construction process from the object's representation.
- May result in more complex code due to the additional classes and interfaces required.
- Can lead to verbose code when many steps are involved.

Keywords: Code simplification, Domain, Encapsulation, Extensibility, Instantiation, Interface
