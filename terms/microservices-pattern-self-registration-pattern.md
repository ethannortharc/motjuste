---
id: mj-5k9nk82e
slug: microservices-pattern-self-registration-pattern
name:
  zh: 自注册模式
  en: Self-Registration pattern
type: code-pattern
domains:
  - engineering/patterns/service-discovery
definition:
  zh: 服务启动时自己向注册中心登记地址
  en: Has a service announce its own network address to a central directory when it starts, so others can find it.
checklist:
  - id: p1
    zh: 服务启动时主动向中央注册中心登记自己
    en: The service registers itself with a central registry on startup
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 登记信息包含服务名和网络地址（IP 与端口）
    en: The registration includes the service's name and network location (IP and port)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 其他服务无需手动配置或写死地址就能找到它
    en: No manual configuration or hardcoded addresses are needed for other services to find it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 由 Eureka 之类的注册中心保存记录供其他服务查询
    en: A registry such as Eureka holds the records that other services query
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 适用于实例经常扩缩容或地址变动的动态环境
    en: It suits dynamic environments where instances scale or move often
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-discovery
    boundary:
      zh: 服务发现是找到服务实例的整个过程，自注册只是其中让服务自己登记的一种方式
      en: Service Discovery is the whole process of finding instances; self-registration is just one way instances get listed.
    src: ai-draft-claude-sonnet-5-5
  - term: service-locator-pattern
    boundary:
      zh: 服务定位器是客户端通过定位器获取依赖的解耦方式，而非服务向注册中心登记自己
      en: Service Locator is how a client obtains dependencies through a locator, not how a service registers itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 服务启动自动登记
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务自己上报地址
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动注册到注册中心
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 启动时注册服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: service registers itself on startup
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: auto register with Eureka
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Microservices Pattern - Self-Registration
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Self-Registration pattern: each microservice registers its own name, IP and port with a central registry (e.g. Eureka) on startup, so other services find it without hardcoded addresses or manual configuration.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用自注册模式（Self-Registration）：每个微服务启动时自行把服务名、IP 和端口登记到中央注册中心（如 Eureka），其他服务无需写死地址或手动配置即可找到它。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/search-startup
    prompt: 'Write the startup code (Go) of a new product-search service that runs as many instances which come and go, so that other services can reach it. Under 100 lines. Service discovery: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个新商品搜索服务的启动代码（Go），它有很多实例随时增减，要让其他服务能找到它（100 行以内），服务发现：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:microservices-self-registration
---

The intent of the Self-Registration pattern is to enable microservices to automatically announce their presence and location to a central registry (like Eureka) upon startup, simplifying service discovery and allowing other services to find and communicate with them without manual configuration or hardcoded addresses. This promotes dynamic and resilient microservices architectures.

### When to use

- Dynamic Environments: When your microservices are frequently deployed, scaled up or down, or their network locations (IP addresses and ports) change often. This is common in cloud-based or containerized environments (like Docker and Kubernetes).
- Large Number of Services: As the number of microservices in your system grows, manually managing their configurations and dependencies becomes complex and error-prone. Self-registration automates this process.
- Need for Automatic Service Discovery: When services need to find and communicate with each other without hardcoding network locations. This allows for greater flexibility and reduces coupling.
- Implementing Load Balancing: Service registries like Eureka often integrate with load balancers, enabling them to automatically distribute traffic across available instances of a service that have registered themselves.
- Improving System Resilience: If a service instance fails, the registry will eventually be updated (through heartbeats or health checks), and other services can discover and communicate with the remaining healthy instances.
- DevOps Automation: This pattern aligns well with DevOps practices, allowing for more automated deployment and management of microservices.

### Trade-offs

- No list of addresses to keep by hand: New instances can be found once they have registered, and those that are gone drop out when they sign off or their entry expires.
- One more component: The registry has to be run and watched like any other service.
- A critical point: If the registry is down, new lookups may fail and known addresses grow stale, so it needs high availability.
- More work at startup: Each service has to handle a registration that fails, with retries and clear errors.

Keywords: Microservices, Self-registration, Service discovery, Dynamic configuration, Resilience
