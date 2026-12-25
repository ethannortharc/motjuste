---
id: mj-t4rbbvtj
slug: master-worker-pattern
name:
  zh: 主从工作者模式（Master-Worker）
  en: Master-Worker
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 主进程把任务分给多个工作进程并行执行再汇总
  en: A coordinating process splits a job into pieces, hands them to several parallel processes, and then gathers the results.
checklist:
  - id: p1
    zh: 主进程把工作拆成较小的独立任务
    en: A master process splits the job into smaller independent tasks
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 多个工作进程并发执行任务
    en: Multiple worker processes execute the tasks concurrently
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 主进程负责给工作进程分配任务
    en: Master assigns tasks to workers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 工作进程把结果回报给主进程
    en: Workers report results back to the master
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者模式通过队列解耦生产与消费，没有主进程分配并回收结果
      en: Producer-Consumer decouples producers and consumers through a queue, with no master assigning tasks and collecting results
    src: ai-draft-claude-sonnet-5-5
  - term: leader-followers-pattern
    boundary:
      zh: 领导者/跟随者线程模式是线程轮流当领导者监听并处理事件，而非固定主进程分派
      en: Leader-Followers pattern has worker threads take turns as leader to wait for and handle events, rather than a fixed master dispatching
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Master-Worker pattern
    lang: en
    src: java-design-patterns
  - text: Master-Slave
    lang: en
    src: java-design-patterns
  - text: Controller-Worker
    lang: en
    src: java-design-patterns
  - text: 主从任务分发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 老板带工人并行干活
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 任务分发给多个工人
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主控与工作线程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: master distributes tasks to workers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: controller and worker processes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Master-Worker pattern: a master process splits the job into independent tasks, assigns them to multiple workers that run concurrently, and collects their results.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用主从工作者模式（Master-Worker）：主进程将任务拆成独立的小任务，分配给多个并发运行的工作进程，并收集它们返回的结果。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - producer-consumer-pattern
    - pipeline-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:master-worker
---

The Master-Worker design pattern is designed to perform parallel computations by distributing tasks between a master process and multiple worker processes. This pattern enhances concurrency, performance, and scalability in software systems.

### In plain words

The Master-Worker pattern involves a master process delegating tasks to multiple worker processes, which execute them concurrently and report back, optimizing parallel task processing and throughput.

### When to use

- Suitable for scenarios where a task can be decomposed into smaller, independent tasks.
- Useful in applications requiring concurrent execution to enhance performance.
- Applicable in distributed computing where tasks need to be processed by multiple processors or machines.

### Trade-offs

- Enhances performance by parallelizing tasks.
- Increases responsiveness of systems handling large volumes of requests.
- Provides a clear separation of concerns between task coordination and task execution, simplifying design.
- Complexity in managing synchronization and state consistency between master and workers.
- Overhead of managing communication between master and workers, especially in distributed environments.

Keywords: Multithreading, Performance, Scalability
