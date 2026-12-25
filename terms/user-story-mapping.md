---
id: mj-3xtj8e6z
slug: user-story-mapping
name:
  zh: 用户故事地图
  en: User Story Mapping
type: methodology
domains:
  - product/requirements
definition:
  zh: 按用户旅程横向排列、按优先级纵向排序的需求地图
  en: A collaborative technique by Jeff Patton that arranges user activities and tasks along the user journey, sliced vertically into releases.
checklist:
  - id: p1
    zh: 叙事流：用户活动横向排列
    en: 'Narrative flow: Horizontal arrangement of user activities'
  - id: p2
    zh: 用户活动：用户执行的高层任务
    en: 'User activities: High-level tasks users perform'
  - id: p3
    zh: 用户任务：活动中的具体步骤
    en: 'User tasks: Steps within activities'
  - id: p4
    zh: 行走骨架：先做最小的端到端功能
    en: 'Walking skeleton: Minimal end-to-end functionality first'
  - id: p5
    zh: 发布规划：按水平切片划分发布
    en: 'Release planning: Horizontal slices for releases'
  - id: p6
    zh: 按价值排序：纵向按重要性排列
    en: 'Prioritization by value: Vertical ordering by importance'
  - id: p7
    zh: 共同理解：协作绘制使团队达成一致
    en: 'Shared understanding: Collaborative mapping builds team alignment'
  - id: p8
    zh: 全局视图：看到完整旅程，而非仅是待办条目
    en: 'Big picture view: See the whole journey, not just backlog items'
confusables:
  - term: impact-mapping
    boundary:
      zh: 影响地图围绕目标、角色、影响和交付物展开，而非用户旅程
      en: Impact Mapping links goals, actors, impacts and deliverables rather than laying out a user journey.
    src: ai-draft-claude-sonnet-5-5
  - term: mvp
    boundary:
      zh: MVP 是用来验证假设的最小产品，而不是用于排列需求的地图
      en: MVP is the smallest product to test a hypothesis, not a map for arranging requirements.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: User Story Mapping according to Jeff Patton
    lang: en
    src: semantic-anchors
  - text: 故事地图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 需求便签墙
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按用户旅程排需求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Patton故事地图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: story map
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: backlog laid out by user journey
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use User Story Mapping (Jeff Patton): lay user activities and tasks horizontally in narrative order, order stories vertically by value, and slice horizontally into releases starting with a walking skeleton.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用用户故事地图（User Story Mapping，Jeff Patton）：将用户活动和任务按叙事顺序横向排列，故事按价值纵向排序，并以行走骨架为起点水平切片规划发布。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - impact-mapping
    - invest
    - mvp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:user-story-mapping
---

### Core concepts

- **Narrative flow:** Horizontal arrangement of user activities
- **User activities:** High-level tasks users perform
- **User tasks:** Steps within activities
- **Walking skeleton:** Minimal end-to-end functionality first
- **Release planning:** Horizontal slices for releases
- **Prioritization by value:** Vertical ordering by importance
- **Shared understanding:** Collaborative mapping builds team alignment
- **Big picture view:** See the whole journey, not just backlog items
- **Opportunity for conversation:** Stories as placeholders for discussion
- **Key Proponent:** Jeff Patton ("User Story Mapping", 2014)

### When to use

- Planning new products or major features
- When backlog feels overwhelming or fragmented
- Release planning for incremental delivery
- Onboarding team members to product vision

Keywords: user story mapping, Jeff Patton, backlog, product, user journey, stories
