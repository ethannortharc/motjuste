---
id: mj-3v8h6rtd
slug: atam
name:
  zh: ATAM（架构权衡分析方法）
  en: ATAM
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 围绕质量属性评审架构、找出风险与权衡点的方法
  en: A structured review of a software architecture against its quality goals, meant to surface risks and design tradeoffs.
checklist:
  - id: p1
    zh: 效用树:把质量目标分层分解为具体、有优先级的质量属性场景
    en: 'Utility Tree: breaks the quality goals of a system down into concrete, prioritized quality attribute scenarios'
  - id: p2
    zh: 质量属性场景:可测试的具体质量需求，含刺激、来源、环境、制品、响应和响应度量
    en: 'Quality Attribute Scenarios: Testable, concrete expressions of quality requirements consisting of stimulus, source, environment, artifact, response, and response measure'
  - id: p3
    zh: 架构方法:为达成质量属性采用的设计决策和模式，如缓存、复制、分层
    en: 'Architectural Approaches: Design decisions and patterns (e.g., caching, replication, layering) used to achieve quality attributes'
  - id: p4
    zh: 敏感点:显著影响某一项质量属性的架构决策
    en: 'Sensitivity Points: Architectural decisions that significantly affect one specific quality attribute'
  - id: p5
    zh: 权衡点:对两项或多项质量属性产生冲突影响的架构决策，是 ATAM 的核心
    en: 'Tradeoff Points: Architectural decisions that affect two or more quality attributes in conflicting ways — the core insight of ATAM'
  - id: p6
    zh: 风险与非风险:可能(风险)或明确不会(非风险)导致未来问题的架构决策
    en: 'Risks and Non-risks: Identified architectural decisions that may (risks) or demonstrably will not (non-risks) lead to future problems'
  - id: p7
    zh: 九步流程:介绍 ATAM、业务驱动、架构，识别架构方法，生成效用树等
    en: 'Nine-step process: present the method, the business drivers and the architecture, find the architectural approaches, build the utility tree, analyse, brainstorm scenarios, analyse those, present the results'
confusables:
  - term: quality-attribute-scenario
    boundary:
      zh: 质量属性场景只是描述单条质量需求的场景格式，是 ATAM 的一个组成部分
      en: Quality Attribute Scenario is just the format for one quality requirement, a component used within ATAM
    src: ai-draft-claude-sonnet-5-5
  - term: iso-25010
    boundary:
      zh: ISO/IEC 25010 是软件质量模型标准，不是评审方法
      en: ISO/IEC 25010 is a software quality model standard, not an evaluation method
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Architecture Tradeoff Analysis Method
    lang: en
    src: semantic-anchors
  - text: Architecture Evaluation
    lang: en
    src: semantic-anchors
  - text: ATAM Review
    lang: en
    src: semantic-anchors
  - text: 架构评审方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构权衡评估
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 质量属性评审
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构取舍分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: architecture tradeoff review
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: architecture evaluation against quality goals
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Evaluate the architecture with ATAM: build a utility tree of prioritized quality attribute scenarios, identify architectural approaches, and call out sensitivity points, tradeoff points, risks and non-risks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 ATAM（架构权衡分析方法）评估架构：建立带优先级质量属性场景的效用树，识别架构方法，并指出敏感点、权衡点、风险与非风险。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - arc42
    - adr-according-to-nygard
    - quality-attribute-scenario
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:atam
---

### Core concepts

- **Utility Tree:** Hierarchical decomposition of system quality goals into concrete, prioritized quality attribute scenarios (e.g., Performance → Response Time → "Search results returned in < 1s under peak load")
- **Quality Attribute Scenarios:** Testable, concrete expressions of quality requirements consisting of stimulus, source, environment, artifact, response, and response measure
- **Architectural Approaches:** Design decisions and patterns (e.g., caching, replication, layering) used to achieve quality attributes
- **Sensitivity Points:** Architectural decisions that significantly affect one specific quality attribute
- **Tradeoff Points:** Architectural decisions that affect two or more quality attributes in conflicting ways — the core insight of ATAM
- **Risks and Non-risks:** Identified architectural decisions that may (risks) or demonstrably will not (non-risks) lead to future problems
- **Nine-step process:** Presentation of ATAM → presentation of business drivers → presentation of architecture → identification of architectural approaches → generation of utility tree → analysis of architectural approaches → brainstorming scenarios → analysis of scenarios → presentation of results

### When to use

- Evaluating a software architecture before major investment in implementation
- When multiple stakeholders have conflicting quality requirements (e.g., performance vs. security)
- During architecture reviews of safety-critical or high-availability systems
- When making buy-vs.-build decisions or selecting between competing architectural styles

### Key proponents

Rick Kazman, Mark Klein, Paul Clements (SEI / Carnegie Mellon University)

Keywords: architecture evaluation, quality attributes, tradeoffs, utility tree, SEI, risk analysis
