---
id: mj-jpwnhejy
slug: type-object-pattern
name:
  zh: 类型对象模式（Type Object）
  en: Type Object
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 用数据对象描述类型，而非为每种类型写子类
  en: Allow creation of flexible and extensible sets of related types.
checklist:
  - id: p1
    zh: 类型用对象（数据）表示，而非各自独立的子类
    en: Types are represented as objects (data) rather than separate subclasses
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 新增类型无需修改现有代码
    en: New types can be added without modifying existing code
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 类型可在运行时或灵活地定义
    en: Types can be defined at runtime or flexibly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 类型之间的差异在于数据而非行为
    en: Differences between types are in data, not behaviour
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式封装可互换的算法行为，而类型对象模式的差异只在数据
      en: Strategy pattern swaps interchangeable algorithms (behaviour), whereas Type Object types differ only in data.
    src: ai-draft-claude-sonnet-5-5
  - term: prototype-pattern
    boundary:
      zh: 原型模式通过克隆原型实例创建对象，而非用类型对象描述类别
      en: Prototype pattern creates objects by cloning an instance, rather than describing categories with type objects.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Type Object pattern
    lang: en
    src: java-design-patterns
  - text: Type Descriptor
    lang: en
    src: java-design-patterns
  - text: Type Safe Enumeration
    lang: en
    src: java-design-patterns
  - text: 类型描述对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用数据定义类型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 类型安全枚举
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不写子类的类型扩展
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: data-driven types instead of subclasses
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Type Object pattern: represent each kind as a data-driven type object instead of a subclass, so new types can be added without changing existing code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用类型对象模式（Type Object）：用数据驱动的类型对象表示每种类别而非子类，这样新增类型无需修改现有代码。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - strategy-pattern
    - prototype-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:type-object
---

Allow creation of flexible and extensible sets of related types.

### In plain words

Type Object pattern enables dynamic creation and management of flexible and extensible sets of related classes, ideal for developers seeking modularity without modifying existing codebase.

### When to use

- Use when you need to create an extensible set of related classes without modifying existing code.
- Ideal for scenarios where types and their behaviors need to be defined at runtime or in a flexible manner.
- Suitable for situations where the number of types is large and may change over time.
- The difference between the different 'types' of objects is the data, not the behaviour.

### Trade-offs

- Increases flexibility and extensibility of the code.
- Simplifies the addition of new types without modifying existing code.
- Enhances code readability by organizing related behaviors and properties.
- Can increase complexity if not managed properly.
- May lead to performance overhead due to dynamic type checking and handling.

Keywords: Abstraction, Code simplification, Data processing, Game programming, Extensibility, Instantiation, Object composition, Polymorphism
