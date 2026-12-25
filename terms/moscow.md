---
id: mj-q8hk6cnm
slug: moscow
name:
  zh: MoSCoW（需求优先级法）
  en: MoSCoW
type: methodology
domains:
  - product/requirements
definition:
  zh: 把需求分为必须、应该、可以、这次不做四档的排序法
  en: A prioritization method that sorts requirements into Must have, Should have, Could have and Won't have for a fixed timebox.
checklist:
  - id: p1
    zh: 恰好使用四个类别：Must、Should、Could、Won't have
    en: 'Uses exactly four named categories: Must, Should, Could, Won''t have.'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: Must 指缺少该项交付即告失败(不可用、不安全或违法),而不只是优先级高
    en: Must means that without the item the delivery fails (unusable, unsafe or illegal). It is not merely high priority.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: Should 与 Could 有程度之分：Should 缺失令人痛苦；时间不足时 Could 最先被舍弃
    en: 'Should and Could differ in degree: Should is painful to omit; Could is dropped first when time runs short.'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: Won't have 是明确的“本次不做”清单，并非永久否决
    en: Won't have is an explicit "not this time" list, not a permanent rejection.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 优先级只在固定时间盒内有效，日期固定而范围可调整
    en: Priorities apply within a fixed timebox, so scope flexes while the date stays fixed.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: kano-model
    boundary:
      zh: Kano 模型按用户满意度反应对功能分类，而非按交付必要性排序
      en: The Kano Model classifies features by how they affect user satisfaction, not by delivery necessity within a timebox.
    src: ai-draft-claude-sonnet-5-5
  - term: user-story-mapping
    boundary:
      zh: 用户故事地图按用户旅程排布故事，不是四档优先级分类
      en: User Story Mapping lays out stories along the user journey rather than sorting them into four priority buckets.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: MoSCoW Prioritization Method
    lang: en
    src: semantic-anchors
  - text: MoSCoW Analysis
    lang: en
    src: semantic-anchors
  - text: MoSCoW Method
    lang: en
    src: semantic-anchors
  - text: 必须应该可以不做四象限
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 需求四档排序
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: MoSCoW 优先级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 必做选做排序法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: must should could won't
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: requirements priority buckets
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: must-have should-have list
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Prioritize the requirements using MoSCoW: label each as Must have, Should have, Could have or Won''t have (this time), relative to a fixed timebox. Explicitly list the Won''t-haves to control scope.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 MoSCoW 给需求排优先级（MoSCoW）：在固定时间盒内把每项标为必须有、应该有、可以有或这次不做，并明确列出“这次不做”的项以控制范围。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - user-story-mapping
    - impact-mapping
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:moscow
---

### Core concepts

- **Must have:** Non-negotiable requirements essential for the current delivery; without them the solution is unusable or unsafe
- **Should have:** Important requirements that are not vital; painful to leave out but the solution is still viable without them
- **Could have:** Desirable but not necessary requirements; included only if time and resources permit
- **Won't have (this time):** Requirements explicitly agreed to be out of scope for the current iteration; may be reconsidered in future
- **Timeboxed context:** Prioritization is always relative to a fixed timebox, not permanent
- **Stakeholder alignment:** Prioritization is a collaborative activity that builds shared understanding
- **Scope control:** Explicit "Won't have" category reduces scope creep by surfacing deferred items
- **Key Proponent:** Dai Clegg (Dynamic Systems Development Method / DSDM, 1994)

### When to use

- Sprint and release planning in agile teams
- Scoping a Minimum Viable Product (MVP)
- Negotiating scope with stakeholders under time or budget constraints
- Prioritizing a backlog when resources are limited
- Aligning cross-functional teams on delivery expectations

Keywords: prioritization, requirements, agile, dsdm
