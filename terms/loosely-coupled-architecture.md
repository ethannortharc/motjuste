---
id: mj-b7gn3xv3
slug: loosely-coupled-architecture
name:
  zh: 松耦合架构
  en: Loosely Coupled Architecture
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 各组件独立构建、互不依赖的应用架构风格
  en: An application style in which components are built independently of one another, so each can change without affecting the rest.
checklist:
  - id: p1
    zh: 各组件相互独立构建
    en: Components are built independently of one another
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个组件只负责特定功能
    en: Each component performs a specific function
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 组件可被任意多个其他服务使用
    en: Components can be used by any number of other services
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 团队可独立开发、部署和扩展各组件
    en: Teams can develop, deploy and scale components independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: tightly-coupled-architecture
    boundary:
      zh: 紧耦合架构的组件相互依赖，需整体一起开发和部署
      en: Tightly coupled architecture has interdependent components that must be developed and deployed together.
    src: ai-draft-claude-sonnet-5-5
  - term: microservices-architecture
    boundary:
      zh: 微服务是把应用拆成独立服务的具体做法，松耦合是更宽泛的风格
      en: Microservices is a concrete approach splitting apps into independent services; loose coupling is the broader style.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 低耦合架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 组件互相独立的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 解耦架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模块互不依赖
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: decoupled architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: independent components architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a loosely coupled architecture: build each component independently with one specific function, usable by any other service. Teams must be able to develop, deploy and scale each component on its own.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用松耦合架构（Loosely Coupled Architecture）：各组件独立构建、只承担特定功能，可被任意其他服务调用，并且可独立开发、部署和扩展。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:loosely-coupled-architecture
---

Loosely coupled architecture is an architectural style where the individual components of an application are built independently from one another (the opposite paradigm of tightly coupled architectures). Each component, sometimes referred to as a microservice, is built to perform a specific function in a way that can be used by any number of other services. This pattern is generally slower to implement than tightly coupled architecture but has a number of benefits, particularly as applications scale.

Loosely coupled applications allow teams to develop features, deploy, and scale independently, which allows organizations to iterate quickly on individual components. Application development is faster and teams can be structured around their competency, focusing on their specific application.
