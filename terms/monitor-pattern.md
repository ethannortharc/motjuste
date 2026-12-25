---
id: mj-yhdmtnpm
slug: monitor-pattern
name:
  zh: 管程模式（Monitor）
  en: Monitor pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 同一时刻只允许一个线程进入的受保护对象
  en: An object that allows only one thread at a time to run its protected code, with support for waiting on conditions.
checklist:
  - id: p1
    zh: 共享数据被封装在监视器对象内部
    en: Shared data is encapsulated inside the monitor object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 同一时刻只有一个线程能执行监视器内的代码
    en: Only one thread at a time executes code within the monitor
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对数据的访问只能通过监视器的方法
    en: Access to the data goes only through the monitor's methods
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 加锁由监视器负责，而非调用方
    en: Locking is handled by the monitor, not by callers
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: real-time-monitoring
    boundary:
      zh: 实时监控是观察系统运行状态，而不是控制线程访问
      en: Real-time monitoring dashboard observes system state; it does not control thread access to data
    src: ai-draft-claude-sonnet-5-5
  - term: health-check-pattern
    boundary:
      zh: 健康检查探测服务是否存活，与线程同步无关
      en: Health Check pattern probes whether a service is alive; it has nothing to do with thread synchronization
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Synchronized Block
    lang: en
    src: java-design-patterns
  - text: 一次只让一个线程进的锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 同步代码块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程互斥对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: synchronized 那种
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one thread at a time lock
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: synchronized object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Monitor
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Monitor pattern: encapsulate the shared data in one object whose methods are mutually exclusive, so only one thread executes inside it at a time. Callers must not lock manually, and avoid nested locks that risk deadlock.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用管程模式（Monitor）：把共享数据封装在一个对象里，其方法互斥执行，同一时刻只有一个线程能进入。调用方不要手动加锁，并避免嵌套锁导致死锁。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:monitor
---

The Monitor design pattern is essential for synchronizing concurrent operations, ensuring thread safety and preventing race conditions.

### In plain words

Monitor pattern is used to enforce single-threaded access to data. Only one thread at a time is allowed to execute code within the monitor object.

### When to use

- Several threads read and change the same data, and only one of them may do so at a time.
- A stretch of code must be run by one thread at a time.
- Locks and semaphores handled one by one would be error-prone, and locking belongs in one object together with the data.
- Threads have to wait for a condition and be told when it holds.
- You are building a queue, a stack or a hash table that several threads use at once.
- A limited resource such as database connections is shared among threads.

### When not to use

- A lock, a semaphore or a ready-made concurrent data structure already does the job.

### Trade-offs

- Ensures mutual exclusion, preventing race conditions.
- Simplifies the complexity of thread management by providing a clear structure for resource access.
- Can lead to decreased performance due to locking overhead.
- Potential for deadlocks if not carefully designed.

Keywords: Encapsulation, Fault tolerance, Isolation, Synchronization, Thread management
