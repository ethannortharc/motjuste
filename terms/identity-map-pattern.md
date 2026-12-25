---
id: mj-eqgmavdg
slug: identity-map-pattern
name:
  zh: 标识映射（Identity Map）
  en: Identity Map
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 用映射表保证每个对象只加载一次并复用
  en: Keeps a map of already loaded objects so each database record is loaded only once and reused afterwards.
checklist:
  - id: p1
    zh: 所有已加载对象保存在中央映射表中
    en: Every loaded object is kept in a central map or registry
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个唯一对象只加载一次
    en: Each unique object is loaded only once
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 后续请求复用已有实例，不再读数据库
    en: Later requests reuse the existing instance instead of re-reading the database
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 应用各处引用同一个实例
    en: All parts of the application refer to the same instance
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: unit-of-work-pattern
    boundary:
      zh: 工作单元模式跟踪受事务影响的对象并统一提交，而不是去重加载
      en: Unit of Work tracks objects affected by a transaction and commits them together, rather than deduplicating loads.
    src: ai-draft-claude-sonnet-5-5
  - term: data-mapper-pattern
    boundary:
      zh: 数据映射器在对象与数据库之间做映射转换，不负责保证单一实例
      en: Data Mapper translates between objects and the database without guaranteeing a single instance.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Identity Map pattern
    lang: en
    src: java-design-patterns
  - text: 对象缓存表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防止重复加载对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按ID缓存对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 同一对象只存一份
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object registry cache
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: load each object once
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use an Identity Map: keep every loaded object in a map keyed by identity, so each object loads once and all code shares the same instance.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用标识映射（Identity Map）：把每个已加载对象存入按标识索引的映射表，每个对象只加载一次，各处共享同一实例。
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
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:identity-map
---

The Identity Map design pattern aims to ensure that each object gets loaded only once by keeping every loaded object in a map, enhancing database performance and memory management.

### In plain words

The Identity Map design pattern ensures that each unique object is loaded only once and reused from a central registry, preventing duplicate objects in an application's memory.

### Trade-offs

- Reduces memory usage by ensuring that only one copy of each object resides in memory.
- Prevents inconsistencies during updates, as all parts of the application refer to the same instance.
- Improves performance by avoiding repeated database reads for the same data.
- Increases complexity in object management and persistence logic.
- Can lead to stale data if not managed correctly, especially in concurrent environments.

Keywords: Data access, Decoupling, Enterprise patterns, Object mapping, Persistence, Performance
