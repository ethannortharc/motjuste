---
id: mj-pzz9vkkb
slug: microservices-aggregator-pattern
name:
  zh: 微服务聚合器（Microservices Aggregator）
  en: Microservices Aggregator
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 把多个微服务的结果合并成一个响应
  en: A service that calls several other small services and combines their results into one response for the client.
checklist:
  - id: p1
    zh: 客户端只调用一个聚合服务
    en: Client calls a single aggregator service
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 聚合服务调用多个微服务收集数据
    en: Aggregator calls multiple microservices to collect data
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 结果合并为一个统一响应
    en: Results are combined into one unified response
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在聚合处集中对数据做转换处理
    en: Transformation logic is applied centrally to the collected data
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-api-gateway-pattern
    boundary:
      zh: 微服务 API 网关是客户端统一入口，负责路由、鉴权等，聚合只是其职能之一
      en: API Gateway is the single client entry point handling routing and auth; aggregation is only one of its roles
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式是为子系统提供简化接口的对象设计，不一定跨服务合并响应
      en: Facade pattern simplifies a subsystem's interface in object design and does not necessarily merge responses across services
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices Aggregator pattern
    lang: en
    src: java-design-patterns
  - text: API Composition
    lang: en
    src: java-design-patterns
  - text: 多服务结果合并
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: API 组合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据聚合服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 合并多个接口返回
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: combine responses from multiple services
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Microservices Aggregator: expose one service that calls several microservices, combines their responses into a single unified response, and applies any transformation centrally, so clients make just one call.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用微服务聚合器（Microservices Aggregator）：提供一个服务去调用多个微服务，将响应合并为统一响应并集中做转换，客户端只需一次调用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - microservices-api-gateway-pattern
    - composite-pattern
    - facade-pattern
tasks:
  - id: code-pattern/product-page-data
    prompt: 'A mobile app''s product page needs data from three services: catalog, pricing and reviews. Write the Go code that gives the app what it needs for that page. Under 120 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 手机应用的商品页要用到商品目录、价格、评价三个服务的数据，写出给应用提供这页数据的 Go 代码（120 行以内），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:microservices-aggregrator
---

The Microservices Aggregator pattern helps aggregate responses from multiple microservices into a single unified response, optimizing client-server interactions in scalable systems.

### In plain words

Microservices Aggregator collects pieces of data from various microservices and returns an aggregate for processing.

### Trade-offs

- Simplified Client: Clients interact with just one service rather than managing calls to multiple microservices, which simplifies client-side logic.
- Reduced Latency: By aggregating responses, the number of network calls is reduced, which can improve the application's overall latency.
- Decoupling: Clients are decoupled from the individual microservices, allowing for more flexibility in changing the microservices landscape without impacting clients.
- Centralized Logic: Aggregation allows for centralized transformation and logic application on the data collected from various services, which can be more efficient than handling it in the client or spreading it across multiple services.
- Single Point of Failure: The aggregator service can become a bottleneck or a single point of failure if not designed with high availability and scalability in mind.
- Complexity: Implementing an aggregator can introduce complexity, especially in terms of data aggregation logic and error handling when dealing with multiple services.

Keywords: API design, Client-server, Data processing, Decoupling, Integration, Microservices, Scalability
