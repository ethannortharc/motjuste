---
id: mj-pjewjwvv
slug: clean-architecture
name:
  zh: 整洁架构
  en: Clean Architecture
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/architectural
definition:
  zh: 依赖只指向内层业务核心的同心圆分层架构
  en: A layered design in concentric rings where source code dependencies point only inward toward the core business rules.
checklist:
  - id: p1
    zh: 依赖规则：依赖只能指向内层
    en: 'The Dependency Rule: Dependencies only point inward'
  - id: p2
    zh: 同心圆分层：实体 → 用例 → 接口适配器 → 框架与驱动
    en: 'Concentric circles: Entities → Use Cases → Interface Adapters → Frameworks & Drivers'
  - id: p3
    zh: 独立于框架：架构不依赖具体库
    en: 'Independent of frameworks: Architecture doesn''t depend on libraries'
  - id: p4
    zh: 可测试：业务规则无需 UI、数据库或外部元素即可测试
    en: 'Testable: Business rules testable without UI, database, or external elements'
  - id: p5
    zh: 独立于 UI：更换 UI 不影响业务规则
    en: 'Independent of UI: UI can change without changing business rules'
  - id: p6
    zh: 独立于数据库：业务规则不绑定数据库
    en: 'Independent of database: Business rules not bound to database'
  - id: p7
    zh: 独立于外部机构：业务规则不了解外部世界
    en: 'Independent of external agencies: Business rules don''t know about outside world'
  - id: p8
    zh: 尖叫架构：架构能体现系统的用途
    en: 'Screaming Architecture: Architecture reveals the intent of the system'
confusables:
  - term: hexagonal-architecture
    boundary:
      zh: 六边形架构以端口和适配器隔离核心，不强调同心圆的四层划分
      en: Hexagonal Architecture isolates the core via ports and adapters, without prescribing the four concentric layers
    src: ai-draft-claude-sonnet-5-5
  - term: onion-architecture-pattern
    boundary:
      zh: 洋葱架构与之相近，同样依赖向内，但层次命名和来源不同，不含尖叫架构等主张
      en: Onion Architecture is a close relative with inward dependencies but different layer naming and origin, without ideas like Screaming Architecture
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Clean Architecture according to Robert C. Martin
    lang: en
    src: semantic-anchors
  - text: Clean Architecture pattern
    lang: en
    src: java-design-patterns
  - text: 洋葱圈分层架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Uncle Bob 架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 依赖向内的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务核心在中间的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Uncle Bob architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: concentric layers architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dependency rule architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the code with Clean Architecture: concentric layers (Entities, Use Cases, Interface Adapters, Frameworks & Drivers) where dependencies point only inward. Keep business rules independent of UI, database and frameworks, and testable in isolation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用整洁架构（Clean Architecture）组织代码：同心圆分层（实体、用例、接口适配器、框架与驱动），依赖只能指向内层。业务规则独立于 UI、数据库和框架，并可单独测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - hexagonal-architecture
    - domain-driven-design
    - solid-principles
    - dependency-injection-pattern
    - layered-architecture-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:clean-architecture
---

Clean Architecture, formulated by Robert C. Martin, organises code into concentric layers whose dependencies point only inward toward the domain. Business rules sit at the centre, independent of frameworks, UI, and databases at the outer edges. The Dependency Rule keeps the core testable and insulated from external change.

### Core concepts

- **The Dependency Rule:** Dependencies only point inward
- **Concentric circles:** Entities → Use Cases → Interface Adapters → Frameworks & Drivers
- **Independent of frameworks:** Architecture doesn't depend on libraries
- **Testable:** Business rules testable without UI, database, or external elements
- **Independent of UI:** UI can change without changing business rules
- **Independent of database:** Business rules not bound to database
- **Independent of external agencies:** Business rules don't know about outside world
- **Screaming Architecture:** Architecture reveals the intent of the system
- **SOLID principles:** Foundation of the architecture
- **Key Proponent:** Robert C. Martin ("Uncle Bob")

### When to use

- Enterprise applications with complex business logic
- Systems requiring long-term maintainability
- When team size and turnover are high
- Projects where business rules must be protected from technology changes

### Criticism and later changes

- Jimmy Bogard, "Vertical Slice Architecture" (2018) — calls the "traditional layered/onion/clean architecture" monolithic in its approach and appropriate for only a minority of requests, criticizing mock-heavy tests and abstractions "around concepts that really shouldn't be abstracted"; the alternative offered is Vertical Slice Architecture
- Derek Comartin, "'Clean Architecture' and indirection. No thanks." (CodeOpinion) — dismisses canonical Clean Architecture examples as "useless indirection": the layering adds cost without paying for itself in typical systems
- The critiques converge: the dependency rule imposes a fixed indirection tax on every feature, while most changes cut across all layers anyway — the coupling Vertical Slice Architecture organizes around instead

Keywords: clean architecture, dependency rule, layers, Robert C. Martin, ports and adapters

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

To organize the system so that the core business logic remains independent from external concerns and frameworks.

### In plain words

Clean Architecture is a software design approach that isolates the core business logic from external concerns (like databases, frameworks, or UI) through strict layering and clear boundaries, ensuring that changes in one layer don't ripple through the entire system.

### When to use

- When you want to keep business rules independent of UI, database, or any other external agency
- When you need a high level of maintainability and testability in large applications
- When you aim to enforce clear boundaries among application layers

### Trade-offs

- High maintainability by isolating core logic from infrastructure details
- Enhanced testability through clear boundaries around the domain model
- Flexibility in replacing or upgrading external components without affecting core logic
- Initial complexity from enforcing strict layers and boundaries
- Potential overhead in smaller projects not requiring such rigid separation
- Requires disciplined team adherence to architecture rules

Keywords: Architecture, Decoupling, Domain, Inversion of control, Layered architecture, Modularity, Testing
