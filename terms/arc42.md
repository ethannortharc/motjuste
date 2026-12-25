---
id: mj-05bsykk9
slug: arc42
name:
  zh: arc42（架构文档模板）
  en: arc42 Architecture Documentation
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 含十二个固定章节的软件架构文档模板
  en: arc42 is a template for documenting software architecture, created by Gernot Starke and Peter Hruschka.
checklist:
  - id: p1
    zh: 12 个标准化章节：从引言到术语表
    en: '12 standardized sections: From introduction to glossary'
  - id: p2
    zh: 第 1 节：引言与目标
    en: 'Section 1: Introduction and Goals'
  - id: p3
    zh: 第 2 节：约束
    en: 'Section 2: Constraints'
  - id: p4
    zh: 第 3 节：上下文与范围
    en: 'Section 3: Context and Scope'
  - id: p5
    zh: 第 4 节：解决方案策略
    en: 'Section 4: Solution Strategy'
  - id: p6
    zh: 第 5 节：构建块视图
    en: 'Section 5: Building Block View'
  - id: p7
    zh: 第 6 节：运行时视图
    en: 'Section 6: Runtime View'
  - id: p8
    zh: 第 7 节：部署视图
    en: 'Section 7: Deployment View'
confusables:
  - term: c4-diagrams
    boundary:
      zh: C4 是分层绘制架构图的方法，arc42 是完整文档的章节结构
      en: C4 is a method for drawing layered architecture diagrams; arc42 is a section structure for full documentation.
    src: ai-draft-claude-sonnet-5-5
  - term: adr-according-to-nygard
    boundary:
      zh: ADR 只记录单个架构决策，arc42 的第 9 节才汇集这些决策
      en: An ADR records a single architecture decision; arc42 collects decisions in its Section 9.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: arc42 Architecture Documentation Template
    lang: en
    src: semantic-anchors
  - text: 十二章架构文档模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构文档十二节
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构说明书模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 12-section architecture documentation template
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: software architecture doc template
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Document the architecture using the arc42 template: twelve standard sections from Introduction and Goals through Building Block, Runtime and Deployment Views to Decisions, Quality, Risks and Glossary. Document only what is necessary.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 arc42 模板（arc42）编写架构文档：十二个标准章节，从引言与目标，到构建块、运行时、部署视图，再到决策、质量、风险和术语表。只记录必要内容。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - c4-diagrams
    - adr-according-to-nygard
    - quality-attribute-scenario
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:arc42
---

arc42 is a template for documenting software architecture, created by Gernot Starke and Peter Hruschka. It organises an architecture into twelve standardised sections — from goals, constraints, and context through building blocks, runtime, and deployment to decisions, quality, and risks — so teams document consistently and completely.

### Core concepts

- **12 standardized sections:** From introduction to glossary
- **Section 1:** Introduction and Goals
- **Section 2:** Constraints
- **Section 3:** Context and Scope
- **Section 4:** Solution Strategy
- **Section 5:** Building Block View
- **Section 6:** Runtime View
- **Section 7:** Deployment View
- **Section 8:** Crosscutting Concepts
- **Section 9:** Architecture Decisions (ADRs)
- **Section 10:** Quality Requirements
- **Section 11:** Risks and Technical Debt
- **Section 12:** Glossary
- **Pragmatic documentation:** Document only what's necessary
- **Multiple formats:** AsciiDoc, Markdown, Confluence, etc.

### When to use

- Medium to large software projects
- When stakeholder communication is critical
- Long-lived systems requiring maintainability

### Criticism and later changes

- The current release is template version 9.0 (July 2025); the 12-section structure has been stable for many years — v9's main change splits Section 10 into a quality-requirements overview (10.1) and detailed scenarios (10.2)
- What evolves is the material around the skeleton: help texts, translations, the tips-and-examples site docs.arc42.org, and the arc42 quality model (Q42) — texts written for v7 or v8 have the sections right but lack the split of Section 10 and Q42

### Key proponents

Gernot Starke, Peter Hruschka

Keywords: arc42, architecture documentation, software architecture, documentation template, Starke, Hruschka
