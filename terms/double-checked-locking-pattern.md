---
id: mj-kkvgew2n
slug: double-checked-locking-pattern
name:
  zh: 双重检查锁
  en: Double-Checked Locking
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 先不加锁检查一次，需要时加锁后再检查一次
  en: Reduce the overhead of acquiring a lock by first testing the locking criterion (the "lock hint") without actually acquiring the lock.
checklist:
  - id: p1
    zh: 第一次检查条件时不获取锁
    en: A first check of the condition is made without acquiring the lock
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 只有第一次检查表明需要时才获取锁
    en: The lock is acquired only if the first check suggests it is needed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 持有锁之后再检查一次条件
    en: The condition is checked a second time after the lock is held
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 只有第二次检查通过才执行初始化等高成本操作
    en: The costly action, such as initialization, runs only if the second check passes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: singleton-pattern
    boundary:
      zh: 单例保证只有一个实例；双重检查锁只是实现它的一种线程安全初始化手段
      en: Singleton pattern guarantees one instance; double-checked locking is only one way to initialize it thread-safely
    src: ai-draft-claude-sonnet-5-5
  - term: lazy-loading-pattern
    boundary:
      zh: 懒加载只是延迟到使用时才初始化，不涉及两次检查与加锁
      en: Lazy Loading only defers initialization until use and does not involve a two-step check around a lock
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Double-Checked Locking pattern
    lang: en
    src: java-design-patterns
  - text: 双检锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 两次判空加锁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DCL
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 加锁前后各检查一次
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: check, lock, check again
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: double-checked singleton initialization
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Double-Checked Locking: test the condition without a lock first, acquire the lock only if it appears necessary, then re-check inside the lock before the expensive initialization.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用双重检查锁（Double-Checked Locking）：先不加锁检查条件，仅在看似需要时才加锁，并在锁内再次检查，然后才执行高成本的初始化。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - lazy-loading-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:double-checked-locking
---

Reduce the overhead of acquiring a lock by first testing the locking criterion (the "lock hint") without actually acquiring the lock. Only if the locking criterion appears to be true does the actual locking logic proceed. Double-checked locking helps in optimizing performance and ensuring thread safety.

### In plain words

The Double-Checked Locking pattern in software minimizes costly locking operations by first checking, without a lock, whether locking is needed at all, and checking again once the lock is held, ensuring efficiency and thread safety during object initialization.

### When to use

When both of these hold:

- There is a singleton resource that is expensive to create.
- There is a need to reduce the overhead of acquiring a lock every time the resource is accessed.

### Trade-offs

- Performance gains from avoiding unnecessary locking after the object is initialized.
- Thread safety is maintained for critical initialization sections.
- Complex implementation can lead to mistakes, such as incorrect publishing of objects due to memory visibility issues.
- In Java, it can be redundant or broken in some versions unless volatile variables are used with care.

Keywords: Lazy initialization, Optimization, Performance, Thread management
