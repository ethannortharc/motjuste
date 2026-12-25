---
id: mj-k4qh22xp
slug: service-mesh
name:
  zh: 服务网格
  en: Service Mesh
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 统一管理服务之间通信的一层基础设施，提供可靠性、可观测性和安全能力，不用改应用代码
  en: An infrastructure layer that manages the traffic between services and adds reliability, observability and security features without changes to their code.
checklist:
  - id: p1
    zh: 管理微服务之间的通信流量
    en: Manages service-to-service traffic across microservices
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 为所有服务统一提供可靠性能力
    en: Adds reliability features uniformly across all services
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 提供可观测性，如通用指标和流量洞察
    en: Provides observability such as common metrics and traffic insight
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 提供安全能力，如服务间加密通信
    en: Provides security such as encrypted communication between services
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 这些能力不写在各应用代码里，而是统一提供
    en: Handled outside individual application code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-proxy
    boundary:
      zh: 服务代理是拦截单个服务流量的组件，服务网格是由大量代理构成并统一管理的整体
      en: A service proxy intercepts traffic for a single service; a service mesh is the managed whole made of many such proxies
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-pattern
    boundary:
      zh: 网关是外部请求进入系统的统一入口，服务网格管理的是内部服务之间的通信
      en: A gateway is the single entry point for external requests; a service mesh governs internal service-to-service traffic
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 微服务通信治理层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务间流量管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Sidecar 代理网络
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微服务网络层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Istio 那类东西
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: microservice traffic management layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: sidecar proxy network
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use a Service Mesh to manage service-to-service traffic uniformly across all microservices, providing reliability, observability and encrypted communication without changing application code.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务网格（Service Mesh）统一管理所有微服务之间的通信，在不改动应用代码的前提下提供可靠性、可观测性和加密通信。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:service-mesh
---

In a microservices world, apps are broken down into multiple smaller services that communicate over a network. Just like your wifi network, computer networks are intrinsically unreliable, hackable, and often slow. Service meshes address this new set of challenges by managing traffic (i.e., communication) between services and adding reliability, observability, and security features uniformly across all services.

### Problem it addresses

Having moved to a microservices architecture, engineers are now dealing with hundreds, possibly even thousands of individual services, all needing to communicate. That means a lot of traffic is going back and forth over the network. On top of that, individual applications may need to encrypt communications to support regulatory requirements, provide common metrics to operations teams, or provide detailed insight into traffic to help diagnose issues. If built into the individual applications, each one of these features will cause friction between teams and slow down development of new features.

### How it helps

Service meshes add reliability, observability, and security features uniformly across all services across a cluster without requiring code changes. Before service meshes, that functionality had to be encoded into every single service, becoming a potential source of bugs and technical debt.

The Sidecar Container model pairs each pod with a proxy. This per-pod proxy intercepts and manages network traffic, enforces security policies, balances workloads, and collects performance data for each service. While this approach offers excellent control and service-specific traffic management, it also uses more computing resources and becomes more complex to manage as your system grows.

A Sidecarless design, on the other hand, moves the aforementioned mesh functionality to the operating system level by using kernel features like eBPF. By doing away with per-pod proxies, this method drastically reduces resource usage and removes unnecessary network hops, which lowers latency and boosts performance. Because overhead remains constant regardless of pod count and there are fewer agents to deploy, teams benefit from simplified operations and linear scalability as workload increases.
