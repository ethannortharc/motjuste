---
id: mj-yv3pjrss
slug: saga-pattern
name:
  zh: Saga 模式
  en: Saga pattern
type: code-pattern
domains:
  - engineering/patterns/resilience
definition:
  zh: 用事件和补偿动作协调跨微服务的事务
  en: Runs a transaction across several services as a chain of local ones, and undoes the finished steps when a later one fails.
checklist:
  - id: p1
    zh: 跨多个微服务的事务被拆成多个步骤
    en: A transaction spanning multiple microservices is split into steps
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 各步骤通过一系列事件来协调
    en: Steps are coordinated through a sequence of events
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个步骤都有可撤销它的补偿动作
    en: Each step has a compensating action to undo it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不使用传统的两阶段提交
    en: No traditional two-phase commit is used
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 部分失败时通过补偿实现回滚
    en: Partial failures trigger rollback via compensation
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: saga-distributed-transactions-pattern
    boundary:
      zh: 两个名字说的是同一个模式：这个更长，那一页侧重把一笔事务拆成一连串本地事务
      en: Both names mean the same pattern; this is the longer one, and its page is about splitting a transaction into a sequence of local ones.
    src: ai-draft-claude-sonnet-5-5
  - term: commander-pattern
    boundary:
      zh: 分布式事务指挥者是在分布式事务中由一个指挥者发起并协调操作的另一种模式
      en: Commander pattern is a different pattern where a single commander issues and coordinates operations in distributed transactions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 长事务补偿
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件加补偿事务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微服务事务回滚
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: compensating transactions without two-phase commit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Saga
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Saga pattern: coordinate the multi-service transaction as a sequence of local steps driven by events, each with a compensating action. Do not use two-phase commit; handle partial failures by running compensations.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Saga 模式（Saga）：把跨多服务的事务做成由事件驱动的一系列本地步骤，每步都有补偿动作。不使用两阶段提交，部分失败时执行补偿来回滚。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - event-sourcing-pattern
    - cqrs
tasks:
  - id: code-pattern/order-across-services
    prompt: 'Placing an order must reserve stock, charge the card and book shipping, each in a separate service. Write the coordinating Go code. Under 150 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 下单要在三个独立服务里分别扣库存、扣款、订物流，写出协调这件事的 Go 代码（150 行以内），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:saga
---

To manage and coordinate distributed transactions across multiple services in a fault-tolerant and reliable manner.

### In plain words

The Saga pattern coordinates distributed transactions across microservices using a sequence of events and compensating actions to ensure data consistency and fault tolerance.

### When to use

- When you have a complex transaction that spans multiple microservices.
- When you need to ensure data consistency across services without using a traditional two-phase commit.
- When you need to handle long-running transactions in an asynchronous manner.

### Trade-offs

- Improved fault tolerance and reliability.
- Scalability due to decoupled services.
- Flexibility in handling long-running transactions.
- Increased complexity in handling compensating transactions.
- Requires careful design to handle partial failures and rollback scenarios.
- Potential latency due to asynchronous nature.

Keywords: Asynchronous, Decoupling, Fault tolerance, Integration, Microservices, Transactions
