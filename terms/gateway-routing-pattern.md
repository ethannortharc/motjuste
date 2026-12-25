---
id: mj-bnp7d6fc
slug: gateway-routing-pattern
name:
  zh: 网关路由模式
  en: Gateway Routing
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 用单一入口按请求把流量分发到不同服务
  en: Route requests to multiple services or multiple service instances using a single endpoint.
checklist:
  - id: p1
    zh: 一组应用、服务或部署前面有一个网关
    en: A gateway is placed in front of a set of applications, services or deployments
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端只调用单一端点
    en: Clients call a single endpoint
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 网关通过第7层路由选择目标实例
    en: The gateway uses Layer 7 routing to pick the target instance
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 增减服务时无需更新客户端
    en: Services can be added or removed without updating clients
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gateway-aggregation-pattern
    boundary:
      zh: 网关聚合把多个请求合并成一个，而不是把请求分发到不同目标
      en: Gateway Aggregation merges multiple requests into one instead of dispatching a request to different targets.
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-offloading-pattern
    boundary:
      zh: 网关卸载是让网关承担认证、TLS等通用功能，而不是做路由分发
      en: Gateway Offloading has the gateway take over shared features like auth and TLS, not route requests.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Gateway Routing pattern
    lang: en
    src: azure-architecture-center
  - text: 单一入口转发请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 七层路由网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按路径分发到服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一入口路由
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: single endpoint routing to services
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: layer 7 routing gateway
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Gateway Routing pattern: put a gateway in front of the services and expose a single endpoint, using Layer 7 routing to send each request to the right service or instance so clients need no changes when services change.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用网关路由模式（Gateway Routing）：在服务前放置网关并只暴露单一端点，通过第7层路由把请求转发到合适的服务或实例，服务变动时客户端无需修改。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:gateway-routing
---

### Context and problem

When a client needs to consume multiple services, multiple service instances or a combination of both, the client must be updated when services are added or removed. Consider the following scenarios.

### Solution

Place a gateway in front of a set of applications, services, or deployments. Use application Layer 7 routing to route the request to the appropriate instances.

### When to use

- A client needs to consume multiple services that can be accessed behind a gateway.
- You want to simplify client applications by using a single endpoint.
- You need to route requests from externally addressable endpoints to internal virtual endpoints, such as exposing ports on a VM to cluster virtual IP addresses.
- A client needs to consume services running in multiple regions for latency or availability benefits.
- You want to route traffic away from regions with high carbon emissions when lower-emission alternatives exist in the backend pool.
- A client needs to consume a variable number of service instances.
- You want to implement a deployment strategy where clients access multiple versions of the service at the same time.

### Issues and considerations

- The gateway service can introduce a single point of failure. Ensure it's properly designed to meet your availability requirements. Consider resiliency and fault tolerance capabilities in the implementation.
- The gateway service can introduce a bottleneck. Ensure the gateway has adequate performance to handle load and can easily scale in line with your growth expectations.
- Perform load testing against the gateway to ensure you don't introduce cascading failures for services.
- Gateway routing is level 7. It can be based on IP, port, header, or URL.
- Gateway services can be global or regional. Azure Front Door is a global gateway, while Azure Application Gateway is regional. Use a global gateway if your solution requires multi-region deployments of services. Consider using Application Gateway if you have a regional workload that requires granular control how traffic is balanced. For example, you want to balance traffic between virtual machines.
- The gateway service is the public endpoint for services it sits in front of. Consider limiting public network access to the backend services, by making the services only accessible via the gateway or via a private virtual network.
