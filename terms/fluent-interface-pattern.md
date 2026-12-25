---
id: mj-wpxt48h0
slug: fluent-interface-pattern
name:
  zh: 流式接口（链式调用）
  en: Fluent Interface
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 通过连续链式调用方法，让代码读起来像一句话
  en: An API style that chains method calls so that client code reads almost like a sentence.
checklist:
  - id: p1
    zh: 方法返回对象（通常是this），可以连续调用
    en: Methods return an object (usually this) so calls can be chained
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 链式调用读起来像一句通顺的话
    en: Chained calls read like a flowing sentence
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用于逐步构建或配置复杂对象
    en: Used to build or configure complex objects step by step
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 减少调用方的样板代码
    en: Reduces boilerplate in client code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: builder-pattern
    boundary:
      zh: 建造者模式是分步构建对象的创建型模式，不一定靠链式调用，链式只是常见写法
      en: Builder pattern is a creational pattern for step-by-step construction and need not chain calls; chaining is just a common style.
    src: ai-draft-claude-sonnet-5-5
  - term: step-builder-pattern
    boundary:
      zh: 分步构建者模式用类型限定调用步骤的顺序，流式接口不强制顺序
      en: Step Builder uses types to enforce the order of build steps; a fluent interface does not enforce order.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Fluent Interface pattern
    lang: en
    src: java-design-patterns
  - text: Fluent API
    lang: en
    src: java-design-patterns
  - text: Method Chaining
    lang: en
    src: java-design-patterns
  - text: 链式调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 点点点连着写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 方法链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 连续点方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chained method calls
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Fluent Interface: each method returns the object (e.g. this) so calls chain into a readable, sentence-like flow for building or configuring objects step by step.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用流式接口（Fluent Interface）：每个方法返回对象本身（如this），让调用可以链式连写，读起来像一句话，用于逐步构建或配置对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - builder-pattern
    - chain-of-responsibility-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:fluent-interface
---

The primary goal of the Fluent Interface pattern is to provide an easily readable and flowing API by chaining method calls, often referred to as method chaining. This approach is ideal for building complex objects step-by-step and improving the overall developer experience.

### In plain words

Fluent Interface pattern provides easily readable flowing interface to code.

### When to use

- Designing APIs that are heavily used and where readability of client code is of high importance.
- Building complex objects step-by-step, and there is a need to make the code more intuitive and less error-prone.
- Enhancing code clarity and reducing the boilerplate code, especially in configurations and object-building scenarios.

### Trade-offs

- Adopting the Fluent Interface pattern can significantly enhance code readability and maintainability.
- Works for mutable objects, where each method returns the same object, and for immutable ones, where it returns a new instance.
- Reduces the need for variables as the context is maintained in the chain.
- Can lead to less intuitive code for those unfamiliar with the pattern.
- Debugging can be challenging due to the chaining of method calls.
- Overuse can lead to complex and hard-to-maintain code structures.

Keywords: API design, Code simplification, Decoupling, Object composition, Reactive
