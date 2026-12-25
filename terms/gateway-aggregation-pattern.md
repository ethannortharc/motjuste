---
id: mj-c7h7pz11
slug: gateway-aggregation-pattern
name:
  zh: 网关聚合
  en: Gateway Aggregation
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 网关把多个请求合并为一个，汇总后端结果返回
  en: Use a gateway to aggregate multiple individual requests into a single request.
checklist:
  - id: p1
    zh: 客户端只向网关发一次请求
    en: The client sends a single request to the gateway
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 网关向多个后端服务分发请求
    en: The gateway dispatches requests to multiple back-end services
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 网关把结果汇总成一个响应
    en: The gateway aggregates the results into one response
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 减少客户端与后端之间的频繁调用
    en: Chattiness between client and back end is reduced
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gateway-routing-pattern
    boundary:
      zh: 网关路由模式是用单一入口把请求转发到某个服务，不合并多个结果
      en: Gateway Routing sends requests through one endpoint to a service without merging multiple results.
    src: ai-draft-claude-sonnet-5-5
  - term: microservices-aggregator-pattern
    boundary:
      zh: 微服务聚合器是由一个聚合服务汇总多个微服务响应，而非网关层
      en: Microservices Aggregator is a service that combines microservice responses, rather than a gateway layer.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Gateway Aggregation pattern
    lang: en
    src: azure-architecture-center
  - text: 网关聚合请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网关合并请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一次请求调多个服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口聚合网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: gateway request aggregation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: combine multiple calls in gateway
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Gateway Aggregation: the client makes one request to the gateway, which dispatches calls to several back-end services and returns their combined results as a single response.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用网关聚合（Gateway Aggregation）：客户端只向网关发一次请求，由网关分发给多个后端服务，并把结果汇总成一个响应返回。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:gateway-aggregation
---

### Context and problem

To perform a single task, a client might have to make multiple calls to various back-end services. An application that relies on many services to perform a task must expend resources on each request. When new features or services are added to the application, extra requests are needed, which further increases resource requirements and network calls. This chattiness between a client and a back end can adversely affect the performance and scale of the application. Microservices architectures have made this problem more common because applications built around many smaller services have a higher number of cross-service calls.

### Solution

Use a gateway to reduce chattiness between the client and the services. The gateway receives client requests, dispatches requests to the various back-end systems, and aggregates the results before it sends them back to the client.

### When to use

- A client needs to communicate with multiple back-end services to perform an operation.
- The client might use networks that have significant latency, such as cellular networks.

### When not to use

- You want to reduce the number of calls between a client and a single service across multiple operations. In that scenario, adding a batch operation to the service might be more suitable.
- The client or application is located near the back-end services and latency isn't a significant factor.

### Issues and considerations

- The gateway shouldn't introduce service coupling across the back-end services.
- The gateway should be located near the back-end services to reduce latency as much as possible.
- The gateway service might introduce a single point of failure (SPoF). Ensure that the gateway is properly designed to meet your application's availability requirements.
- The gateway might introduce a bottleneck. Ensure that the gateway has adequate performance to handle the current load and can be scaled to meet your anticipated growth.
- Perform load testing against the gateway to ensure that you don't introduce cascading failures for services.
- Implement a resilient design by using techniques such as bulkheads, circuit breaking, retry, and timeouts.
