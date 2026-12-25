---
id: mj-23kntyqs
slug: microservices-api-gateway-pattern
name:
  zh: 微服务 API 网关
  en: Microservices API Gateway
type: code-pattern
domains:
  - engineering/patterns/integration
definition:
  zh: 微服务前面的统一入口，负责路由和聚合
  en: The API Gateway design pattern aims to provide a unified interface to a set of microservices within a microservices architecture.
checklist:
  - id: p1
    zh: 所有客户端请求的唯一入口
    en: Single entry point for all client requests
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 将请求路由到对应的微服务
    en: Routes requests to the appropriate microservices
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可在一次请求中聚合多个微服务的结果
    en: Can aggregate results from several microservices in one request
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在同一处执行认证、授权和安全控制
    en: Enforces authentication, authorization and security at one point
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 向客户端屏蔽微服务的复杂性
    en: Hides microservice complexity from clients
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-aggregator-pattern
    boundary:
      zh: 微服务聚合器专注于合并多个服务的响应，不承担统一入口、鉴权等职责
      en: Aggregator focuses on merging responses from services and does not serve as the entry point or handle auth
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-routing-pattern
    boundary:
      zh: 网关路由模式只用单一端点把请求路由到各服务，不含聚合与安全等功能
      en: Gateway Routing only routes requests to services via a single endpoint, without aggregation or security duties
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices API Gateway pattern
    lang: en
    src: java-design-patterns
  - text: API Facade
    lang: en
    src: java-design-patterns
  - text: Backend for Frontends (BFF)
    lang: en
    src: java-design-patterns
  - text: 微服务统一入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务总入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: BFF 网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: single entry point for microservices
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: gateway in front of services
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Put a Microservices API Gateway in front of the services as the single entry point. It routes requests to the right microservice, can aggregate results, and enforces authentication and authorization centrally.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在服务前放置微服务 API 网关（Microservices API Gateway）作为唯一入口：负责把请求路由到对应微服务，可聚合结果，并集中执行认证与授权。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
    - proxy-pattern
tasks:
  - id: code-pattern/mobile-six-services
    prompt: 'A mobile app talks to six microservices: users, catalog, orders, payments, reviews and notifications. Write the design and the core Go code for how the app reaches them. Approach: {{term}}.'
    output: outline
    zh: 手机应用要用到用户、商品、订单、支付、评价、通知六个微服务，写出应用如何访问它们的设计和核心 Go 代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:microservices-api-gateway
---

The API Gateway design pattern aims to provide a unified interface to a set of microservices within a microservices architecture. It acts as a single entry point for clients, routing requests to the appropriate microservices and aggregating results, thereby simplifying the client-side code.

### In plain words

For a system implemented using microservices architecture, API Gateway is the single entry point that aggregates the calls to the individual microservices.

### When to use

- When building a microservices architecture, and there's a need to abstract the complexity of microservices from the client.
- When multiple microservices need to be consumed in a single request.
- For authentication, authorization, and security enforcement at a single point.
- To optimize communication between clients and services, especially in a cloud environment.

### Trade-offs

- Decouples client from microservices, allowing services to evolve independently.
- Simplifies client by aggregating requests to multiple services.
- Centralized location for cross-cutting concerns like security, logging, and rate limiting.
- Potential for performance optimizations like caching and request compression.
- Introduces a single point of failure, although this can be mitigated with high availability setups.
- Can become a bottleneck if not properly scaled.
- Adds complexity in terms of deployment and management.

Keywords: API design, Cloud distributed, Decoupling, Enterprise patterns, Integration, Microservices, Scalability, Security
