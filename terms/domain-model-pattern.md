---
id: mj-evdy39zw
slug: domain-model-pattern
name:
  zh: 领域模型
  en: Domain Model
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用同时含数据和行为的业务对象还原现实业务
  en: An object model of a business area in which objects combine data and behaviour to mirror real-world concepts and rules.
checklist:
  - id: p1
    zh: 对象对应业务领域中的现实实体及其关系
    en: Objects mirror real-world entities and their relationships in the business domain
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个领域对象同时封装数据和行为
    en: Each domain object encapsulates both data and behavior
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 业务逻辑集中在领域对象中，而不是分散在别处
    en: Business logic lives in the domain objects, not scattered elsewhere
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 类名和方法名使用领域专家的语言
    en: Class and method names use the language of domain experts
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: domain-driven-design
    boundary:
      zh: 领域驱动设计是一整套建模与协作方法，领域模型只是其中的核心产物
      en: Domain-Driven Design is a whole modeling and collaboration approach; the domain model is just one core artifact in it
    src: ai-draft-claude-sonnet-5-5
  - term: service-layer-pattern
    boundary:
      zh: 服务层负责编排用例并协调领域对象，自身不承载核心业务规则
      en: Service Layer orchestrates use cases and coordinates domain objects rather than holding the core business rules itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Domain Model pattern
    lang: en
    src: java-design-patterns
  - text: Conceptual Model
    lang: en
    src: java-design-patterns
  - text: Domain Object Model
    lang: en
    src: java-design-patterns
  - text: 业务对象模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 充血模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务实体模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象化的业务模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: rich business objects with data and behavior
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: object model of the business
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Domain Model: build rich domain objects that mirror real-world entities and encapsulate both data and behavior. Keep business logic inside them and name things in the domain experts'' language.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用领域模型（Domain Model）：构建贴合现实实体、同时封装数据与行为的富领域对象，把业务逻辑集中在这些对象里，并用领域专家的语言命名。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - repository-pattern
    - service-layer-pattern
    - unit-of-work-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:domain-model
---

The Domain Model pattern aims to create a conceptual model in your software that matches the real-world system it's designed to represent. It involves using rich domain objects that encapsulate both data and behavior relevant to the application domain, ensuring business logic is centralized.

### In plain words

The Domain Model is an object model of the domain that incorporates both behavior and data.

### When to use

- Appropriate in complex applications with rich business logic.
- When the business logic or domain complexity is high and requires a model that closely represents real-world entities and their relationships.
- Suitable for applications where domain experts are involved in the development process to ensure the model accurately reflects domain concepts.

### Trade-offs

- Improved Communication: Provides a common language for developers and domain experts, enhancing understanding and collaboration.
- Flexibility: Encapsulates business logic within domain entities, making it easier to modify and extend without affecting other system parts.
- Maintainability: A well-structured domain model can simplify maintenance and evolution of the application over time.
- Reusability: Domain classes can often be reused across different projects within the same domain.
- Complexity: Can introduce complexity, especially in simple applications where a domain model might be overkill.
- Performance Concerns: Rich domain objects with complex behaviors might lead to performance bottlenecks, requiring careful optimization.
- Learning Curve: Requires a good understanding of the domain and may involve a steep learning curve for developers unfamiliar with the domain concepts.

Keywords: Abstraction, Business, Data processing, Domain, Encapsulation, Layered architecture, Persistence, Polymorphism
