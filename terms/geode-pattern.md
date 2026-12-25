---
id: mj-y9qd9h72
slug: geode-pattern
name:
  zh: 地理节点模式（Geode）
  en: Geode pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把服务部署到全球多个节点，每个节点都能处理任意请求
  en: Deploy a collection of backend services into a set of geographical nodes, each of which can service any request from any client in any region.
checklist:
  - id: p1
    zh: 服务被部署到分布在全球的多个卫星部署（geode）
    en: Service is deployed to multiple satellite deployments (geodes) spread around the globe
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个 geode 位于全局负载均衡器之后，流量被路由到就近的 geode
    en: Each geode is behind a global load balancer that routes traffic by the shortest path to a nearby geode
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 数据存放在支持读写的地理复制存储中，如 Cosmos DB
    en: Data is held in a geo-replicated read-write store such as Cosmos DB
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 数据复制使各 geode 的数据保持一致
    en: Replication keeps data stores identical across geodes
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 任何 geode 都能处理任何地区客户端的任何请求
    en: Any geode can serve any request from any client in any region
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: deployment-stamps-pattern
    boundary:
      zh: 部署印章模式是多份相互独立的完整副本，各自服务特定租户或区域，而非每份都能服务所有请求
      en: Deployment Stamps deploys independent copies each serving its own tenants or region, rather than every copy serving all requests.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 全球多活节点部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 就近访问的全球节点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每个地区都能处理请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异地多活架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: globally distributed active-active nodes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: serve any request from any region
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Geode
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Use the Geode pattern: deploy the backend into multiple geographic nodes behind a global load balancer that routes to the nearest one. Back them with a geo-replicated read-write data store so every geode can serve any request from any region.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用地理节点模式（Geode）：把后端部署到多个地理节点，前面放全局负载均衡器，把请求路由到最近节点。数据使用支持读写的地理复制存储，使每个节点都能处理任意地区的任意请求。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/game-backend
    prompt: 'A multiplayer game''s backend (player profiles, inventories, matchmaking) must serve players worldwide with low latency. Write its deployment architecture. Approach: {{term}}.'
    output: outline
    zh: 多人游戏的后端（玩家资料、背包、匹配）要低延迟服务全球玩家，写出部署架构，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:geodes
---

### Context and problem

Many large-scale services have specific challenges around geo-availability and scale. Classic designs often *bring the data to the compute* by storing data in a remote SQL server that serves as the compute tier for that data, relying on scale-up for growth.

### Solution

Deploy the service into multiple satellite deployments spread around the globe, each of which is called a *geode*. The geode pattern harnesses key features of to route traffic via the shortest path to a nearby geode, which improves latency and performance. Each geode is behind a global load balancer, and uses a geo-replicated read-write service like Cosmos DB to host the data plane, ensuring cross-geode data consistency. Data replication services ensure that data stores are identical across geodes, so *all* requests can be served from *all* geodes.

### When to use

- To implement a high-scale platform that has users distributed over a wide area.
- For any service that requires extreme availability and resilience characteristics, because services based on the geode pattern can survive the loss of multiple service regions at the same time.

### When not to use

- Architectures that have constraints so that all geodes can't be equal for data storage. For example, there might be data residency requirements, an application that needs to maintain temporary state for a particular session, or a heavy weighting of requests towards a single region. In this case, consider using deployment stamps in combination with a global routing plane that is aware of where a user's data sits, such as the traffic routing component described within the deployment stamps pattern.
- Situations where there's no geographical distribution required. Instead, consider availability zones and paired regions for clustering.
- Situations where a legacy platform needs to be retrofitted. This pattern works for cloud-native development only, and can be difficult to retrofit.
- Simple architectures and requirements, where geo-redundancy and geo-distribution aren't required or advantageous.

### Issues and considerations

- Modern DevOps practices and tools to produce and rapidly deploy identical geodes across a large number of regions or instances.
- Autoscaling to scale out compute and database throughput instances within a geode. Each geode individually scales out, within the common backplane constraints.
- A front-end service like Azure Front Door that does dynamic content acceleration, routing through an optimal point of presence, and Split TCP.
- A replicating data store like Azure Cosmos DB to control data consistency.
- Serverless technologies where possible, to reduce always-on deployment cost, especially when load is frequently rebalanced around the globe. This strategy allows for many geodes to be deployed with minimal additional investment. Serverless and consumption-based billing technologies reduce waste and cost from duplicate geo-distributed deployments.
- API Management isn't required to implement the design pattern, but can be added to each geode that fronts the region's Azure Function App to provide a more robust API layer, enabling the implementation of additional functionality like rate limiting, for instance.
