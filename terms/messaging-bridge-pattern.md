---
id: mj-f9bsmvsb
slug: messaging-bridge-pattern
name:
  zh: 消息桥接（Messaging Bridge）
  en: Messaging Bridge
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 在不同消息中间件之间转发消息的连接层
  en: Connect messaging systems that are built on different messaging infrastructures and relay messages between them.
checklist:
  - id: p1
    zh: 连接基于不同消息基础设施的两个或多个系统（如 MSMQ、RabbitMQ、Service Bus、SQS）
    en: Connects two or more systems built on different messaging infrastructures (e.g. MSMQ, RabbitMQ, Service Bus, SQS)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由桥接组件从一个系统接收消息并转发到另一个系统
    en: A bridge component receives messages from one system and relays them to another
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 必要时将消息转换为目标系统的格式或协议
    en: Messages are translated to the target system's format or protocol where needed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 现有系统几乎无需改动
    en: Existing systems need little or no modification
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 各应用继续使用各自原有的消息技术
    en: Applications keep using their own native messaging technology
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bridge-pattern
    boundary:
      zh: 桥接模式是把抽象与实现分离的类结构模式，不在不同消息系统间转发消息
      en: Bridge pattern is a class-structure pattern separating abstraction from implementation, not relaying messages between messaging systems
    src: ai-draft-claude-sonnet-5-5
  - term: microservices-messaging-pattern
    boundary:
      zh: 微服务消息通信是微服务间的异步通信，不负责打通不同的消息基础设施
      en: Microservices Messaging is asynchronous communication among microservices, not linking different messaging infrastructures
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Messaging Bridge pattern
    lang: en
    src: azure-architecture-center
  - text: 消息中间件之间转发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跨消息队列互通
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: MQ 桥接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不同队列系统对接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: relay messages between different message queues
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: connect RabbitMQ and SQS
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use a Messaging Bridge to connect systems on different messaging infrastructures (e.g. MSMQ, RabbitMQ, Amazon SQS). The bridge receives messages from one system, translates the format if needed, and relays them to the other without modifying the existing applications.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用消息桥接（Messaging Bridge）连接基于不同消息基础设施（如 MSMQ、RabbitMQ、Amazon SQS）的系统。桥接组件从一方接收消息，必要时转换格式，再转发给另一方，且不修改现有应用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/rabbit-to-sqs
    prompt: 'A company''s order system publishes order events on RabbitMQ. A newly acquired warehouse system takes its work from Amazon SQS and reports shipments on SQS. Write the Go code that connects the two, so orders reach the warehouse and shipment updates reach the order system. Under 150 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 订单系统通过 RabbitMQ 发布订单事件，新收购的仓储系统从 Amazon SQS 接收任务、也在 SQS 上回报发货。写出连接两者的 Go 代码，让订单到达仓库、发货消息回到订单系统，150 行以内，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:messaging-bridge
---

### Context and problem

Many organizations and workloads can inadvertently have IT systems that use multiple messaging infrastructures like Microsoft Message Queueing (MSMQ), RabbitMQ, Service Bus, and Amazon SQS. This problem can occur due to mergers, acquisitions, or due to extending current on-premises systems to cloud-hosted components for cost-effectiveness and the ease of maintenance.

### Solution

If the systems being integrated consist of components that communicate by exchanging messages, the Messaging Bridge pattern improves integration and mitigates drawbacks.

### When to use

- Integrate existing systems with minimal need for modification.
- Integrate legacy applications that can't use other messaging technologies.
- Extend existing on-premises applications with cloud-hosted components.
- Connect geo-distributed systems when the internet connection isn't stable.
- Migrate a single distributed system from one messaging infrastructure to another incrementally without the need to migrate the whole system in one effort.
- At least one of the systems involved relies on a feature of one messaging infrastructure that isn't present in the other.

### When not to use

- Integration is synchronous in nature, and the initiating system requires immediate response.
- Integration has specific functional or nonfunctional requirements, such as security or privacy concerns.
- The volume of data for the integration exceeds the capacity of the messaging system or makes messaging an expensive solution to the problem.

### Issues and considerations

- If one of the integrated systems relies on distributed transactions, for example Microsoft Distributed Transaction Coordinator (DTC), for correctness, you must implement a deduplication mechanism in the bridge.
- If one of the systems being integrated doesn't use any messaging infrastructure and can't be modified, you can build the Messaging Bridge between the infrastructure that's used by the other system and a SQL Server-emulated queue. The legacy system can send messages by using the change data capture feature for SQL Server to push its changes to a dedicated queue table. The bridge can forward these messages to the actual messaging infrastructure.
- You can use a single queue in each messaging infrastructure, designated as the *bridging queue*. In this topology, configure the sending system to use that specific queue as the destination for message types that are sent to the other system. You can also use multiple pairs of queues in each messaging infrastructure, so the sender is unaware of the bridge. A *shadow queue* is created for each destination queue in the destination system's messaging infrastructure. The bridge forwards messages between the shadow queues and their counterparts.
- In order to meet the desired availability service-level objectives (SLOs), you might need to scale out the Messaging Bridge by using the Competing consumers approach.
- Regular message-processing components use the Retry pattern to handle transient failures. The retry counter limit enables components to detect *poison* messages and remove them from the queue to unblock processing. The bridge might require a different retry policy to prevent falsely identifying messages as poison if an infrastructure failure occurs. You might use the Circuit Breaker pattern to pause forwarding.
