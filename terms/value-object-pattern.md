---
id: mj-brv2h3et
slug: value-object-pattern
name:
  zh: 值对象（Value Object）
  en: Value Object
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 只由属性值决定、没有身份标识的小型不可变对象，值相同就算相等
  en: A small immutable object defined entirely by its attributes rather than by an identity, and compared by value.
checklist:
  - id: p1
    zh: 对象创建后不可修改
    en: Object is immutable after creation
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 相等性由属性值决定，而非身份
    en: Equality is based on attribute values, not identity
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 没有概念上的身份
    en: Has no conceptual identity
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 表示领域中一组描述性属性
    en: Represents a descriptive set of attributes of the domain
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-transfer-object-dto-pattern
    boundary:
      zh: DTO 只是在层间搬运数据，通常可变，不强调值语义
      en: DTO merely carries data between layers, is often mutable, and does not stress value semantics.
    src: ai-draft-claude-sonnet-5-5
  - term: flyweight-pattern
    boundary:
      zh: 享元模式通过共享对象节省内存，重点是共享而非值相等
      en: Flyweight pattern shares objects to save memory, focusing on sharing rather than value equality.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Value Object pattern
    lang: en
    src: java-design-patterns
  - text: 值相等的不可变对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按值比较的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不可变数据对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 没有ID的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: immutable object compared by value
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: object with no identity
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Model this as a Value Object: immutable, no identity, and equal to another instance whenever all its attributes are equal.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 将其建模为值对象（Value Object）：不可变、没有身份，当所有属性相同时即视为相等。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - flyweight-pattern
    - builder-pattern
    - prototype-pattern
    - singleton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:value-object
---

The Value Object pattern creates immutable objects that represent a descriptive aspect of the domain with no conceptual identity. Two value objects with the same attributes are interchangeable.

### In plain words

Value objects are equal when their attributes have the same value.

### When to use

- When a set of attributes together describes something that has no identity of its own.
- When the equality of the objects is based on the value of the properties, not the identity.
- When you need to ensure that objects cannot be altered once created.

### Trade-offs

- Simplifies code by making objects immutable.
- Thread-safe as the object's state cannot change after creation.
- Easier to reason about and maintain.
- Creating a new object for every change can be less efficient for complex objects.
- Increased memory usage due to the creation of multiple objects representing different states.

Keywords: Domain, Encapsulation, Enterprise patterns, Immutable
