---
id: mj-mak7j7t2
slug: prd
name:
  zh: PRD（产品需求文档）
  en: PRD
type: methodology
domains:
  - product/requirements
definition:
  zh: 说明产品或功能要做什么、为谁做、做到什么程度的文档
  en: A Product Requirements Document defines the problem, goals, users, requirements and scope of a product or feature so teams can align before building.
checklist:
  - id: p1
    zh: 问题陈述：清楚说明要解决的问题和目标用户
    en: 'Problem statement: Clear articulation of the problem to be solved and the target users'
  - id: p2
    zh: 目标与成功指标：定义“完成”标准的可衡量结果（KPI、OKR）
    en: 'Goals and success metrics: Measurable outcomes that define what "done" looks like (KPIs, OKRs)'
  - id: p3
    zh: 用户画像与用例：谁会使用产品，以及他们想完成什么
    en: 'User personas and use cases: Who will use the product and what they are trying to accomplish'
  - id: p4
    zh: 功能需求：系统必须做什么，包括功能、行为和能力
    en: 'Functional requirements: What the system must do — features, behaviors, and capabilities'
  - id: p5
    zh: 非功能需求：质量属性，如性能、安全、可伸缩性、无障碍
    en: 'Non-functional requirements: Quality attributes — performance, security, scalability, accessibility'
  - id: p6
    zh: 范围与范围外：明确边界，防止范围蔓延并对齐相关方
    en: 'Scope and out-of-scope: Explicit boundaries to prevent scope creep and align stakeholders'
  - id: p7
    zh: 约束与假设：技术、业务、监管或时间方面的限制
    en: 'Constraints and assumptions: Technical, business, regulatory, or timeline constraints'
  - id: p8
    zh: 待决问题：需要跟踪的未决事项或依赖
    en: 'Open questions: Unresolved decisions or dependencies that must be tracked'
confusables:
  - term: user-story-mapping
    boundary:
      zh: 用户故事地图是按用户旅程排布故事的可视化方法，不是完整的需求文档
      en: User Story Mapping is a visual arrangement of stories along the user journey, not a full requirements document
    src: ai-draft-claude-sonnet-5-5
  - term: ears-requirements
    boundary:
      zh: EARS 是写单条需求句子的模板，PRD 是包含目标、范围等的整份文档
      en: EARS is a sentence template for individual requirements, whereas a PRD is a whole document with goals, scope and more
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Product Requirements Document
    lang: en
    src: semantic-anchors
  - text: Product Spec
    lang: en
    src: semantic-anchors
  - text: Feature Spec
    lang: en
    src: semantic-anchors
  - text: Requirements Specification
    lang: en
    src: semantic-anchors
  - text: 产品需求文档
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 需求文档
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 产品说明书
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 功能需求说明
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: product requirements doc
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Write a PRD (Product Requirements Document) covering the problem statement, goals and success metrics, personas and use cases, functional and non-functional requirements, scope and out-of-scope, constraints and assumptions, and open questions.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 撰写 PRD（产品需求文档）：包含问题陈述、目标与成功指标、用户画像与用例、功能与非功能需求、范围与范围外、约束与假设，以及待决问题。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - moscow
    - user-story-mapping
    - impact-mapping
    - ears-requirements
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:prd
---

### Core concepts

- **Problem statement:** Clear articulation of the problem to be solved and the target users
- **Goals and success metrics:** Measurable outcomes that define what "done" looks like (KPIs, OKRs)
- **User personas and use cases:** Who will use the product and what they are trying to accomplish
- **Functional requirements:** What the system must do — features, behaviors, and capabilities
- **Non-functional requirements:** Quality attributes — performance, security, scalability, accessibility
- **Scope and out-of-scope:** Explicit boundaries to prevent scope creep and align stakeholders
- **Constraints and assumptions:** Technical, business, regulatory, or timeline constraints
- **Open questions:** Unresolved decisions or dependencies that must be tracked

### When to use

- Before starting design or development of a new product or major feature
- When aligning cross-functional teams (engineering, design, marketing, legal)
- To provide a shared reference for scope negotiations and tradeoff decisions
- When stakeholder sign-off or compliance documentation is required
- As a living document updated throughout the product discovery process

### Key proponents

Marty Cagan ("Inspired"), Roman Pichler ("Strategize")

Keywords: product, requirements, specification, planning, stakeholders
