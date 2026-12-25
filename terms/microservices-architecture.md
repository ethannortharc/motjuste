---
id: mj-e4jkght4
slug: microservices-architecture
name:
  zh: 微服务架构
  en: Microservices Architecture
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 把应用拆成多个独立小服务，每个只负责一项功能
  en: Builds an application as a set of small, independently deployable services, each focused on one function.
checklist:
  - id: p1
    zh: 应用被拆分为多个独立服务
    en: The application is split into multiple independent services
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个服务只专注一项具体功能
    en: Each service focuses on one specific functionality
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各服务协同工作，对终端用户呈现为一个整体
    en: Services work together and appear to the end user as a single entity
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个服务可独立更新部署，不与其他服务紧耦合
    en: Each service can be updated or deployed without being tightly coupled to the others
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service
    boundary:
      zh: 服务指单个服务，微服务架构是由许多这类独立服务组成的整体架构方式
      en: Service is a single service; microservices architecture is the overall approach of composing an application from many independent ones
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 微服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把应用拆成小服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拆成很多小服务的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务拆分架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: microservices
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: app split into small independent services
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: small services architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a microservices architecture: split the application into independent services, each focused on one specific functionality and deployable separately, that work together and appear to the user as a single product.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用微服务架构（Microservices Architecture）：将应用拆分为多个独立服务，每个服务专注一项具体功能、可单独部署，并协同工作，对用户呈现为一个整体。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:microservices-architecture
---

A microservices architecture is an architectural approach that breaks applications into individual independent (micro)services, with each service focused on a specific functionality. These services work together closely, appearing to the end user as a single entity. Take Netflix as an example. Its interface allows you to access, search, and preview videos. These capabilities are likely powered by smaller services that each handle one functionality, e.g., authentication, search, and running previews in your browser.

This architectural approach allows developers to push out new features or update functionality much faster than if they were all tightly coupled, such as in a monolithic application (more to that below).

### Problem it addresses

Applications are made up of different parts, each responsible for a specific capability. Demand for a particular functionality will not necessarily increase or decrease with demand for other app parts. Going back to our Netflix example. Let's say that after a big marketing campaign, Netflix experiences a big spike in signups, but streaming has remained more or less stable in the early hours of the day. The surge in signups demands more signup capacity. Traditionally (monolithic approach), the entire app would have to be scaled to accommodate the increase — a very inefficient use of resources.

Monolithic architectures also make it easy for developers to succumb to design pitfalls. Because all the code is in one place, it is easier to make that code tightly coupled and harder to enforce the principle of separation of concerns. Monoliths also often require developers to understand the entire codebase before deploying any changes. Microservices architecture is a response to these challenges.

### How it helps

Separating functionality into different microservices makes them easier to deploy, update, and scale independently. It also allows different teams to work simultaneously on a small part of a bigger application without inadvertently negatively impacting the rest of the app. While a microservices architecture solves many problems, it also creates operational overhead — the things you need to deploy and keep track of increase by order of magnitude. Many cloud-native technologies aim to make microservices easier to deploy and manage.
