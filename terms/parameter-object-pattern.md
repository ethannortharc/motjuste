---
id: mj-jnbfd8gx
slug: parameter-object-pattern
name:
  zh: 参数对象模式
  en: Parameter Object
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把一组相关参数打包成一个对象再传入方法
  en: Replaces a long list of related arguments with a single object that carries them together.
checklist:
  - id: p1
    zh: 多个相关参数被合并为一个对象
    en: Multiple related parameters are grouped into one object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 方法签名接收该对象，而不是一长串参数
    en: Method signature takes the object instead of many parameters
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 新增属性时无需修改方法签名
    en: New properties can be added without changing method signatures
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 该对象可在方法调用链中传递
    en: The object can be passed through a method chain
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: builder-pattern
    boundary:
      zh: 建造者模式是分步骤构造复杂对象，而参数对象只是把参数打包传递
      en: Builder pattern constructs a complex object step by step, while Parameter Object just bundles arguments for passing
    src: ai-draft-claude-sonnet-5-5
  - term: collecting-parameter-pattern
    boundary:
      zh: 收集参数模式是把一个对象传给多个方法来收集结果，而不是打包输入参数
      en: Collecting Parameter passes an object through methods to gather results, rather than bundling input arguments
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Parameter Object pattern
    lang: en
    src: java-design-patterns
  - text: Argument Object
    lang: en
    src: java-design-patterns
  - text: 参数太多打包成对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 参数封装对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把参数合成一个对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 入参对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: bundle parameters into one object
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Parameter Object pattern: group related method parameters into a single object and pass it instead of a long argument list, so new fields can be added without changing the signature.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用参数对象模式（Parameter Object）：把相关参数合并为一个对象并传入方法，取代冗长的参数列表，这样新增字段时无需修改方法签名。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - builder-pattern
    - composite-pattern
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:parameter-object
---

The Parameter Object pattern is a design pattern aimed at improving code maintainability by reducing method complexity through encapsulation of parameters into a single object.

### In plain words

The Parameter Object pattern encapsulates multiple related parameters into a single object to simplify method signatures and enhance code maintainability.

### When to use

- Methods require multiple parameters that logically belong together.
- There is a need to reduce the complexity of method signatures.
- The parameters may need to evolve over time, adding more properties without breaking existing method signatures.
- It’s beneficial to pass data through a method chain.

### Trade-offs

- Encapsulation: Groups related parameters into a single object, promoting encapsulation.
- Maintainability: Reduces method signature changes when parameters need to be added or modified.
- Readability: Simplifies method signatures, making the code easier to read and understand.
- Reusability: Parameter objects can be reused across different methods, reducing redundancy.
- Overhead: Introducing parameter objects can add some overhead, especially for simple methods that do not benefit significantly from this abstraction.
- Complexity: The initial creation of parameter objects might add complexity, especially for beginners.

Keywords: Abstraction, Code simplification, Decoupling, Encapsulation, Object composition
