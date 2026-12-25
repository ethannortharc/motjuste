---
id: mj-pngmyqtt
slug: fowler-patterns
name:
  zh: PEAA（企业应用架构模式）
  en: Patterns of Enterprise Application Architecture (PEAA)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: Martin Fowler 总结的企业应用架构模式目录
  en: A catalog of enterprise application architecture patterns by Martin Fowler, covering domain logic, data access, object-relational mapping, web presentation, distribution, and concurrency.
checklist:
  - id: p1
    zh: 领域逻辑模式：事务脚本、领域模型、表模块、服务层
    en: 'Domain Logic Patterns: Transaction Script, Domain Model, Table Module, Service Layer'
  - id: p2
    zh: 数据源架构模式：表数据网关、行数据网关、活动记录、数据映射器
    en: 'Data Source Architectural Patterns: Table Data Gateway, Row Data Gateway, Active Record, Data Mapper'
  - id: p3
    zh: 对象关系行为模式：工作单元、标识映射、延迟加载
    en: 'Object-Relational Behavioral Patterns: Unit of Work, Identity Map, Lazy Load'
  - id: p4
    zh: 对象关系结构模式：标识字段、外键映射、关联表映射、依赖映射、嵌入值、序列化大对象、单表继承、类表继承等
    en: 'Object-relational structural patterns: Identity Field, Foreign Key Mapping, Association Table Mapping, Dependent Mapping, Embedded Value, Serialized LOB, Single Table and Class Table Inheritance and others'
  - id: p5
    zh: 对象关系元数据映射模式：元数据映射、查询对象、仓储
    en: 'Object-Relational Metadata Mapping Patterns: Metadata Mapping, Query Object, Repository'
  - id: p6
    zh: Web 表现模式：MVC、页面控制器、前端控制器、模板视图、转换视图、两步视图、应用控制器
    en: 'Web Presentation Patterns: Model View Controller, Page Controller, Front Controller, Template View, Transform View, Two Step View, Application Controller'
  - id: p7
    zh: 分布模式：远程外观、数据传输对象
    en: 'Distribution Patterns: Remote Facade, Data Transfer Object'
  - id: p8
    zh: 离线并发模式：乐观离线锁、悲观离线锁、粗粒度锁、隐式锁
    en: 'Offline Concurrency Patterns: Optimistic Offline Lock, Pessimistic Offline Lock, Coarse-Grained Lock, Implicit Lock'
confusables:
  - term: enterprise-integration-patterns
    boundary:
      zh: 企业集成模式讲的是系统间基于消息的集成，而非单个应用内部的架构
      en: Enterprise Integration Patterns covers messaging-based integration between systems, not the architecture inside one application
    src: ai-draft-claude-sonnet-5-5
  - term: domain-driven-design
    boundary:
      zh: 领域驱动设计是围绕领域建模的方法论，PEAA 是一套分类的实现模式目录
      en: Domain-Driven Design is a methodology centered on domain modeling; PEAA is a catalog of implementation patterns
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Patterns of Enterprise Application Architecture according to Martin Fowler
    lang: en
    src: semantic-anchors
  - text: Fowler patterns
    lang: en
    src: semantic-anchors
  - text: PEAA patterns
    lang: en
    src: semantic-anchors
  - text: Enterprise patterns
    lang: en
    src: semantic-anchors
  - text: Fowler 企业架构模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 企业应用架构模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Fowler 那本企业模式书
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: PEAA 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Fowler enterprise patterns
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Martin Fowler architecture patterns
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Fowler''s Patterns of Enterprise Application Architecture (PEAA): name the pattern from its catalog, such as Transaction Script, Data Mapper, Unit of Work, Repository, or Front Controller. Choose each by its category: domain logic, data source, object-relational, web presentation, distribution, or offline concurrency.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 Fowler 的企业应用架构模式（PEAA）：从目录中点名具体模式，如事务脚本、数据映射器、工作单元、仓储或前端控制器。按类别选择：领域逻辑、数据源、对象关系、Web 表现、分布或离线并发。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-driven-design
    - hexagonal-architecture
    - clean-architecture
tasks:
  - id: code-pattern/shop-backend
    prompt: 'Design the server side of an online shop''s ordering system: its layers, how domain logic is organized, how objects are stored in the relational database, and how web requests are handled. Answer as an outline that names the building blocks you use. Approach: {{term}}.'
    output: outline
    zh: 设计网店下单系统的服务端：分层、领域逻辑怎么组织、对象怎么存进关系数据库、网页请求怎么处理，用大纲写出并点名用到的构件，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:fowler-patterns
---

### Core concepts

- **Domain Logic Patterns:** Transaction Script, Domain Model, Table Module, Service Layer
- **Data Source Architectural Patterns:** Table Data Gateway, Row Data Gateway, Active Record, Data Mapper
- **Object-Relational Behavioral Patterns:** Unit of Work, Identity Map, Lazy Load
- **Object-Relational Structural Patterns:** Identity Field, Foreign Key Mapping, Association Table Mapping, Dependent Mapping, Embedded Value, Serialized LOB, Single Table Inheritance, Class Table Inheritance, Concrete Table Inheritance
- **Object-Relational Metadata Mapping Patterns:** Metadata Mapping, Query Object, Repository
- **Web Presentation Patterns:** Model View Controller, Page Controller, Front Controller, Template View, Transform View, Two Step View, Application Controller
- **Distribution Patterns:** Remote Facade, Data Transfer Object
- **Offline Concurrency Patterns:** Optimistic Offline Lock, Pessimistic Offline Lock, Coarse-Grained Lock, Implicit Lock
- **Session State Patterns:** Client Session State, Server Session State, Database Session State
- **Base Patterns:** Gateway, Mapper, Layer Supertype, Separated Interface, Registry, Value Object, Money, Special Case, Plugin, Service Stub, Record Set
- **Key Proponent:** Martin Fowler ("Patterns of Enterprise Application Architecture", 2002)

### When to use

- Designing complex enterprise applications with data persistence
- Building layered architectures with clear separation of concerns
- Working with object-relational mapping and database interactions
- Designing web applications with proper presentation layer patterns
- Managing distributed system communication
- Handling concurrency in multi-user enterprise systems
- Creating maintainable and testable enterprise code

### Criticism and later changes

- The online catalog is content-unchanged since its "original 2003 publication", and the planned follow-up volumes (eaaDev) have been "pretty much frozen" since 2006 — the catalog reflects the J2EE/.NET era, not current distributed and frontend-heavy practice

Keywords: enterprise, architecture, patterns, design-patterns, orm
