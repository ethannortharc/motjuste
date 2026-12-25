---
id: mj-ny3z08ba
slug: gateway-pattern
name:
  zh: 网关模式
  en: Gateway pattern
type: code-pattern
domains:
  - engineering/patterns/integration
definition:
  zh: 用一个统一接口封装对外部服务的访问
  en: Wraps access to an external system behind one interface, keeping the rest of the code independent of its details.
checklist:
  - id: p1
    zh: 有专门的网关对象或类封装对外部系统或API的访问
    en: A dedicated gateway object or class wraps access to an external system or API
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 向应用提供简单统一的接口
    en: It exposes a simple, unified interface to the application
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用代码依赖网关，而不是外部API细节
    en: Application code depends on the gateway, not on the external API details
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 网关可被替换或模拟以便测试
    en: The gateway can be replaced or mocked for testing
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: facade-pattern
    boundary:
      zh: 外观为内部复杂子系统提供简化接口，而网关封装的是外部系统
      en: Facade pattern simplifies an internal complex subsystem, whereas Gateway pattern wraps an external system.
    src: ai-draft-claude-sonnet-5-5
  - term: adapter-pattern
    boundary:
      zh: 适配器把一个接口转换成另一个期望的接口，重点是兼容而非封装外部访问
      en: Adapter pattern converts one interface into another expected one, focusing on compatibility rather than encapsulating external access.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Service Gateway
    lang: en
    src: java-design-patterns
  - text: 外部服务封装层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调用第三方的封装类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 远程服务接入层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrapper around external service
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: remote service access layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Gateway
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Gateway pattern: wrap all access to the external service or API in a dedicated gateway class with a simple, unified interface, so application code never depends on the remote API''s details and the gateway can be mocked in tests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用网关模式（Gateway）：用专门的网关类封装对外部服务或API的所有访问，提供简单统一的接口，应用代码不依赖远程API细节，测试时可替换为模拟对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - facade-pattern
    - adapter-pattern
    - proxy-pattern
    - microservices-api-gateway-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:gateway
---

The Gateway design pattern simplifies the integration of APIs and the interaction with remote services. It provides a unified and simplified interface to external systems, enhancing the maintainability and architecture of applications. By encapsulating these interactions, the Gateway pattern ensures loose coupling and promotes a more modular and scalable software design, making it essential for robust and efficient application development.

### In plain words

Gateway can provide an interface which lets internal system to utilize external service.

### Trade-offs

- The Gateway design pattern reduces complexity by abstracting the details of external APIs and services behind a simpler interface.
- Promotes loose coupling between the application and its dependencies on external systems.
- Makes the system easier to test and maintain.
- Introduces an additional layer that could potentially impact performance.
- Requires careful design to avoid creating a monolithic gateway that becomes a bottleneck.

Keywords: API design, Data access, Decoupling, Enterprise patterns
