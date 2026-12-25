---
id: mj-xxfk7wjd
slug: choreography-pattern
name:
  zh: 编排式协同（Choreography）
  en: Choreography pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 各服务自行决定何时处理，没有中央指挥
  en: Have each service decide when and how to process a business operation, instead of depending on a central orchestrator.
checklist:
  - id: p1
    zh: 没有中央编排器控制流程
    en: No central orchestrator controls the workflow
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个服务自行决定何时及如何处理
    en: Each service decides when and how to process its part
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 服务通过消息代理通信，向其他服务发出完成信号
    en: Services communicate through a message broker, signaling completion to others
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 服务之间保持松耦合
    en: Services stay loosely coupled
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: event-driven-architecture
    boundary:
      zh: 事件驱动架构是围绕事件产生与响应的整体架构风格，而编排式协同专指无中央协调者的流程协作方式
      en: Event-driven architecture is the broader style built around events, while choreography specifically means workflow coordination without a central coordinator.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 服务自己协调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 无中心服务协作
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事件驱动的服务协作
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 去中心化编排
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: decentralized service coordination
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: services react to each other's events
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: no central orchestrator
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Choreography
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Use the Choreography pattern: no central orchestrator. Each service decides when and how to process its part of the business operation and signals completion to others through a message broker, staying loosely coupled.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用编排式协同模式（Choreography）：不设中央编排器，每个服务自行决定何时及如何处理业务操作的一部分，并通过消息代理向其他服务发出完成信号，保持松耦合。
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
upstream_key: azure-architecture-center:choreography
---

### Context and problem

You typically divide a cloud-based application into several small services that work together to process an end-to-end business transaction. A single operation within a transaction can result in multiple point-to-point calls among all services. Ideally, those services are loosely coupled. It's challenging to design a distributed, efficient, and scalable workflow because it involves complex interservice communication.

### Solution

Delegate the transaction-handling logic among the services. Let each service participate in the communication workflow for a business operation and decide when and how to process it.

### When to use

- The downstream components handle atomic operations independently in a *fire and forget* approach. Each component completes a task and then signals completion to other components through the message broker. The initiating service doesn't actively manage or track the task after dispatching it, but downstream services still communicate outcomes through events.
- You expect to frequently update and replace the components. This pattern lets you modify the application with less effort and minimal disruption to existing services.
- You use serverless architectures for simple workflows. The components can be short-lived and event-driven. When an event occurs, the service creates components that do a task, and the service removes components after they complete that task.
- Communication between bounded contexts requires loose coupling across domain boundaries. For communication inside a single bounded context, consider an orchestrator pattern instead, depending on the complexity and team preference.
- The central orchestrator introduces a performance bottleneck.

### When not to use

- The application is complex and requires a central component to handle shared logic to keep the downstream components lightweight.
- Point-to-point communication between the components is inevitable.
- You need to use business logic to consolidate all operations that downstream components handle.

### Issues and considerations

- Failure handling complexity. Components in an application might manage atomic tasks and depend on other parts of the system. Failure in one component can affect other components, which might cause delays in completing the overall request.
- Sequential processes. This pattern suits a workflow that processes independent business operations in parallel. The workflow can become complicated when choreography needs to occur in a sequence. For example, Service D can start its operation only after Service B and Service C complete their operations successfully.
- Observability at scale. This pattern presents challenges if the number of services grows rapidly. Many independent moving parts complicates the workflow between services. Without a central orchestrator holding the full transaction state, no single component has a complete view of an in-flight business operation. You must consistently use distributed tracing and correlation identifiers to maintain observability.
- Resiliency handler communication. In an orchestrator-led design, the central component can delegate resiliency responsibilities, such as retry handling for transient, nontransient, and timeout failures, to a dedicated resiliency handler.
- Event schema evolution. Event schema evolution can cause breaking changes in consumers over time. In this pattern, multiple independent services consume the same events. If a producer changes the data structure of an event, it can break downstream consumers that depend on the old schema. Use a schema registry to manage event contracts and use backward-compatible evolution as services evolve independently.
- Idempotency and event ordering. At-least-once delivery and retries can produce duplicate messages, and concurrent consumers can process messages out of order. Design consumers to be idempotent by tracking stable message identifiers. When ordered processing is required, use broker features such as Service Bus sessions or include sequence or version data that lets consumers reject stale events and detect gaps.
