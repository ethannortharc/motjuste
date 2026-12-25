---
id: mj-9hgh3b3t
slug: lazy-loading-pattern
name:
  zh: 懒加载
  en: Lazy Loading
type: code-pattern
domains:
  - engineering/patterns/performance-optimization
definition:
  zh: 等到真正要用时才创建对象或加载资源
  en: Delays creating an object or loading a resource until the moment it is actually needed, saving memory and startup time.
checklist:
  - id: p1
    zh: 对象或资源的创建推迟到首次真正使用时
    en: Object or resource creation is deferred until first actual use
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 应用启动时不加载开销大的内容
    en: Nothing expensive is loaded at application startup
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 创建后保留并复用，而不是重复创建
    en: Once created, the object is kept and reused rather than recreated
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 适用于创建成本高且未必会用到的对象
    en: Suited to objects that are costly to create and might not be used
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: proxy-pattern
    boundary:
      zh: 代理是控制访问的替身对象，可用来实现懒加载，但本身不等于推迟创建
      en: Proxy pattern is a surrogate controlling access; it can implement lazy loading but is not itself deferral of creation.
    src: ai-draft-claude-sonnet-5-5
  - term: singleton-pattern
    boundary:
      zh: 单例保证只有一个实例，不关心何时创建
      en: Singleton pattern guarantees a single instance and is not about when it is created.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Lazy Loading pattern
    lang: en
    src: java-design-patterns
  - text: Lazy Initialization
    lang: en
    src: java-design-patterns
  - text: 延迟加载
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按需加载
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用到再加载
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 延迟初始化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: load on demand
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: deferred initialization
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: just-in-time loading
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Lazy Loading pattern: don''t create the expensive object or load the resource at startup. Initialize it on first actual use and reuse it afterwards.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用懒加载（Lazy Loading）：启动时不创建开销大的对象、不加载资源，等到首次真正使用时再初始化，之后复用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - proxy-pattern
    - singleton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:lazy-loading
---

The Lazy Loading design pattern defers object initialization until the object is actually needed, minimizing memory usage and reducing startup times. This technique is crucial for optimizing application performance.

### In plain words

The Lazy Loading pattern defers the creation of an object or resource until it's actually needed, optimizing memory usage and improving performance.

### When to use

- An object is resource-intensive to create and might not always be used.
- You need to delay object creation to optimize memory usage or improve startup times.
- Loading data or resources should happen just-in-time rather than at application startup.

### Trade-offs

- Reduces memory usage by initializing objects only when required.
- Improves application startup performance by postponing expensive object creation.
- Complexity in implementation if objects are interdependent.
- Risk of latency spikes if initialization occurs at an unexpected point.

Keywords: Instantiation, Memory management, Optimization, Performance, Persistence, Resource management
