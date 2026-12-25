---
id: mj-335nf8rk
slug: queue-based-load-leveling-pattern
name:
  zh: 基于队列的负载削峰
  en: Queue-Based Load Leveling
type: code-pattern
domains:
  - engineering/patterns/resilience
  - engineering/patterns/cloud
definition:
  zh: 用队列在生产者和消费者之间缓冲请求，平滑高峰流量
  en: Places a queue between a task source and a service to absorb traffic spikes and smooth the load on the service.
checklist:
  - id: p1
    zh: 生产者（任务）和消费者（服务）之间有一个队列
    en: A queue sits between producers (tasks) and consumers (services)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 生产者只管入队，不等待处理完成
    en: Producers enqueue requests without waiting for processing to finish
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 消费者按自己的稳定速度从队列取消息
    en: Consumers pull messages from the queue at their own steady pace
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 流量高峰由队列吸收，不会压垮服务
    en: Traffic peaks are absorbed by the queue instead of overloading the service
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 生产者和消费者解耦，可独立扩缩容或故障
    en: Producers and consumers are decoupled and can scale or fail independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: priority-queue-pattern
    boundary:
      zh: 优先级队列按优先级决定处理顺序，目的不是平滑负载
      en: Priority Queue pattern orders requests by priority rather than smoothing load with a buffer.
    src: ai-draft-claude-sonnet-5-5
  - term: load-shedding-pattern
    boundary:
      zh: 负载卸除在过载时直接丢弃请求，而不是排队缓冲
      en: Load Shedding pattern drops excess requests under overload instead of buffering them in a queue.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Queue-Based Load Leveling pattern
    lang: en
    src: java-design-patterns
  - text: Load Leveling
    lang: en
    src: java-design-patterns
  - text: Message Queuing
    lang: en
    src: java-design-patterns
  - text: 队列削峰
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息队列缓冲
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 削峰填谷
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用队列挡住高峰流量
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: queue to absorb traffic spikes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: buffer requests with a message queue
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Queue-Based Load Leveling pattern: put a queue between producers and consumers so producers enqueue without waiting, and consumers process at their own steady rate, absorbing traffic spikes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用基于队列的负载削峰（Queue-Based Load Leveling）：在生产者和消费者之间加一个队列，生产者入队后无需等待，消费者按自己的稳定速度处理，由队列吸收流量高峰。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
    - producer-consumer-pattern
    - retry-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:queue-based-load-leveling
---

The Queue-Based Load Leveling pattern evens out the load on a system by putting a queue between producers and consumers, so that consumers work at their own pace.

### In plain words

Queue-Based Load Leveling is a design pattern that uses a queue to manage and balance the workload between producers and consumers, preventing system overload and ensuring smooth processing.

### When to use

- When there are variable workloads, and you need to ensure that peak loads do not overwhelm the system
- In distributed systems where tasks are produced at a different rate than they are consumed
- For decoupling producers and consumers in an asynchronous messaging system

### Trade-offs

- Decouples the producers and consumers, allowing each to operate at its own pace
- Increases system resilience and fault tolerance by preventing overload conditions
- Enhances scalability by allowing more consumers to be added to handle increased load
- Adds complexity to the system architecture
- May introduce latency as messages need to be queued and dequeued
- Requires additional components (queues) to be managed and monitored

Keywords: Asynchronous, Buffering, Decoupling, Fault tolerance, Messaging, Scalability, Synchronization, Thread management

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

Many solutions in the cloud run tasks that invoke services. In this environment, intermittent heavy loads can cause performance or reliability problems for a service.

### Solution

Place a queue between the task and the service. The task and the service run asynchronously. The task posts a message that contains the data that the service requires to the queue. The queue acts as a buffer and stores the message until the service retrieves it. The service retrieves messages from the queue and processes them. Requests from multiple tasks, which can be generated at highly variable rates, can be passed to the service through the same message queue.

### When to use

- Your workload experiences intermittent spikes that can overwhelm downstream services.
- You need to decouple request intake from processing throughput to improve resilience and cost control.

### When not to use

- The caller requires a low-latency, synchronous response.
- The workload volume is predictably low and stable, so adding queueing complexity provides little benefit.

### Issues and considerations

- Implement application logic that controls the rate at which services handle messages to avoid overwhelming the target resource. Avoid passing spikes in demand to the next stage of the system. Test the system under load to ensure that it provides the required leveling. To achieve the required leveling, adjust the number of queues and the number of service instances that handle messages.
- Message queues are a one-way communication mechanism. If a task expects a reply from a service, you might need to implement a mechanism that the service can use to send a response. For more information, see Asynchronous messaging options in Azure.
- Autoscaling without bounding consumers' aggregate downstream rate only moves the overload to downstream dependencies. This overload can increase contention for resources that these services share and diminish the effectiveness of the queue to level the load.
- If your average producer rate exceeds the consumer rate, the queue continues to grow and latency increases. Monitor queue depth and scale consumers within safe limits, or shed work at the producer.
- This pattern depends on queue durability to prevent message loss. If the broker doesn't persist messages to durable storage, a crash or capacity limit can cause enqueued data to be lost before consumers process it. Choose a queue service that persists messages to disk or replicated storage, and understand its size quotas and retention limits. For workloads that require messages to survive regional failures, evaluate geo-disaster recovery options.
- Most queue services deliver messages with at-least-once semantics, which means that consumers can receive the same message more than once. Design consumer logic to be idempotent so that processing the same message multiple times produces the same outcome and avoids problems such as duplicate records or repeated charges.
