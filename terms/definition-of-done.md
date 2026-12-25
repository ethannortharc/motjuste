---
id: mj-en7zhgae
slug: definition-of-done
name:
  zh: 完成定义（DoD）
  en: Definition of Done
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 团队共同认可的、一项工作算完成必须满足的检查清单
  en: A team-wide checklist of quality criteria that every increment must meet before it can be called done.
checklist:
  - id: p1
    zh: 共同约定：团队统一的正式质量清单，每个增量宣布“完成”前都必须满足
    en: 'Shared agreement: A formal, team-wide checklist of quality criteria that every increment must satisfy before it is declared "done"'
  - id: p2
    zh: 增量质量关卡：具体可验证的条件，如代码已评审、测试通过、文档已更新、无已知缺陷
    en: 'Increment quality gates: Concrete, verifiable conditions — e.g., code reviewed, tests passing, documentation updated, no known defects'
  - id: p3
    zh: 透明：让所有相关方清楚无歧义地知道“完成”的含义，避免隐藏的技术债
    en: 'Transparency: Makes the meaning of "done" visible and unambiguous to all stakeholders, preventing hidden technical debt'
  - id: p4
    zh: 迭代级与产品级 DoD：团队可分别为迭代增量和可发布的产品增量维护不同清单
    en: 'Sprint-level vs. product-level DoD: Teams may maintain separate DoD lists for Sprint increments and for releasable product increments'
  - id: p5
    zh: 持续完善：DoD 随团队成熟而演进，逐步加入更严格的关卡
    en: 'Continuous refinement: The DoD evolves as the team matures; stricter gates are added over time'
  - id: p6
    zh: 未完成工作：不满足 DoD 的工作不算完成，退回产品待办列表
    en: 'Undone work: Work that does not meet the DoD is not counted as complete; it returns to the Product Backlog'
  - id: p7
    zh: 共同责任：整个 Scrum 团队（开发者、产品负责人、Scrum Master）共同拥有并遵守 DoD
    en: 'Shared responsibility: The entire Scrum team (Developers, Product Owner, Scrum Master) owns and respects the DoD'
aliases:
  - text: DoD
    lang: en
    src: semantic-anchors
  - text: Done Criteria
    lang: en
    src: semantic-anchors
  - text: Acceptance Criteria (team-level)
    lang: en
    src: semantic-anchors
  - text: 完成标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 做完的标准清单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 怎样算做完
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: checklist for when work is finished
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply a Definition of Done (DoD): list concrete, verifiable criteria such as code reviewed, tests passing, docs updated and no known defects. Work that misses any item is not done and returns to the backlog.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用完成定义（Definition of Done, DoD）：列出具体可验证的标准，如代码已评审、测试通过、文档已更新、无已知缺陷。未满足任一项的工作不算完成，退回待办列表。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - bdd-given-when-then
    - user-story-mapping
    - moscow
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:definition-of-done
---

### Core concepts

- **Shared agreement:** A formal, team-wide checklist of quality criteria that every increment must satisfy before it is declared "done"
- **Increment quality gates:** Concrete, verifiable conditions — e.g., code reviewed, tests passing, documentation updated, no known defects
- **Transparency:** Makes the meaning of "done" visible and unambiguous to all stakeholders, preventing hidden technical debt
- **Sprint-level vs. product-level DoD:** Teams may maintain separate DoD lists for Sprint increments and for releasable product increments
- **Continuous refinement:** The DoD evolves as the team matures; stricter gates are added over time
- **Undone work:** Work that does not meet the DoD is not counted as complete; it returns to the Product Backlog
- **Shared responsibility:** The entire Scrum team (Developers, Product Owner, Scrum Master) owns and respects the DoD

### When to use

- Establishing a consistent quality standard across a Scrum or agile team
- Onboarding new team members so they understand what "finished" means
- Reducing rework and late-cycle defects by agreeing on criteria upfront
- Aligning developers, QA, and product owners on release readiness

### Key proponents

Ken Schwaber & Jeff Sutherland ("The Scrum Guide", 2020); Mike Cohn ("Succeeding with Agile", 2009)

Keywords: dod, acceptance criteria, scrum, agile, quality gates, done, sprint, increment
