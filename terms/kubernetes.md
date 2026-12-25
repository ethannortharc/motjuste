---
id: mj-m1scr27m
slug: kubernetes
name:
  zh: Kubernetes（K8s，容器编排）
  en: Kubernetes
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 开源的容器编排系统，自动部署和管理集群里的应用
  en: An open-source system that automatically deploys, scales and manages containerized applications across a group of machines.
checklist:
  - id: p1
    zh: 在集群的多个节点间调度容器
    en: Schedules containers across the nodes of a cluster
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 自动管理容器化应用的生命周期
    en: Automates the lifecycle of containerized applications
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用以声明式方式部署，可复现
    en: Applications are deployed declaratively and reproducibly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 整合负载均衡、持久化存储等基础设施资源
    en: Bundles infrastructure resources such as load balancers and persistent storage
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可通过 API 扩展
    en: Extensible through its API
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: container-orchestration
    boundary:
      zh: 容器编排是通用做法，Kubernetes 只是其最常用的具体实现
      en: Container Orchestration is the general practice; Kubernetes is its most common concrete implementation.
    src: ai-draft-claude-sonnet-5-5
  - term: pod
    boundary:
      zh: Pod 是 Kubernetes 中最小的可部署单元，而不是整个编排系统
      en: A Pod is the smallest deployable unit inside Kubernetes, not the whole orchestrator.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: K8s
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容器编排平台
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容器管理系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集群调度工具
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云原生操作系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: container orchestrator
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: docker cluster manager
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Deploy on Kubernetes (K8s): describe the desired state declaratively, let it schedule containers across cluster nodes, and manage load balancing and persistent storage through its API.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 部署到 Kubernetes（K8s）：以声明式方式描述期望状态，由其在集群节点间调度容器，并通过 API 管理负载均衡和持久化存储。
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
upstream_key: cncf-glossary:kubernetes
---

Kubernetes, often abbreviated as K8s, is an open source container orchestrator. It automates the lifecycle of containerized applications on modern infrastructures, functioning as a "datacenter operating system" that manages applications across a distributed system.

Kubernetes schedules containers across nodes in a cluster, bundling several infrastructure resources such as load balancer, persistent storage, etc. to run containerized applications.

Kubernetes enables automation and extensibility, allowing users to deploy applications declaratively in a reproducible way. Kubernetes is extensible via its API, allowing experienced Kubernetes practitioners to leverage its automation capabilities according to their needs.

### Problem it addresses

Infrastructure automation and declarative configuration management have been important concepts for a long time, but they have become more pressing as cloud computing has gained popularity. As demand for compute resources increases and organizations need to provide more operational capabilities with fewer engineers, new technologies and working methods are required to meet that demand.

### How it helps

Similar to traditional infrastructure as code tools, Kubernetes helps with automation but has the advantage of working with containers. Containers are more resistant to configuration drift than virtual or physical machines.

Additionally, Kubernetes works declaratively, which means that instead of operators instructing the machine how to do something, they describe — usually as manifest files (e.g., YAML) — what the infrastructure should look like. Kubernetes then takes care of the "how". This results in Kubernetes being extremely compatible with infrastructure as code.

Kubernetes also self-heals. The cluster's actual state will always match the operator's desired state. If Kubernetes detects a deviation from what is described in the manifest files, a Kubernetes controller kicks in and fixes it. While the infrastructure Kubernetes uses may be continually changing, Kubernetes constantly and automatically adapts to changes and ensures that it matches with the desired state.
