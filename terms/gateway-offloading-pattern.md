---
id: mj-j1e4jn65
slug: gateway-offloading-pattern
name:
  zh: 网关卸载模式
  en: Gateway Offloading
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把证书、认证等通用功能交给网关统一处理
  en: Offload shared or specialized service functionality to a gateway proxy.
checklist:
  - id: p1
    zh: 后端服务前面有一个网关
    en: A gateway sits in front of backend services
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: TLS终止、认证、限流、监控等通用功能由网关处理
    en: Shared cross-cutting concerns (TLS termination, authentication, throttling, monitoring) are handled by the gateway
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各后端服务不再各自实现或部署这些功能
    en: Backend services do not each implement or deploy these features
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 共享功能的更新只需在一处进行
    en: Updating a shared feature happens in one place
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gateway-routing-pattern
    boundary:
      zh: 网关路由是用单一入口把请求分发到不同服务或实例，不负责承接通用功能
      en: Gateway Routing uses one endpoint to dispatch requests to services or instances, rather than taking over shared features.
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-aggregation-pattern
    boundary:
      zh: 网关聚合是把多个请求合并成一个请求，而不是承接通用功能
      en: Gateway Aggregation combines multiple requests into one, rather than taking over shared features.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Gateway Offloading pattern
    lang: en
    src: azure-architecture-center
  - text: 网关分担通用功能
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网关统一做认证和TLS
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把公共功能放到网关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网关卸载
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: move TLS and auth to the gateway
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: gateway handles cross-cutting concerns
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Gateway Offloading pattern: move cross-cutting concerns such as TLS termination, authentication, throttling and monitoring into a gateway in front of the backend services, so individual services don''t implement or deploy them.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用网关卸载模式（Gateway Offloading）：把TLS终止、认证、限流、监控等通用功能移到后端服务前的网关处理，各个服务不再自行实现或部署这些功能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:gateway-offloading
---

### Context and problem

Some features are commonly used across multiple services, and these features require configuration, management, and maintenance. A shared or specialized service that you distribute with every application deployment adds administrative overhead and increases the likelihood of deployment error. You must deploy any updates to a shared feature across all services that share that feature.

### Solution

Offload some capabilities into a gateway. The gateway then handles cross-cutting concerns such as client-facing certificate management, authentication, TLS termination, monitoring, protocol translation, and throttling on behalf of backend services.

### When to use

- An application deployment has a shared concern such as TLS certificates or encryption.
- A feature common across application deployments might have different resource requirements, such as memory resources, storage capacity, or network connections.
- You want to move the responsibility for issues such as network security, throttling, or other network boundary concerns to a more specialized team.

### When not to use

- The gateway must contain service-specific logic or routing rules that tightly couple backend service changes to gateway configuration changes. Coupling the gateway tier with internal services means that backend updates can force gateway redeployment, reducing deployment independence.
- The offloaded concern is lightweight and the workload is latency-sensitive. The additional network hop through the gateway might not be justified when the overhead outweighs the benefit of centralization.
- Centralizing concerns into a shared gateway creates a change-management bottleneck. If the gateway team's release cycle is slower than the service teams', offloading can delay updates to certificates, authentication policies, or network rules.

### Issues and considerations

- High availability and resilience. Ensure the gateway is highly available and resilient to failure. Avoid single points of failure by running multiple instances of your gateway. Because the gateway terminates client connections and can buffer request bodies, consider how in-flight requests are handled during instance failures. Use connection draining or graceful shutdown mechanisms so that removing or restarting a gateway instance doesn't drop active sessions.
- Capacity and scaling. Ensure the gateway is designed for the capacity and scaling requirements of your application and endpoints. Make sure the gateway doesn't become a bottleneck for the application and is sufficiently scalable. The gateway must be provisioned to handle peak traffic bursts, not just average load. Under-provisioning the gateway to reduce cost directly degrades performance for every service behind it.
- Offloading scope. Offload features shared by multiple services or routes when centralizing them reduces duplicated implementation and management.
- Redirect matching. Match only the intended legacy URLs and preserve normal routing for unmatched requests. Keep redirects that depend on business state or application-specific authorization in the application. For related guidance, see Preserve links when content moves.
- Business logic separation. Never offload business logic to the gateway.
- Transaction tracking. If you need to track transactions, consider generating correlation IDs for logging purposes.
