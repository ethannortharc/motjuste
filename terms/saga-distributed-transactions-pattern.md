---
id: mj-k693rzqr
slug: saga-distributed-transactions-pattern
name:
  zh: Saga 分布式事务
  en: Saga distributed transactions
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把跨服务事务拆成一串本地事务来保持一致
  en: Maintain data consistency in distributed systems by coordinating a sequence of local transactions across multiple services.
checklist:
  - id: p1
    zh: 一个事务被拆成一系列本地事务
    en: A transaction is broken into a sequence of local transactions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个本地事务由单个服务负责
    en: Each local transaction is owned by one service
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各服务之间在不紧耦合的前提下协调
    en: Services are coordinated without tight coupling
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 某步失败时会回滚或补偿之前的步骤
    en: A failure triggers rollback or compensation of earlier steps
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 由事件和命令驱动各步骤
    en: Events and commands drive the steps
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: saga-pattern
    boundary:
      zh: 两个名字说的是同一个模式：Saga 模式是简称，那一页侧重微服务之间的事件和补偿动作
      en: Both names mean the same pattern; Saga pattern is the short one, and its page is about events and compensating actions between microservices.
    src: ai-draft-claude-sonnet-5-5
  - term: transactional-outbox-pattern
    boundary:
      zh: 事务发件箱只保证事件可靠发布，不负责跨服务事务的补偿流程
      en: Transactional Outbox only guarantees reliable event publishing; it does not run compensation across services.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Saga distributed transactions pattern
    lang: en
    src: azure-architecture-center
  - text: Saga模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 长事务补偿
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分布式事务补偿
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跨服务事务拆分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: saga transaction
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: compensating transactions across services
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Saga distributed transactions pattern: split the transaction into local transactions, one per service, coordinated via events or commands. If a step fails, run compensating transactions for the earlier steps.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用 Saga 分布式事务模式（Saga distributed transactions）：把事务拆成每个服务一个的本地事务，通过事件或命令协调。某一步失败时，对之前的步骤执行补偿事务。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/order-across-services
    prompt: 'Placing an order must reserve stock, charge the card and book shipping, each in a separate service. Write the coordinating Go code. Under 150 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 下单要在三个独立服务里分别扣库存、扣款、订物流，写出协调这件事的 Go 代码（150 行以内），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:saga
---

### Context and problem

A *transaction* represents a unit of work, which can include multiple operations. Within a transaction, an *event* refers to a state change that affects an entity. A *command* encapsulates all information needed to perform an action or trigger a subsequent event.

### Solution

The Saga pattern manages transactions by breaking them into a sequence of *local transactions*.

### When to use

- You need to ensure data consistency in a distributed system without tight coupling.
- You need to roll back or compensate if one of the operations in the sequence fails.

### When not to use

- Transactions are tightly coupled.
- The participating services depend on each other in a circle.

### Issues and considerations

- Shift in design thinking: Adopting the Saga pattern requires a different mindset. It requires you to focus on transaction coordination and data consistency across multiple microservices.
- Complexity of debugging sagas: Debugging sagas can be complex, specifically as the number of participating services grows.
- Irreversible local database changes: Data can't be rolled back because saga participants commit changes to their respective databases.
- Handling transient failures and idempotence: The system must handle transient failures effectively and ensure idempotence, when repeating the same operation doesn't alter the outcome. For more information, see Idempotent Consumer pattern.
- Need for monitoring and tracking sagas: Monitoring and tracking the workflow of a saga are essential tasks to maintain operational oversight.
- Limitations of compensating transactions: Compensating transactions might not always succeed, which can leave the system in an inconsistent state.
