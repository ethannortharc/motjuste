---
id: mj-4a5ncma0
slug: mapreduce-pattern
name:
  zh: MapReduce（映射归约）
  en: MapReduce
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 先并行分块处理再汇总结果的两阶段数据处理模式
  en: 'Processes very large data sets in two steps: map works on independent chunks in parallel, reduce combines the results. Both can be spread over many machines.'
checklist:
  - id: p1
    zh: 数据被拆分成相互独立的块
    en: Work is split into independent chunks of data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 映射阶段并行转换每个数据块
    en: A map phase transforms each chunk in parallel
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 归约阶段汇总映射结果
    en: A reduce phase aggregates the map results
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 处理可分布到多个节点
    en: Processing can be distributed across multiple nodes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: master-worker-pattern
    boundary:
      zh: 主从工作者模式是主节点向工人分派任务的并行结构，没有固定的映射/归约两阶段
      en: Master-Worker is a parallel structure where a master assigns tasks to workers, without fixed map/reduce phases.
    src: ai-draft-claude-sonnet-5-5
  - term: pipeline-pattern
    boundary:
      zh: 管道模式是数据依次流经串行阶段，而非并行分块后汇总
      en: Pipeline pattern passes data through sequential stages rather than splitting it in parallel and aggregating.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: MapReduce pattern
    lang: en
    src: java-design-patterns
  - text: Map-Reduce
    lang: en
    src: java-design-patterns
  - text: Divide and Conquer for Data Processing
    lang: en
    src: java-design-patterns
  - text: 分而治之处理大数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先拆分再汇总
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 并行处理再合并
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split process and combine results
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: parallel map then aggregate
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the MapReduce pattern: split the dataset into independent chunks, transform each in parallel in a map phase, then aggregate the results in a reduce phase, distributable across nodes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 MapReduce（映射归约）模式：把数据拆成独立块，在映射阶段并行转换，再在归约阶段汇总结果，可分布到多个节点执行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - master-worker-pattern
    - pipeline-pattern
    - iterator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:map-reduce
---

MapReduce processes large datasets efficiently by dividing the computation into two phases: map, which works on independent chunks in parallel, and reduce, which combines their results. Both can be distributed across multiple nodes.

### In plain words

MapReduce splits a large problem into smaller parts, processes them in parallel, and then combines the results.

### When to use

- When processing large datasets that can be broken into independent chunks.
- When data operations can be naturally divided into map (transformation) and reduce (aggregation) phases.
- When horizontal scalability and parallelization are essential, especially in distributed or big data environments.
- When working on distributed computing platforms such as Hadoop or Spark.

### Trade-offs

- Enables massive scalability by distributing processing across nodes.
- Encourages a functional style, promoting immutability and stateless operations.
- Simplifies complex data workflows by separating transformation (map) from aggregation (reduce).
- Fault-tolerant due to isolated, recoverable processing tasks.
- Requires a suitable problem structure — not all tasks fit the map/reduce paradigm.
- Data shuffling between map and reduce phases can be performance-intensive.
- Higher complexity in debugging and optimizing distributed jobs.
- Intermediate I/O can become a bottleneck in large-scale operations.

Keywords: Concurrency, Data processing, Data transformation, Functional decomposition, Immutable, Multithreading, Scalability
