---
id: mj-hwc61jen
slug: monolithic-architecture-pattern
name:
  zh: 单体架构
  en: Monolithic Architecture
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 整个应用作为一个整体在单一进程中运行
  en: An architecture that structures an application as a single unified unit whose tightly coupled components run in one process.
checklist:
  - id: p1
    zh: 应用被构造为一个统一整体
    en: The application is structured as one unified unit
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 组件之间紧密耦合
    en: Components are tightly coupled
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 全部在单一进程中运行
    en: Everything runs within a single process
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 作为一个单元部署
    en: It is deployed as one unit
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-architecture
    boundary:
      zh: 微服务拆成多个独立部署、各自运行的小服务
      en: Microservices split into small independently deployed services, each running separately
    src: ai-draft-claude-sonnet-5-5
  - term: layered-architecture-pattern
    boundary:
      zh: 分层架构按职责分层组织代码，但仍可是单体也可不是
      en: Layered Architecture organizes code by responsibility into layers; it describes structure, not single-process deployment
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Monolithic Architecture pattern
    lang: en
    src: java-design-patterns
  - text: Single-tier architecture
    lang: en
    src: java-design-patterns
  - text: Monolith
    lang: en
    src: java-design-patterns
  - text: 单层架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大一统架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 整体式架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 所有模块一个进程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one big codebase architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a monolithic architecture: structure the application as a single unified unit with tightly coupled components running in one process and deployed together.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用单体架构（Monolithic Architecture）:应用作为单一整体，组件紧密耦合，运行在同一进程中并一起部署。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - layered-architecture-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:monolithic-architecture
---

The Monolithic Architecture pattern keeps all the functionality of an application in one program, which is built and deployed as a whole.

### In plain words

The monolithic design pattern structures an application as a single unified unit, where all components are tightly coupled and run within a single process.

### When to use

- Suitable for small to medium-sized applications where simplicity, cohesive development, and ease of deployment outweigh scalability and flexibility requirements.
- Applicable in contexts where initial rapid development and ease of testing are prioritized.

### Trade-offs

- Simpler to develop, test, and deploy as the application is a single unit.
- Easier debugging and performance monitoring due to the single unified runtime.
- Typically faster initial development and straightforward management of dependencies.
- Poor scalability and potential performance bottlenecks as the application grows.
- Limited modularity, leading to increased complexity and harder maintainability over time.
- Slow deployments and updates due to a single large codebase.
- Difficult to scale individual functionalities independently.

Keywords: Architecture, Cohesion, Encapsulation, Layered architecture, Modularity
