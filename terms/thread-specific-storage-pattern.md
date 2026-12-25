---
id: mj-3wxt54r0
slug: thread-specific-storage-pattern
name:
  zh: 线程特定存储
  en: Thread-Specific Storage
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 给每个线程各自一份私有数据副本
  en: Gives each thread its own private copy of data that looks shared, so no synchronization is needed to use it.
checklist:
  - id: p1
    zh: 每个线程拥有自己独立的数据实例
    en: Each thread has its own isolated instance of the data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用语言或系统提供的线程局部变量实现
    en: Implemented with the thread-local variables of the language or system
    src: ai-draft-claude-opus-5-6
  - id: p3
    zh: 访问数据无需同步
    en: No synchronization is needed to access the data
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 同一线程内的各处理阶段都能访问该数据
    en: Data is accessible across processing stages within the same thread
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: context-object-pattern
    boundary:
      zh: 上下文对象模式把上下文封装成对象显式传递，而非按线程隐式隔离
      en: Context Object encapsulates context in an object passed explicitly, rather than implicitly isolated per thread.
    src: ai-draft-claude-sonnet-5-5
  - term: singleton-pattern
    boundary:
      zh: 单例是全局只有一个共享实例，而这里是每个线程一份
      en: Singleton pattern gives one shared instance globally, whereas this gives one instance per thread.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Thread-Specific Storage pattern
    lang: en
    src: java-design-patterns
  - text: 线程本地存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ThreadLocal模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程私有变量
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每线程一份数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: thread local storage
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: per-thread private data
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Thread-Specific Storage: keep per-thread state in thread-local variables so each thread has its own isolated copy and needs no synchronization.'
    lang: en
    model: '*'
    src: ai-draft-claude-opus-5-6
  - text: 使用线程特定存储（Thread-Specific Storage）：用线程局部变量保存每个线程的状态，让每个线程拥有独立副本，无需同步。
    lang: zh
    model: '*'
    src: ai-draft-claude-opus-5-6
relations:
  related:
    - context-object-pattern
    - thread-pool-executor-pattern
    - singleton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:thread-specific-storage
---

The Thread-Specific Storage pattern ensures that each thread has its own isolated instance of shared data, preventing concurrency issues by eliminating the need for synchronization. Each thread reads and writes only its own copy.

### In plain words

Thread-Specific Storage provides each thread with its own private copy of data, isolating thread interactions and avoiding the need for synchronization mechanisms.

### When to use

- When you need to maintain per-thread state without synchronization overhead
- For applications that process requests in multiple stages and need to share data across those stages
- To avoid concurrency issues when working with objects that are not thread-safe
- When implementing logging or security context that needs to be accessible throughout a request processing
- To maintain thread-specific caches or counters without risk of data corruption

### Trade-offs

- Eliminates the need for synchronization mechanisms, improving performance
- Provides complete isolation of data between threads, preventing concurrency issues
- Simplifies code by removing the need to pass context objects through method parameters
- Enables safe use of non-thread-safe classes in multi-threaded environments
- Reduces object creation overhead by reusing thread-local instances
- Can lead to increased memory consumption as each thread maintains its own copy of data
- Requires careful cleanup to prevent memory leaks, especially in long-running applications
- May complicate debugging as data is not visible across threads
- Can cause issues in environments with thread pooling where threads are reused (data from previous tasks may persist)

Keywords: Concurrency, Multithreading, Thread Safety, Data Isolation, Memory Management
