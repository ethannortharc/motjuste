---
id: mj-kvx4gx0t
slug: backends-for-frontends-pattern
name:
  zh: BFF（为前端定制的后端）
  en: Backends For Frontends
type: code-pattern
domains:
  - engineering/patterns/architectural
  - engineering/patterns/cloud
definition:
  zh: 给每种客户端各配一个专属后端服务
  en: A separate server-side service built for each kind of client, such as mobile or web, tailored to that client's needs.
checklist:
  - id: p1
    zh: 每种客户端类型都有自己的后端服务
    en: Each client type (mobile, web, desktop, chat) has its own backend service
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个后端提供贴合其客户端需求的API
    en: Each backend exposes an API shaped to its client's needs
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不再由单一通用后端服务所有客户端
    en: No single shared general-purpose backend serves all clients
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端团队可独立迭代各自的后端
    en: Client teams can evolve their backend independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-api-gateway-pattern
    boundary:
      zh: 微服务 API 网关为所有客户端提供统一入口，BFF 则为每类客户端各设一个
      en: An API gateway gives all clients one unified entry point; BFF gives each client type its own.
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-routing-pattern
    boundary:
      zh: 网关路由只用单一端点把请求转发到多个服务，不按客户端定制API
      en: Gateway Routing uses a single endpoint to route requests to services, without tailoring APIs per client.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Backends For Frontends pattern
    lang: en
    src: java-design-patterns
  - text: Backend For Frontend
    lang: en
    src: java-design-patterns
  - text: BFF Pattern
    lang: en
    src: java-design-patterns
  - text: 每个端一个后端
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 前端专属后端
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按客户端拆分后端
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: BFF模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: backend per client
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dedicated backend for each frontend
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Backends For Frontends (BFF) pattern: give each client type (mobile, web, desktop, chat) its own dedicated backend with an API shaped for that client, rather than one shared general-purpose backend.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用BFF（Backends For Frontends）模式：为每种客户端（移动端、网页、桌面、聊天）提供专属后端，API按该客户端需求定制，而不是共用一个通用后端。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/shop-two-clients
    prompt: 'An online shop has a web app and a mobile app. Both call the same general-purpose REST API, and a change that one app needs often breaks the other. Write the design and the core Go code for the server side. Approach: {{term}}.'
    output: outline
    zh: 一家网店有网页版和手机 App，两者调用同一个通用 REST API，一方要改接口常会影响另一方。写出服务端的设计和核心 Go 代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:backends-for-frontends
---

Provide each client-side application (mobile, desktop, chatbot, and so on) with its own dedicated backend service, so every client gets an API shaped exactly for its own needs instead of sharing one general-purpose backend with every other client.

### In plain words

Give every kind of client its own tailor-made backend, instead of forcing all clients through a one-size-fits-all API.

### When to use

- Different client types (mobile, web, desktop, voice/chat) need meaningfully different shapes, granularity, or aggregation of the same underlying data.
- A single shared API has grown a large number of client-specific conditional branches, optional fields, or query parameters to accommodate every consumer.
- Different client teams need to iterate on their own API independently without coordinating changes through one shared backend team.
- Some clients (e.g. mobile) need aggressively trimmed payloads for bandwidth/latency reasons, while others (e.g. an internal desktop tool) need much richer data.

### Trade-offs

- Each client gets an API optimized for its own needs, improving performance and simplicity on the client side.
- Client teams can evolve their BFF independently, reducing cross-team coordination.
- Downstream microservices stay generic and reusable; client-specific logic lives in the BFF layer instead of leaking into shared services.
- Introduces additional services to build, deploy, and operate.
- Logic that is genuinely shared across clients can end up duplicated across BFFs if not carefully factored out.
- Adds an extra network hop between the client and the downstream services.

Keywords: API design, Architecture, Client-server, Decoupling, Microservices

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

Consider an application that's initially designed with a desktop web UI and a corresponding backend service. As business requirements change over time, a mobile interface is added. Both interfaces interact with the same backend service. But the capabilities of a mobile device differ significantly from a desktop browser in terms of screen size, performance, and display limitations.

### Solution

Introduce a new layer that handles only the requirements that are specific to the interface. This layer, known as the backend-for-frontend (BFF) service, sits between the frontend client and the backend service. If the application supports multiple interfaces, such as a web interface and a mobile app, create a BFF service for each interface.

### When to use

- A shared or general-purpose backend service requires substantial development overhead to maintain.
- You want to optimize the backend for the requirements of specific client interfaces.
- You make customizations to a general-purpose backend to accommodate multiple interfaces.
- A programming language is better suited for the backend of a specific user interface, but not all user interfaces.

### When not to use

- Interfaces make the same or similar requests to the backend.
- Only one interface interacts with the backend.

### Issues and considerations

- Evaluate your optimal number of services depending on the associated costs. Maintaining and deploying more services means increased operational overhead. Each individual service has its own life cycle, deployment and maintenance requirements, and security needs.
- Review the service-level objectives when you add a new service. Increased latency might occur because clients aren't contacting your services directly, and the new service introduces an extra network hop.
- When different interfaces make the same requests, evaluate whether the requests can be consolidated into a single BFF service. Sharing a single BFF service between multiple interfaces can result in different requirements for each client, which can complicate the BFF service's growth and support.
- The BFF service should only handle client-specific logic related to a specific user experience. Cross-cutting features, such as monitoring and authorization, should be abstracted to maintain efficiency. Typical features that might surface in the BFF service are handled separately with the Gatekeeping, Rate Limiting, and Routing patterns.
- Consider how learning and implementing this pattern affects the development team. Developing new backend systems requires time and effort, which can result in technical debt. Maintaining the existing backend service adds to this challenge.
- Evaluate whether you need this pattern. For example, if your organization uses GraphQL with frontend specific resolvers, BFF services might not add value to your applications.
