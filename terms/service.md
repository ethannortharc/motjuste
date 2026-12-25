---
id: mj-k254n8b3
slug: service
name:
  zh: 服务
  en: Service
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 可独立部署、通过接口对外提供功能的微服务单元
  en: A self-contained unit of functionality that can be deployed on its own and is used through a defined interface.
checklist:
  - id: p1
    zh: 此处指微服务意义上的服务
    en: Treated here as a service in the microservice sense
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 作为独立部署的单元运行
    en: Runs as its own independently deployed unit
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通过接口向其他组件提供功能
    en: Exposes its functionality to other components through an interface
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-mesh
    boundary:
      zh: 服务网格是管理服务间通信的基础设施层，不是服务本身
      en: Service Mesh is the infrastructure layer managing service-to-service communication, not a service itself
    src: ai-draft-claude-sonnet-5-5
  - term: service-layer-pattern
    boundary:
      zh: 服务层是应用内部的业务逻辑分层，不是独立部署的服务
      en: Service Layer is an in-application layer of business logic, not an independently deployed service
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 微服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 后端服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 独立服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务端小应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: microservice
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: backend service
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Treat each Service as a microservice: an independently deployed unit that exposes its functionality to other components through a defined interface.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 将每个服务（Service）视为微服务：一个独立部署的单元，通过明确定义的接口向其他组件提供功能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:service
---

Please note that in IT, service has multiple meanings. In this definition, we'll focus on the more traditional one: service as in microservice. How or even if services differ from microservices is nuanced and different people may have different opinions. For a high-level definition, we'll treat them as the same. Please refer to the microservices definition.
