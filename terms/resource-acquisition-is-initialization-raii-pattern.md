---
id: mj-9h406y2r
slug: resource-acquisition-is-initialization-raii-pattern
name:
  zh: RAII（资源获取即初始化）
  en: Resource Acquisition Is Initialization (RAII)
type: code-pattern
domains:
  - engineering/patterns/resource-management
definition:
  zh: 把资源的获取释放绑定到对象的创建销毁上
  en: 'Ties the life of a resource to the life of an object: opened when the object is made, released as soon as it goes away.'
checklist:
  - id: p1
    zh: 资源在对象的构造或初始化时获取
    en: Resource is acquired in the object's constructor or initialization
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对象离开作用域或销毁时自动释放资源
    en: Resource is released automatically when the object's scope ends or it is destroyed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 抛出异常时资源同样会被释放
    en: Release still happens when an exception is thrown
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 调用方无需手动释放资源
    en: Callers do not manually release the resource
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: object-pool-pattern
    boundary:
      zh: 对象池模式是复用一批对象以省创建开销，而不是把资源释放绑定到对象生命周期
      en: Object Pool reuses a set of objects to save creation cost, rather than tying release to an object's lifetime
    src: ai-draft-claude-sonnet-5-5
  - term: execute-around-pattern
    boundary:
      zh: 环绕执行用包裹的前后操作来管理资源，而 RAII 靠对象自身的生命周期
      en: Execute Around pattern wraps before/after operations around a block, whereas RAII relies on the object's own lifetime
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Resource Acquisition Is Initialization (RAII) pattern
    lang: en
    src: java-design-patterns
  - text: RAII
    lang: en
    src: java-design-patterns
  - text: Scope-based Resource Management
    lang: en
    src: java-design-patterns
  - text: 作用域自动释放资源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象销毁时自动清理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 构造获取析构释放
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动关闭资源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: automatic cleanup on scope exit
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use RAII: acquire the resource in the object''s constructor and release it automatically when the object goes out of scope, including when exceptions are thrown. Callers must not release it manually.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 RAII（资源获取即初始化）：在对象构造时获取资源，离开作用域时自动释放，包括抛出异常的情况。调用方不应手动释放。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - object-pool-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-opus-5-6
upstream_key: java-design-patterns:resource-acquisition-is-initialization
---

Ensure efficient resource management by tying the resource lifecycle to object lifetime, utilizing the RAII pattern.

### In plain words

The RAII pattern allows for exception-safe resource management, ensuring robust handling of critical resources.

### When to use

- Use RAII to manage resources such as file handles, network connections, and memory.
- Suitable in environments where deterministic resource management is crucial, such as real-time systems or applications with strict resource constraints.

### Trade-offs

- Automatic and deterministic resource management.
- Reduces the likelihood of resource leaks.
- Enhances code readability and maintainability by clearly defining the scope of resource usage.
- May introduce complexity in understanding object lifetimes.
- Requires careful design to ensure all resources are correctly encapsulated.

Keywords: Encapsulation, Memory management, Resource management
