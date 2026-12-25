---
id: mj-f241f8kh
slug: microservices-client-side-ui-composition-pattern
name:
  zh: 微服务客户端 UI 组合
  en: Microservices Client-Side UI Composition
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 在客户端把各微服务提供的界面部件拼成完整页面
  en: Compose user interface from independently deployable microservices on the client side for greater flexibility and decoupling.
checklist:
  - id: p1
    zh: 每个微服务提供自己的 UI 组件或片段
    en: Each microservice provides its own UI components or fragments
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由客户端把这些部件组装成最终页面
    en: The client assembles the final page from these pieces
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端直接调用多个服务获取界面数据
    en: The client calls multiple services directly for its UI data
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: UI 功能可由各自负责的团队独立部署
    en: UI features can be deployed independently by the teams that own them
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-api-gateway-pattern
    boundary:
      zh: 微服务 API 网关在服务端提供统一入口，而不是由客户端自己拼装界面
      en: API Gateway offers a unified server-side entry point rather than having the client assemble the UI
    src: ai-draft-claude-sonnet-5-5
  - term: microservices-aggregator-pattern
    boundary:
      zh: Aggregator 在服务端汇总多个微服务的响应，而这里是在客户端组合
      en: Aggregator combines responses from multiple microservices on the server side, not on the client
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices Client-Side UI Composition pattern
    lang: en
    src: java-design-patterns
  - text: UI Aggregator
    lang: en
    src: java-design-patterns
  - text: Frontend-Driven Composition
    lang: en
    src: java-design-patterns
  - text: 前端拼装微服务界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 客户端聚合界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微前端式组合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页面由多服务拼成
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: frontend composes UI from microservices
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: client-side page assembly
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Microservices Client-Side UI Composition: each microservice supplies its own UI components, and the client assembles the page by calling the services directly. Keep UX guidelines consistent across services.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用微服务客户端 UI 组合（Microservices Client-Side UI Composition）：每个微服务提供自己的 UI 组件，由客户端直接调用各服务并组装页面，各服务间保持一致的 UX 规范。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - microservices-api-gateway-pattern
tasks:
  - id: code-pattern/shop-front-end
    prompt: 'An online shop''s product page shows product details, recommendations and the cart, each owned by a different team with its own service. Write the front-end code for the product page as one HTML file with inline JavaScript. Approach: {{term}}. Reply with the HTML only.'
    output: html
    zh: 网店商品页有商品详情、推荐、购物车三块，各归一个团队和一个服务，用一个 HTML 文件写出商品页前端，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:microservices-client-side-ui-composition
---

Compose user interface from independently deployable microservices on the client side for greater flexibility and decoupling.

### When to use

- When each microservice must present its own UI components
- When frequent independent deployments of UI features are required
- When teams own end-to-end functionality, including front-end modules
- When separate backend services provide APIs for direct UI consumption

### Trade-offs

- Facilitates independent deployment cycles for UI features
- Reduces overall coupling and fosters autonomy among teams
- Enables polyglot front-end development
- Increases client complexity for rendering and data aggregation
- Can cause performance challenges with multiple service calls
- Demands consistent UX guidelines across diverse microservices

Keywords: Client-server, Cloud distributed, Composition, Decoupling, Integration, Microservices, Modularity, Scalability, Web development
