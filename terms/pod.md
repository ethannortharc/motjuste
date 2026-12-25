---
id: mj-n9fh76n4
slug: pod
name:
  zh: Pod（容器组）
  en: Pod
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: Kubernetes 中最小的可部署单元，内含一个或多个容器
  en: The smallest deployable unit in a container orchestrator, holding one or more tightly coupled containers that share resources.
checklist:
  - id: p1
    zh: 是 Kubernetes 中最小的可部署单元
    en: Is the smallest deployable unit in Kubernetes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 包含一个应用实例，可有一个或多个容器
    en: Holds one application instance in one or more containers
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 把紧密耦合的容器作为一个整体管理
    en: Keeps tightly coupled containers together as one managed unit
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 由 Kubernetes 作为更大部署的一部分来管理和伸缩
    en: Is managed and scaled by Kubernetes as part of a larger deployment
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: kubernetes
    boundary:
      zh: Kubernetes 是编排容器的整个系统，Pod 只是它管理的最小单元
      en: Kubernetes is the whole orchestrator; a pod is just the smallest unit it manages.
    src: ai-draft-claude-sonnet-5-5
  - term: container-orchestration
    boundary:
      zh: 容器编排是管理大量容器的整体做法，Pod 只是其中被调度的最小单元
      en: Container orchestration is the overall practice of managing many containers; a pod is just the smallest unit it schedules.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 容器组
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: K8s 最小部署单元
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 装容器的那个单元
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 豆荚
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: smallest Kubernetes deployable unit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: group of containers in Kubernetes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: K8s最小部署单元
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: K8s里跑容器的单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Pod as the smallest deployable unit in Kubernetes: it holds one application instance in one or more tightly coupled containers that are scheduled and scaled together.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Pod 作为 Kubernetes 最小的部署单元（Pod）：包含一个应用实例及一个或多个紧密耦合的容器，一起调度和伸缩。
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
upstream_key: cncf-glossary:pod
---

Within a Kubernetes environment, a pod acts as the most basic deployable unit. It represents an essential building block for deploying and managing containerized applications. Each pod contains a single application instance and can hold one or more containers. Kubernetes manages pods as part of a larger deployment and can scale pods vertically or horizontally as needed.

### Problem it addresses

While containers generally act as independent units that run and control a particular workload, there are cases when containers need to interact and be controlled in a tightly coupled manner.

If each of these closely related containers were managed individually, it would lead to redundant management tasks. For example, the operator would have to repeatedly determine the placement of related containers to ensure they remain together. And although the lifecycles of these related containers need to be synchronized, they can only be managed individually.

### How it helps

Pods bundle closely tied containers into a single unit, significantly simplifying container operations. For instance, auxiliary containers are often used alongside the main container to add additional functionalities or to set up global configurations. Examples include containers that inject and apply basic settings to the main container, _sidecar_ (containers) that handle network traffic routing for the main container (see service mesh), or containers collecting logs in conjunction with each container.

Memory and CPU allocation can be defined either on a pod level, allowing the containers inside to share resources in a flexible way, or per container.
