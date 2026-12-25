---
id: mj-ey8t659f
slug: version-number-pattern
name:
  zh: 版本号模式（Version Number）
  en: Version Number pattern
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 给记录加一个版本号，每次写入前核对，避免多人同时修改时互相覆盖
  en: Prevents lost updates when several clients edit the same record by attaching a counter that is checked on each write.
checklist:
  - id: p1
    zh: 每个实体带有版本号字段
    en: Each entity carries a version number field
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 更新时必须带上当初读取的版本号
    en: Updates must supply the version they originally read
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 写入前将版本号与存储值比对
    en: Version is checked against the stored one before writing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每次更新成功后版本号递增
    en: Version increments on every successful update
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 版本不一致视为冲突并处理，而不是直接覆盖
    en: Mismatch is treated as a conflict and handled, not overwritten
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: optimistic-offline-lock-pattern
    boundary:
      zh: 乐观离线锁是整个防冲突策略，版本号只是常见的实现手段
      en: Optimistic Offline Lock is the overall conflict-prevention strategy; version numbers are one common way to implement it.
    src: ai-draft-claude-sonnet-5-5
  - term: semantic-versioning
    boundary:
      zh: 语义化版本号用于标识软件发布，不用于数据行并发控制
      en: Semantic Versioning labels software releases, not data records for concurrency control.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Entity Versioning
    lang: en
    src: java-design-patterns
  - text: Versioning
    lang: en
    src: java-design-patterns
  - text: 乐观锁版本号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据版本字段
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防止覆盖更新的版本号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实体版本控制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: row version column
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: optimistic locking version field
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Version Number
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Version Number pattern: add a version field to the entity, require clients to submit the version they read, reject the update if it no longer matches, and increment it on success.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用版本号模式（Version Number）：给实体加版本字段，客户端更新时提交读取时的版本号，不匹配则拒绝并处理冲突，成功后版本号加一。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - optimistic-offline-lock-pattern
tasks:
  - id: code-pattern/wiki-save
    prompt: 'Write the Go code and SQL for saving a wiki page that two editors may save at the same time. Under 100 lines. Concurrency approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写保存维基页面的 Go 代码和 SQL，两位编辑可能同时保存（100 行以内），并发处理：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:version-number
---

Ensure data consistency and integrity by tracking changes with version numbers when several users change the same data.

### In plain words

The Version Number pattern provides robust protection against concurrent updates, ensuring reliable data versioning in distributed systems.

### When to use

- Use when you need to handle concurrent data modifications in a distributed system.
- Suitable for systems where data consistency and integrity are crucial.
- Ideal for applications using databases that support versioning or row versioning features.

### Trade-offs

- Improves data consistency and integrity.
- Reduces the likelihood of lost updates in concurrent environments.
- Provides a mechanism for conflict detection and resolution.
- Requires additional logic for version checking and handling conflicts.
- Can lead to increased complexity in database schema and application logic.
- Potential performance overhead due to version checks and conflict resolution.

Keywords: Compatibility, Data access, Persistence, State tracking, Versioning
