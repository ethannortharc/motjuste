---
id: mj-kme514wf
slug: data-mapper-pattern
name:
  zh: 数据映射器（Data Mapper）
  en: Data Mapper
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 在内存对象和数据库记录之间双向转换的中间层
  en: A layer that translates between in-memory objects and database rows, keeping the two independent of each other.
checklist:
  - id: p1
    zh: 领域对象与数据库之间有独立的映射层
    en: A separate mapper layer sits between domain objects and the database
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 负责数据库数据与内存对象的双向转换
    en: Maps database data to in-memory objects and back
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 内存对象不了解数据库的存在
    en: In-memory objects have no knowledge of the database
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 业务逻辑与数据库结构可以各自独立演进
    en: Business logic and database schema can change independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: repository-pattern
    boundary:
      zh: 仓储模式对外像内存集合一样提供查询入口，数据映射器只负责对象与存储之间的转换
      en: Repository pattern offers a collection-like query interface to the domain, while Data Mapper only translates between objects and storage
    src: ai-draft-claude-sonnet-5-5
  - term: converter-pattern
    boundary:
      zh: 转换器模式是通用的类型间双向转换，不专指数据库持久化
      en: Converter pattern is generic bidirectional conversion between types, not specific to database persistence
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Data Mapper pattern
    lang: en
    src: java-design-patterns
  - text: Object-Relational Mapping (ORM)
    lang: en
    src: java-design-patterns
  - text: 对象关系映射层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ORM映射层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象和表互转的层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实体映射器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object-relational mapper
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: map objects to database rows
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: persistence mapping layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Data Mapper pattern: a separate mapper layer translates between in-memory domain objects and database records in both directions. Domain objects must not know about the database.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用数据映射器（Data Mapper）模式：由独立的映射层在内存领域对象和数据库记录之间做双向转换。领域对象不能感知数据库的存在。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - repository-pattern
    - unit-of-work-pattern
tasks:
  - id: code-pattern/customer-store
    prompt: 'Write Python code that saves Customer objects, each with an address and a list of phone numbers, in a SQL database and loads them back. Under 120 lines. Persistence approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写 Python 代码，把带地址和多个电话号码的 Customer 对象存进 SQL 数据库再读出来，120 行以内，持久化做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:data-mapper
---

The Data Mapper pattern aims to create an abstraction layer between the database and the business logic, allowing them to evolve independently. It maps data from the database objects to in-memory data structures and vice versa, minimizing direct dependencies between the application's core logic and the underlying database structure. This decoupling keeps the code flexible and easier to maintain.

### When to use

- When there's a need to decouple the in-memory objects from the database entities to promote the Single Responsibility Principle and Separation of Concerns.
- In applications requiring an ORM tool to bridge the gap between object-oriented models and relational databases.
- When working with complex database schemas where direct data manipulation and object creation lead to cumbersome and error-prone code.

### Trade-offs

- Promotes Single Responsibility Principle by separating persistence logic from business logic.
- Enhances maintainability and readability by centralizing data interaction logic.
- Improves application's ability to adapt to changes in the database schema with minimal changes to the business logic.
- Introduces complexity through the additional abstraction layer.
- Might lead to performance overhead due to the abstraction layer, especially in large-scale applications or with complex queries.
- Requires developers to learn and understand the abstraction layer in addition to the database and ORM framework being used.

Keywords: Data access, Decoupling, Domain, Object mapping, Persistence
