---
id: mj-jhp8xzen
slug: metadata-mapping-pattern
name:
  zh: 元数据映射（Metadata Mapping）
  en: Metadata Mapping
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 用映射配置把数据库表和类对应起来
  en: Describes how objects relate to database tables in configuration data, which generic code reads to do the loading and saving.
checklist:
  - id: p1
    zh: 类与表之间的映射以元数据形式声明
    en: Mapping between classes and tables is specified as metadata
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 数据库结构与对象模型相互解耦
    en: Database schema and object model are decoupled
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 映射逻辑集中在一处
    en: Mapping logic is centralized in one place
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 减少重复的数据访问样板代码
    en: Repetitive data access boilerplate is reduced
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-mapper-pattern
    boundary:
      zh: 数据映射器是在对象与数据库间搬运数据的映射层，元数据映射是用元数据描述该映射
      en: Data Mapper is the layer that moves data between objects and the database; Metadata Mapping describes that mapping as metadata
    src: ai-draft-claude-sonnet-5-5
  - term: repository-pattern
    boundary:
      zh: 仓储模式提供类似集合的领域对象访问接口，不负责声明类与表的映射
      en: Repository pattern offers collection-like access to domain objects and does not declare class-to-table mappings
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Metadata Mapping pattern
    lang: en
    src: java-design-patterns
  - text: 对象表映射配置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ORM 映射配置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 类和表的映射
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实体映射元数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: map classes to tables with config
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ORM mapping metadata
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Metadata Mapping pattern: declare the mapping between classes and database tables as centralized metadata. Keep the object model and database schema decoupled so each can evolve independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用元数据映射（Metadata Mapping）模式：以集中的元数据声明类与数据库表的映射，使对象模型和数据库结构解耦，可各自独立演进。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - data-mapper-pattern
    - repository-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:metadata-mapping
---

Metadata Mapping Design Pattern is designed to manage the mapping between database records and objects in a way that keeps the database schema and object model decoupled and manageable.

### In plain words

Metadata Mapping specifies the mapping between classes and tables so that we could treat a table of any database like a class.

### Trade-offs

- Decouples object model and database schema, allowing independent evolution.
- Reduces boilerplate code associated with data access.
- Centralizes mapping logic, making changes more manageable.
- Adds complexity due to an additional layer of abstraction.
- Can impact performance if not properly optimized.

Keywords: Decoupling, Enterprise patterns, Object mapping, Persistence
