---
id: mj-0993938d
slug: commander-pattern
name:
  zh: 分布式事务指挥者（Commander）
  en: Commander pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 由一个组件从头到尾执行一次分布式事务，失败时重试或撤销
  en: Coordinates and sequences the steps of a distributed transaction from one place, handling failures and retries centrally.
checklist:
  - id: p1
    zh: 某次调用失败时先重试几次
    en: A call that fails is retried a few times first
    src: ai-draft-claude-opus-5-6
  - id: p2
    zh: 由一个中心组件跨多个服务协调事务
    en: A central component coordinates the transaction across multiple services
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 协调逻辑与业务服务分离
    en: Coordination logic is kept apart from the business services
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可支持两阶段提交或 Saga 等协议
    en: Supports protocols such as two-phase commit or Saga
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 处理部分失败以保持数据一致，如回滚或补偿
    en: Handles partial failures to keep data consistent, e.g. by rollback or compensation
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: saga-pattern
    boundary:
      zh: Saga 模式是用一连串本地事务加补偿实现一致性的方式，Commander 是执行并协调整个事务的组件
      en: Saga pattern is a sequence of local transactions with compensations; Commander is the component that runs and coordinates the whole transaction
    src: ai-draft-claude-opus-5-6
  - term: command-pattern
    boundary:
      zh: 命令模式把请求封装成对象以便排队和撤销，不涉及分布式事务协调
      en: Command pattern turns a request into an object for queuing and undo, without distributed transaction coordination
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Distributed Transaction Commander
    lang: en
    src: java-design-patterns
  - text: Transaction Coordinator
    lang: en
    src: java-design-patterns
  - text: 分布式事务协调器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事务指挥官
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微服务事务调度者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跨服务事务协调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: distributed transaction coordinator
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: transaction orchestrator for microservices
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Commander
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Commander pattern: one coordinating component runs the transaction, calling each service in turn. It retries a failed call and, when a step cannot be completed, rolls back or compensates the finished ones (e.g. two-phase commit or Saga).'
    lang: en
    model: '*'
    src: ai-draft-claude-opus-5-6
  - text: 使用 Commander 模式（Commander）：由一个协调组件依次调用各服务来执行事务，调用失败先重试，仍不成功就回滚或补偿已完成的步骤（如两阶段提交或 Saga）。
    lang: zh
    model: '*'
    src: ai-draft-claude-opus-5-6
relations:
  related:
    - saga-pattern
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
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-opus-5-6
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:commander
---

The intent of the Commander pattern, especially in the context of distributed transactions, is to manage and coordinate complex transactions across multiple distributed components or services. This pattern ensures data consistency and integrity in distributed systems, making it crucial for microservices architecture. It encapsulates transaction commands and coordination logic, facilitating the implementation of distributed transaction protocols like two-phase commit or Saga.

### In plain words

One component, the commander, runs a distributed transaction from start to finish: it calls each service in turn, retries when a call fails, and decides what to do when a step cannot be completed.

### When to use

- You need to ensure data consistency across distributed services in the event of partial system failures.
- Transactions span multiple microservices or distributed components requiring coordinated commit or rollback.
- You are implementing long-lived transactions requiring compensating actions for rollback.

### Trade-offs

- Provides a clear mechanism for managing complex distributed transactions, enhancing system reliability.
- Enables the implementation of compensating transactions, which are crucial for maintaining consistency in long-lived transactions.
- Facilitates the integration of heterogeneous systems within a transactional context.
- Increases complexity, especially in failure scenarios, due to the need for coordinated rollback mechanisms.
- Potentially impacts performance due to the overhead of coordination and consistency checks.
- Saga-based implementations can lead to increased complexity in understanding the overall business process flow.

Keywords: Cloud distributed, Microservices, Transactions
