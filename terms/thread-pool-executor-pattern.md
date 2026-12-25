---
id: mj-vzev95ce
slug: thread-pool-executor-pattern
name:
  zh: 线程池执行器
  en: Thread-Pool Executor
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 用一组可复用的工作线程来执行大量任务
  en: Keeps a set of reusable worker threads and runs submitted tasks on them, instead of creating a new thread per task.
checklist:
  - id: p1
    zh: 创建并复用一组固定或有上限的工作线程
    en: A fixed or bounded set of worker threads is created and reused
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 任务提交给执行器，而不是直接启动线程
    en: Tasks are submitted to the executor rather than starting threads directly
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个线程在其生命周期内处理多个任务
    en: Each thread runs many tasks over its lifetime
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 并发线程数受到限制
    en: The number of concurrent threads is limited
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 待处理任务在队列中等待空闲线程
    en: Pending tasks wait in a queue until a thread is free
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: object-pool-pattern
    boundary:
      zh: 对象池复用的是任意对象，而不是专门用来执行任务的线程
      en: Object Pool reuses arbitrary objects, not specifically worker threads that execute tasks.
    src: ai-draft-claude-sonnet-5-5
  - term: master-worker-pattern
    boundary:
      zh: 主从工作者模式由主节点拆分并分发任务、汇总结果，侧重并行计算
      en: Master-Worker has a master that splits work, distributes it, and aggregates results, focusing on parallel computation.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Thread-Pool Executor pattern
    lang: en
    src: java-design-patterns
  - text: 线程池
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程复用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 任务线程池
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Executor线程池
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: thread pool
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: reuse worker threads for tasks
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Thread-Pool Executor: submit tasks to a bounded pool of reusable worker threads with a task queue, instead of creating a new thread per task.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用线程池执行器（Thread-Pool Executor）：把任务提交给带任务队列、数量有上限的可复用工作线程池，而不是为每个任务新建线程。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - master-worker-pattern
    - producer-consumer-pattern
    - object-pool-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:thread-pool-executor
---

The Thread-Pool Executor pattern maintains a pool of worker threads to execute tasks concurrently, optimizing resource usage by reusing existing threads instead of creating new ones for each task.

### In plain words

Thread-Pool Executor keeps a set of reusable threads that process multiple tasks throughout their lifecycle, rather than creating a new thread for each task.

### When to use

- When you need to limit the number of threads running simultaneously to avoid resource exhaustion
- For applications that process a large number of short-lived independent tasks
- To improve performance by reducing thread creation/destruction overhead
- When implementing server applications that handle multiple client requests concurrently
- To execute recurring tasks at fixed rates or with fixed delays

### Trade-offs

- Improves performance by reusing existing threads instead of creating new ones
- Provides better resource management by limiting the number of active threads
- Simplifies thread lifecycle management and cleanup
- Facilitates easy implementation of task prioritization and scheduling
- Enhances application stability by preventing resource exhaustion
- May lead to thread starvation if improperly configured (too few threads)
- Potential for resource underutilization if improperly sized (too many threads)
- Requires careful shutdown handling to prevent task loss or resource leaks

Keywords: Performance, Resource Management, Concurrency, Multithreading, Scalability
