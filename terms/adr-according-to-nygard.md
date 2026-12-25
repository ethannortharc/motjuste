---
id: mj-gjamd8km
slug: adr-according-to-nygard
name:
  zh: Nygard 式 ADR（架构决策记录）
  en: ADR according to Nygard
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 用简短文档记录架构决策，只作废不删除
  en: Nygard-style ADRs are short, version-controlled records of individual architecture decisions that are never deleted, only superseded.
checklist:
  - id: p1
    zh: 每条记录只针对一项架构决策，而不是整份设计文档
    en: Each record covers one single architecture decision, not a whole design document
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 篇幅简短、结构固定：标题、状态、背景、决定、后果
    en: 'Short fixed sections: title, status, context, decision, consequences'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 背景部分说明决策的动因与约束，而不只是写选了什么
    en: Context explains the forces and why the decision was needed, not only what was chosen
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 记录从不删除或改写；决策变更时标为“已被取代”并链接到新记录
    en: Records are never deleted or rewritten; a changed decision is marked superseded and linked to its replacement
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 以纯文本(如 Markdown)与代码一同存放在仓库中，按顺序编号
    en: Stored as plain text (e.g. Markdown) in the code repository, numbered sequentially
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: madr
    boundary:
      zh: MADR 是另一种更结构化的 ADR 模板，带有备选方案和利弊等章节
      en: MADR is a different, more structured ADR template with sections for options and pros and cons.
    src: ai-draft-claude-sonnet-5-5
  - term: arc42
    boundary:
      zh: arc42 是完整的架构文档模板，而不是单条决策记录
      en: arc42 is a full architecture documentation template, not individual decision records.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Architecture Decision Records according to Michael Nygard
    lang: en
    src: semantic-anchors
  - text: 架构决策记录
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 决策日志文档
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 记录为什么这么设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Nygard 决策记录
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: architecture decision record
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: decision log in repo
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write ADRs in Nygard''s style: short, focused records stored in version control with the code, never deleted, only superseded by later records.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 Nygard 风格编写 ADR（架构决策记录）：简短聚焦，与代码一起放入版本控制，永不删除，只由后续记录取代。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - madr
    - arc42
    - c4-diagrams
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:adr-according-to-nygard
---

### Core concepts

- **Lightweight documentation:** Short, focused records
- **Standard structure:** Title, status, context, decision and consequences
- **Immutability:** ADRs are never deleted, only superseded
- **Version control:** ADRs stored with code
- **Decision archaeology:** Understanding why past decisions were made
- **Evolutionary architecture:** Supporting architecture that changes over time
- **Key Proponent:** Michael Nygard

### When to use

- All software projects (low overhead, high value)
- Distributed teams needing shared understanding
- When onboarding new team members
- Complex systems with evolving architecture

Keywords: ADR, architecture decision record, Nygard, decision documentation, architecture decisions
