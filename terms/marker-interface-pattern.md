---
id: mj-p08v4s92
slug: marker-interface-pattern
name:
  zh: 标记接口（Marker Interface）
  en: Marker Interface
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 不含任何方法、仅用来给类打标记的空接口
  en: An interface with no members, used only to tag classes as having a certain capability or property.
checklist:
  - id: p1
    zh: 接口不声明任何方法
    en: Interface declares no methods
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 类通过实现它来表明某种特殊行为或能力
    en: A class implements it to signal a special behavior or capability
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可通过类型在编译期检查该标记
    en: The marker can be checked at compile time via types
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在不改变类行为的情况下附加元数据
    en: It adds metadata without changing the class's behavior
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: separated-interface-pattern
    boundary:
      zh: 分离接口把接口定义放进独立包以解耦，接口本身有方法
      en: Separated Interface places an interface with methods in a separate package to decouple; it is not empty.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Marker Interface pattern
    lang: en
    src: java-design-patterns
  - text: Marker
    lang: en
    src: java-design-patterns
  - text: Tagging Interface
    lang: en
    src: java-design-patterns
  - text: 空接口标记
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 标签接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给类打标签的接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 没有方法的接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: empty interface marker
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: interface with no methods
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Marker Interface pattern: declare an empty interface with no methods and have classes implement it to signal a capability, so it can be checked by type at compile time.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用标记接口（Marker Interface）模式：声明一个不含任何方法的空接口，让类实现它来表明某种能力，并可在编译期通过类型检查。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:marker-interface
---

The Marker Interface pattern is used to convey metadata about a class in a type-safe manner. Interfaces that have no method declarations are known as marker interfaces. They are used to indicate that a class implementing such an interface possesses some special behavior or capability.

### In plain words

The Marker Interface design pattern uses empty interfaces to signal or define certain properties and behaviors of objects in a type-safe way, without requiring specific method implementations.

### Trade-offs

- Enables type checking at compile time, allowing developers to use polymorphism to write cleaner and more flexible code.
- Allows the addition of metadata to classes without altering their actual behavior.
- Can lead to empty interfaces in the codebase, which some may consider as not clean or clear in purpose.
- Does not enforce any method implementations, which can lead to runtime errors if not properly handled.

Keywords: Encapsulation, Interface, Polymorphism
