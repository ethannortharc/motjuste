---
id: mj-cbf4ec35
slug: service-discovery
name:
  zh: 服务发现
  en: Service Discovery
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 找出一个服务当前有哪些实例在运行、各在什么地址的过程
  en: The process of locating the individual running instances of an application component so that other parts can reach them.
checklist:
  - id: p1
    zh: 有注册中心记录存在哪些服务实例
    en: A registry tracks which service instances exist
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 保存每个实例的定位信息，如地址
    en: It stores how to locate each instance, such as its address
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 实例启动、停止或迁移时记录随之更新
    en: Records update when instances start, stop, or move
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 应用通过查询找到其他服务，而非写死地址
    en: Apps query it to find other services instead of hardcoded addresses
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-mesh
    boundary:
      zh: 服务网格管理服务间通信流量，而不只是查找实例位置
      en: Service Mesh manages service-to-service traffic rather than only locating instances
    src: ai-draft-claude-sonnet-5-5
  - term: service-locator-pattern
    boundary:
      zh: 服务定位器是代码内部获取依赖的模式，不是网络中查找实例
      en: Service Locator is an in-code pattern for obtaining dependencies, not locating instances on a network
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动找服务地址
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务注册与发现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微服务注册中心
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 动态查服务 IP
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: find service instance addresses
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: service registry lookup
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use service discovery: keep a registry of live service instances and their addresses, update it as instances start or stop, and have clients look up services there instead of using hardcoded addresses.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务发现（Service Discovery）：用注册中心记录存活的服务实例及其地址，实例启停时更新，客户端通过查询找到服务，不写死地址。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:service-discovery
---

Service discovery is the process of finding individual instances that make up a service. A service discovery tool keeps track of the various nodes or endpoints that make up a service.

### Problem it addresses

Cloud native architectures are dynamic and fluid, meaning they are constantly changing. A containerized app will likely end up starting and stopping multiple times in its lifetime. Each time that happens, it will have a new address and any app that wants to find it needs a tool to provide the new location information.

### How it helps

Service discovery keeps track of apps within the network so they can find one another when needed. It provides a common place to find and potentially identify individual services. Service discovery engines are database-like tools that store info about what services exist and how to locate them.
