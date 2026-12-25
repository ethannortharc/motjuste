---
id: mj-vvfgejcm
slug: unit-of-work-pattern
name:
  zh: 工作单元模式
  en: Unit of Work
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 记录事务中的改动并一次性统一提交
  en: Tracks all the changes made during a business transaction and writes them to the database together as one operation.
checklist:
  - id: p1
    zh: 维护受业务事务影响的对象列表
    en: Maintains a list of objects affected by a business transaction
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在事务期间跟踪变更
    en: Tracks changes during the transaction
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 把所有变更作为一个整体提交
    en: Commits all changes together as one unit
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 批量合并数据库调用，协调写入
    en: Batches database calls to coordinate writes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: identity-map-pattern
    boundary:
      zh: 标识映射保证每个对象只加载一次，不负责协调提交
      en: Identity Map ensures each object is loaded only once; it doesn't coordinate committing changes.
    src: ai-draft-claude-sonnet-5-5
  - term: repository-pattern
    boundary:
      zh: 仓储模式封装数据访问逻辑，不负责跟踪事务内的变更
      en: Repository pattern encapsulates data access logic; it doesn't track changes across a transaction.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Unit of Work pattern
    lang: en
    src: java-design-patterns
  - text: 事务变更统一提交
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 批量提交改动
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: UoW 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 改动跟踪后一起保存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: UoW
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: track changes and commit together
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Unit of Work pattern: track all objects changed during a business transaction and commit them together as a single unit.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用工作单元模式（Unit of Work）：跟踪业务事务中变更的所有对象，并作为一个整体一次提交。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - identity-map-pattern
    - repository-pattern
    - transaction-script-pattern
tasks:
  - id: code-pattern/checkout
    prompt: 'Write Python data-access code for a checkout that creates an order, adds its lines and updates stock. Under 120 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 为结账写 Python 数据访问代码：创建订单、添加明细、更新库存（120 行以内），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:unit-of-work
---

The Unit of Work pattern keeps a list of the objects that a business transaction changes, and writes the changes to the database together. Before it writes, it can check whether another transaction has changed the same data.

### In plain words

The Unit of Work pattern tracks changes to objects during a transaction and commits all changes as a single unit to ensure consistency and efficiency.

### When to use

- The Unit of Work pattern is ideal for managing multiple database operations that must be executed as a single transaction, ensuring data consistency and integrity.
- Ideal in scenarios where changes to the business objects must be tracked and saved in a coordinated manner.
- Useful when working with object-relational mapping (ORM) frameworks such as Hibernate.

### Trade-offs

- Ensures data integrity by managing transactions effectively.
- Reduces the number of database calls by batching them together.
- Simplifies the persistence logic by decoupling transaction management from the business logic.
- Can introduce complexity in managing the life cycle of objects within the unit of work.
- Potential performance overhead if not managed properly, especially with large datasets.

Keywords: Data access, Decoupling, Persistence, Transactions
