---
id: mj-15gqqr0r
slug: compensating-transaction-pattern
name:
  zh: 补偿事务（Compensating Transaction）
  en: Compensating Transaction
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 某步失败时，用反向操作撤销已完成步骤的效果
  en: Use this pattern to undo work when one or more steps fail in an eventually consistent operation.
checklist:
  - id: p1
    zh: 操作由多个独立步骤组成，采用最终一致性而非单个原子事务
    en: The operation consists of several separate steps under eventual consistency, not one atomic transaction
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 某步失败时，用补偿操作撤销已完成步骤的效果
    en: When a step fails, a compensating action undoes the effects of the steps already completed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 补偿并非简单还原到原状态，避免覆盖其他并发实例的修改
    en: Compensation does not blindly restore the original state, so it avoids overwriting changes from concurrent instances
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个步骤都有对应的补偿步骤
    en: Each compensating step is defined for the step it reverses
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: saga-pattern
    boundary:
      zh: Saga 模式是协调一连串本地事务的整体模式，补偿只是其中的失败处理手段
      en: Saga pattern coordinates a whole sequence of local transactions; compensation is just one failure-handling piece within it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Compensating Transaction pattern
    lang: en
    src: azure-architecture-center
  - text: 失败后回滚已做步骤
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反向操作撤销
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分布式操作的撤销机制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 出错后补救操作
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: undo completed steps on failure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: rollback in eventual consistency
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Compensating Transaction: when any step of a multi-step, eventually consistent operation fails, run actions that undo the effects of completed steps. Compensation must account for concurrent changes rather than blindly restoring the original state.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用补偿事务（Compensating Transaction）：在最终一致的多步骤操作中，任一步失败时执行操作撤销已完成步骤的效果。补偿要考虑并发修改，不能盲目还原到原状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:compensating-transaction
---

### Context and problem

Cloud applications frequently modify data that is spread across various data sources in different geographic locations. To avoid contention and improve performance in a distributed environment, applications should implement eventual consistency instead of strong transactional consistency. In the eventual consistency model, a typical business operation consists of a series of separate steps. During these steps, the overall view of the system state might be inconsistent. But the system should become consistent again when all steps finish.

### Solution

Implement a compensating transaction that undoes the effects of completed steps in the original operation. You might think that you can simply restore the system to its original state, but this approach can overwrite changes from other concurrent application instances. Instead, the compensating transaction must intelligently account for concurrent work. This process is usually application specific and depends on the original operation.

### When to use

- A business operation spans multiple steps, services, or data stores and must be undone if a later step fails. This scenario often occurs in long‑running workflows that follow an eventual consistency model and can't rely on atomic transactions.
- Failure recovery often requires domain-specific logic rather than a simple data rollback. Use compensating actions when undoing work requires you to apply business rules, such as canceling reservations or issuing partial refunds.

### When not to use

- Operations can be safely retried and most failures are transient. Retry logic alone is often sufficient in these cases, and compensating transactions add unnecessary complexity.
- The system can't tolerate temporary inconsistency, or compensation can't reliably restore a valid state. Use strong consistency mechanisms or atomic transactions across all steps instead.

### Issues and considerations

- It might not be easy to determine when a step in an operation that implements eventual consistency fails. A step might not fail immediately but instead get blocked. You might need to implement a timeout mechanism.
- It's not easy to generalize compensation logic. A compensating transaction is application specific. It relies on the application having sufficient information to undo the effects of each step in a failed operation.
- Compensating transactions don't always work. Define the steps in a compensating transaction as idempotent commands so that you can repeat them if the compensating transaction itself fails.
- The infrastructure that handles the steps must meet the following criteria:
  - It's resilient in both the original operation and the compensating transaction.
  - It doesn't lose the information required to compensate for a failing step.
  - It reliably monitors how the compensation proceeds.
