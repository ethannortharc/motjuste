---
id: mj-tcbp7qys
slug: onion-architecture-pattern
name:
  zh: 洋葱架构
  en: Onion Architecture
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 领域核心居中、依赖只由外层指向内层的分层架构
  en: A layered design with the domain model at the centre, where dependencies point only inward and infrastructure sits outermost.
checklist:
  - id: p1
    zh: 业务规则位于中心的领域层
    en: Business rules live in the central domain layer
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 领域层独立，不依赖外层或框架
    en: Domain is independent and does not depend on outer layers or frameworks
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用层编排用例并依赖领域层
    en: Application layer orchestrates use cases and depends on domain
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 基础设施（Web、数据库、API）在外层并向内依赖
    en: Infrastructure (web, database, API) is in the outer layer and depends inward
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 用例无需HTTP或数据库即可测试
    en: Use cases are testable without HTTP or database setup
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hexagonal-architecture
    boundary:
      zh: 六边形架构用端口与适配器组织内外交互，而不是同心圆分层
      en: Hexagonal architecture organizes inside-outside interaction via ports and adapters rather than concentric layers
    src: ai-draft-claude-sonnet-5-5
  - term: clean-architecture
    boundary:
      zh: 整洁架构是相近的同心圆思想，分层更明确，属于后来的另一种表述
      en: Clean Architecture is a closely related concentric-layer formulation with more explicitly defined layers
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Onion Architecture pattern
    lang: en
    src: java-design-patterns
  - text: Dependency-rule-first architecture
    lang: en
    src: java-design-patterns
  - text: 洋葱式分层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 依赖指向核心的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 领域在中心的分层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务核心居中架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: domain-centered layered architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dependencies point inward
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the code with Onion Architecture: domain at the center with no outward dependencies, application orchestrating use cases around it, and infrastructure (web, database) outermost, all dependencies pointing inward.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按洋葱架构（Onion Architecture）组织代码：领域层居中且不依赖外层，应用层围绕它编排用例，基础设施（Web、数据库）在最外层，所有依赖都指向内层。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:onion-architecture
---

Onion Architecture has one direction of dependency: infrastructure and application depend on the domain, and the domain depends on neither.

Business rules stay in the domain, the application layer puts use cases together, and the infrastructure holds the details of delivery, storage and APIs.

### In plain words

Business logic stands in the center, and frameworks are replaceable details around it.

### When to use

- When domain rules must be stable and independent from frameworks.
- When you want use cases to be testable without HTTP or database setup.
- When infrastructure details (web framework, database) should be replaceable.
- When dependency direction must be enforced from outer layers toward the domain core.

### Trade-offs

- Business rules sit in one place, the domain; its objects can check them themselves, for example in the constructor.
- Use cases stay independent from frameworks, storage and transport concerns.
- Repository interfaces keep application logic independent of the way data is stored.
- Testability is strong across layers (domain, use case, adapter, controller tests).
- Additional mapping code between domain models, DTOs, and database entities.
- More classes and modules than a simple CRUD-by-controller approach.
- Requires discipline to avoid leaking infrastructure concerns into domain/application.

Keywords: Decoupling, Enterprise patterns, Integration, Microservices, Scalability, Security
