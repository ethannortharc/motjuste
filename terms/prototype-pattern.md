---
id: mj-darxhcn9
slug: prototype-pattern
name:
  zh: 原型模式
  en: Prototype pattern
type: code-pattern
domains:
  - engineering/patterns/creational
  - engineering/design-principles
definition:
  zh: 复制一个现成对象来创建新对象
  en: Creates new objects by copying an existing instance instead of constructing them from scratch.
checklist:
  - id: p1
    zh: 以一个原型实例作为模板
    en: A prototypical instance serves as the template
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通过克隆该实例来创建新对象
    en: New objects are created by cloning that instance
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端不直接实例化具体类
    en: Clients do not instantiate concrete classes directly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 克隆出的副本可以再独立调整
    en: The cloned copy can then be adjusted independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂模式通过工厂接口创建相关对象族，而不是克隆现有实例
      en: Abstract Factory creates families of related objects through a factory interface, rather than cloning an existing instance.
    src: ai-draft-claude-sonnet-5-5
  - term: builder-pattern
    boundary:
      zh: 建造者模式分步骤构造复杂对象，而非复制已有对象
      en: Builder pattern constructs a complex object step by step instead of copying an existing one.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Clone
    lang: en
    src: java-design-patterns
  - text: 克隆模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 复制对象创建
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拷贝现有对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 照着样板复制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: create objects by cloning
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: clone an existing object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: copy instance as template
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Prototype Pattern (Creational)
    lang: en
    src: semantic-anchors
  - text: 拷贝原型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象克隆模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: clone object pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: create objects by copying
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: cloning pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Prototype
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Prototype pattern: create new objects by cloning an existing prototypical instance instead of instantiating concrete classes directly, then adjust the copy as needed.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用原型模式（Prototype）：通过克隆现有的原型实例来创建新对象，而不是直接实例化具体类，再按需调整副本。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Prototype pattern: give objects a clone method and create new instances by copying a prototype through a common interface, so client code does not depend on concrete classes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 GoF 原型模式（Prototype Pattern）：让对象提供 clone 方法，通过统一接口复制原型实例来创建新对象，使客户端代码不依赖具体类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - singleton-pattern
    - composite-pattern
    - gof-design-patterns
    - builder-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:prototype
merged_from:
  - mj-z4mjk5qy
---

The Prototype pattern makes new objects by copying an existing one, the prototype, instead of building each of them from scratch.

### In plain words

Create an object based on an existing object through cloning.

### When to use

- When the classes to instantiate are specified at run-time, for example, by dynamic loading.
- To avoid building a class hierarchy of factories that parallels the class hierarchy of products.
- When instances of a class can have one of only a few different combinations of state. It may be more convenient to install a corresponding number of prototypes and clone them rather than instantiating the class manually, each time with the appropriate state.
- When object creation is expensive compared to cloning.
- When the concrete classes to instantiate are unknown until runtime.

### Trade-offs

- Hides the complexities of instantiating new objects.
- Reduces the number of classes.
- Allows adding and removing objects at runtime.
- Requires implementing a cloning mechanism which might be complex.
- Deep cloning can be difficult to implement correctly, especially if the classes have complex object graphs with circular references.

Keywords: Gang of Four, Instantiation, Object composition, Polymorphism

### More key points

- Objects expose a clone or copy method
- New objects are created by copying a prototype instance, not by calling a constructor of a concrete class
- Client code depends only on the prototype interface
- The copied object can then be modified independently
