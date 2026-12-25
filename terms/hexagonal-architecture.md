---
id: mj-z62vssxn
slug: hexagonal-architecture
name:
  zh: 六边形架构（端口与适配器）
  en: Hexagonal Architecture (Ports & Adapters)
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/architectural
definition:
  zh: 核心业务居中，通过端口和适配器与外部系统对接的架构
  en: An architecture that places core domain logic at the center and connects it to external systems through ports and adapters.
checklist:
  - id: p1
    zh: 六边形结构：核心领域位于中心，与外部关注点隔离
    en: 'Hexagonal structure: Core domain at the center, isolated from external concerns'
  - id: p2
    zh: 端口：定义应用如何与外部通信的接口
    en: 'Ports: Interfaces defining how the application communicates'
  - id: p3
    zh: 适配器：连接外部系统的具体实现
    en: 'Adapters: Implementations that connect to external systems'
  - id: p4
    zh: 依赖倒置：依赖方向指向内部的领域
    en: 'Dependency inversion: Dependencies point inward toward the domain'
  - id: p5
    zh: 技术无关：核心逻辑不依赖框架或基础设施
    en: 'Technology independence: Core logic doesn''t depend on frameworks or infrastructure'
  - id: p6
    zh: 主动（驱动）适配器：用户界面、API 等入站方
    en: 'Primary/Driving adapters: User interfaces, APIs (inbound)'
  - id: p7
    zh: 被动（被驱动）适配器：数据库、消息队列等出站方
    en: 'Secondary/Driven adapters: Databases, message queues (outbound)'
  - id: p8
    zh: 可测试性：核心逻辑可独立测试
    en: 'Testability: Easy to test core logic in isolation'
confusables:
  - term: onion-architecture-pattern
    boundary:
      zh: 洋葱架构用同心圆分层，强调依赖向内，但不以端口和适配器为核心概念
      en: Onion Architecture organizes code in concentric layers with inward dependencies, without centering on ports and adapters.
    src: ai-draft-claude-sonnet-5-5
  - term: layered-architecture-pattern
    boundary:
      zh: 分层架构按上下层单向依赖，业务层通常依赖下面的数据层
      en: Layered Architecture stacks layers top-down, so business logic typically depends on the data layer below.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Ports and Adapters
    lang: en
    src: semantic-anchors
  - text: 端口适配器架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 六角架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 核心业务放中间外面接适配器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 端口和适配器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hexagon architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Hexagonal Architecture pattern
    lang: en
    src: java-design-patterns
  - text: 核心业务隔离外部的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 插拔式适配架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ports and adapters architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: core logic isolated from database and UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Hexagonal Architecture
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use Hexagonal Architecture (Ports & Adapters): keep the core domain at the center with no framework or infrastructure dependencies. Define ports as interfaces, implement driving adapters (API, UI) and driven adapters (database, queue), and point all dependencies inward.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用六边形架构（Hexagonal Architecture，端口与适配器）：核心领域放在中心，不依赖框架或基础设施。用接口定义端口，实现驱动适配器（API、UI）和被驱动适配器（数据库、队列），依赖一律指向内部。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - clean-architecture
    - domain-driven-design
    - separation-of-concerns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:hexagonal-architecture
merged_from:
  - mj-rytb4x4r
---

### Core concepts

- **Hexagonal structure:** Core domain at the center, isolated from external concerns
- **Ports:** Interfaces defining how the application communicates
- **Adapters:** Implementations that connect to external systems
- **Dependency inversion:** Dependencies point inward toward the domain
- **Technology independence:** Core logic doesn't depend on frameworks or infrastructure
- **Primary/Driving adapters:** User interfaces, APIs (inbound)
- **Secondary/Driven adapters:** Databases, message queues (outbound)
- **Testability:** Easy to test core logic in isolation
- **Symmetry:** All external interactions are treated uniformly
- **Key Proponent:** Alistair Cockburn (2005)

### When to use

- Applications requiring high testability
- Systems that need to support multiple interfaces (web, CLI, API)
- When you want to defer infrastructure decisions
- Microservices with clear domain boundaries

Keywords: hexagonal architecture, ports and adapters, Cockburn, isolation, boundaries

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

Hexagonal Architecture, also known as Ports and Adapters, is a design pattern that promotes decoupling of core business logic from external interfaces like databases and user interfaces. This architectural approach enhances maintainability and testability of software systems.

### In plain words

Hexagonal Architecture organizes an application into a central core of business logic surrounded by ports and adapters that manage interactions with external systems like user interfaces and databases, allowing the core to remain independent of external concerns.

### When to use

- The application needs to interact with multiple external systems.
- There is a requirement for high testability and maintainability.
- The application should remain unaffected by changes in external interfaces.

### Trade-offs

- Improved Testability: Allows the core functionality to be tested independently of external components.
- Flexibility: Facilitates the addition or replacement of components that interact with the application without modifying the core business logic.
- Maintainability: Reduces dependencies on external interfaces, simplifying upgrades and maintenance.
- Complexity: Introduces more abstractions and layers, which can complicate the system design and understanding.
- Overhead: Might be an over-engineering for simple applications, where simpler architectural patterns could suffice.

Keywords: Decoupling, Layered architecture
