---
id: mj-1vy9f9rr
slug: goodharts-law
name:
  zh: 古德哈特定律
  en: Goodhart's Law
type: methodology
domains:
  - business/strategy
definition:
  zh: 指标一旦成为目标，就不再是好指标
  en: When a measure becomes a target, people optimize the measure itself, and it stops reflecting the goal it was meant to track.
checklist:
  - id: p1
    zh: 核心主张：指标一旦成为目标并挂钩激励，人们会优化指标而非真正目标，指标不再反映原本要衡量的东西
    en: 'The core claim: once a metric becomes a target with incentives tied to it, people work on the metric instead of the goal, and it stops showing what it was meant to measure'
  - id: p2
    zh: 代理指标与目标：多数指标只是难以直接衡量之目标的代理，压力越大差距越大
    en: 'Proxy vs. goal: Most metrics are proxies for a goal that is hard to measure directly; pressure on the proxy widens the gap between proxy and goal'
  - id: p3
    zh: 钻空子与副作用：目标会引发刷数据、视野变窄和替代，数字上去了真实目标却变差（如测试覆盖率与实际测试质量）
    en: 'Gaming and side effects: Targets invite gaming, narrow focus, and surrogation — chasing the number while the real objective degrades (e.g. test coverage % vs. actual test quality)'
  - id: p4
    zh: 缓解办法：用一组相互制衡的指标，部分指标只用于学习，定量配合定性，并随行为变化复审指标
    en: 'Mitigations: balance several metrics against each other, keep some for learning only, add qualitative signals, and review the metrics as behaviour changes'
  - id: p5
    zh: 与本项目的关联：设计大模型评估标准和KPI时的直接视角，防止只刷分数而不提升其代表的能力
    en: 'Where it matters today: whoever designs KPIs or tests for language models has to guard against raising a score instead of the ability it stands for'
confusables:
  - term: llm-evaluations
    boundary:
      zh: LLM 评估是衡量模型能力的做法，古德哈特定律是提醒评估分数被当目标时会失真
      en: LLM evaluations are the practice of measuring model capability; Goodhart's Law warns that such scores distort once they become targets.
    src: ai-draft-claude-sonnet-5-5
  - term: okr
    boundary:
      zh: OKR 是设定目标和关键结果的管理框架，古德哈特定律描述关键结果被当目标后的失真风险
      en: OKR is a goal-setting framework; Goodhart's Law describes the distortion risk when key results become targets.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: When a measure becomes a target, it ceases to be a good measure
    lang: en
    src: semantic-anchors
  - text: 指标变目标就失效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 刷指标问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 指标被玩坏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 考核指标失真
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: metric gaming
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: optimizing the metric not the goal
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Goodhart''s Law when defining metrics: treat each metric as a proxy for the real goal, expect gaming once it becomes a target, and pair it with counter-metrics and qualitative checks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 定义指标时运用古德哈特定律（Goodhart's Law）：把每个指标视为真实目标的代理，预期其成为目标后会被钻空子，并配合制衡指标和定性检查。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - llm-evaluations
    - decisional-balance-sheet
    - kano-model
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:goodharts-law
---

### Core concepts

- **The core claim:** Once a metric is used as a target and tied to incentives, people optimize the metric rather than the underlying goal, so the metric stops reflecting what it once measured
- **Proxy vs. goal:** Most metrics are proxies for a goal that is hard to measure directly; pressure on the proxy widens the gap between proxy and goal
- **Gaming and side effects:** Targets invite gaming, narrow focus, and surrogation — chasing the number while the real objective degrades (e.g. test coverage % vs. actual test quality)
- **Mitigations:** Use baskets of balanced/counter metrics, keep some measures for learning rather than targets, pair quantitative with qualitative signals, and revisit metrics as behaviour adapts
- **Where it matters today:** Whoever designs KPIs or tests for language models has to guard against raising a score instead of the ability it stands for

### When to use

- Designing KPIs, OKRs, or team performance metrics
- Reviewing whether a metric is being gamed or has surrogated the goal
- Defining evaluation criteria for models, quality, or productivity
- Arguing for balanced/counter metrics instead of a single target

### When not to use

- As a blanket excuse to avoid measurement altogether — metrics still inform
- For purely descriptive measures that carry no incentive or target

### Key proponents

Charles Goodhart (1975, monetary-policy context); pithy general formulation by Marilyn Strathern (1997); related to Campbell's Law

Keywords: goodharts-law, metrics, kpi, incentives, measurement, gaming
