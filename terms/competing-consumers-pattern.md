---
id: mj-afx7bbnd
slug: competing-consumers-pattern
name:
  zh: 竞争消费者模式
  en: Competing Consumers pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 多个消费者实例从同一队列抢着取消息并处理
  en: Enable multiple concurrent consumers to process messages received on the same messaging channel.
checklist:
  - id: p1
    zh: 应用与消费者之间用消息队列作为通信通道
    en: A message queue serves as the channel between the application and consumers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 多个消费者实例并发读取同一个队列
    en: Multiple consumer instances read from the same queue concurrently
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每条消息由一个消费者实例处理，从而分摊负载
    en: Each message is handled by one consumer instance, distributing the workload
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 请求异步处理，不阻塞应用业务逻辑
    en: Requests are processed asynchronously, not blocking the application's business logic
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者模式强调生产者与消费者通过缓冲解耦，不强调多个消费者并发分担
      en: Producer-Consumer is about decoupling producers and consumers via a buffer, not specifically about many consumers sharing the load.
    src: ai-draft-claude-sonnet-5-5
  - term: sequential-convoy-pattern
    boundary:
      zh: 顺序车队按键分组，每组内消息顺序处理，而不是任意并行
      en: Sequential Convoy pattern groups messages by key and processes each group in order rather than freely in parallel.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 多个worker抢队列消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 队列消息并发消费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息队列多消费者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 工作线程池消费队列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: multiple workers on one queue
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: parallel queue consumers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Competing Consumers
    lang: en
    src: azure-architecture-center
  - text: 竞争消费者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Competing Consumers: have the application post requests to a message queue, and run multiple consumer instances that concurrently read from that same queue. Each message is processed by one consumer, asynchronously.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用竞争消费者（Competing Consumers）：应用把请求发到消息队列，多个消费者实例并发从同一队列读取，每条消息只由一个消费者异步处理。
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
upstream_key: azure-architecture-center:competing-consumers
---

### Context and problem

A cloud application often handles a large number of requests. Instead of processing each request synchronously, the application can pass requests through a messaging system to a consumer service that handles them asynchronously. This strategy helps prevent request processing from blocking application business logic.

### Solution

Use a message queue to implement the communication channel between the application and the consumer service instances. The application posts requests as messages to the queue, and consumer service instances receive and process messages from the queue. This approach lets the same pool of consumer service instances handle messages from any instance of the application.

### When to use

- The application workload is divided into tasks that can run asynchronously.
- Tasks are independent and can run in parallel.
- The work volume is highly variable and requires a scalable solution.
- The solution must provide high availability and remain resilient when task processing fails.

### When not to use

- You can't easily separate the application workload into discrete tasks, or there's a high degree of dependence between tasks.
- Tasks must run synchronously, and the application logic must wait for each task to complete before it continues.
- Tasks must run in a specific sequence.

### Issues and considerations

- Message ordering: The order in which consumer service instances receive messages isn't guaranteed and doesn't necessarily show the order in which the messages were created. Design the system so that it processes messages idempotently. This design helps eliminate processing order dependencies.
- Service resiliency requirements: If the system detects and restarts failed service instances, it might need to implement the operations that those service instances perform as idempotent to minimize the effects when it retrieves and processes a single message more than once.
- Poison message detection: A malformed message or a task that requires access to resources that aren't available can cause a service instance to fail. The system should prevent these messages from returning to the queue indefinitely and instead capture and store their details elsewhere for analysis if necessary. Service Bus can automatically send messages to a dead-letter queue after the delivery count exceeds the configured MaxDeliveryCount threshold.
- Result handling: The service instance that handles a message is fully decoupled from the application logic that generates the message, so they might not be able to communicate directly. If the service instance generates results that must go back to the application logic, store this information in a location that both components can access. To prevent the application logic from retrieving incomplete data, the system must indicate when processing completes. A worker process can pass results back to the application logic through a dedicated message reply queue. The application logic must be able to correlate these results with the original message.
- Messaging system scaling: In a large-scale solution, high message volume can overwhelm a single message queue and turn it into a system bottleneck. In this situation, consider partitioning the messaging system to send messages from specific producers to a specific queue, or load balance to distribute messages across multiple message queues.
- Messaging system reliability: Use a reliable messaging system to guarantee that messages aren't lost after the application enqueues them. This capability is essential to ensure that all messages are delivered at least once.
