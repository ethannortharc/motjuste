---
id: mj-ejs3jjzn
slug: scalability
name:
  zh: 可伸缩性
  en: Scalability
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 系统增加容量以应对更大负载的能力
  en: The ability of a system to handle growing load by increasing its capacity without a major redesign.
checklist:
  - id: p1
    zh: 无需重新设计就能增加或减少容量
    en: Capacity can be increased or reduced without redesigning the system
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 支持通过增加节点进行水平扩展
    en: Supports horizontal scaling by adding more nodes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 支持通过给节点加CPU或内存进行垂直扩展
    en: Supports vertical scaling by giving nodes more CPU or memory
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 上限可识别，如节点数、单节点承载量、控制平面容量
    en: Limits are identifiable, such as node count, per-node load and control plane capacity
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 负载增加时仍能满足用户需求
    en: Handles increased load while still meeting user needs
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: reliability
    boundary:
      zh: 可靠性关注系统在故障时能否继续正常工作，而非容量增长
      en: Reliability is about how a system responds to failure, not about growing capacity.
    src: ai-draft-claude-sonnet-5-5
  - term: auto-scaling
    boundary:
      zh: 可扩展性说的是系统能不能加大容量，自动伸缩是按负载自动去加减
      en: Scalability is whether a system can grow at all; auto-scaling is growing and shrinking by itself as demand changes
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 扩展性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 能扛更大流量
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 系统能不能扩容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 伸缩能力
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ability to handle more load
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: system growth capacity
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design for scalability: allow capacity to grow via horizontal scaling (adding nodes) and vertical scaling (more CPU/memory), and identify the limits such as node count and per-node load.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按可伸缩性（Scalability）设计：支持水平扩展（加节点）和垂直扩展（加CPU/内存），并指出节点数、单节点承载量等上限。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:scalability
---

Scalability refers to how well a system can grow. That is increasing the ability to do whatever the system is supposed to do. For example, a Kubernetes cluster scales by increasing or reducing the number of containerized apps, but that scalability depends on several factors. How many nodes does it have, how many containers can each node handle, and how many records and operations can the control plane support?

A scalable system makes it easy to add more capacity. We differentiate between two scaling approaches. On the one hand, there is horizontal scaling which adds more nodes to handle increased load. In contrast, in vertical scaling individual nodes are made more powerful to perform more transactions (e.g. by adding more memory or CPU to an individual machine). A scalable system is able to change easily and meet user needs.
