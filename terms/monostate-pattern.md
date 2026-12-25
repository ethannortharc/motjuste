---
id: mj-dswczvaa
slug: monostate-pattern
name:
  zh: 单态模式（Monostate）
  en: Monostate
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 多个实例共享同一份状态的类设计
  en: A class design in which all instances share the same underlying state, giving singleton-like behaviour without restricting instance count.
checklist:
  - id: p1
    zh: 类可以创建多个实例
    en: Multiple instances of the class can be created
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 所有实例共享同一份状态
    en: All instances share the same state
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 状态存放在共享结构中，如静态字段
    en: State lives in a common shared structure, such as static fields
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通过一个实例改状态，其他实例都能看到
    en: Changing state through one instance is visible in all others
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: singleton-pattern
    boundary:
      zh: 单例限制类只能有一个实例，而单态允许多个实例
      en: Singleton pattern restricts a class to one instance, while Monostate allows many instances
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Monostate pattern
    lang: en
    src: java-design-patterns
  - text: Borg
    lang: en
    src: java-design-patterns
  - text: 伪单例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 共享状态的多实例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Borg 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实例不同状态相同
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: shared state instances
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Borg pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Monostate pattern: allow multiple instances of the class, but have all of them share the same state through a common shared structure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用单态模式（Monostate）:允许创建多个实例，但所有实例通过共同的共享结构使用同一份状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - flyweight-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:monostate
---

The Monostate pattern is an alternative approach to achieving a singleton-like behavior in object-oriented design, ensuring a shared state. It enforces a unique behavior where all instances of a class share the same state. Unlike the Singleton pattern, which restricts a class to a single instance, Monostate allows for multiple instances but ensures they all have a shared state.

### In plain words

Monostate allows multiple instances of a class to share the same state by channeling their state management through a common shared structure. This ensures consistent state across all instances while maintaining the facade of independent objects.

### When to use

- All instances of a class must share the same state, and a change in one has to show in all.
- Callers should work with ordinary instances and need not know that the state is shared.
- Subclasses should be able to add or change behavior while sharing the same state, which a singleton makes hard.
- Shared state is needed, but it should stay behind ordinary instances and not be reached as a global variable.
- An existing system expects instances and cannot easily change to a single global object.
- Configuration has to be the same in every part of an application.

### Trade-offs

- Provides a shared state without restricting the creation of multiple instances.
- Ensures consistency of data across instances.
- Can lead to hidden dependencies due to shared state, making the system harder to understand and debug.
- Reduces the flexibility to have instances with independent states.

Keywords: Encapsulation, Instantiation, Object composition, Persistence, Polymorphism
