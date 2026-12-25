---
id: mj-89j989gr
slug: property-pattern
name:
  zh: Property 模式（动态属性）
  en: Property pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 运行时给对象动态增删改属性，不改类结构
  en: Lets objects gain, lose or change named attributes at runtime, so their shape is flexible rather than fixed by the class.
checklist:
  - id: p1
    zh: 对象持有一组动态的属性集合
    en: An object holds a dynamic set of properties
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 属性可在运行时添加、删除或修改
    en: Properties can be added, removed or modified at runtime
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 改变属性时无需修改类结构
    en: The class structure is not altered to change properties
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 同一个类的不同实例可以拥有不同的属性
    en: Different instances of a class can have different properties
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: decorator-pattern
    boundary:
      zh: 装饰器模式是用包装对象动态增加职责，而不是给对象挂一组可变属性
      en: Decorator pattern wraps an object to add responsibilities dynamically, rather than attaching a mutable set of properties to it.
    src: ai-draft-claude-sonnet-5-5
  - term: property-based-testing
    boundary:
      zh: 基于属性的测试是一种测试方法，这里的“属性”指不变量而不是对象字段
      en: Property pattern-Based Testing is a testing method where 'property' means an invariant, not an object field.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dynamic Properties
    lang: en
    src: java-design-patterns
  - text: Property Bag
    lang: en
    src: java-design-patterns
  - text: 属性袋
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 动态属性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 运行时加属性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 键值属性集合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: add attributes at runtime
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dynamic object attributes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Property
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Property pattern: let each object manage a dynamic set of properties that can be added, removed or modified at runtime without changing the class structure, so instances can differ.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 Property 模式（动态属性）：让每个对象管理一组动态属性，可在运行时添加、删除或修改，无需改变类结构，各实例可拥有不同属性。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - decorator-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:property
---

The Property design pattern allows dynamic addition, removal, or modification of object properties, offering a flexible solution for developers to customize object attributes at runtime.

### In plain words

Define and manage a dynamic set of properties for an object, allowing customization without altering its structure.

### When to use

- When you need to manage a flexible set of properties without altering the class structure.
- When properties need to be added or removed dynamically at runtime.
- When different instances of a class need different properties.

### Trade-offs

- Flexibility: Allows for the dynamic addition, removal, and modification of properties.
- Decoupling: Reduces dependencies between classes and their properties.
- Ease of Use: Simplifies the management of properties in large systems.
- Performance Overhead: Dynamic property management can introduce runtime overhead.
- Complexity: May increase the complexity of the code, making it harder to maintain and understand.
- Type Safety: Reduces type safety since properties are often managed as generic key-value pairs.

Keywords: Abstraction, Encapsulation, Interface, Object composition, Polymorphism
