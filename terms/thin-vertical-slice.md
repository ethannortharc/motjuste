---
id: mj-na5evabz
slug: thin-vertical-slice
name:
  zh: 薄垂直切片
  en: Thin Vertical Slice
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 一次只做一个小功能，贯穿所有技术层交付
  en: A delivery technique that builds one small feature end-to-end through every technical layer, keeping the system shippable after each increment.
checklist:
  - id: p1
    zh: 一个功能，贯穿所有层：每次增量在一项工作中端到端实现一个小功能，穿过UI、逻辑、持久化和集成各层
    en: 'One feature, all layers: Each increment implements a single small feature end-to-end through every technical layer (UI → logic → persistence → integration) in one piece of work.'
  - id: p2
    zh: 每片之后可发布：切片的目的是让系统在每次增量后都可交付
    en: 'Releasable after every slice: The goal of slicing is to keep the system shippable after each increment.'
  - id: p3
    zh: 纵向贯穿而非横向分层：横向切分（先做完数据库，再API，再UI）会推迟交付并掩盖集成问题
    en: 'Cross-cutting, not horizontal: Horizontal slicing ("finish the DB layer, then the API, then the UI") delays delivery and hides integration problems.'
  - id: p4
    zh: 小而完整：薄切片范围小，但纵深完整
    en: 'Small but complete: A thin slice is small in scope but complete in depth.'
  - id: p5
    zh: 避免集成意外：每片都触及所有层，集成问题会尽早频繁暴露，而不是项目末期的可怕合并
    en: 'Avoid integration surprises: Because every slice touches every layer, integration issues surface early and often, not as a terrifying end-of-project merge.'
  - id: p6
    zh: 每片有价值：每个切片应产生用户可观察到的变化
    en: 'Value per slice: Each slice should produce a user-observable change.'
  - id: p7
    zh: 区别于垂直切片架构：VSA是组织代码的结构模式，薄垂直切片是组织工作的交付技巧
    en: 'Distinct from Vertical Slice Architecture: VSA is a *structural pattern* for organizing code; thin vertical slicing is a *delivery technique* for organizing work.'
confusables:
  - term: vertical-slice-architecture
    boundary:
      zh: 垂直切片架构是按功能组织代码的结构模式，而非拆分工作的交付方式
      en: Vertical Slice Architecture is a structural pattern for organizing code, not a technique for slicing delivery work.
    src: ai-draft-claude-sonnet-5-5
  - term: walking-skeleton
    boundary:
      zh: 行走骨架是最小的端到端架构骨架，用来验证架构，不一定带来用户价值
      en: A Walking Skeleton is a minimal end-to-end architectural skeleton that validates the architecture, not necessarily a user-valued feature.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Vertical Slicing
    lang: en
    src: semantic-anchors
  - text: End-to-End Slice
    lang: en
    src: semantic-anchors
  - text: 纵向切片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 竖着切需求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 端到端小功能
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按功能纵向拆分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: end-to-end feature slice
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: slice work vertically instead of by layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Plan the work as thin vertical slices: each increment delivers one small feature end-to-end through UI, logic, persistence, and integration. Every slice must leave the system releasable and produce a user-observable change; do not build layer by layer.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按薄垂直切片（Thin Vertical Slice）规划工作：每次增量端到端实现一个小功能，贯穿UI、逻辑、持久化和集成。每片都要让系统可发布并带来用户可见的变化，不要按层逐个做完。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - walking-skeleton
    - tracer-bullet
    - vertical-slice-architecture
    - user-story-mapping
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:thin-vertical-slice
---

### Core concepts

- **One feature, all layers:** Each increment implements a single small feature end-to-end through every technical layer (UI → logic → persistence → integration) in one piece of work.
- **Releasable after every slice:** The goal of slicing is to keep the system shippable after each increment. "Done" means users can use it, not that one layer is finished.
- **Cross-cutting, not horizontal:** Horizontal slicing ("finish the DB layer, then the API, then the UI") delays delivery and hides integration problems. Vertical slicing inverts that.
- **Small but complete:** A thin slice is small in scope but complete in depth. Removing any layer breaks the feature; shortening any layer is fine.
- **Avoid integration surprises:** Because every slice touches every layer, integration issues surface early and often, not as a terrifying end-of-project merge.
- **Value per slice:** Each slice should produce a user-observable change. "Refactor the user service" is not a vertical slice; "user can change their email" is.
- **Distinct from Vertical Slice Architecture:** VSA is a *structural pattern* for organizing code; thin vertical slicing is a *delivery technique* for organizing work. They are complementary but independent — you can slice thinly with or without VSA.

### When to use

- Breaking down user stories or epics into deliverable increments
- Avoiding big-bang integrations at the end of a sprint or project
- When the team needs early, frequent user feedback on actual working software
- Reducing risk on long-running feature work by shipping usable subsets
- Any agile delivery context where "done" should mean "shipped"

### Key proponents

Alistair Cockburn ("Agile Software Development", 2001); Mike Cohn ("User Stories Applied", 2004)

Keywords: delivery, incremental, end-to-end, iteration, value-slicing
