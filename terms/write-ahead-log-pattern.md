---
id: mj-kmzms08a
slug: write-ahead-log-pattern
name:
  zh: 预写日志（WAL）
  en: Write-Ahead Log
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 先把改动顺序写入磁盘日志，再更新数据
  en: Records every intended change in an append-only file on disk before applying it, so the system can recover after a crash.
checklist:
  - id: p1
    zh: 每次变更先写入日志，再应用到主状态
    en: Every mutation is written to a log before being applied to main state
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 日志只追加且顺序写入
    en: The log is append-only and written sequentially
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 日志存放在磁盘等稳定存储上
    en: The log lives on stable storage such as disk
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 崩溃后可从日志恢复状态
    en: After a crash, state can be recovered from the log
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: event-sourcing-pattern
    boundary:
      zh: 事件溯源把事件序列本身作为系统状态的权威记录，而 WAL 只是为崩溃恢复服务
      en: Event Sourcing keeps the event sequence as the authoritative record of state, whereas a WAL mainly serves crash recovery.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Write-Ahead Log pattern
    lang: en
    src: java-design-patterns
  - text: Append-Only Log
    lang: en
    src: java-design-patterns
  - text: Redo Log
    lang: en
    src: java-design-patterns
  - text: Journaling
    lang: en
    src: java-design-patterns
  - text: 先写日志再改数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: WAL日志
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 崩溃恢复日志
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 追加写日志
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: log before write
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: write changes to disk log first
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Write-Ahead Log (WAL): append every state mutation sequentially to a log on stable storage before applying it to the main or in-memory state. On restart, replay the log to recover.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用预写日志（Write-Ahead Log，WAL）：任何状态变更先顺序追加到稳定存储的日志，再应用到主状态或内存。重启时重放日志恢复。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - event-sourcing-pattern
    - command-pattern
    - memento-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:write-ahead-log
---

The Write-Ahead Log (WAL) design pattern ensures data durability and system recoverability in database engines, distributed consensus protocols, and transactional systems. It enforces a strict order of operations where any state mutation (e.g., insert, update, delete) must be written sequentially to an append-only log file on stable storage (disk) before the change reaches the main data files.

### In plain words

Write-Ahead Log guarantees that no state mutation is lost during sudden system crashes by writing each change to an append-only log on disk before the data files themselves are updated.

### When to use

- Building storage engines or key-value data stores requiring ACID durability guarantees.
- Implementing fault-tolerant distributed consensus protocols (e.g., Raft, Paxos).
- System architectures where random disk I/O is expensive, allowing sequential append-only writes for maximum throughput.
- Message brokers or event streams requiring replayability after failure.

### Trade-offs

- High Performance: Sequential disk writes are significantly faster than random disk updates (e.g., updating B-Trees directly).
- Durability & Fault Tolerance: Guarantees no committed transaction is lost during sudden system crashes.
- Simplicity of Recovery: Replaying ordered log records deterministically restores the exact last-known state.
- Storage Overhead: Log files grow over time, requiring periodic checkpointing and log truncation.
- Recovery Time: Large log files without checkpoints can lead to slow startup/recovery times.

Keywords: Data access, Storage, Fault tolerance, Transactions, Performance
