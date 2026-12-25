---
id: mj-aq16ngf5
slug: single-table-inheritance-pattern
name:
  zh: 单表继承（Single Table Inheritance）
  en: Single Table Inheritance
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 把整个类继承体系存进一张表，用类型列区分子类
  en: Maps a whole class hierarchy onto one database table, using a column to record each row's class.
checklist:
  - id: p1
    zh: 继承体系中所有类都存放在同一张数据库表中
    en: All classes in the hierarchy are stored in one database table
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用一个类型区分列标明每一行属于哪个子类
    en: A type discriminator column identifies each row's subclass
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 表的列是各个类全部属性的并集
    en: Columns are the union of all attributes across the classes
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子类用不到的属性列留空（null）
    en: Attributes not used by a subclass are left null
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 读取体系内任何对象都无需联表
    en: No joins are needed to load any object in the hierarchy
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: table-inheritance-pattern
    boundary:
      zh: 类表继承给继承体系里的每个类各建一张表，读取时要连接多张表
      en: Class Table Inheritance gives each class in the hierarchy its own table, so loading an object joins several
    src: ai-draft-claude-opus-5-6
aliases:
  - text: Single Table Inheritance pattern
    lang: en
    src: java-design-patterns
  - text: STI
    lang: en
    src: java-design-patterns
  - text: 继承体系存一张表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用类型列区分子类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 所有子类共用一张表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: whole class hierarchy in one table
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: type column for subclasses
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one table for all subclasses
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Single Table Inheritance pattern: store the entire class hierarchy in one table with a type discriminator column. Columns are the union of all subclass attributes, and unused ones stay null.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用单表继承（Single Table Inheritance）：把整个类继承体系存入一张表，用类型区分列标识子类。列为各子类属性的并集，用不到的列留空。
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
upstream_key: java-design-patterns:single-table-inheritance
---

The Single Table Inheritance pattern stores an inheritance hierarchy in a single database table, where rows represent objects of different classes and columns represent the union of all attributes.

### In plain words

Single Table Inheritance stores an entire class hierarchy in a single database table, using a type discriminator column to distinguish between different subclasses.

### When to use

- Use when you have a class hierarchy with subclasses that share a common base class and you want to store all instances of the hierarchy in a single table.
- Ideal for small to medium-sized applications where the simplicity of a single table outweighs the performance cost of null fields for some subclasses.

### Trade-offs

- Simplifies database schema by reducing the number of tables.
- Easier to manage relationships and queries since all data is in one table.
- Can lead to sparsely populated tables with many null values.
- May cause performance issues for large hierarchies due to table size and the need to filter by type.
- A subclass with new fields needs new columns in the shared table, but moving a field up or down the hierarchy needs no schema change.

Keywords: Data access, Encapsulation, Persistence, Polymorphism
