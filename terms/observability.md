---
id: mj-tevp1cem
slug: observability
name:
  zh: 可观测性
  en: Observability
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 从系统发出的信号里，能在多大程度上看清它内部的状态
  en: The degree to which a system's internal state can be understood from the signals it emits, enabling actionable insight.
checklist:
  - id: p1
    zh: 系统对外输出指标、日志、链路追踪等信号
    en: System emits external signals such as metrics, logs, and traces
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 同时涵盖底层信号和业务信号
    en: Covers both low-level signals (CPU, memory, disk) and business signals (response time, errors, TPS)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 能从外部输出推断系统内部状态
    en: Internal state can be understood from these outputs
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 由专门的可观测性工具采集
    en: Signals are collected by dedicated observability tools
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 数据可执行，能指导修复行动
    en: Data is actionable, enabling corrective action
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: reliability
    boundary:
      zh: 可靠性指系统应对故障的稳定程度，而不是看清系统状态的能力
      en: Reliability is how well a system responds to failure, not how well you can see its state
    src: ai-draft-claude-sonnet-5-5
  - term: microservices-distributed-tracing-pattern
    boundary:
      zh: 分布式追踪只是可观测性的一种手段，用于跨微服务关联请求
      en: Distributed tracing is one technique that serves observability, correlating requests across microservices
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 系统看得清
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 监控升级版
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 日志指标链路
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 运行状态可见
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: system monitoring signals
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: logs metrics traces
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design for observability: the system should emit metrics, logs, and traces covering both low-level and business signals, so operators can understand internal state from outputs and act on the insights.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按可观测性（Observability）设计：系统应输出指标、日志和链路追踪，涵盖底层与业务信号，使运维人员能从外部输出了解内部状态并采取行动。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:observability
---

Observability is a system property that defines the degree to which the system can generate actionable insights. It allows users to understand a system's state from these external outputs and take (corrective) action.

Computer systems are measured by observing low-level signals such as CPU time, memory, disk space, and higher-level and business signals, including API response times, errors, transactions per second, etc. These observable systems are observed (or monitored) through specialized tools, so-called observability tools. A list of these tools can be viewed in the Cloud Native Landscape's observability section.

Observable systems yield meaningful, actionable data to their operators, allowing them to achieve favorable outcomes (faster incident response, increased developer productivity) and less toil and downtime.

Consequently, how observable a system is will significantly impact its operating and development costs.
