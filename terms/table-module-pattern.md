---
id: mj-gc3at95q
slug: table-module-pattern
name:
  zh: 表模块（Table Module）
  en: Table Module
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 用一个对象集中处理某张表所有行的业务逻辑
  en: Handles the business logic for all rows of a database table with a single object instance.
checklist:
  - id: p1
    zh: 一个模块对应一张数据库表
    en: One module corresponds to one database table
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 该表所有行的业务规则都写在这个模块里
    en: The business rules for all rows of that table are in this module
    src: ai-draft-claude-opus-5-6
  - id: p3
    zh: 调用时用键指明是哪一行，因为没有哪个对象代表单独一行
    en: Callers name a row by its key, since no object stands for a single row
    src: ai-draft-claude-opus-5-6
  - id: p4
    zh: 一个模块实例处理表中的所有行
    en: One module instance handles all rows of the table
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: domain-model-pattern
    boundary:
      zh: 领域模型为每一行或每个业务实体建对象，而不是一个对象管整张表
      en: Domain Model creates an object per business entity or row rather than one object handling the whole table.
    src: ai-draft-claude-sonnet-5-5
  - term: transaction-script-pattern
    boundary:
      zh: 事务脚本按操作组织过程，而不是按表组织模块
      en: Transaction Script organizes logic as procedures per operation, not as a module per table.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Table Module pattern
    lang: en
    src: java-design-patterns
  - text: 一表一模块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 表级逻辑封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one class per table logic
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Table Module pattern: one module per database table, with a single instance that holds the business rules for all its rows. Callers name a row by its key.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用表模块（Table Module）模式：每张数据库表对应一个模块，由单个实例负责该表所有行的业务规则，调用时用键指明是哪一行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - data-mapper-pattern
    - domain-model-pattern
    - repository-pattern
    - transaction-script-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  text: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:table-module
---

A Table Module is one object that holds the business rules for all rows of a database table. It does not stand for a single row: a method about one row is told by its key which one is meant.

### In plain words

One object for the whole table, instead of one object for each row.

### When to use

- The data comes and goes as tables or record sets, and the tools around it work with them.
- The rules belong to one table and need no web of connected objects.
- Scripts for single transactions begin to repeat the same rules about the same table.

### Trade-offs

- The rules for a table stand in one place.
- It goes well with grids and reports that show record sets.
- Relations between single objects and inheritance are harder to express than in a Domain Model, so it suits complex rules less.
- A table with many rules makes a large module.

Keywords: Business rules, Encapsulation, Persistence
