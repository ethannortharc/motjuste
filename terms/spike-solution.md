---
id: mj-ez2zckd4
slug: spike-solution
name:
  zh: 技术探针（Spike）
  en: Spike Solution
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 限时写一次性代码，只为回答一个技术问题
  en: A short, time-boxed experiment with throwaway code that answers one specific technical question so a decision can be made.
checklist:
  - id: p1
    zh: 限时：有明确且不可延长的截止时间（几小时或几天，而非几周）
    en: 'Time-boxed: A spike has an explicit, non-negotiable deadline (hours or days, not weeks).'
  - id: p2
    zh: 单一问题：一个 spike 只回答一个具体的技术问题
    en: 'Single question: a spike answers one specific technical question, such as whether a library can take the load'
  - id: p3
    zh: 可丢弃：代码是一次性的
    en: 'Disposable: The code is throwaway.'
  - id: p4
    zh: 产出是决策而非交付物：目的是降低不确定性以便做决定
    en: 'Output is a decision, not a deliverable: The point of a spike is to reduce uncertainty so a decision can be made.'
  - id: p5
    zh: 降低估算风险：常用于因未知因素而无法估算的故事
    en: 'Reduces estimation risk: Spikes are commonly used when a story cannot be estimated because of unknown unknowns.'
  - id: p6
    zh: 流程轻、专注度高：不做代码评审、不要求测试覆盖、不打磨
    en: 'Low ceremony, high focus: No code review, no test coverage, no polish.'
  - id: p7
    zh: 在待办列表中明确列出：“Spike：调研 X”是正式的工作项
    en: 'Explicit in the backlog: "Spike: investigate X" is a legitimate work item.'
confusables:
  - term: tracer-bullet
    boundary:
      zh: 曳光弹开发是贯穿各层、可演进保留的真实代码骨架，而 Spike 是用完即弃的提问实验
      en: Tracer Bullet is thin but real end-to-end code meant to be kept and grown, while a spike is thrown away after answering a question.
    src: ai-draft-claude-sonnet-5-5
  - term: walking-skeleton
    boundary:
      zh: 行走骨架是能端到端运行的最小可用架构并会持续构建，而 Spike 只用来回答问题，代码会被丢弃
      en: Walking Skeleton is a minimal end-to-end architecture that is built upon, while a spike only answers a question and is discarded.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Spike
    lang: en
    src: semantic-anchors
  - text: Technical Spike
    lang: en
    src: semantic-anchors
  - text: Research Spike
    lang: en
    src: semantic-anchors
  - text: 技术预研
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 技术调研任务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 限时验证代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一次性原型验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 技术可行性验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: throwaway research code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: time-boxed technical experiment
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: feasibility test
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run this as a spike solution: time-box it to a fixed number of hours, answer one specific technical question, and write throwaway code on a separate branch. End with a short writeup or yes/no decision, not a pull request to main.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按 Spike（技术探针）来做：限定几小时的时间，只回答一个具体技术问题，在单独分支上写一次性代码。最后给出简短结论或是/否决定，不要向主分支提交 PR。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tracer-bullet
    - walking-skeleton
    - pugh-matrix
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:spike-solution
---

### Core concepts

- **Time-boxed:** A spike has an explicit, non-negotiable deadline (hours or days, not weeks). When time runs out, the spike ends — even if the answer is incomplete. An unbounded spike has become speculative development.
- **Single question:** A spike answers *one* specific technical question: "Can library X handle our throughput?", "Will the auth provider accept these claims?", "Is Approach A or B faster?". Multiple questions mean multiple spikes.
- **Disposable:** The code is throwaway. It lives in a branch (or scratch repo), gets studied, and gets deleted. Reusing spike code in production defeats the purpose — spike quality is deliberately rough.
- **Output is a decision, not a deliverable:** The point of a spike is to reduce uncertainty so a decision can be made. Common outputs: a short writeup, a benchmark number, a "yes/no" answer, an ADR. Never a pull request to main.
- **Reduces estimation risk:** Spikes are commonly used when a story cannot be estimated because of unknown unknowns. After the spike, the team can estimate with confidence.
- **Low ceremony, high focus:** No code review, no test coverage, no polish. The constraint is "learn the answer as fast as possible", which is the opposite of production code.
- **Explicit in the backlog:** "Spike: investigate X" is a legitimate work item. Teams should track spikes as first-class, not hide them inside regular stories.

### When to use

- Estimating a story is impossible because of unknown technical risk
- Choosing between two approaches requires empirical evidence rather than debate
- A new library, framework, or API is being evaluated
- Performance, scalability, or integration assumptions need verification before commitment
- LLM prompting: "spike the approach" cleanly signals *explore, don't build*

### Key proponents

Kent Beck ("Extreme Programming Explained", 1999, 2nd ed. 2004); Ron Jeffries popularized the term in early XP writings

Keywords: xp, experiment, research, time-boxed, risk-reduction, throwaway
