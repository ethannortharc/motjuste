---
id: mj-5pctv8kq
slug: madr
name:
  zh: MADR（Markdown 架构决策记录）
  en: MADR
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 用 Markdown 模板记录架构决策及备选方案的格式
  en: A lightweight text template for documenting significant design choices, recording the options considered and their trade-offs.
checklist:
  - id: p1
    zh: 是用于架构决策记录的 Markdown 模板，而非自由格式笔记或 wiki 页面
    en: A Markdown template for architectural decision records, not a free-form note or a wiki page.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 含固定章节：标题、背景与问题陈述、决策驱动因素、备选方案、决策结果
    en: 'Has fixed sections: title, context and problem statement, decision drivers, considered options, and decision outcome.'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 明确列出所有备选方案，而不只记录选中的那个(区别于极简 ADR)
    en: Lists the considered options explicitly, rather than recording only the chosen one (unlike a minimal ADR).
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 记录每个方案的优缺点及选择该结果的理由
    en: Records pros and cons of each option, and the reason the outcome was chosen.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 每份记录只对应一项决策，以文件形式与代码同库存放，变更时以新记录取代而非改写
    en: Each record covers one decision, is stored as a file alongside the code, and is superseded by a new record rather than rewritten.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adr-according-to-nygard
    boundary:
      zh: Nygard 式 ADR 更简短，不强制列出备选方案和优缺点
      en: Nygard-style ADRs are shorter and don't require explicit alternatives and pros/cons.
    src: ai-draft-claude-sonnet-5-5
  - term: arc42
    boundary:
      zh: arc42 是完整的架构文档模板，决策记录只是其中一节
      en: arc42 is a full architecture documentation template; decision records are just one section.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Markdown Architectural Decision Records
    lang: en
    src: semantic-anchors
  - text: 架构决策记录模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Markdown 版 ADR
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带备选方案的 ADR
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 决策记录模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Markdown ADR template
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: architecture decision record template
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write this decision as a MADR (Markdown Architectural Decision Record): use the structured template with standard sections, list the alternatives with pros and cons, and keep it in version control with the code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 MADR（Markdown 架构决策记录）写这个决策：使用带标准章节的结构化模板，列出各备选方案及优缺点，并与代码一起纳入版本控制。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adr-according-to-nygard
    - arc42
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:madr
---

### Core concepts

- **Structured template:** Well-defined format with specific sections
- **Fields in version 4:** Status, date, decision-makers, consulted and informed at the head; then context and problem, decision drivers, considered options, the outcome with its consequences and its confirmation, pros and cons of the options. Many of them are optional
- **Markdown format:** Uses standard Markdown for wide compatibility
- **Clear structure:** More detailed than basic ADRs, includes explicit alternatives
- **Trade-off documentation:** Explicitly captures pros/cons of each option
- **Version control:** Stored with code, immutable like other ADRs
- **Lightweight yet comprehensive:** Balances completeness with maintainability

### When to use

- When you need more structure than basic ADRs
- Projects requiring explicit documentation of alternatives
- Teams that need to justify decisions with detailed trade-offs
- Organizations using Markdown-based documentation workflows
- When LLM assistance is needed to generate consistent decision records
- Complementing arc42 Section 9 (Architecture Decisions)

### Criticism and later changes

- The current release is MADR 4.0.0 (September 2024). The name changed twice along the way: MADR 3.x (2022) renamed "Markdown *Architectural* Decision Records" to "Markdown *Any* Decision Records"; 4.0 renamed it back, while keeping the template usable for any decision
- The 2.x format (2018–2022) looks different: status, deciders and date as bullets in the text, and positive and negative consequences in two sections. Since 3.x these facts stand in the YAML front matter and the consequences are one section; version 4 also has a "Confirmation" element
- When the exact format matters, point the AI at the current template or paste it into the prompt — the name brings back the idea, but not the current set of fields

### Key proponents

Oliver Kopp, Olaf Zimmermann (and MADR community)

Keywords: MADR, markdown ADR, architecture decision record, decision documentation
