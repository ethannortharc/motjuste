---
id: mj-0fyk6fbx
slug: invest
name:
  zh: INVEST（用户故事质量准则）
  en: INVEST
type: methodology
domains:
  - product/requirements
definition:
  zh: 检查用户故事是否合格的六条首字母准则
  en: A checklist of criteria for judging whether a user story is well formed and ready to be worked on.
checklist:
  - id: p1
    zh: 六项标准：独立、可协商、有价值、可估算、小、可测试
    en: 'Six criteria: Independent, Negotiable, Valuable, Estimable, Small, Testable'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用于评判用户故事是否合格
    en: Applies to user stories, judging whether a story is well formed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 首字母缩写是故事质量检查表，而非优先级或目标设定方法
    en: Acronym is a checklist for story quality, not a prioritization or goal-setting scheme
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可协商指故事不是固定合同，细节可讨论
    en: Negotiable means story is not a fixed contract; details are open to discussion
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 出自 Bill Wake
    en: Attributed to Bill Wake
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: connextra-user-story
    boundary:
      zh: Connextra 是“作为…我想…以便…”的故事书写模板，INVEST 是评判故事好坏的准则
      en: Connextra is a sentence template for writing a story; INVEST is a set of criteria for judging it
    src: ai-draft-claude-sonnet-5-5
  - term: moscow
    boundary:
      zh: MoSCoW 按必须/应该/可以/不会给需求排优先级，不评判故事本身质量
      en: MoSCoW ranks requirements by priority; it does not judge story quality
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: INVEST Criteria for User Stories
    lang: en
    src: semantic-anchors
  - text: INVEST Checklist
    lang: en
    src: semantic-anchors
  - text: INVEST Mnemonic
    lang: en
    src: semantic-anchors
  - text: 用户故事检查清单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 好故事六条标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故事质量自查表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: INVEST原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: user story quality checklist
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: good user story criteria
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write each user story to satisfy INVEST: Independent, Negotiable, Valuable, Estimable, Small enough for one sprint, and Testable with concrete acceptance criteria.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按 INVEST 准则撰写每个用户故事：独立、可协商、有价值、可估算、小到一个迭代内完成，并带有具体的可测试验收标准。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - user-story-mapping
    - moscow
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:invest
---

### Core concepts

- **Independent:** Stories should be self-contained and deliverable in any order; avoid dependencies between stories that force a fixed implementation sequence
- **Negotiable:** Stories are not contracts; the details are open to discussion between team and stakeholders until they enter a sprint
- **Valuable:** Every story must deliver clear value to the user or business; stories that only serve technical needs should be wrapped in user-visible value
- **Estimable:** The team must be able to estimate the story's size; if they cannot, the story is too large, too vague, or requires a spike
- **Small:** Stories should be small enough to complete within a single sprint; large epics must be broken down before entering a sprint
- **Testable:** Stories require concrete acceptance criteria so developers and testers can verify completion; untestable stories hide ambiguity
- **Key Proponent:** Bill Wake ("INVEST in Good Stories, and SMART Tasks", 2003)

### When to use

- Reviewing user stories before sprint planning to assess readiness
- Splitting epics into smaller, deliverable stories
- Coaching teams on what constitutes a well-formed user story
- During backlog refinement to identify stories that need more work
- As a Definition of Ready checklist for story acceptance into a sprint

Keywords: user-stories, agile, scrum, acceptance-criteria, story-quality
