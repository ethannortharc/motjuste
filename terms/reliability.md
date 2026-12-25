---
id: mj-qre5j6vp
slug: reliability
name:
  zh: 可靠性
  en: Reliability
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 组件出故障或基础设施变动时系统仍能持续运行的能力
  en: How well a system continues to operate correctly despite faults in its components or changes beneath it.
checklist:
  - id: p1
    zh: 单个组件故障时系统仍能工作
    en: The system keeps working when individual components fail
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 基础设施变化时系统仍能工作
    en: The system keeps working as infrastructure changes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 无需运维人员手动干预即可保持运行
    en: No manual operator intervention is needed to keep it running
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 是为内生可靠而设计的分布式系统
    en: It is a distributed system built to be inherently reliable
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: scalability
    boundary:
      zh: 可伸缩性指系统能否随负载增长，而不是出故障时的表现
      en: Scalability is about how well a system grows with load, not how it behaves under failure
    src: ai-draft-claude-sonnet-5-5
  - term: site-reliability-engineering
    boundary:
      zh: SRE 是结合运维与软件工程来保障可靠性的一门学科，而非可靠性这一属性本身
      en: SRE is a discipline combining operations and software engineering to achieve reliability, not the property itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 系统不容易挂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障后还能继续跑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 稳定性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高可用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: system keeps working when parts fail
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fault tolerance
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: stable under failure
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design for reliability: the distributed system must keep working when individual components fail or infrastructure changes, without manual operator intervention.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按可靠性（Reliability）设计：分布式系统在单个组件故障或基础设施变化时必须持续运行，无需运维人员手动干预。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:reliability
---

From a cloud native perspective, reliability refers to how well a system responds to failures. If we have a distributed system that keeps working as infrastructure changes and individual components fail, it is reliable. On the other hand, if it fails easily and operators need to intervene manually to keep it running, it is unreliable. The goal of cloud native applications is to build inherently reliable systems.
