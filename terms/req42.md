---
id: mj-p9ja761v
slug: req42
name:
  zh: req42（需求框架）
  en: req42 Requirements Framework
type: methodology
domains:
  - product/requirements
definition:
  zh: 十二个板块的轻量敏捷需求模板，对应 arc42 的结构
  en: req42 is a lightweight template of twelve sections for capturing agile requirements, mirroring arc42's structure, with a focus on quality requirements.
checklist:
  - id: p1
    zh: 十二个“抽屉”：轻量的十二节模板，刻意对应 arc42 的结构，用于记录敏捷需求，避免滑向重量级规格说明
    en: 'Twelve "drawers": a light template of twelve sections, modelled on arc42, for agile requirements without a heavyweight specification'
  - id: p2
    zh: 01 业务目标：产品为何存在，成功是什么样
    en: '01 Business Goals: Why the product exists and what success looks like'
  - id: p3
    zh: 02 干系人：谁与系统有利害关系，他们期望什么
    en: '02 Stakeholders: Who has an interest in the system and what they expect'
  - id: p4
    zh: 03 范围：哪些在内、哪些在外，即系统边界
    en: '03 Scope: What is in and out — the system boundary'
  - id: p5
    zh: 04 产品待办列表：功能、用户故事和产品想法
    en: '04 Product Backlog: Features, user stories, and product ideas'
  - id: p6
    zh: 05 辅助模型：说明需求的图和模型（上下文、数据、流程）
    en: '05 Supporting Models: Diagrams and models that clarify the requirements (context, data, processes)'
  - id: p7
    zh: 06 质量需求：质量目标与场景，这是 req42 区别于单纯待办管理的重点
    en: '06 Quality Requirements: Quality goals and scenarios — the focus that sets req42 apart from pure backlog management'
  - id: p8
    zh: 07 约束：限制设计与实现决策的条件
    en: '07 Constraints: Conditions that limit design and implementation decisions'
confusables:
  - term: arc42
    boundary:
      zh: arc42 是记录软件架构的模板，而 req42 记录的是需求
      en: arc42 is a template for documenting software architecture, whereas req42 captures requirements
    src: ai-draft-claude-sonnet-5-5
  - term: prd
    boundary:
      zh: PRD 是单份产品需求文档，req42 是按十二个板块组织且强调质量需求的框架
      en: A PRD is a single product requirements document; req42 is a twelve-section framework that emphasizes quality requirements
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Framework for Pragmatic, Agile Requirements
    lang: en
    src: semantic-anchors
  - text: arc42 的需求版
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 十二个抽屉的需求模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 敏捷需求文档模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 需求版 arc42
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: requirements companion to arc42
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: twelve-section requirements template
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the requirements using the req42 framework: twelve lightweight sections mirroring arc42, such as Business Goals, Stakeholders, Scope, Product Backlog, Quality Requirements and Constraints. Fill only the sections the project needs.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 req42 框架组织需求：十二个对应 arc42 的轻量板块，如业务目标、干系人、范围、产品待办、质量需求和约束。只填写项目实际需要的部分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - arc42
    - ears-requirements
    - cockburn-use-cases
    - docs-as-code
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:req42
---

### Core concepts

- **Twelve "drawers":** A lightweight template of twelve sections, deliberately mirroring arc42's structure, for capturing agile requirements without drifting into heavyweight specification. Fill only the drawers a project actually needs.
- **01 Business Goals:** Why the product exists and what success looks like
- **02 Stakeholders:** Who has an interest in the system and what they expect
- **03 Scope:** What is in and out — the system boundary
- **04 Product Backlog:** Features, user stories, and product ideas
- **05 Supporting Models:** Diagrams and models that clarify the requirements (context, data, processes)
- **06 Quality Requirements:** Quality goals and scenarios — the focus that sets req42 apart from pure backlog management
- **07 Constraints:** Conditions that limit design and implementation decisions
- **08 Domain Terminology:** Shared vocabulary; a glossary
- **09 Assets:** Existing things to reuse or protect
- **10 Teams:** Who builds the product
- **11 Roadmap:** Planned sequence of delivery over time
- **12 Risks / Assumptions:** Open risks and the assumptions the plan rests on
- **Pairs with arc42:** req42 documents the requirements (the "what" and "why"); arc42 documents the architecture (the "how"). The two share authorship, structure, and tooling, so they combine seamlessly.
- **Docs-as-code:** Distributed as an AsciiDoc template built with the arc42 generator; version-controllable, diffable, and toolchain-friendly. Licensed CC BY-SA 4.0 (free and open source).

### When to use

- Documenting requirements in an agile context without abandoning structure
- Giving a product backlog a frame for quality requirements, constraints, and risks — not just user stories
- Pairing a requirements document with an arc42 architecture document so both share structure and tooling
- Lightweight, docs-as-code requirements that live next to the code in version control

### Key proponents

Dr. Peter Hruschka and Markus Meuten (https://req42.de). Hruschka is a principal of the Atlantic Systems Guild, IREB founding member, and co-creator of arc42; req42 also draws on the Volere requirements tradition.

Keywords: requirements, framework, agile, docs-as-code, arc42
