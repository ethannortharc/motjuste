---
id: mj-9ez5781c
slug: api-gateway
name:
  zh: API 网关
  en: API Gateway
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 许多后端服务前面的统一入口，接收客户端请求并转给对应的服务
  en: A single entry point in front of many backend services that receives client requests and routes them to the right service.
checklist:
  - id: p1
    zh: 为 API 调用方提供单一入口
    en: Single entry point for API consumers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在一处聚合多个应用的 API
    en: Aggregates multiple application APIs in one place
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 认证与授权集中处理
    en: Authentication and authorization handled centrally
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 请求限流集中实施
    en: Rate limiting applied centrally
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 无需修改应用代码即可统一加入横切逻辑
    en: Cross-cutting logic applied without app code changes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gateway-routing-pattern
    boundary:
      zh: 网关路由模式只负责把请求路由到不同服务，是网关的功能之一
      en: Gateway Routing only routes requests to services; it is one function of a gateway.
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-aggregation-pattern
    boundary:
      zh: 网关聚合只把多个请求合并为一个，是网关的功能之一
      en: Gateway Aggregation only merges multiple requests into one; it is one function of a gateway.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 接口统一入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: API 总入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口代理层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流量入口网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: single entry point for APIs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: API front door
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Put an API Gateway in front of the services as the single entry point. It should handle authentication, authorization and rate limiting centrally, without changing application code.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在服务前放置 API 网关（API Gateway）作为唯一入口，集中处理认证、授权和限流，无需修改应用代码。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:api-gateway
---

An API gateway is a tool that aggregates unique application APIs, making them all available in one place. It allows organizations to move key functions, such as authentication and authorization or limiting the number of requests between applications, to a centrally managed location. An API gateway functions as a common interface to (often external) API consumers.

### Problem it addresses

If you’re making APIs available to external consumers, you'll want one entry point to manage and control all access. Additionally, if you need to apply functionality on those interactions, an API gateway allows you to uniformly apply it to all traffic without requiring any app code changes.

### How it helps

Providing one single access point for various APIs in an application, API gateways make it easier for organizations to apply cross-cutting business or security logic in a central location. They also allow application consumers to go to a single address for all their needs. An API gateway can simplify operational concerns like security and observability by providing a single access point for requests to all web services in a system. As all requests flow through the API gateway, it presents a single place to add functionality like metrics-gathering, rate-limiting, and authorization.
