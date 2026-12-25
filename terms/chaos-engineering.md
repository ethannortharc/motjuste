---
id: mj-y7shxvp4
slug: chaos-engineering
name:
  zh: 混沌工程
  en: Chaos Engineering
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 在生产系统中主动制造故障来检验其韧性
  en: The practice of deliberately injecting failures into a running distributed system to test whether it withstands real disruption.
checklist:
  - id: p1
    zh: 实验针对分布式系统，通常在生产环境进行
    en: Experiments run against a distributed system, typically in production
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 主动注入故障，如基础设施、平台或应用故障
    en: Failures are injected deliberately, such as infrastructure, platform or application faults
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每次实验检验系统能否在故障下保持足够服务质量
    en: Each experiment tests whether the system tolerates the failure while keeping adequate service quality
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 实验结果用于提升韧性和可靠性
    en: Results are used to improve resilience and reliability
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: security-chaos-engineering
    boundary:
      zh: 安全混沌工程把同样方法用于检验安全防御，而非一般可用性与韧性
      en: Security Chaos Engineering applies the same approach to testing security defenses rather than general availability and resilience.
    src: ai-draft-claude-sonnet-5-5
  - term: site-reliability-engineering
    boundary:
      zh: SRE 是涵盖运维与软件的整体岗位和方法，混沌实验只是其中一种手段
      en: SRE is a broader discipline combining operations and software; chaos experiments are just one of its tools.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 故意搞坏系统做测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障注入测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 随机杀服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 破坏性演练
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: break production on purpose
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fault injection testing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: random failure testing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Chaos Engineering: design experiments that deliberately inject failures into a distributed system, ideally in production, to verify it tolerates them with adequate service quality, and use the findings to improve resilience.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用混沌工程（Chaos Engineering）：设计实验，在分布式系统（尽量在生产环境）中主动注入故障，验证系统能否在保持足够服务质量下承受，并用结果提升韧性。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:chaos-engineering
---

Chaos Engineering or CE is the discipline of experimenting on a distributed system in production to build confidence in the system's capability to withstand turbulent and unexpected conditions.

### Problem it addresses

SRE and DevOps practices focus on techniques to increase product resiliency and reliability. A system's ability to tolerate failures while ensuring adequate service quality is typically a software development requirement. There are several aspects involved that could lead to outages of an application, like infrastructure, platform or other moving parts of a (microservice-based) application. High-frequency deployment of new features to the production environment can result in a high probability of downtime and a critical incident — with considerable consequences to the business.

### How it helps

Chaos engineering is a technique to meet resilience requirements. It is used to achieve resilience against infrastructure, platform, and application failures. Chaos engineers use chaos experiments to proactively inject random failures to verify that an application, infrastructure, or platform can self-heal and the failure cannot noticeably impact customers. Chaos experiments aim to discover blind spots (e.g. monitoring or autoscaling techniques) and to improve the communications between teams during critical incidents. This approach helps increase resiliency and the team's confidence in complex systems, particularly production.
