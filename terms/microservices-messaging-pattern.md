---
id: mj-s7xp0e47
slug: microservices-messaging-pattern
name:
  zh: 微服务消息通信
  en: Microservices Messaging
type: code-pattern
domains:
  - engineering/patterns/integration
definition:
  zh: 服务之间通过消息代理异步传递消息来通信
  en: Lets small services communicate by sending messages through a broker, so senders and receivers are decoupled in time.
checklist:
  - id: p1
    zh: 服务通过交换消息通信，而非直接阻塞调用
    en: Services communicate by exchanging messages rather than direct blocking calls
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 消息经由消息代理管理的通道传递
    en: Messages travel over channels managed by a message broker
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通信是异步的，发送方不等待接收方
    en: Communication is asynchronous; senders do not wait for receivers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 服务松耦合，可独立运行
    en: Services are loosely coupled and can run independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-api-gateway-pattern
    boundary:
      zh: 微服务 API 网关是客户端访问服务的统一入口，不是服务间的异步消息
      en: API Gateway is a unified entry point for clients, not asynchronous messaging between services
    src: ai-draft-claude-sonnet-5-5
  - term: event-sourcing-pattern
    boundary:
      zh: 事件溯源把状态变化存成事件序列，关注存储而非服务间通信
      en: Event Sourcing stores state changes as a sequence of events; it concerns storage, not inter-service communication
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices Messaging pattern
    lang: en
    src: java-design-patterns
  - text: Asynchronous Messaging
    lang: en
    src: java-design-patterns
  - text: Event-Driven Communication
    lang: en
    src: java-design-patterns
  - text: Message-Oriented Middleware (MOM)
    lang: en
    src: java-design-patterns
  - text: 消息队列通信
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步消息通信
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务间发消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息中间件通信
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: asynchronous messaging between services
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: message broker communication
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Microservices Messaging pattern: services communicate asynchronously by passing messages over channels managed by a message broker, so senders never block waiting for receivers.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用微服务消息通信（Microservices Messaging）：服务之间通过消息代理管理的通道异步传递消息，发送方不阻塞等待接收方。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - saga-pattern
    - event-sourcing-pattern
    - microservices-api-gateway-pattern
tasks:
  - id: code-pattern/new-order-events
    prompt: 'An online shop''s order service must tell the inventory, email and analytics services about new orders. Write the design and the core Go code. Approach: {{term}}.'
    output: outline
    zh: 网店的订单服务要把新订单告诉库存、邮件、分析三个服务，写出设计和核心 Go 代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:microservices-messaging
---

The Microservices Messaging pattern enables asynchronous communication between microservices through message passing, allowing for better decoupling, scalability, and fault tolerance. Services communicate by exchanging messages over messaging channels managed by a message broker.

### In plain words

The Microservices Messaging pattern allows services to communicate asynchronously through a message broker, enabling them to work independently without waiting for each other.

### When to use

- When services need to communicate without blocking each other.
- In systems requiring loose coupling between components.
- For event-driven architectures where multiple services react to events.
- When you need to handle traffic spikes by buffering messages.
- In distributed systems where services may be temporarily unavailable.

### Trade-offs

- Services are loosely coupled and can be developed and deployed independently.
- Message buffering improves system resilience when services are temporarily unavailable.
- Supports multiple communication patterns like publish/subscribe and request/reply.
- Enhances scalability by allowing parallel message processing.
- Natural support for event-driven architectures.
- Introduces additional complexity with the message broker infrastructure.
- Requires high availability setup for the message broker.
- Eventual consistency instead of immediate consistency.
- Debugging asynchronous flows is more complex than synchronous calls.
- Need to handle message duplication and ensure idempotent consumers.

Keywords: API design, Asynchronous, Cloud distributed, Decoupling, Enterprise patterns, Event-driven, Messaging, Microservices, Scalability
