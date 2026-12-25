---
id: mj-j954jarg
slug: multiton-pattern
name:
  zh: 多例模式（Multiton）
  en: Multiton
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 按键名管理多个唯一实例的单例扩展
  en: Limits a class to one instance per named key, kept in a registry with a global access point.
checklist:
  - id: p1
    zh: 类内部维护一个命名实例的映射表
    en: A class keeps a map of named instances
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个实例通过唯一的键获取
    en: Each instance is accessed through a unique key
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个键只对应一个实例
    en: Only one instance exists per key
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 提供全局访问入口，无需全局变量
    en: It provides a global access point without global variables
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: singleton-pattern
    boundary:
      zh: 单例模式整个类只有一个实例，没有按键区分
      en: Singleton pattern allows exactly one instance for the whole class, with no keys.
    src: ai-draft-claude-sonnet-5-5
  - term: multitenancy
    boundary:
      zh: 多租户模式是一套软件服务多个租户的架构，不是实例管理模式
      en: Multitenancy is an architecture where one installation serves many tenants, not an instance-management pattern.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Multiton pattern
    lang: en
    src: java-design-patterns
  - text: Registry of Singletons
    lang: en
    src: java-design-patterns
  - text: 多例模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带key的单例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单例注册表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按名字取唯一实例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: singleton per key
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: map of singletons
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: named singleton instances
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Multiton pattern: the class keeps a map of named instances, returns exactly one instance per unique key, and exposes a global access point without global variables.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用多例模式（Multiton）：类内部维护命名实例映射表，每个唯一键只对应一个实例，并提供全局访问入口而不使用全局变量。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:multiton
---

The Multiton pattern ensures a class has only unique named instances, providing a global point of access to them. Each named instance is accessed through a unique key.

### In plain words

The Multiton pattern is an extension of the Singleton pattern, offering a way to have a map of unique named instances instead of a single instance. This makes it a valuable design pattern for managing named instances efficiently.

### When to use

- A class must have named instances, but only one instance for each unique key.
- Global access to these instances is necessary without requiring global variables.
- You want to manage shared resources categorized by key.

### Trade-offs

- Ensures controlled access to instances based on key.
- The instances can be reached from anywhere, so they act as global state and make unit tests harder.
- Increased memory usage if not managed properly due to multiple instances.
- Potential issues with concurrency if not implemented with thread safety in mind.

Keywords: Decoupling, Instantiation, Object composition
