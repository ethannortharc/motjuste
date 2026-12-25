---
id: mj-jztwee0r
slug: singleton-pattern
name:
  zh: 单例模式（Singleton）
  en: Singleton pattern
type: code-pattern
domains:
  - engineering/patterns/creational
  - engineering/design-principles
definition:
  zh: 保证一个类只有一个实例，并提供统一的访问入口
  en: Limits a class to a single instance and gives the whole program one known way to reach it.
checklist:
  - id: p1
    zh: 该类只允许存在一个实例
    en: The class allows exactly one instance to exist
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由类自己控制实例化，例如私有构造函数
    en: The class itself controls its own instantiation, e.g. a private constructor
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 提供一个众所周知的全局访问点返回唯一实例
    en: A well-known global access point returns the sole instance
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 所有调用方拿到的都是同一个实例
    en: Every caller receives the same instance
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 创建实例时能安全处理并发访问
    en: Concurrent access is handled safely when the instance is created
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: multiton-pattern
    boundary:
      zh: 多例模式按名字管理多个唯一实例，而单例只有一个
      en: Multiton keeps several unique named instances, whereas Singleton pattern keeps just one
    src: ai-draft-claude-sonnet-5-5
  - term: monostate-pattern
    boundary:
      zh: 单态模式允许创建多个对象，但它们共享同一份状态
      en: Monostate allows many instances that all share the same state, instead of limiting to one instance
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Single Instance
    lang: en
    src: java-design-patterns
  - text: 全局唯一对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只能创建一个对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单实例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全局共享实例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: only one instance of a class
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: global single object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Singleton Pattern (Creational)
    lang: en
    src: semantic-anchors
  - text: 只能new一次的类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全局单个实例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单件模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: class with only one instance
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: global shared instance
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one object only
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 单例模式（GoF Singleton）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Singleton
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Implement this as a Singleton: the class permits only one instance, controls its own creation, and exposes a global access point returning that instance. Make creation thread-safe.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请用单例模式（Singleton）实现：该类只允许一个实例，由类自己控制创建，并提供全局访问点返回该实例。创建过程需线程安全。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Singleton pattern: make the constructor private, create exactly one instance, and expose it through a static accessor. Prefer dependency injection of a single instance if testability matters.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用单例模式（GoF Singleton）：构造函数设为私有，只创建一个实例，并通过静态方法对外提供。若重视可测试性，优先考虑依赖注入单个实例。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - factory-method-pattern
    - prototype-pattern
    - gof-design-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-opus-5-6
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:singleton
merged_from:
  - mj-69603yec
---

The Singleton pattern limits a class to one instance and gives the whole program one known way to reach it.

### In plain words

Ensures that only one object of a particular class is ever created.

### When to use

- There must be exactly one instance of a class, and it must be accessible to clients from a well-known access point
- When the sole instance should be extensible by subclassing, and clients should be able to use an extended instance without modifying their code

### Trade-offs

- Controlled access to the single instance.
- Reduced namespace pollution.
- Allows refinement of operations and representation.
- Permits a variable number of instances (more than one, if desired).
- More flexible than class operations.
- Difficult to test due to global state.
- Potentially more complex lifecycle management.
- Can introduce bottlenecks if used in a concurrent context without careful synchronization.

Keywords: Gang of Four, Instantiation, Lazy initialization, Resource management

### More key points

- The class has exactly one instance
- The constructor is not publicly callable
- A static accessor returns the sole instance
- The instance is created by the class itself, often on first use
- Consumers share the same global state through that instance
