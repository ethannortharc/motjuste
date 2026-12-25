---
id: mj-01fv76vt
slug: serialized-lob-pattern
name:
  zh: 序列化大对象（Serialized LOB）
  en: Serialized LOB
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 把一组互相关联的对象整体序列化，存进数据库的一个字段
  en: Saves a whole graph of related objects by converting it into one binary or text value kept in a single database column.
checklist:
  - id: p1
    zh: 一组互相关联的对象被序列化成单个值
    en: A group of related objects is serialized into a single value
    src: ai-draft-claude-opus-5-6
  - id: p2
    zh: 序列化结果直接存入数据库列（BLOB 或 CLOB）
    en: The serialized value is stored directly in a database column (BLOB or CLOB)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 大对象与其他数据处于同一事务上下文
    en: The LOB is saved in the same transactional context as other data
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 读取时需整体反序列化
    en: Reading it back requires deserializing the whole value
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: repository-pattern
    boundary:
      zh: 仓储模式是封装数据访问逻辑的集合式接口，不规定对象在表里怎么存
      en: Repository pattern is a collection-like abstraction over data access and does not dictate how objects are laid out in tables
    src: ai-draft-claude-opus-5-6
aliases:
  - text: Serialized LOB pattern
    lang: en
    src: java-design-patterns
  - text: Serialized Large Object
    lang: en
    src: java-design-patterns
  - text: Serialized BLOB
    lang: en
    src: java-design-patterns
  - text: Serialized CLOB
    lang: en
    src: java-design-patterns
  - text: 对象序列化存数据库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把对象存成BLOB
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: store serialized object in database column
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: save object as BLOB
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 一组对象存进一个字段
    lang: zh
    src: ai-draft-claude-opus-5-6
  - text: 对象图存成 JSON 字段
    lang: zh
    src: ai-draft-claude-opus-5-6
  - text: store an object graph in one column
    lang: en
    src: ai-draft-claude-opus-5-6
snippets:
  - text: 'Use the Serialized LOB pattern: serialize the whole group of related objects and store it in a single BLOB or CLOB column, within the same transaction as related data.'
    lang: en
    model: '*'
    src: ai-draft-claude-opus-5-6
  - text: 请使用序列化大对象（Serialized LOB）模式：把一组互相关联的对象整体序列化后存入单个 BLOB 或 CLOB 字段，并与相关数据处于同一事务。
    lang: zh
    model: '*'
    src: ai-draft-claude-opus-5-6
relations:
  related:
    - repository-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  text: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-opus-5-6
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:serialized-lob
---

The Serialized LOB pattern saves a whole graph of related objects by serializing it into one large value and storing that value in a single database column.

### In plain words

Instead of spreading a group of small, linked objects over many tables, turn the whole group into one text or binary value and keep it in one column.

### When to use

- Use when a group of small, related objects is always loaded and saved as a whole.
- Suitable when the contents never have to be searched with SQL, because the database cannot see inside the value.

### Trade-offs

- Simplifies the database schema, because a complicated object graph needs no tables of its own.
- Saves and loads the whole graph in one step, without joins.
- Ensures consistency by storing LOBs within the same transactional context as other data.
- Increases database size due to the storage of serialized data.
- Potential performance overhead during serialization and deserialization.
- Requires careful management of serialization format to maintain backward compatibility.

Keywords: Data access, Data processing, Persistence
