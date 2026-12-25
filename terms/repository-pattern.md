---
id: mj-1xpn8qzh
slug: repository-pattern
name:
  zh: 仓储模式（Repository）
  en: Repository pattern
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 把数据存取逻辑集中到一处，业务代码不碰存储细节
  en: Centralizes data access behind a collection-like interface, so the rest of the application ignores how data is stored.
checklist:
  - id: p1
    zh: 数据访问逻辑集中在仓储类中，而不是散落在业务代码里
    en: Data access logic is centralized in repository classes, not scattered across business code
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 业务逻辑通过接口调用仓储方法，不了解存储细节
    en: Business logic calls repository methods through an interface and knows nothing of the storage details
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 存储与查询细节（SQL、数据源类型）被隐藏在仓储内部
    en: Storage and retrieval details (queries, source type) are hidden inside the repository
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 仓储可替换为模拟对象或其他数据源，无需改动业务代码
    en: The repository can be swapped for a mock or another data source without changing business code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-mapper-pattern
    boundary:
      zh: 数据映射器负责在对象与数据库表之间做映射转换，而不是提供面向业务的集合式接口
      en: Data Mapper moves data between objects and database tables; it is the mapping layer, not a collection-like business-facing interface
    src: ai-draft-claude-sonnet-5-5
  - term: unit-of-work-pattern
    boundary:
      zh: 工作单元模式跟踪一次业务操作中变更的对象并统一提交，而不是封装查询
      en: Unit of Work tracks changed objects in one business transaction and commits them together, rather than encapsulating queries
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 数据访问层封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Repository 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DAO 那类数据层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把数据库操作集中的类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: data access layer abstraction
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: repository class for database access
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Repository
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Repository pattern: put all data access behind a repository interface so business logic never touches storage details. Keep queries inside the repository so it can be swapped for a mock in tests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用仓储模式（Repository）：把所有数据访问放在仓储接口之后，业务逻辑不接触存储细节。查询写在仓储内部，以便测试时替换为模拟对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - data-mapper-pattern
    - unit-of-work-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:repository
---

The Repository design pattern acts as a central hub for managing all data access logic, abstracting the details of data storage and retrieval from the rest of the application.

### In plain words

The Repository pattern provides a central place for handling all data access logic, abstracting the complexities of data storage and retrieval from the rest of the application.

### When to use

- Apply the Repository pattern when aiming to decouple business logic from data access layers, ensuring more flexible and maintainable code.
- Suitable for scenarios where multiple data sources might be used and the business logic should remain unaware of the data source specifics.
- Ideal for testing purposes as it allows the use of mock repositories.

### Trade-offs

- Improves code maintainability and readability by centralizing data access logic.
- Enhances testability by allowing mock implementations of repositories.
- Promotes loose coupling between business logic and data access layers.
- Introduces additional layers of abstraction which might add complexity.
- Potential performance overhead due to the abstraction layer.

Keywords: Abstraction, Data access, Decoupling, Persistence
