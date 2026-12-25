---
id: mj-d54qymy9
slug: proxy-pattern
name:
  zh: 代理模式
  en: Proxy pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 用一个替身代表另一个对象，由它控制对原对象的访问
  en: Provides a surrogate object standing in for another one, in order to control access to the original.
checklist:
  - id: p1
    zh: 由代理对象代替真实对象
    en: A proxy object stands in for the real object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 代理对外提供与真实对象相同的接口
    en: The proxy exposes the same interface as the real object
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端只能通过代理访问真实对象
    en: Clients access the real object only through the proxy
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 代理负责控制访问，如检查、日志、延迟初始化或远程处理
    en: The proxy controls access, e.g. checks, logging, lazy initialization or remote handling
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: decorator-pattern
    boundary:
      zh: 装饰器模式是为对象动态增加功能，而代理模式的重点是控制访问
      en: Decorator pattern adds new behavior to an object, whereas Proxy pattern's focus is controlling access to it.
    src: ai-draft-claude-sonnet-5-5
  - term: adapter-pattern
    boundary:
      zh: 适配器模式是转换接口以适配不兼容的类，而代理模式保持接口不变
      en: Adapter pattern converts one interface into another for compatibility, whereas Proxy pattern keeps the interface the same.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Surrogate
    lang: en
    src: java-design-patterns
  - text: 替身对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 中间代理类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 访问控制中间层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 占位代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stand-in object for access control
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: surrogate object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: wrapper that controls access
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Proxy Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 访问控制包装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 懒加载包装对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrapper that lazy loads an object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 代理模式（GoF Proxy）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Proxy
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Proxy pattern: put a surrogate object with the same interface in front of the real object, and have all client access go through it to control access (e.g. lazy initialization, logging, access checks).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用代理模式（Proxy）：在真实对象前放置接口相同的替身对象，所有客户端访问都经过它，以控制访问（如延迟初始化、日志、权限检查）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Proxy pattern: create a proxy class implementing the same interface as the real subject, holding a reference to it, and controlling access (lazy loading, caching, protection or remote access) before forwarding calls.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用代理模式（GoF Proxy）：创建与真实对象接口相同的代理类，持有其引用，在转发调用前控制访问（延迟加载、缓存、权限保护或远程访问）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - ambassador-pattern
    - decorator-pattern
    - facade-pattern
    - gof-design-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:proxy
merged_from:
  - mj-5vmhv6mb
---

The Proxy pattern puts a stand-in with the same interface in front of an object. The stand-in decides whether, when and how a call reaches the object.

### In plain words

You talk to a representative that looks just like the real object and controls access to it.

### When to use

- Control access to another object
- Lazy initialization
- Implement logging
- Facilitate network connection
- Count references to an object
- Provide a local representation for an object that is in a different address space.

### Trade-offs

- Controlled Access: Proxies control access to the real object, allowing for checks, logging, or other operations.
- Lazy Initialization: Proxies can delay the creation and initialization of resource-intensive objects until they are needed.
- Remote Proxy Handling: Simplifies interaction with remote objects by handling the network communication.
- Overhead: Adding a proxy introduces additional layers that might add overhead.
- Complexity: Increases the complexity of the system by adding more classes.

Keywords: Decoupling, Encapsulation, Gang of Four, Lazy initialization, Proxy, Security, Wrapping

### More key points

- Proxy implements the same interface as the real subject
- Proxy holds a reference to the real subject
- Clients call the proxy exactly as they would the real object
- Proxy controls access, e.g. lazy creation, permission checks, caching or remote calls
- Proxy forwards requests to the real subject when allowed
