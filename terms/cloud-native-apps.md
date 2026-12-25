---
id: mj-6x4cjcye
slug: cloud-native-apps
name:
  zh: 云原生应用程序
  en: Cloud Native Apps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 专为云环境设计的应用，能随负载伸缩，出故障能自动恢复
  en: Applications designed for the cloud from the start, so that they scale with the load and recover from failures automatically.
checklist:
  - id: p1
    zh: 专为云环境设计，而非从固定的本地部署照搬
    en: Designed specifically for cloud environments, not ported from fixed on-premise setups
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 能轻松集成云架构
    en: Integrates easily with the cloud architecture
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 利用云的资源和伸缩能力
    en: Uses the cloud's resources and scaling capabilities
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不与特定数据中心或手动配置紧耦合
    en: Not tightly coupled to a specific datacenter or manual provisioning
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cloud-native-tech
    boundary:
      zh: 云原生技术指构建此类应用的技术栈，而不是应用本身
      en: Cloud Native Technology is the stack used to build such apps, not the apps themselves.
    src: ai-draft-claude-sonnet-5-5
  - term: cloud-computing
    boundary:
      zh: 云计算是提供资源的模式，云原生应用是为其设计的应用
      en: Cloud Computing is the resource-delivery model; cloud native apps are built to exploit it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 为云而生的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上云原生应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云上专用应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Cloud Native应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: apps built for the cloud
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: cloud-first applications
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build this as a cloud native app: design it for cloud environments, integrate with the cloud architecture, use its resources and scaling, and avoid coupling to a specific datacenter or manual provisioning.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按云原生应用（Cloud Native Apps）来构建：专为云环境设计，集成云架构并利用其资源与伸缩能力，避免与特定数据中心或手动配置耦合。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:cloud-native-apps
---

Cloud native applications are specifically designed to take advantage of innovations in cloud computing. These applications integrate easily with their respective cloud architectures, taking advantage of the cloud’s resources and scaling capabilities. It also refers to applications that take advantage of innovations in infrastructure driven by cloud computing. Cloud native applications today include apps that run in a cloud provider’s datacenter and on cloud native platforms on-premise.

### Problem it addresses

Traditionally, on-premise environments provided compute resources in a fairly bespoke way. Each datacenter had services that tightly coupled applications to specific environments, often relying heavily on manual provisioning for infrastructure, like virtual machines and services. This, in turn, constrained developers and their applications to that specific datacenter. Applications that weren't designed for the cloud couldn't take advantage of a cloud environment’s resiliency and scaling capabilities. For example, apps that require manual intervention to start correctly cannot scale automatically, nor can they be automatically restarted in the event of a failure.

### How it helps

While there is no “one size fits all” path to cloud native applications, they do have some commonalities. Cloud native apps are resilient, manageable, and aided by the suite of cloud services that accompany them. The various cloud services enable a high degree of observability, enabling users to detect and address issues before they escalate. Combined with robust automation, they allow engineers to make high-impact changes frequently and predictably with minimal toil.
