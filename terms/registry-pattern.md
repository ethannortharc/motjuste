---
id: mj-aaf4pf62
slug: registry-pattern
name:
  zh: 注册表模式（Registry）
  en: Registry pattern
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 集中管理全局对象、供各处按名查找的统一入口
  en: Provides a well-known central object that other code uses to find and fetch shared objects by name.
checklist:
  - id: p1
    zh: 有一个众所周知的中心对象，保存共享对象或服务
    en: A central, well-known object holds a collection of shared objects or services
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 其他对象通过它这个唯一入口查找公共对象
    en: Other objects look up common objects through it as a single access point
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对象的创建与使用解耦
    en: Creation is decoupled from usage
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 实例化和生命周期受控，避免重复创建
    en: Instantiation and lifecycle are controlled, avoiding redundant creation
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: singleton-pattern
    boundary:
      zh: 单例模式保证某个类只有一个实例，注册表模式管理的是一组对象
      en: Singleton pattern ensures one class has a single instance; Registry pattern manages a whole collection of objects
    src: ai-draft-claude-sonnet-5-5
  - term: service-locator-pattern
    boundary:
      zh: 服务定位器专用于让客户端查找服务以解耦，注册表模式更通用，可存放各类共享对象
      en: Service Locator specifically lets clients find services to decouple them; Registry pattern is more general and holds any shared objects
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 全局对象登记处
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象注册中心
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按名字查找全局对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全局服务查找表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: global object registry
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: central lookup for shared objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Registry
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Registry pattern: a single well-known registry object holds the shared objects or services, provides one point of access for lookup, and controls their creation and lifecycle.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用注册表模式（Registry）：用一个众所周知的注册表对象保存共享对象或服务，提供唯一的查找入口，并控制它们的创建和生命周期。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - factory-pattern
    - service-locator-pattern
    - dependency-injection-pattern
    - multiton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:registry
---

Registry Design Pattern centralizes the creation and management of a global set of objects, providing a single point of access and ensuring controlled instantiation.

### In plain words

Registry is a well-known object that other objects can use to find common objects and services.

### When to use

- When you need to manage a global collection of objects.
- When you need to decouple the creation of objects from their usage.
- When you need to ensure a controlled lifecycle for objects, such as services or resources.
- When you want to avoid redundant creation of objects.

### Trade-offs

- Centralizes object management, making the application easier to maintain.
- Promotes reuse and sharing of objects, which can reduce memory footprint and initialization time.
- Facilitates decoupling between components.
- Can become a bottleneck if not implemented efficiently.
- May introduce a single point of failure if the registry is not designed to be fault-tolerant.
- Increases complexity in managing the lifecycle of objects.

Keywords: API design, Data access, Decoupling, Dependency management, Enterprise patterns, Instantiation
