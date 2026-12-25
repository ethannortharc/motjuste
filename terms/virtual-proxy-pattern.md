---
id: mj-pf95nr5j
slug: virtual-proxy-pattern
name:
  zh: 虚拟代理（Virtual Proxy）
  en: Virtual Proxy
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用占位对象代替重对象，用到时才真正创建
  en: A placeholder that stands in for a heavyweight object, built only once somebody actually uses it.
checklist:
  - id: p1
    zh: 代理与真实对象实现相同的接口
    en: A proxy implements the same interface as the real object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 代理作为真实对象的占位替身
    en: The proxy stands in as a placeholder for the real object
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 真实对象直到首次需要时才创建
    en: The real object is not created until it is first needed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端调用代理，无需知道真实对象是否已创建
    en: Clients call the proxy without knowing whether the real object exists yet
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 真实对象创建或加载成本高
    en: The real object is expensive to create or load
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: lazy-loading-pattern
    boundary:
      zh: 懒加载是延迟初始化的通用思路，不一定通过同接口的代理对象实现
      en: Lazy Loading is the general idea of deferring initialization, not necessarily done through a same-interface proxy object
    src: ai-draft-claude-sonnet-5-5
  - term: proxy-pattern
    boundary:
      zh: 代理模式是泛指的代理模式，还包括远程、保护等用途，虚拟代理只是其中一种
      en: Proxy pattern is the general pattern, covering remote and protection uses too; virtual proxy is one specific kind
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Virtual Proxy pattern
    lang: en
    src: java-design-patterns
  - text: Lazy Initialization Proxy
    lang: en
    src: java-design-patterns
  - text: Virtual Surrogate
    lang: en
    src: java-design-patterns
  - text: 延迟创建的代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 占位替身对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用到才创建的代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 懒加载代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: placeholder for expensive object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: proxy that creates object on demand
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Virtual Proxy: a stand-in object implementing the same interface as the expensive real object, which creates the real object only on first use and then delegates to it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用虚拟代理（Virtual Proxy）：代理对象与昂贵的真实对象实现相同接口，仅在首次使用时才创建真实对象，之后把调用转发给它。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - proxy-pattern
    - lazy-loading-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:virtual-proxy
---

The Virtual Proxy Design Pattern saves resources by creating an expensive object only when it is needed. Until then a stand-in with the same interface takes its place.

### In plain words

The virtual proxy pattern allows a representative class to stand in for another class to control access to it, particularly for resource-intensive operations.

### When to use

- Object creation is resource-intensive, and not all instances are utilized immediately or ever.
- The performance of a system can be significantly improved by deferring the creation of objects until they are needed.
- There is a need for control over resource usage in systems dealing with large quantities of high-overhead objects.

### Trade-offs

- Reduces memory usage by deferring object creation.
- Can improve performance by delaying heavy operations until needed.
- Introduces complexity in the codebase.
- Can lead to unexpected behaviors if not handled properly, especially in multithreaded environments.

Keywords: Caching, Decoupling, Lazy initialization
