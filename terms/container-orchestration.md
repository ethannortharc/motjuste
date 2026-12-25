---
id: mj-ttmbjrjq
slug: container-orchestration
name:
  zh: 容器编排
  en: Container Orchestration
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 自动部署、扩缩容和修复大量容器的管理方式
  en: Running and managing many containers automatically, from deployment and scaling to healing and monitoring, in most cases with Kubernetes.
checklist:
  - id: p1
    zh: 通过编排器运行，多数情况下是 Kubernetes
    en: Run through an orchestrator, most often Kubernetes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 声明期望状态，例如容器或 Pod 的数量
    en: Desired state is declared, such as number of containers or pods
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 工具持续监控并纠正偏差，例如重启崩溃的容器
    en: The tool monitors infrastructure and corrects deviations, such as restarting a crashed container
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 自动完成部署、扩缩容、自愈和监控
    en: Automates deployment, scaling, auto-healing and monitoring
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: containerization
    boundary:
      zh: 容器化是把应用及依赖打包成镜像，不负责大规模运行管理
      en: Containerization packages an app and its dependencies into an image; it does not manage running containers at scale
    src: ai-draft-claude-sonnet-5-5
  - term: kubernetes
    boundary:
      zh: Kubernetes 是最常用的具体编排工具，而不是这个概念本身
      en: Kubernetes is the most common specific orchestrator, not the concept itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 容器自动管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: K8s 那种管理容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容器调度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动管理一堆容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: manage many containers automatically
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: container scheduler
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use container orchestration, typically Kubernetes: declare the desired state (containers, pods) and let the orchestrator automate deployment, scaling, auto-healing and monitoring, correcting any drift.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用容器编排（Container Orchestration），通常用 Kubernetes：声明期望状态（容器、Pod 数量），由编排器自动完成部署、扩缩容、自愈和监控，并纠正偏差。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:container-orchestration
---

Container orchestration is managing and automating the life cycle of containerized applications in environments that keep changing. It's executed through a container orchestrator (in most cases, Kubernetes), which enables deployments, (auto)scaling, auto-healing, and monitoring. Orchestration is a metaphor: The orchestration tool conducts containers like a music conductor, ensuring every container (or musician) does what it should.

### Problem it addresses

Managing microservices, security, and network communication at scale — and distributed systems in general — is hard, if not impossible, to manage manually. Container orchestration allows users to automate all these management tasks.

### How it helps

Container orchestration tools allow users to determine a system's state. First, they declare how it should look like (e.g., x containers, y pods, etc.). The orchestration tool will then automatically monitor the infrastructure and correct it if its state deviates from the declared one (e.g., spin up a new container if one crashes). This automation simplifies many of the engineering teams' otherwise highly manual and complex operational tasks, including provisioning, deployment, scaling (up and down), networking, load balancing, and other activities.
