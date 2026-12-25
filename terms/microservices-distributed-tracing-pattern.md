---
id: mj-ay8aq4qb
slug: microservices-distributed-tracing-pattern
name:
  zh: 分布式链路追踪
  en: Microservices Distributed Tracing
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 跟踪一个请求穿过多个微服务的完整路径
  en: Provide a mechanism to trace and correlate requests as they traverse multiple microservices in a distributed system, enabling end-to-end visibility and easier troubleshooting.
checklist:
  - id: p1
    zh: 每个请求跨服务边界携带追踪标识
    en: Each request carries a trace identifier across service boundaries
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个服务记录请求在自己这一段的路径
    en: Each service records its part of the request path
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不同服务的记录被关联成端到端视图
    en: Records from different services are correlated into one end-to-end view
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可用追踪定位故障和性能瓶颈
    en: The trace can be used to find failures and performance bottlenecks
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-log-aggregation-pattern
    boundary:
      zh: Log Aggregation 是把各服务日志集中存储分析，不一定还原单个请求的完整路径
      en: Log Aggregation centralizes logs from all services and does not necessarily reconstruct a single request's path
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices Distributed Tracing pattern
    lang: en
    src: java-design-patterns
  - text: Distributed Request Tracing
    lang: en
    src: java-design-patterns
  - text: End-to-End Microservice Tracing
    lang: en
    src: java-design-patterns
  - text: 调用链追踪
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 链路追踪
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 请求全链路跟踪
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跟踪请求经过哪些服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: trace a request across services
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: request tracing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: end-to-end request tracking
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add distributed tracing: propagate a trace ID with every request across services, record each service''s span, and correlate them into one end-to-end view for debugging and finding bottlenecks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 加入分布式链路追踪（Distributed Tracing）：请求跨服务时传递追踪 ID，每个服务记录自己的调用片段，并关联成端到端视图，用于排错和定位性能瓶颈。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - microservices-api-gateway-pattern
    - circuit-breaker
    - microservices-log-aggregation-pattern
    - saga-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:microservices-distributed-tracing
---

Provide a mechanism to trace and correlate requests as they traverse multiple microservices in a distributed system, enabling end-to-end visibility and easier troubleshooting.

### In plain words

Distributed tracing allows you to follow a request's journey through all the services it interacts with, providing insights into system performance and aiding in debugging.

### When to use

- When multiple services form a single user request path and debugging failures requires visibility across service boundaries.
- When monitoring or diagnosing performance bottlenecks is critical in a multi-service environment.
- When correlation of logs and metrics from independent services is needed to understand overall system health.

### Trade-offs

- Centralized insight into request paths across services, reducing time to diagnose issues.
- Improved observability enables proactive identification of system bottlenecks.
- Aids in debugging and troubleshooting complex systems.
- Adds overhead to each request due to tracing data.
- Requires additional infrastructure (e.g., Zipkin, Jaeger) for collecting and visualizing traces.
- Can become complex to manage in large-scale systems.

Keywords: Cloud distributed, Microservices, Resilience, Observability, Scalability, System health
