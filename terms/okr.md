---
id: mj-ahj45bax
slug: okr
name:
  zh: OKR（目标与关键结果）
  en: OKR (Objectives and Key Results)
type: methodology
domains:
  - business/strategy
definition:
  zh: 用一个目标加几个可量化结果来管理目标的方法
  en: A goal-setting method pairing one qualitative Objective with typically three to five measurable Key Results, reviewed on a regular cycle.
checklist:
  - id: p1
    zh: 目标：一个定性、鼓舞人心、有时限的陈述，说明想达成什么，不是指标
    en: 'Objective: A single qualitative, inspirational, time-bound statement of *what* you want to achieve; memorable and direction-setting, not a metric'
  - id: p2
    zh: 关键结果：通常3-5个可量化的成果，证明目标达成，是结果而非任务清单
    en: 'Key Results: Typically 3-5 quantitative, measurable outcomes that prove the Objective is met; answer *how* you know you got there — outcomes, not a task list'
  - id: p3
    zh: 目标与关键结果：一个目标搭配其关键结果；目标是终点，关键结果是衡量进展的里程碑
    en: 'Objective + Key Results: One Objective is paired with its Key Results; "if the Objective is the destination, the Key Results are the milestones that measure progress toward it"'
  - id: p4
    zh: 季度节奏：通常按季度设定和复盘，嵌套在年度或战略OKR之下
    en: 'Quarterly cadence: OKRs are usually set and reviewed on a quarterly rhythm, nested under annual or strategic OKRs'
  - id: p5
    zh: 挑战性目标：登月式目标以得分约0.7为成功，总是1.0说明目标定低了
    en: 'Ambitious / stretch goals: Aspirational "moonshot" OKRs are calibrated so that scoring ~0.7 of the way (70%) is considered success; consistently scoring 1.0 signals goals set too low'
  - id: p6
    zh: 打分（0.0-1.0）：周期结束时每个关键结果按0-1打分，用于讨论而非定论
    en: 'Grading (0.0-1.0): At cycle end each Key Result is scored on a 0-1 scale; the score drives a conversation, not a verdict'
  - id: p7
    zh: 透明与对齐：OKR全组织公开，靠可见性对齐，而非机械层层分解
    en: 'Transparency / alignment: OKRs are public across the organization so teams can see and connect to each other''s goals; alignment by visibility, not by mechanical cascade'
  - id: p8
    zh: 与薪酬脱钩：刻意与奖金和绩效考核分开，让人设定真实的挑战目标而不是保守留余地
    en: 'Decoupled from compensation: OKRs are deliberately separated from bonuses and performance reviews, so people set honest stretch goals instead of sandbagging'
confusables:
  - term: definition-of-done
    boundary:
      zh: 完成定义是交付增量须满足的质量清单，不是战略目标管理
      en: Definition of Done is a quality checklist for increments, not a strategic goal-setting method
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Objectives and Key Results
    lang: en
    src: semantic-anchors
  - text: OKRs
    lang: en
    src: semantic-anchors
  - text: 目标加关键结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 季度目标管理法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 谷歌那种目标管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 英特尔目标管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: quarterly goal setting method
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write these as OKRs: one qualitative, time-bound Objective with 3-5 measurable Key Results that are outcomes, not tasks. Set them quarterly, make them stretch goals graded 0.0-1.0, and keep them separate from compensation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 OKR（目标与关键结果）来写：一个定性、有时限的目标，配3-5个可量化的结果（是成果而非任务）。按季度设定，设为挑战性目标并按0.0-1.0打分，且与薪酬脱钩。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - definition-of-done
tasks:
  - id: methodology/support-quarter-goals
    prompt: 'Write the document a team lead shares with the customer support team of a software company at the start of the quarter: the team''s goals for the quarter and how the team will work with them. Method: {{term}}. Reply with the document only.'
    output: text
    zh: 写一份季度初组长发给软件公司客服团队的文档：本季度的目标，以及团队怎样用这些目标，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:okr
---

### Core concepts

- **Objective:** A single qualitative, inspirational, time-bound statement of *what* you want to achieve; memorable and direction-setting, not a metric
- **Key Results:** Typically 3-5 quantitative, measurable outcomes that prove the Objective is met; answer *how* you know you got there — outcomes, not a task list
- **Objective + Key Results:** One Objective is paired with its Key Results; "if the Objective is the destination, the Key Results are the milestones that measure progress toward it"
- **Quarterly cadence:** OKRs are usually set and reviewed on a quarterly rhythm, nested under annual or strategic OKRs
- **Ambitious / stretch goals:** Aspirational "moonshot" OKRs are calibrated so that scoring ~0.7 of the way (70%) is considered success; consistently scoring 1.0 signals goals set too low
- **Grading (0.0-1.0):** At cycle end each Key Result is scored on a 0-1 scale; the score drives a conversation, not a verdict
- **Transparency / alignment:** OKRs are public across the organization so teams can see and connect to each other's goals; alignment by visibility, not by mechanical cascade
- **Decoupled from compensation:** OKRs are deliberately separated from bonuses and performance reviews, so people set honest stretch goals instead of sandbagging

### When to use

- Translating strategy into focused, measurable quarterly goals for teams
- Creating organization-wide alignment and transparency around priorities
- Shifting a team's focus from output (tasks shipped) to outcomes (value delivered)
- Setting ambitious stretch goals where ~70% attainment counts as success
- Prompting an LLM to draft, critique, or grade an Objective with its Key Results

### Criticism and later changes

- Goodhart's Law ("when a measure becomes a target, it ceases to be a good measure") is the recurring failure mode: once a Key Result is the target, people optimise the number rather than the outcome. McKenna Agile Consultants, "Applying Goodhart's Law in OKRs" — the proposed mitigation is to pair quantity KRs with quality/guardrail KRs and to keep OKRs decoupled from rewards
- Ant Murphy, "Escape OKR Theatre" — *cascading* OKRs assume strategy perfectly mirrors the org chart, which it rarely does; cascading is often a symptom of missing strategy and produces a "sea of OKRs". Murphy argues OKRs should *align, not cascade*, favouring fewer, strategy-derived OKRs
- "OKR theatre" / performance theatre: teams fluently discuss "driving key metrics" while struggling to name the problem they solve. Bjørn Broum, "The OKR Performance Theater"
- The canonical modern reference is Doerr's "Measure What Matters" (2018) and whatmatters.com; the original Grove formulation predates the term "OKR" and lives in "High Output Management" (1983)

### Key proponents

Andy Grove (originated the approach at Intel as "iMBO", documented in "High Output Management", 1983); John Doerr (learned it from Grove at Intel, introduced it to Google in 1999, popularized it in "Measure What Matters", 2018, whatmatters.com)

Keywords: goal-setting, objectives, key-results, alignment, okr
