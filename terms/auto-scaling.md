---
id: mj-aekhcqew
slug: auto-scaling
name:
  zh: 自动伸缩
  en: Autoscaling
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 系统按负载自动增减计算资源
  en: The ability of a system to add or remove computing capacity automatically as demand rises and falls.
checklist:
  - id: p1
    zh: 资源自动增减，无需人工操作
    en: Resources are added or removed automatically without manual action
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由内存或处理时间等指标触发
    en: Scaling is triggered by metrics such as memory or process time
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 伸缩规则可配置
    en: Scaling rules are configurable
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 容量随用户需求波动而变化
    en: Capacity follows fluctuating user demand
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: vertical-scaling
    boundary:
      zh: 垂直扩展是给单台机器加配置，不一定自动，而自动伸缩强调按需自动调整
      en: Vertical scaling makes a single machine bigger and need not be automatic; autoscaling adjusts capacity automatically.
    src: ai-draft-claude-sonnet-5-5
  - term: scalability
    boundary:
      zh: 可扩展性是系统能增长的能力，自动伸缩是自动执行扩缩的机制
      en: Scalability is how well a system can grow; autoscaling is the mechanism that does it automatically.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动扩缩容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按流量自动加机器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 弹性伸缩
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动扩容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: automatic scaling
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: scale up and down automatically
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Configure autoscaling so compute resources are added and removed automatically based on metrics such as memory or process time. Make the rules configurable to follow fluctuating demand.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 配置自动伸缩（Autoscaling），根据内存或处理时间等指标自动增减计算资源。规则应可配置，以应对波动的用户需求。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:auto-scaling
---

Autoscaling is the ability of a system to scale automatically, typically, in terms of computing resources. With an autoscaling system, resources are automatically added when needed and can scale to meet fluctuating user demands. The autoscaling process varies and is configurable to scale based on different metrics, such as memory or process time. Managed cloud services are typically associated with autoscaling functionality as there are more options and implementations available than most on-premise deployments.

Previously, infrastructure and applications were architected to consider peak system usage. This architecture meant that more resources were underutilized and inelastic to changing consumer demand. The inelasticity meant higher costs to the business and lost business from outages due to overdemand.

By leveraging the cloud, virtualizing, and containerizing applications and their dependencies, organizations can build applications that scale according to user demands. They can monitor application demand and automatically scale them, providing an optimal user experience. Take the increase in viewership Netflix experiences every Friday evening. Autoscaling out means dynamically adding more resources: for example, increasing the number of servers allowing for more video streaming and scaling back once consumption has normalized.
