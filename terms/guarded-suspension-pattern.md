---
id: mj-qx17arpr
slug: guarded-suspension-pattern
name:
  zh: 保护性暂停模式（Guarded Suspension）
  en: Guarded Suspension
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 线程等条件满足后才继续执行的并发模式
  en: Makes a thread wait, usually on a lock plus a condition, until a required state holds before it carries on.
checklist:
  - id: p1
    zh: 操作需要同时获得锁并满足条件才能继续
    en: An operation needs both a lock and a condition to proceed
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 线程挂起等待，直到保护条件成立
    en: A thread waits (suspends) until the guard condition becomes true
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 另一个线程的执行产生被等待的结果或状态
    en: Another thread's execution produces the result or state being waited on
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 等待方式避免忙等待，不浪费 CPU
    en: Waiting avoids busy waiting and CPU waste
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: balking-pattern
    boundary:
      zh: 止步模式在条件不满足时直接放弃或返回，而不是等待
      en: Balking pattern abandons or returns immediately when the condition isn't met, instead of waiting.
    src: ai-draft-claude-sonnet-5-5
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者通过队列解耦持续的生产与消费，而非等待单一条件
      en: Producer-Consumer decouples ongoing production and consumption through a queue, rather than waiting on a single condition.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Guarded Suspension pattern
    lang: en
    src: java-design-patterns
  - text: Conditional Block
    lang: en
    src: java-design-patterns
  - text: Suspended Execution
    lang: en
    src: java-design-patterns
  - text: 条件等待模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 守护暂停
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 等条件满足再执行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程等待结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wait until condition then proceed
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: thread waits for another thread's result
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Guarded Suspension pattern: a thread that needs a lock and a condition waits (suspends) until the guard condition is true, avoiding busy waiting. Watch for deadlocks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用保护性暂停模式（Guarded Suspension）：需要锁和条件的线程挂起等待，直到保护条件成立，避免忙等待，并注意防止死锁。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - monitor-pattern
    - producer-consumer-pattern
    - balking-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:guarded-suspension
---

The Guarded Suspension pattern manages operations that require both a lock and a condition to proceed. It optimizes concurrency control by allowing a thread to wait for the right condition efficiently.

### In plain words

A thread that finds the condition not yet met waits, and another thread wakes it up once the condition may have changed.

### Trade-offs

- Reduces CPU consumption by preventing busy waiting.
- Increases system responsiveness by synchronizing actions to the availability of necessary conditions or resources.
- Complexity in implementation, especially when multiple conditions need to be managed.
- Potential for deadlocks if not carefully managed.

Keywords: Asynchronous, Decoupling, Resource management, Synchronization, Thread management
