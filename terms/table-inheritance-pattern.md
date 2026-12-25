---
id: mj-30798e9d
slug: table-inheritance-pattern
name:
  zh: 类表继承（Class Table Inheritance）
  en: Table Inheritance
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 每个类一张表，公共字段放父表，子类字段放子表
  en: Represent inheritance hierarchies in relational databases by mapping each class in a hierarchy to a database table.
checklist:
  - id: p1
    zh: 继承体系中每个类对应一张自己的表
    en: Each class in the hierarchy has its own database table
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 公共属性存放在基类表中
    en: Common attributes are stored in a base table
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 子类特有属性存放在各自独立的表中
    en: Subclass-specific attributes are stored in separate tables
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子类表通过共享主键与基类表关联
    en: Subclass tables are joined to the base table by a shared key
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 读取子类对象需要跨表连接
    en: Loading a subclass object requires joins across tables
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: single-table-inheritance-pattern
    boundary:
      zh: 单表继承把整个继承体系放进一张表，不拆子类表
      en: Single Table Inheritance puts the whole hierarchy into one table instead of separate per-class tables.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Table Inheritance pattern
    lang: en
    src: java-design-patterns
  - text: Class Table Inheritance
    lang: en
    src: java-design-patterns
  - text: Joined Table Inheritance
    lang: en
    src: java-design-patterns
  - text: 每个类一张表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 父子表继承
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 继承映射成多张表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 连表继承
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one table per class inheritance
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Table Inheritance (Class Table Inheritance): map each class in the hierarchy to its own table, keep shared attributes in a base table, put subclass-specific fields in joined subclass tables.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用类表继承（Table Inheritance）：继承体系中每个类对应一张表，公共属性放在基类表，子类特有字段放在通过主键关联的子类表中。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - single-table-inheritance-pattern
tasks:
  - id: code-pattern/insurance-policies
    prompt: 'Write the SQL schema and the Python data-access code for an insurance app with three kinds of policies (car, home, travel) that share common fields and each have their own. Persistence approach: {{term}}. Reply with the code only.'
    output: code
    zh: 为保险应用写 SQL 表结构和 Python 数据访问代码：车险、家财险、旅行险有共同字段也各有字段，持久化做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:table-inheritance
---

Represent inheritance hierarchies in relational databases by mapping each class in a hierarchy to a database table.

### In plain words

The Table Inheritance pattern maps each class within an inheritance hierarchy to its own database table, storing common attributes in a base table and subclass-specific attributes in separate joined tables.

### When to use

- When persisting an inheritance hierarchy of classes in a relational database.
- Suitable when classes share common attributes but also have distinct fields.
- Suitable when the tables should be normalized, without columns that stay empty for most rows.

### Trade-offs

- Normalized database schema reduces redundancy.
- Clearly models class hierarchies at the database level.
- Every column applies to every row of its table, so no space is wasted on empty columns.
- Increased complexity in database queries involving multiple joins.
- Reduced performance for deep inheritance hierarchies due to costly joins.
- Maintenance overhead increases with the complexity of inheritance structures.

Keywords: Data access, Database, Inheritance, Persistence, Polymorphism
