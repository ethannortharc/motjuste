---
id: mj-py55w73x
slug: priority-queue-pattern
name:
  zh: 优先级队列模式
  en: Priority Queue pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 按优先级而非到达顺序处理消息的队列
  en: Prioritize requests sent to services so that a workload processes high-priority requests more quickly than lower-priority ones.
checklist:
  - id: p1
    zh: 生产者为每条消息指定优先级
    en: Producer assigns a priority value to each message
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 消费者按优先级而非到达顺序处理
    en: Consumers process by priority, not arrival order
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 高优先级消息延迟更低
    en: High-priority messages handled with lower latency
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 突发时低优先级任务被推迟
    en: Lower-priority work deferred during bursts
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: queue-based-load-leveling-pattern
    boundary:
      zh: 队列削峰用队列缓冲突发负载，不按重要性区分处理顺序
      en: Queue-Based Load Leveling buffers bursts with a queue without ordering by importance.
    src: ai-draft-claude-sonnet-5-5
  - term: load-shedding-pattern
    boundary:
      zh: 负载卸除在过载时直接拒绝部分请求，而非调整处理顺序
      en: Load Shedding pattern rejects some requests under overload instead of reordering them.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 插队处理的消息队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按重要程度排队
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: VIP优先队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 加急任务队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: queue where urgent messages go first
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: priority message queue
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Priority Queue
    lang: en
    src: azure-architecture-center
  - text: 优先级队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Priority Queue pattern: producers assign a priority to each message, and consumers process higher-priority messages first rather than in arrival order. Lower-priority work is deferred during bursts.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用优先级队列（Priority Queue）模式：生产者给每条消息指定优先级，消费者优先处理高优先级消息而非按到达顺序。突发时推迟低优先级任务。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: azure-architecture-center:priority-queue
---

### Context and problem

Workloads might need to manage and process tasks with varying levels of importance and urgency. Some tasks require immediate attention while others can wait. Failure to address high-priority tasks can affect the user experience and breach SLAs.

### Solution

Priority queues allow workloads to process tasks based on their priority rather than strictly by their arrival order. The application or *producer* that sends a request assigns a priority value to the message, and *consumers* process the messages by priority. The Priority Queue pattern addresses the following requirements:

- Critical tasks have to come first, even when they arrive later.
- Customers are promised different service levels, and those with a higher one must get better performance and availability.

### When to use

- You must meet different latency or service-level objectives for different classes of work, such as premium versus standard customer requests.
- Work arrives in bursts, and you must protect critical operations by processing high-priority messages first while deferring lower-priority work.

### When not to use

- All work items have similar business importance, and strict FIFO processing is more important than priority-based scheduling.
- Tasks have strong ordering dependencies across priority levels, and reordering work by priority can cause inconsistent outcomes or require complex coordination logic.

### Issues and considerations

- Define priorities clearly. Establish distinct and clear priority levels that are relevant to your solution. For example, you might define high-priority messages as those that require processing within 10 seconds. Identify the consumer requirements for handling high-priority items and allocate the necessary resources accordingly.
- Adjust consumer pools dynamically. Scale the size of consumer pools based on the length of the queue they're servicing.
- Monitor queue health. Track queue depth, processing latency, delivery count, and throughput so you can detect backlogs and slowdowns before they affect work.
- Use dead-letter queues. Move poison messages to a dead-letter queue after a configurable number of delivery attempts so one bad message doesn't block the priority path.
- Prioritize service levels. Implement priority queues to meet business needs that require prioritized availability or performance. For example, high-priority customers can receive a higher service level so they experience better performance and availability.
- Consider low-priority processing. Decide whether all high-priority items must be processed before any lower-priority items. If possible, dynamically increase the priority of old messages to ensure that low-priority messages eventually get processed.
