---
id: mj-65tavsk9
slug: lockable-object-pattern
name:
  zh: 可锁对象模式
  en: Lockable Object
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 给共享资源加锁，同一时刻只让一个线程访问
  en: Guards a shared resource with a lock so that only one thread at a time can use it.
checklist:
  - id: p1
    zh: 共享资源被多个线程访问
    en: A shared resource is accessed by multiple threads
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 资源提供或被包装了加锁机制
    en: The resource exposes or is wrapped with a locking mechanism
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 同一时刻只有一个线程能访问资源
    en: Only one thread can access the resource at a time
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 加锁避免数据损坏和竞态条件
    en: Locking prevents data corruption and race conditions
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: monitor-pattern
    boundary:
      zh: 管程模式把互斥与条件等待封装进对象本身，用于同步并发操作
      en: Monitor pattern bundles mutual exclusion and condition waiting inside the object to synchronize concurrent operations.
    src: ai-draft-claude-sonnet-5-5
  - term: object-pool-pattern
    boundary:
      zh: 对象池管理可复用对象的借还，不负责互斥访问
      en: Object Pool manages borrowing and reuse of objects rather than enforcing exclusive access.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Lockable Object pattern
    lang: en
    src: java-design-patterns
  - text: Resource Lock
    lang: en
    src: java-design-patterns
  - text: Mutual Exclusion Object
    lang: en
    src: java-design-patterns
  - text: 给对象加锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 互斥访问共享资源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程独占锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 资源锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: lock a shared object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one thread at a time
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: mutex-guarded resource
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Lockable Object pattern: guard the shared resource with a locking mechanism so only one thread can access it at a time. This prevents race conditions and data corruption.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用可锁对象模式（Lockable Object）：用加锁机制保护共享资源，同一时刻只允许一个线程访问，以避免竞态条件和数据损坏。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - monitor-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:lockable-object
---

The Lockable Object pattern aims to control access to a shared resource in a multithreaded environment, ensuring thread safety by providing a mechanism for resource locking, ensuring that only one thread can access the resource at a time.

### In plain words

The Lockable Object design pattern ensures safe access to a shared resource in a multithreaded environment by allowing only one thread to access the resource at a time through locking mechanisms.

### When to use

- Use the Lockable Object pattern when you need to prevent data corruption by multiple threads accessing a shared resource concurrently, ensuring thread safety and robust shared resource management.
- Suitable for systems where thread safety is critical and data integrity must be maintained across various operations.

### Trade-offs

- Ensures data consistency and prevents race conditions.
- Provides clear structure for managing access to shared resources.
- Can lead to decreased performance due to overhead of acquiring and releasing locks.
- Potential for deadlocks if not implemented and managed carefully.

Keywords: Decoupling, Encapsulation, Security, Synchronization, Thread management
