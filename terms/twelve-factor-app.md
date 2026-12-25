---
id: mj-xrht548f
slug: twelve-factor-app
name:
  zh: 十二要素应用
  en: Twelve-Factor App
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 构建可部署、可扩展云应用的十二条原则
  en: A methodology of twelve principles for building portable, scalable software-as-a-service applications that deploy cleanly to the cloud.
checklist:
  - id: p1
    zh: 代码库：一份受版本控制的代码，多次部署；应用与代码库一一对应
    en: 'Codebase: One codebase tracked in revision control, many deploys; a one-to-one relationship between app and codebase'
  - id: p2
    zh: 依赖：显式声明并隔离依赖，不依赖系统级隐式包
    en: 'Dependencies: Explicitly declare and isolate dependencies; never rely on implicit system-wide packages'
  - id: p3
    zh: 环境中的配置：凭据、主机名等配置存于环境变量，与代码严格分离
    en: 'Config in the environment: Store config (credentials, hostnames, per-deploy values) in environment variables, strictly separated from code'
  - id: p4
    zh: 后端服务：数据库、队列、缓存、SMTP 视为附加资源，改配置即可替换
    en: 'Backing services: Treat databases, queues, caches and SMTP as attached resources, swappable by changing config without code edits'
  - id: p5
    zh: 构建、发布、运行：三阶段严格分离，发布不可变且只追加，每个发布有唯一 ID
    en: 'Build, release, run: Strictly separate the three stages; releases are immutable and append-only, every release has a unique ID'
  - id: p6
    zh: 无状态、可丢弃进程：应用以无状态、无共享进程运行，状态只存于后端服务
    en: 'Stateless, disposable processes: Execute the app as one or more stateless, share-nothing processes; persist state only in backing services.'
  - id: p7
    zh: 端口绑定：通过绑定端口对外提供服务，应用自包含，无需运行时注入 Web 服务器
    en: 'Port binding: Export the service by binding to a port; the app is self-contained and needs no runtime webserver injection'
  - id: p8
    zh: 并发：通过进程模型水平扩展，进程是一等公民
    en: 'Concurrency: Scale out horizontally via the process model, treating processes as first-class citizens'
confusables:
  - term: clean-architecture
    boundary:
      zh: 整洁架构规定代码内部的分层与依赖方向，而不是部署与运维层面的规范
      en: Clean Architecture governs internal code layering and dependency direction, not deployment and operations practices
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 12-Factor App
    lang: en
    src: semantic-anchors
  - text: 12要素应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云原生应用十二原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 12-Factor
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SaaS 应用开发规范
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 12 factor methodology
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: cloud app best practices
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build the app following the Twelve-Factor App methodology: one codebase, declared dependencies, config in environment variables, backing services as attached resources, immutable releases, stateless processes, port binding, and horizontal scaling via processes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按十二要素应用（Twelve-Factor App）构建：单一代码库、显式声明依赖、配置放环境变量、后端服务作为附加资源、不可变发布、无状态进程、端口绑定，并通过进程水平扩展。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - clean-architecture
    - fallacies-of-distributed-computing
    - conways-law
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:twelve-factor-app
---

### Core concepts

- **Codebase:** One codebase tracked in revision control, many deploys; a one-to-one relationship between app and codebase
- **Dependencies:** Explicitly declare and isolate dependencies; never rely on implicit system-wide packages
- **Config in the environment:** Store config (credentials, hostnames, per-deploy values) in environment variables, strictly separated from code
- **Backing services:** Treat databases, queues, caches and SMTP as attached resources, swappable by changing config without code edits
- **Build, release, run:** Strictly separate the three stages; releases are immutable and append-only, every release has a unique ID
- **Stateless, disposable processes:** Execute the app as one or more stateless, share-nothing processes; persist state only in backing services. Maximize robustness with fast startup and graceful shutdown (Disposability)
- **Port binding:** Export the service by binding to a port; the app is self-contained and needs no runtime webserver injection
- **Concurrency:** Scale out horizontally via the process model, treating processes as first-class citizens
- **Dev/prod parity:** Keep development, staging and production as similar as possible — small time, personnel and tooling gaps
- **Logs as event streams:** Treat logs as time-ordered event streams written to stdout; the execution environment handles routing and storage
- **Admin processes:** Run admin and management tasks (migrations, REPLs) as one-off processes in an identical environment to the long-running ones
- **Key Proponent:** Adam Wiggins (Heroku, 12factor.net, 2011)

### When to use

- Designing or reviewing cloud-native and SaaS applications for portability and scalability
- Establishing deployment, config and statelessness conventions for a containerized or PaaS workload
- Onboarding developers to twelve-factor vocabulary (config-in-env, attached resources, build/release/run)
- Prompting an LLM to scaffold a deployable, environment-portable service rather than a machine-bound one

### Criticism and later changes

- Kevin Hoffman, "Beyond the Twelve-Factor App" (O'Reilly, 2016) — argues the original set is incomplete for modern cloud platforms and proposes a revised *fifteen-factor* methodology, adding *API First*, *Telemetry* and *Authentication and Authorization* as first-class factors
- Salesforce/Heroku launched an official Twelve-Factor modernization initiative (Brian Hammons, 10 Feb 2025), an open-source effort revisiting the principles for containers, Kubernetes and serverless and proposing a new *Identity* factor

Keywords: cloud-native, saas, config, stateless, deployment, heroku
