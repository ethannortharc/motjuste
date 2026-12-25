---
id: mj-npkm10gs
slug: fan-out-fan-in-pattern
name:
  zh: 扇出/扇入（Fan-Out/Fan-In）
  en: Fan-Out/Fan-In
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 把任务拆成并行子任务再汇总结果
  en: Splits a task into parallel subtasks that run concurrently, then combines their results into a single outcome.
checklist:
  - id: p1
    zh: 任务被拆成多个子任务
    en: A task is divided into multiple sub-tasks
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 子任务在并发进程或线程中并行执行（扇出）
    en: Sub-tasks run in parallel across concurrent processes or threads (fan-out)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 结果被汇总成单一输出（扇入）
    en: Results are aggregated into a single outcome (fan-in)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 有同步机制等待子任务并处理其错误
    en: Synchronization waits for sub-tasks and handles their errors
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者通过队列持续传递任务，不要求把一个任务拆分并汇总结果
      en: Producer-Consumer passes work continuously through a queue and does not split one task and merge its results
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Fan-Out/Fan-In pattern
    lang: en
    src: java-design-patterns
  - text: Scatter-Gather
    lang: en
    src: java-design-patterns
  - text: 并行拆分再汇总
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分发聚合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 散开再收集
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 并发分治汇总
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split work in parallel then merge results
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Fan-Out/Fan-In pattern: split the task into sub-tasks, run them in parallel (fan-out), then aggregate their results into a single outcome (fan-in), handling errors from each sub-task.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用扇出/扇入（Fan-Out/Fan-In）模式：把任务拆成子任务并行执行（扇出），再把结果汇总为单一输出（扇入），并处理各子任务的错误。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - producer-consumer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:fanout-fanin
---

The Fan-Out/Fan-In design pattern aims to improve concurrency and optimize processing time by dividing a task into multiple sub-tasks that can be processed in parallel (fan-out) and then combining the results of these sub-tasks into a single outcome (fan-in).

### In plain words

The Fan-Out/Fan-In pattern distributes tasks across multiple concurrent processes or threads and then aggregates the results.

### Trade-offs

- Enhances performance by parallel processing.
- Increases responsiveness of systems.
- Efficient utilization of multi-core processor architectures.
- Increased complexity in error handling.
- Potential for increased overhead due to task synchronization and result aggregation.
- Dependency on the underlying infrastructure's ability to support concurrent execution.

Keywords: Asynchronous, Data processing, Decoupling, Scalability
