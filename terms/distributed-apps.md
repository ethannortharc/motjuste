---
id: mj-8x610q7y
slug: distributed-apps
name:
  zh: 分布式应用
  en: Distributed Apps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 功能拆成多个独立部分、通常分别运行在多台机器上的应用
  en: An application whose functions are split into smaller independent parts, which usually run on several machines.
checklist:
  - id: p1
    zh: 功能被拆分成多个更小的独立部分
    en: Functionality is split into multiple smaller independent parts
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 各部分通常是各管一块职责的微服务
    en: Parts are usually individual microservices, each handling a different concern
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 云原生环境中，组件以容器形式运行在集群上
    en: In cloud native setups, components run as containers on a cluster
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 各组件可以独立扩缩容
    en: Components can be scaled independently of each other
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 整个应用不依赖单台机器，没有单点故障
    en: No single computer is a single point of failure for the whole app
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: distributed-systems
    boundary:
      zh: 分布式系统指通过网络协作、对用户呈现为一个整体的一组计算节点，范围比单个应用更宽
      en: A distributed system is a set of networked nodes appearing as one coherent system; it is the broader infrastructure notion, not one application's decomposition.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 拆成很多小服务的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微服务那种应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跑在集群上的多组件应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不是单体的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: app split into many small services
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: non-monolithic application
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design this as a distributed application: split the functionality into smaller independent parts, typically microservices running as containers on a cluster. Each part handles one concern and can be scaled independently, with no single point of failure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按分布式应用（Distributed Apps）来设计：把功能拆成多个更小的独立部分，通常是以容器形式运行在集群上的微服务。每个部分只负责一块职责，可独立扩缩容，避免单点故障。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/food-delivery
    prompt: 'Write the architecture outline of a food-delivery platform. Approach: {{term}}.'
    output: outline
    zh: 写一个外卖平台的架构大纲，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:distributed-apps
---

A distributed application is an application where the functionality is broken down into multiple smaller independent parts. Distributed applications are usually composed of individual microservices that handle different concerns within the broader application. In a cloud native environment, the individual components typically run as containers on a cluster.

### Problem it addresses

An application running on one single computer represents a single point of failure — if that computer fails, the application becomes unavailable. Distributed applications are often contrasted to monolithic applications. A monolithic app can be harder to scale as the various components can't be scaled independently. They can also become a drag on developer velocity as they grow because more developers need to work on a shared codebase that doesn't necessarily have well defined boundaries.

### How it helps

When splitting an application into different pieces and running them in many places, the overall system can tolerate more failures. It also allows an application to take advantage of scaling features not available to a single application instance, namely the ability to scale horizontally. This does, however, come at a cost: increased complexity and operational overhead — you’re now running lots of application components instead of one app.
