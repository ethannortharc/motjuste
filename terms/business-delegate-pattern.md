---
id: mj-z14k6p5a
slug: business-delegate-pattern
name:
  zh: 业务委托模式（Business Delegate）
  en: Business Delegate pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 在表示层放一个代表对象，替它查找和调用业务服务，两层不直接相连
  en: A client-side stand-in that hides how business services are located and called, decoupling the presentation tier from them.
checklist:
  - id: p1
    zh: 位于表示层与业务层之间，作为抽象层
    en: Sits between the presentation tier and the business tier as an abstraction layer
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端调用委托对象，而不是直接调用业务服务
    en: Clients call the delegate instead of business services directly
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 封装业务对象的查找、连接和调用方式
    en: Encapsulates how to locate, connect to and invoke business objects
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可以编排对多个业务服务的调用
    en: Can orchestrate calls to multiple business services
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 服务位置或实现变化时，客户端代码不受影响
    en: Client code is unaffected when service location or implementation changes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-locator-pattern
    boundary:
      zh: 服务定位器只负责查找并返回服务，不封装对服务的调用和编排
      en: Service Locator only looks up and returns services; it does not wrap or orchestrate calls to them.
    src: ai-draft-claude-sonnet-5-5
  - term: session-facade-pattern
    boundary:
      zh: 会话外观模式位于业务层内部，为复杂子系统提供简化接口，而非面向客户端层的代理
      en: Session Facade lives inside the business tier and simplifies a complex subsystem, rather than acting as a client-side delegate.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Service Representative
    lang: en
    src: java-design-patterns
  - text: 业务代理层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务调用中间层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务层门面代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务委托
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: business tier proxy for clients
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: service call abstraction layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Business Delegate
    lang: en
    src: java-design-patterns
snippets:
  - text: Use a Business Delegate between the presentation tier and business services. Clients call the delegate, which hides service lookup, connection and invocation details and can orchestrate multiple services.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在表示层与业务服务之间使用业务委托（Business Delegate）。客户端只调用委托对象，由它隐藏服务的查找、连接和调用细节，并可编排多个服务。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - service-locator-pattern
    - session-facade-pattern
    - composite-entity-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:business-delegate
---

The Business Delegate pattern is a structural design pattern that adds an abstraction layer between the presentation and business tiers. By using the pattern we gain loose coupling between the tiers and encapsulate knowledge about how to locate, connect to, and interact with the business objects that make up the application.

### When to use

- You need loose coupling between presentation and business tiers or need to abstract service lookups.
- You want to orchestrate calls to multiple business services
- You want to encapsulate service lookups and service calls
- There is a need to abstract and encapsulate the communication between the client tier and business services

### Trade-offs

- Decoupling of Presentation and Business Tiers: Allows the client tier and business services to evolve independently.
- Location Transparency: Clients remain unaffected by changes in the location or the instantiation of business services.
- Reuse and Scalability: Business Delegate objects can be reused by multiple clients, and the pattern supports load balancing and scalability.
- Complexity: Introduces additional layers and abstractions, which may increase complexity.
- Performance Overhead: The additional indirection may incur a slight performance penalty.

Keywords: Business, Decoupling, Delegation, Enterprise patterns, Layered architecture
