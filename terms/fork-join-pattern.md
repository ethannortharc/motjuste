---
id: mj-z94twcsg
slug: fork-join-pattern
name:
  zh: 分叉合并（Fork/Join）
  en: Fork/Join
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 把大任务递归拆开并行处理再合并结果
  en: Recursively splits a large job into independent smaller ones, processes them in parallel on several threads, then merges the results.
checklist:
  - id: p1
    zh: 大任务被递归拆成更小的子任务（fork）
    en: A large task is recursively split into smaller subtasks (fork)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 子任务相互独立且大小大致相当
    en: Subtasks are independent and roughly equal in size
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 子任务在多个线程上并行执行
    en: Subtasks run in parallel across multiple threads
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子任务结果被合并成最终结果（join）
    en: Subtask results are combined into the final result (join)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 空闲线程可通过工作窃取保持 CPU 满载
    en: Idle threads may steal work to keep CPU cores busy
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Fork/Join pattern
    lang: en
    src: java-design-patterns
  - text: Divide and Conquer Parallelism
    lang: en
    src: java-design-patterns
  - text: Work-Stealing Parallelism
    lang: en
    src: java-design-patterns
  - text: 分治并行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拆分并行再合并
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多线程分治
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 工作窃取并行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split task and merge results in parallel
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: parallel divide and conquer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Fork/Join pattern: recursively split the task into independent, similarly sized subtasks, run them in parallel on multiple threads, then join their results.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Fork/Join（分叉合并）模式：把任务递归拆成独立且大小相近的子任务，在多线程上并行执行，再合并结果。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:fork-join
---

The Fork/Join pattern recursively splits a large task into independent subtasks (fork), processes them in parallel across multiple threads, and combines their results (join) to produce a final outcome. It maximizes CPU utilization for computationally intensive problems.

### In plain words

Fork/Join splits a big problem into smaller pieces, solves each piece in parallel on separate threads, then combines all results back together.

### When to use

- When you have a large, CPU-intensive task that can be divided into independent subtasks.
- When the subtasks are roughly the same size and don't depend on each other.
- When you want to utilize multiple CPU cores without manually managing threads.
- When the problem naturally fits a divide-and-conquer strategy (e.g., sorting, searching, numerical computation).

### When not to use

- For I/O-bound tasks such as network calls or reading files: virtual threads or asynchronous I/O fit better.
- When subtasks are too small, so that forking costs more than it gains.
- When tasks depend on each other and cannot run independently.

### Trade-offs

- Maximizes CPU utilization through work-stealing algorithm.
- Scales automatically with the number of available processors.
- Built into Java's standard library (java.util.concurrent) — no external dependencies.
- Clean recursive decomposition makes the code readable and maintainable.
- Overhead from task creation and thread management for very small problems.
- Requires tasks to be independent — shared mutable state introduces bugs.
- Choosing an appropriate threshold requires tuning for optimal performance.
- Debugging parallel code is inherently harder than sequential code.

Keywords: Performance, Scalability, Concurrency
