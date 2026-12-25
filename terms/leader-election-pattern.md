---
id: mj-13w5db95
slug: leader-election-pattern
name:
  zh: 领导者选举模式
  en: Leader Election pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
  - engineering/patterns/cloud
definition:
  zh: 一组节点中选出一个负责协调，其余跟随
  en: Selects a single node from a group to coordinate shared work while the other nodes follow its direction.
checklist:
  - id: p1
    zh: 分布式系统中的一组节点任一时刻只选出一个领导者
    en: A group of nodes in a distributed system elects exactly one leader at a time
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 所有节点对谁是领导者认知一致
    en: All nodes consistently recognize the same leader
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 领导者负责协调任务，其他节点作为跟随者
    en: The leader coordinates tasks while the other nodes act as followers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 领导者故障时会选出新的领导者接替
    en: If the leader fails, a new leader is elected to replace it
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: leader-followers-pattern
    boundary:
      zh: 领导者/跟随者线程模式是线程池中线程轮流监听事件源，不是在分布式节点间选主
      en: Leader-Followers pattern has pooled threads take turns waiting on event sources; it does not elect a coordinator among distributed nodes
    src: ai-draft-claude-sonnet-5-5
  - term: singleton-pattern
    boundary:
      zh: 单例模式保证一个类在进程内只有一个实例，不涉及多节点选举与故障接替
      en: Singleton pattern ensures one instance of a class in a process, with no multi-node election or failover
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Coordinator Election
    lang: en
    src: java-design-patterns
  - text: Master Election
    lang: en
    src: java-design-patterns
  - text: 选主
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主节点选举
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 选一个节点当老大
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集群选主机制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 协调者选举
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pick one master node in a cluster
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Leader Election
    lang: en
    src: java-design-patterns
  - text: 领导者选举
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Leader Election pattern: nodes in the group elect a single leader that coordinates tasks, all nodes agree on who it is, the others stay followers, and a new leader is elected if it fails.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用领导者选举（Leader Election）模式：节点组选出唯一的领导者负责协调任务，所有节点对其身份达成一致，其余节点为跟随者，领导者故障时重新选举。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - singleton-pattern
    - state-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:leader-election
---

The Leader Election design pattern is crucial for enabling a system to elect a leader from a group of nodes, ensuring the leader is consistently recognized and able to coordinate tasks while other nodes remain followers. This pattern is fundamental in distributed systems, particularly for achieving fault tolerance and high availability.

### In plain words

The leader election pattern is a design approach that enables a distributed system to select one node as the coordinator or leader to manage tasks and maintain order, while other nodes operate as followers.

### When to use

- A distributed system needs one node to act as the central coordinator for a specific function or decision-making process.
- High availability is essential, and the leader should be replaceable in case of failure.
- Coordination is required across different nodes in a cluster, particularly in cloud environments.

### Trade-offs

- Consistency: Ensures a single, consistent leader handles coordination tasks.
- Fault Tolerance: Allows for leader replacement if the current leader fails.
- Scalability: Works effectively in large, distributed systems where multiple nodes are present.
- Complexity: Requires careful implementation to handle network partitions and latency.
- Overhead: Election processes may introduce performance overhead.
- Single Point of Failure: Even with redundancy, the leader can become a bottleneck if not carefully designed.

Keywords: API design, Cloud distributed, Fault tolerance, Scalability, Synchronization

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

A typical cloud application has many tasks acting in a coordinated manner. These tasks could all be instances running the same code and requiring access to the same resources, or they might be working together in parallel to perform the individual parts of a complex calculation.

### Solution

A single task instance should be elected to act as the leader, and this instance should coordinate the actions of the other subordinate task instances. If all of the task instances are running the same code, they are each capable of acting as the leader. Therefore, the election process must be managed carefully to prevent two or more instances taking over the leader position at the same time.

### When to use

- The tasks of a distributed application need careful coordination, and none of them is a natural leader.

### When not to use

- There's a natural leader or dedicated process that can always act as the leader. For example, it might be possible to implement a singleton process that coordinates the task instances. If this process fails or becomes unhealthy, the system can shut it down and restart it.
- The coordination between tasks can be achieved by using a more lightweight method. For example, if several task instances simply need coordinated access to a shared resource, a better solution is to use optimistic or pessimistic locking to control access.
- A third-party solution, like Apache Zookeeper might be a more efficient solution.

### Issues and considerations

- The process of electing a leader should be resilient to transient and persistent failures.
- It must be possible to detect when the leader has failed or has become otherwise unavailable (such as due to a communications failure). How quickly detection is needed is system dependent. Some systems might be able to function for a short time without a leader, during which a transient fault might be fixed. In other cases, it might be necessary to detect leader failure immediately and trigger a new election.
- In a system that implements horizontal autoscaling, the leader could be terminated if the system scales back and shuts down some of the computing resources.
- Using a shared, distributed mutex introduces a dependency on the external service that provides the mutex. The service constitutes a single point of failure. If it becomes unavailable for any reason, the system won't be able to elect a leader.
- Using a single dedicated process as the leader is a straightforward approach. However, if the process fails there could be a significant delay while it's restarted. The resulting latency can affect the performance and response times of other processes if they're waiting for the leader to coordinate an operation.
- Implementing one of the leader election algorithms manually provides the greatest flexibility for tuning and optimizing the code.
