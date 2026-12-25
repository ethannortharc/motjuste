---
id: mj-6q7z8gsa
slug: cap-theorem
name:
  zh: CAP 定理
  en: CAP Theorem
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 网络分区时，分布式系统只能在一致性与可用性间取舍
  en: A distributed system facing a network partition must choose between consistency and availability; it cannot guarantee both during the partition.
checklist:
  - id: p1
    zh: 三个属性：一致性（每次读都能看到最新写入）、可用性（每个请求都得到非错误响应）、分区容错性（系统在节点间消息丢失或延迟时仍能工作）
    en: 'The three properties: consistency (every read sees the latest write), availability (every request gets a non-error answer), partition tolerance (the system keeps working when messages between nodes are lost or late)'
  - id: p2
    zh: 取舍：发生网络分区时，分布式系统必须在一致性和可用性之间选择，分区期间无法两者兼得
    en: 'The trade-off: When a network partition occurs, a distributed system must choose between consistency and availability — it cannot have both during the partition'
  - id: p3
    zh: 分区不可避免：真实网络会分区，所以 P 是前提；真正的设计选择是分区期间采用 CP 还是 AP 行为
    en: 'Partitions are not optional: Real networks partition, so P is a given; the genuine design choice is CP vs AP behaviour *while partitioned*'
  - id: p4
    zh: 常见误解：“三选二”是简化说法；没有分区时系统可以同时保持一致和可用
    en: 'Common misreading: "Pick 2 of 3" is a simplification; outside a partition a system can be both consistent and available'
  - id: p5
    zh: PACELC 扩展：没有分区时，则在延迟与一致性之间权衡，补上了 CAP 忽略的日常调优（Abadi, 2012）
    en: 'PACELC extension: Else (no partition), trade Latency against Consistency — captures the everyday tuning that CAP alone omits (Abadi, 2012)'
confusables:
  - term: fallacies-of-distributed-computing
    boundary:
      zh: 分布式计算的谬误是关于网络的八条错误假设清单，而非一致性与可用性的取舍定理
      en: Fallacies of Distributed Computing is a list of false assumptions about networks, not a theorem about the consistency–availability trade-off
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: CAP Theorem (Consistency, Availability, Partition tolerance)
    lang: en
    src: semantic-anchors
  - text: Brewer's Theorem
    lang: en
    src: semantic-anchors
  - text: 分布式三选二定理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一致性可用性分区容错
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 布鲁尔定理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CP还是AP
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: consistency availability partition tolerance tradeoff
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pick two of three distributed systems
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the CAP theorem: during a network partition a distributed system must choose consistency (CP) or availability (AP). State which one this design picks and how it behaves while partitioned.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 CAP 定理（CAP Theorem）：发生网络分区时，分布式系统必须在一致性（CP）和可用性（AP）之间选择。说明本设计选哪一个，以及分区期间的行为。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - event-driven-architecture
    - fallacies-of-distributed-computing
tasks:
  - id: methodology/cart-three-regions
    prompt: 'Design the data layer of a shopping-cart service replicated across three data centers, and explain what happens when the network between them fails. Approach: {{term}}.'
    output: outline
    zh: 设计一个在三个数据中心复制的购物车服务的数据层，并说明数据中心之间网络断开时会怎样，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:cap-theorem
---

### Core concepts

- **The three properties:** *Consistency* (every read sees the most recent write), *Availability* (every request gets a non-error response), *Partition tolerance* (the system keeps working despite dropped/delayed messages between nodes)
- **The trade-off:** When a network partition occurs, a distributed system must choose between consistency and availability — it cannot have both during the partition
- **Partitions are not optional:** Real networks partition, so P is a given; the genuine design choice is CP vs AP behaviour *while partitioned*
- **Common misreading:** "Pick 2 of 3" is a simplification; outside a partition a system can be both consistent and available
- **PACELC extension:** Else (no partition), trade Latency against Consistency — captures the everyday tuning that CAP alone omits (Abadi, 2012)

### When to use

- Choosing or evaluating a distributed datastore (CP vs AP behaviour)
- Framing a concrete consistency/availability trade-off for a feature
- Reasoning about behaviour during network partitions and failover
- Explaining why strong consistency costs availability or latency

### When not to use

- For single-node systems with no replication (no partitions to tolerate)
- As a crude "2 of 3" slogan — prefer the partition-time framing or PACELC

### Criticism and later changes

- Eric Brewer himself, "CAP Twelve Years Later: How the 'Rules' Have Changed" (IEEE Computer, 2012) — the "2 of 3" formulation is misleading; the trade-off is narrower and more nuanced than the slogan suggests
- Martin Kleppmann, "Please stop calling databases CP or AP" (2015) — CAP's formal definitions are too narrow to classify real systems; many databases are neither CP nor AP under the theorem's own terms
- Alternative named in the discourse: reason with precise consistency models (linearizability, causal consistency, etc.) and the PACELC framing instead of the CP/AP dichotomy

### Key proponents

Eric Brewer (2000 conjecture, PODC keynote); formally proved by Seth Gilbert & Nancy Lynch (2002); PACELC by Daniel Abadi (2012)

Keywords: cap, distributed-systems, consistency, availability, partition-tolerance, pacelc, resilience
