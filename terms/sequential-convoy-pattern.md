---
id: mj-kt2vya43
slug: sequential-convoy-pattern
name:
  zh: 顺序车队（Sequential Convoy）
  en: Sequential Convoy pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 消息按类别分组，组内按序逐条处理，组间并行
  en: Group related messages by a category key and process each group sequentially, one message at a time, while processing different groups in parallel.
checklist:
  - id: p1
    zh: 消息按某个键划分成类别
    en: Messages are partitioned into categories by a key
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 同一类别内按到达顺序逐条处理（FIFO）
    en: Within a category, messages are processed one at a time in arrival order (FIFO)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不同类别并行处理
    en: Different categories are processed in parallel
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个类别是独立的扩展单元
    en: Each category is an independent unit of scale
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: queue-based-load-leveling-pattern
    boundary:
      zh: 队列削峰用队列缓冲负载波动，不保证按类别有序处理
      en: Queue-Based Load Leveling buffers load spikes with a queue and does not enforce per-category ordering.
    src: ai-draft-claude-sonnet-5-5
  - term: fork-join-pattern
    boundary:
      zh: 分叉合并把大任务拆成独立子任务并行再合并，不强调消息顺序
      en: Fork/Join splits a large task into independent parallel subtasks and merges them, with no message-order guarantee.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 按key保序并行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分组顺序消费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 同类消息串行处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ordered processing per group
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: per-key FIFO queue processing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Sequential Convoy
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Use the Sequential Convoy pattern: group related messages by a category key, process each group strictly in order one message at a time, and process different groups in parallel.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用顺序车队（Sequential Convoy）模式：按类别键对相关消息分组，组内严格按序逐条处理，不同组之间并行处理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:sequential-convoy
---

### Context and problem

Applications often need to process related messages in the order they arrive while still scaling out to handle increased load. In a distributed architecture, this requirement is difficult to achieve because workers independently pull messages from a shared queue. When multiple workers compete for messages, as in the Competing Consumers pattern, ordering breaks down.

### Solution

The Sequential Convoy pattern partitions related messages into categories and processes each category sequentially, one message at a time, while categories are processed in parallel.

### When to use

- Messages arrive in order and must be processed in the same order.
- Messages can be categorized so that each category becomes an independent unit of scale for the system.

### When not to use

- You expect extremely high throughput scenarios (millions of messages per minute), because the FIFO requirement limits the scaling that the system can achieve.
- Message ordering isn't required. When messages can be processed independently in any order, the Competing Consumers pattern provides simpler horizontal scaling without the coordination overhead of session locking.

### Issues and considerations

- Category and scale unit. Determine what property of your incoming messages you can scale out on. The category key defines the unit of parallelism: each distinct key value becomes an independently processable group. In the order-tracking scenario, this property is the order ID. Choosing a key that is too coarse (for example, a single customer ID for all orders) limits parallelism, while choosing a key that is too fine doesn't provide meaningful ordering benefit.
- Throughput limits. Evaluate your target message throughput. Because this pattern enforces sequential processing within each category, throughput per category is bounded by the time to process a single message. Optimize per-message processing time, for example, by using asynchronous I/O or batching downstream writes, because that time directly determines the maximum throughput for each category. If your overall throughput requirement is very high, reconsider whether strict FIFO ordering is necessary for the entire message lifecycle. Alternatives include enforcing a start message and end message to bracket a sequence, or sorting messages by timestamp within a batch window and then sending the batch for parallel processing.
- Service capabilities. Verify whether your choice of message broker supports one-at-a-time processing of messages within a queue or category of a queue. Not all messaging services provide session-level locking or FIFO guarantees within a partition. If the broker doesn't natively support this capability, the consumer must implement its own coordination logic, which adds complexity and risks duplicate processing, missed messages, or out-of-order execution. Session support might also constrain the choice of messaging tier or SKU, which affects cost.
- Evolvability. Plan how you will add new categories of messages to the system. The pattern must accommodate growth in category cardinality without requiring structural changes to consumers. For example, suppose the ledger system described earlier is specific to one customer. If you need to onboard a new customer, you should be able to add a set of ledger processors that distribute work per customer ID without redesigning the queue topology.
- Out-of-order message delivery. Messages can arrive out of order because of variable network latency between the producer and the broker, before the broker's session ordering takes effect. Consider using sequence numbers to verify ordering within each category. You can also include an end-of-sequence flag in the last message of a transaction so consumers can detect when a sequence is complete.
- Poison message handling. A message that repeatedly fails processing within a session blocks all subsequent messages in that session because the pattern enforces strict sequential ordering. Design a strategy to detect poison messages, such as tracking delivery attempt counts, and move them to a dead-letter queue after a defined retry threshold so the remaining messages in the session can continue processing.
