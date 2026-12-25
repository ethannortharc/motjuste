---
id: mj-1qp0gr8p
slug: leader-followers-pattern
name:
  zh: 领导者/跟随者线程模式（Leader-Followers）
  en: Leader-Followers pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 线程池里轮流当领导者监听事件，其余线程待命
  en: A thread-pool design where worker threads take turns waiting for events, and whichever receives one handles it.
checklist:
  - id: p1
    zh: 一个线程池共享一组事件源
    en: A pool of threads shares a set of event sources
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 同一时刻只有一个领导者线程等待事件
    en: Only one thread, the leader, waits for events at a time
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 事件到达时，领导者提拔一个跟随者成为新领导者
    en: When an event arrives, the leader promotes a follower to be the new leader
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 原领导者处理事件，其余线程作为跟随者等待
    en: The former leader processes the event while the others wait as followers
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: leader-election-pattern
    boundary:
      zh: 领导者选举模式是分布式节点间选出协调者，而非线程轮流处理事件
      en: Leader Election pattern picks a coordinator among distributed nodes rather than rotating threads over event sources
    src: ai-draft-claude-sonnet-5-5
  - term: master-worker-pattern
    boundary:
      zh: 主从工作者模式由固定主节点分发任务给工人，领导者角色不轮换
      en: Master-Worker has a fixed master distributing tasks to workers, with no rotating leader role
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 领导者跟随者模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程轮流监听事件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程轮流当头
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: threads take turns waiting for events
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: leader thread pool
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Leader-Followers
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Leader-Followers pattern: a pool of threads shares event sources, one leader thread waits for events, and on arrival it promotes a follower to leader and then processes the event.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用领导者/跟随者（Leader-Followers）模式：线程池共享事件源，仅一个领导者线程等待事件，事件到达时先提拔一个跟随者为新领导者，再处理该事件。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - half-sync-half-async-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:leader-followers
---

To efficiently manage a set of worker threads, the Leader-Followers pattern enables multiple threads to take turns sharing a set of event sources, optimizing resource utilization and improving performance compared to a one-thread-per-source approach.

### In plain words

The Leader-Followers design pattern has one thread at a time, the leader, wait for an event. When an event arrives, the leader promotes a follower to be the new leader and handles the event itself.

### When to use

- The Leader-Followers pattern is useful when several threads must share a set of event sources efficiently, without handing each event from one thread to another.
- Applicable in server environments where multiple client requests must be handled concurrently with minimal resource consumption.

### Trade-offs

- Reduces the number of threads and context switching, leading to better performance and lower resource utilization.
- Improves system scalability and responsiveness.
- Increased complexity in managing the synchronization between leader and followers.
- Potential for underutilization of resources if not correctly implemented.

Keywords: Decoupling, Performance, Synchronization, Thread management
