---
id: mj-5c6z1spq
slug: session-facade-pattern
name:
  zh: 会话外观模式（Session Facade）
  en: Session Facade
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用一个会话组件封装多个业务对象，对外提供简单接口
  en: Provide a simplified interface to a complex subsystem, reducing complexity and coupling between client and business logic in enterprise applications.
checklist:
  - id: p1
    zh: 由单个会话组件对外封装多个业务对象
    en: A single session component fronts multiple business objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端调用粗粒度方法，而非多个细粒度方法
    en: Clients call coarse-grained methods instead of many fine-grained ones
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 业务对象之间的交互被封装在外观之后
    en: Interactions among business objects are encapsulated behind the facade
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 减少客户端与业务逻辑之间的远程调用和耦合
    en: Reduces remote calls and coupling between client and business logic
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: facade-pattern
    boundary:
      zh: 外观模式是通用的子系统简化接口，不特指会话组件或减少远程调用
      en: Facade pattern is the general simplified subsystem interface, not specifically a session component reducing remote calls
    src: ai-draft-claude-sonnet-5-5
  - term: service-layer-pattern
    boundary:
      zh: 服务层是应用的业务操作分层，不一定用于封装远程访问
      en: Service Layer is a layer of application operations, not necessarily wrapping remote access
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Session Facade pattern
    lang: en
    src: java-design-patterns
  - text: Remote Facade
    lang: en
    src: java-design-patterns
  - text: 业务层外观
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 远程外观
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 粗粒度接口封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 企业应用统一入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: coarse-grained wrapper over business objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: remote facade for enterprise beans
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Session Facade: expose one session component with coarse-grained methods that coordinate multiple business objects behind it, so clients make fewer remote calls and stay decoupled from business logic.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Session Facade（会话外观模式）：提供一个会话组件，用粗粒度方法协调背后的多个业务对象，让客户端减少远程调用并与业务逻辑解耦。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - data-transfer-object-dto-pattern
    - facade-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:session-facade
---

Provide a simplified interface to a complex subsystem, reducing complexity and coupling between client and business logic in enterprise applications.

### In plain words

Session Facade provides a simplified interface to complex business logic, reducing client complexity and minimizing network overhead by encapsulating interactions within a single session component.

### When to use

- When dealing with complex enterprise applications containing multiple business objects.
- To provide simplified API calls to clients, hiding the underlying complexity.
- When seeking improved performance and reduced network calls between clients and servers.

### Trade-offs

- Reduces complexity by providing a simpler interface to a subsystem.
- Improves performance by minimizing network traffic and reducing remote calls.
- Enhances modularity and maintainability by clearly separating business logic and client interactions.
- Can introduce additional layers that might increase initial complexity.
- Risk of creating overly broad facades that violate single responsibility principles.

Keywords: API design, Abstraction, Architecture, Business, Decoupling, Enterprise patterns, Facade, Layered architecture, Session management
