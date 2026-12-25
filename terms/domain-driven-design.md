---
id: mj-0n9ynt05
slug: domain-driven-design
name:
  zh: 领域驱动设计（DDD）
  en: Domain-Driven Design according to Evans
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 以业务领域为中心来设计复杂软件的方法
  en: Domain-Driven Design, introduced by Eric Evans, tackles complex software by centring the design on the business domain.
checklist:
  - id: p1
    zh: 通用语言：开发者与领域专家共用的词汇
    en: 'Ubiquitous Language: Shared vocabulary between developers and domain experts'
  - id: p2
    zh: 限界上下文：明确模型定义和适用的边界
    en: 'Bounded Context: Explicit boundaries where a model is defined and applicable'
  - id: p3
    zh: 聚合：作为单一单元对待的一组领域对象
    en: 'Aggregates: Cluster of domain objects treated as a single unit'
  - id: p4
    zh: 实体：由标识而非属性定义的对象
    en: 'Entities: Objects defined by identity, not attributes'
  - id: p5
    zh: 值对象：由属性定义的不可变对象
    en: 'Value Objects: Immutable objects defined by their attributes'
  - id: p6
    zh: 仓储：对象持久化与检索的抽象
    en: 'Repositories: Abstraction for object persistence and retrieval'
  - id: p7
    zh: 领域事件：领域中发生的重要事情
    en: 'Domain Events: Significant occurrences in the domain'
  - id: p8
    zh: 战略设计：上下文映射、防腐层
    en: 'Strategic Design: Context mapping, anti-corruption layers'
confusables:
  - term: domain-model-pattern
    boundary:
      zh: 领域模型只是在软件中建立匹配业务的概念模型这一个模式，而DDD是包含战略与战术的完整方法
      en: Domain Model is a single pattern for a conceptual business model in code; DDD is the full methodology including strategic and tactical design.
    src: ai-draft-claude-sonnet-5-5
  - term: hexagonal-architecture
    boundary:
      zh: 六边形架构用端口和适配器隔离核心与外部，是架构风格，不规定领域建模方法
      en: Hexagonal Architecture isolates the core from the outside via ports and adapters; it is an architectural style, not a domain modeling method.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Domain-Driven Design according to Eric Evans
    lang: en
    src: semantic-anchors
  - text: DDD
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按业务领域建模
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 限界上下文那一套
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 聚合实体值对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: model software around the business domain
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: DDD bounded contexts and aggregates
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Domain-Driven Design (Evans): build a ubiquitous language with domain experts and split models into bounded contexts. Model with entities, value objects, aggregates, repositories and domain events, and map contexts strategically.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用领域驱动设计（Domain-Driven Design，Evans）：与领域专家建立通用语言，并把模型划分为限界上下文。用实体、值对象、聚合、仓储和领域事件建模，并做好上下文映射。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - hexagonal-architecture
    - clean-architecture
    - event-storming
    - residuality-theory
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:domain-driven-design
---

Domain-Driven Design, introduced by Eric Evans, tackles complex software by centring the design on the business domain. A shared Ubiquitous Language unites developers and domain experts, Bounded Contexts delimit models, and tactical patterns — entities, value objects, aggregates, repositories — express the domain directly in code.

### Core concepts

- **Ubiquitous Language:** Shared vocabulary between developers and domain experts
- **Bounded Context:** Explicit boundaries where a model is defined and applicable
- **Aggregates:** Cluster of domain objects treated as a single unit
- **Entities:** Objects defined by identity, not attributes
- **Value Objects:** Immutable objects defined by their attributes
- **Repositories:** Abstraction for object persistence and retrieval
- **Domain Events:** Significant occurrences in the domain
- **Strategic Design:** Context mapping, anti-corruption layers
- **Tactical Design:** Building blocks (entities, value objects, services)
- **Model-Driven Design:** Code that expresses the domain model
- **Key Proponent:** Eric Evans ("Domain-Driven Design: Tackling Complexity in the Heart of Software", 2003)

### When to use

- Complex business domains with intricate rules
- Long-lived systems requiring deep domain understanding
- When business and technical teams need close collaboration
- Systems where the domain logic is the core value

Keywords: DDD, domain-driven design, bounded context, ubiquitous language, aggregates, Eric Evans
