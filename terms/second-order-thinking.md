---
id: mj-pk57k4w7
slug: second-order-thinking
name:
  zh: 二阶思维
  en: Second-Order Thinking
type: methodology
domains:
  - thinking/problem-solving
  - business/strategy
definition:
  zh: 不只看决策的直接结果，还追问后续连锁反应
  en: A technique of following a decision's consequences several steps beyond the immediate effect, including how people adapt to it.
checklist:
  - id: p1
    zh: 写明决策的直接（一阶）影响
    en: States the immediate (first-order) effect of the decision
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 至少沿一条后果链追踪多步，而不是罗列大量一阶影响
    en: Follows at least one consequence several steps deep, not just a long list of first-order effects
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 考虑人们会如何适应这一变化
    en: Considers how people will adapt to the change
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 考虑延迟出现的成本或收益
    en: Considers delayed costs or benefits
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 对不作为同样做此分析
    en: Applies the same analysis to inaction
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: premortem
    boundary:
      zh: 事前验尸假设计划已失败再倒推原因，而非追踪决策引发的适应性后果
      en: Premortem assumes the plan already failed and works back to causes, rather than tracing adaptive consequences.
    src: ai-draft-claude-sonnet-5-5
  - term: five-whys
    boundary:
      zh: 五问法向后追问已发生问题的根因，而二阶思维向前推演未来后果
      en: Five Whys digs backward into the root cause of an existing problem; second-order thinking projects forward.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: second-level thinking (Howard Marks)
    lang: en
    src: semantic-anchors
  - text: second- and third-order consequences (Ray Dalio)
    lang: en
    src: semantic-anchors
  - text: 想后面几步
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 考虑连锁反应
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 看长远后果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不只看眼前影响
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: think beyond immediate consequences
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: consequences of consequences
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ripple effects thinking
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply second-order thinking: state the immediate effect, then follow one consequence at least three steps deep, including how people will adapt and which costs arrive later. Do the same for the option of doing nothing.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用二阶思维（Second-Order Thinking）：先写明直接影响，再沿一条后果链至少推演三步，包括人们如何适应、哪些成本会延后出现，对不作为也做同样分析。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - first-principles-thinking
    - premortem
    - five-whys
    - cynefin-framework
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:second-order-thinking
---

### When to use

- Evaluating a policy or process change that people will adapt to -- review rules, quality gates, on-call schedules, incentive structures
- Assessing a technical decision whose cost arrives later than its benefit
- Whenever a proposal's argument consists entirely of its immediate effect
- As a counterweight when a metric is about to become a target

### Common misreadings

- *Adding more items instead of going deeper.* Twenty first-order effects are still first-order. One consequence followed three steps is the technique.
- *Treating it as an argument against acting.* It changes what you decide, not whether you decide. Inaction gets the same analysis.
- *Confusing it with risk analysis.* A risk is an event that may or may not occur. A second-order effect is a consequence a decision sets in motion once people adapt to it -- likely rather than certain, but systematic rather than accidental, and nobody has reacted to it yet.

### Criticism and later changes

- *The idea is much older than the label.* Frédéric Bastiat's "Ce qu'on voit et ce qu'on ne voit pas" states the core move for economics: judge a measure by its unseen later effects, not only by its visible immediate one. French Wikisource carries the text and dates the pamphlet to July 1850, Bastiat's last. Robert K. Merton formalised a close relative in "The Unanticipated Consequences of Purposive Social Action", _American Sociological Review_ 1(6), December 1936, 894–904.

Keywords: second-order thinking, second-level thinking, consequences of consequences, unintended consequences, decision making, mental models, Marks, Dalio
