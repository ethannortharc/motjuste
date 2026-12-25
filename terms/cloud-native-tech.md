---
id: mj-va6c7t1t
slug: cloud-native-tech
name:
  zh: 云原生技术
  en: Cloud Native Technology
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 用来构建和运行云原生应用的一类技术，例如容器、服务网格和不可变基础设施
  en: The technologies for building and running cloud native applications, such as containers, service meshes and immutable infrastructure.
checklist:
  - id: p1
    zh: 用于构建和运行云原生应用
    en: Used to build and run cloud native applications
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 运行在公有云、私有云、混合云等动态环境中
    en: Runs in dynamic environments such as public, private, and hybrid clouds
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 从设计之初就为利用云计算能力而生
    en: Designed to exploit cloud computing capabilities from the ground up
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 包含容器、服务网格、微服务、不可变基础设施等做法
    en: Includes approaches such as containers, service meshes, microservices, and immutable infrastructure
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 用来解决传统 IT 运维模式的弊端
    en: Addresses the downsides of traditional IT operating models
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cloud-native-apps
    boundary:
      zh: 云原生应用是用这些技术构建出的软件，而不是技术本身
      en: Cloud native apps are the software built with these technologies, not the technologies themselves.
    src: ai-draft-claude-sonnet-5-5
  - term: cloud-computing
    boundary:
      zh: 云计算是提供算力、存储和网络的底层服务，而不是构建应用的技术方法
      en: Cloud computing is the underlying supply of compute, storage and network, not the set of technologies for building apps.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 云原生技术栈
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云原生那一套工具
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容器微服务那套技术
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CNCF 全景图里的技术
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: cloud native stack
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tools for building cloud apps
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use cloud native technologies (the cloud native stack) such as containers, service meshes, microservices, and immutable infrastructure. They should be built to run scalable applications in public, private, or hybrid clouds.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用云原生技术（Cloud Native Technology，即云原生技术栈），如容器、服务网格、微服务和不可变基础设施，用于在公有云、私有云或混合云中构建并运行可扩展的应用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:cloud-native-tech
---

Cloud native technologies, also referred to as the cloud native stack, are the technologies used to build cloud native applications. These technologies enable organizations to build and run scalable applications in modern and dynamic environments such as public, private, and hybrid clouds, while leveraging cloud computing benefits to their fullest. They are designed from the ground up to exploit the capabilities of cloud computing and containers, service meshes, microservices, and immutable infrastructure exemplify this approach.

### Problem it addresses

The cloud native stack has many different technology categories, addressing a variety of challenges. If you have a look at the CNCF Cloud Native Landscape, you'll see how many different areas it touches upon. But on a high level, they address one main set of challenges: the downsides of traditional IT operating models. Challenges include difficulties creating scalable, fault-tolerant, self-healing applications, as well as inefficient resource utilization, among others.

### How it helps

While each technology addresses a very specific problem, as a group, cloud native technologies enable loosely coupled systems that are resilient, manageable, and observable. Combined with robust automation, they allow engineers to make high-impact changes frequently and predictably with minimal toil. Desirable traits of cloud native systems are easier to achieve with the cloud native stack.
