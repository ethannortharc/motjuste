---
id: mj-jsrb9v71
slug: service-locator-pattern
name:
  zh: 服务定位器（Service Locator）
  en: Service Locator
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 通过中央注册表按需获取服务对象的模式
  en: Lets code obtain the objects it depends on by asking a central registry, instead of having them supplied.
checklist:
  - id: p1
    zh: 中央注册表持有服务实例或创建方式
    en: A central registry holds service instances or ways to create them
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端按名称或类型向定位器索取服务
    en: Clients ask the locator for a service by name or type
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端依赖抽象而非具体实现
    en: Clients depend on an abstraction, not the concrete implementation
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 服务实例可缓存并复用
    en: Service instances can be cached and reused
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dependency-injection-pattern
    boundary:
      zh: 依赖注入由外部把依赖传给对象，而不是对象主动去注册表查找
      en: Dependency Injection has dependencies passed in from outside rather than the object looking them up in a registry
    src: ai-draft-claude-sonnet-5-5
  - term: factory-pattern
    boundary:
      zh: 工厂模式负责创建对象，而不是从注册表中查找已有服务
      en: Factory pattern creates objects instead of looking up existing services in a registry
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Service Locator pattern
    lang: en
    src: java-design-patterns
  - text: Service Registry
    lang: en
    src: java-design-patterns
  - text: 服务注册表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 从容器里取服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全局取服务对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务查找器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: central lookup for dependencies
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Service Locator pattern: keep a central registry of services, have clients request them by name or type through the locator, and depend only on abstractions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务定位器（Service Locator）：用中央注册表管理服务，客户端按名称或类型向定位器索取，并只依赖抽象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-pattern
    - dependency-injection-pattern
    - singleton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:service-locator
---

The Service Locator pattern provides a method to decouple clients and services by using a central service registry.

### In plain words

The Service Locator pattern centralizes the logic for locating services, thereby decoupling clients from the concrete implementations of these services.

### When to use

- Use when you want to decouple service creation from client classes to reduce dependencies and improve code maintainability.
- Applicable in large-scale enterprise applications where multiple services are used and dependencies need to be managed centrally.
- Suitable when service instances need to be reused or shared among multiple clients.

### Trade-offs

- Decouples client and service classes, reducing code dependencies.
- Centralizes service management, making it easier to configure and manage services.
- Promotes reuse of service instances, which can improve performance and resource utilization.
- Can introduce a single point of failure if the Service Locator itself fails.
- May add complexity to the codebase, especially in terms of configuration and maintenance.
- Potential performance overhead due to the lookup mechanism.

Keywords: Decoupling, Dependency management, Enterprise patterns, Instantiation
