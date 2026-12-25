---
id: mj-42pb20vy
slug: ears-requirements
name:
  zh: EARS（简易需求语法）
  en: EARS-Requirements
type: methodology
domains:
  - product/requirements
definition:
  zh: 用固定句式模板书写清晰可测试需求的方法
  en: A requirements-writing approach using a small set of fixed sentence templates to make requirements clear, consistent and testable.
checklist:
  - id: p1
    zh: 每条需求使用固定模板，含系统名称和“shall”响应
    en: Each requirement uses a fixed template with a system name and "shall" response
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 事件驱动用 WHEN,状态驱动用 WHILE,可选特性用 WHERE,异常行为用 IF…THEN
    en: Event-driven uses WHEN, state-driven uses WHILE, optional feature uses WHERE, unwanted behavior uses IF…THEN
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 普适需求不带关键词，始终成立
    en: Ubiquitous requirements have no keyword and always hold
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子句顺序固定：先前提/触发条件，再系统，后响应
    en: 'Clauses appear in a set order: precondition/trigger first, then system, then response'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 一条需求只陈述一个可测试的响应，避免含糊措辞
    en: One requirement states one testable response, avoiding vague wording
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cockburn-use-cases
    boundary:
      zh: Cockburn 用例用完整模板描述目标与场景流程，EARS 是单句需求语法
      en: Cockburn use cases describe goals and scenario flows in a full template; EARS is single-sentence requirement syntax.
    src: ai-draft-claude-sonnet-5-5
  - term: invest
    boundary:
      zh: INVEST 是用户故事质量准则，不规定句子结构
      en: INVEST is a quality checklist for user stories and does not prescribe sentence structure.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Easy Approach to Requirements Syntax
    lang: en
    src: semantic-anchors
  - text: 需求句式模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: WHEN SHALL 写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简易需求语法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: shall 句式需求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: WHEN-THEN requirement templates
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: requirements sentence syntax
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: shall statement format
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write requirements in EARS form: use templates such as "The <system> shall…", "WHEN <trigger> the <system> shall…", "IF <condition>, THEN…", "WHILE <state>…" and "WHERE <feature>…", each one verifiable.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 EARS（简易需求语法）书写需求：采用「The <系统> shall…」「WHEN <触发>…」「IF <条件>, THEN…」「WHILE <状态>…」「WHERE <特性>…」等模板，且每条都可验证。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - cockburn-use-cases
    - invest
    - req42
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:ears-requirements
---

### Core concepts

- **Ubiquitous requirements:** `The <system> shall <response>`
- **Event-driven requirements:** `WHEN <trigger> the <system> shall <response>`
- **Unwanted behavior:** `IF <condition>, THEN the <system> shall <response>`
- **State-driven requirements:** `WHILE <state>, the <system> shall <response>`
- **Optional features:** `WHERE <feature is included>, the <system> shall <response>`
- **Structured syntax:** Consistent templates for clarity
- **Testability:** Requirements written to be verifiable
- **Key Proponent:** Alistair Mavin (Rolls-Royce)

### When to use

- Safety-critical systems
- Regulated industries (aerospace, automotive, medical)
- When requirements traceability is essential
- Large, distributed teams

Keywords: EARS, requirements syntax, requirements engineering, Mavin, easy approach to requirements syntax
