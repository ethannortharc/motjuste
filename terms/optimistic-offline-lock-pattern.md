---
id: mj-qdkfdshh
slug: optimistic-offline-lock-pattern
name:
  zh: 乐观离线锁
  en: Optimistic Offline Lock
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 不加锁并发修改，提交时才检测冲突的模式
  en: Lets users edit data concurrently without holding locks, detecting conflicts only at commit time and rejecting stale changes.
checklist:
  - id: p1
    zh: 事务处理期间不持有锁
    en: Transactions proceed without holding locks while working
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 冲突在提交时检测，而非事先阻止
    en: Conflicts are detected at commit time, not prevented beforehand
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 发生冲突的事务被拒绝或需重试
    en: A conflicting transaction is rejected or must be retried
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不使用长时间的数据库锁
    en: No long-duration database locks are used
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: version-number-pattern
    boundary:
      zh: 版本号模式是用版本号检测冲突的一种具体手段，而非整体策略
      en: Version Number pattern is one concrete way to detect conflicts, not the overall strategy
    src: ai-draft-claude-sonnet-5-5
  - term: double-checked-locking-pattern
    boundary:
      zh: 双重检查锁是在内存中减少加锁开销的线程技巧，与业务事务冲突无关
      en: Double-Checked Locking is an in-memory threading trick to cut lock overhead, unrelated to business transaction conflicts
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Optimistic Offline Lock pattern
    lang: en
    src: java-design-patterns
  - text: Optimistic Concurrency Control
    lang: en
    src: java-design-patterns
  - text: 乐观锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提交时检查冲突
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不加锁的并发控制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 版本冲突检测
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: optimistic locking
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: detect conflicts at commit
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Optimistic Offline Lock pattern: let transactions proceed without long-held locks, detect conflicts at commit time, and reject or retry conflicting updates.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用乐观离线锁（Optimistic Offline Lock）模式：事务不长期持锁，在提交时检测冲突，并拒绝或重试冲突的更新。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - unit-of-work-pattern
    - version-number-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:optimistic-offline-lock
---

The Optimistic Offline Lock pattern is specifically designed to manage concurrent data modifications without the need for long-duration database locks, thus enhancing system performance and scalability.

### In plain words

The Optimistic Offline Lock pattern manages concurrent data modifications by allowing transactions to proceed without locks, resolving conflicts only when they occur to enhance performance and scalability.

### When to use

- When multiple transactions need to access and modify the same data simultaneously without causing data inconsistencies.
- In systems where the likelihood of conflicting transactions is low.
- When you want to avoid long-duration locks that could hamper performance and scalability.

### Trade-offs

- Reduces the need for locking resources, which improves performance.
- Increases system scalability by allowing more transactions to proceed concurrently.
- Simplifies transaction management by handling conflicts only when they occur.
- Requires additional logic (versioning, rollback/retry) to handle conflicts, which can complicate the application code.
- Can lead to more frequent retries of transactions if conflicts are common.
- Not suitable for high-conflict scenarios where frequent data modification collisions occur.

Keywords: Concurrency, Data access, Fault tolerance, Isolation, Persistence, Transactions
