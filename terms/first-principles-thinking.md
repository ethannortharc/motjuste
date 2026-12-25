---
id: mj-cgamgfev
slug: first-principles-thinking
name:
  zh: 第一性原理
  en: First Principles Thinking
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 拆到最基本的事实，再从这些事实往上推理
  en: A problem-solving method that breaks a problem into basic truths and reasons upward from them instead of copying existing solutions.
checklist:
  - id: p1
    zh: 还原到基本事实：把问题拆到无法再从更基本事物推出的真相，再由此向上推理
    en: 'Reduce to fundamentals: Break a problem down to the basic truths that cannot be deduced from anything more fundamental, then reason upward from those'
  - id: p2
    zh: 推理与类比：不同于类比推理（“因为大家都这么做”），第一性原理从底层重建答案
    en: 'Reason vs. analogy: Contrast with reasoning by analogy ("we do it this way because that''s how it''s done") — first principles rebuild the answer from the ground up'
  - id: p3
    zh: 质疑既有假设：逐条追问每个“需求”或“约束”是自然规律，还是可以抛弃的惯例或历史遗留
    en: 'Challenge inherited assumptions: Each "requirement" or "constraint" is interrogated: is it a law of nature, or merely convention/legacy that can be discarded?'
  - id: p4
    zh: 自底向上重组：找出不可再分的要素后重新组合，不受以往解法限制
    en: 'Ground-up synthesis: After identifying the irreducible elements, recombine them into a solution unconstrained by how the problem was solved before'
  - id: p5
    zh: 方法的成本：威力大但耗费高，留给高风险或卡住的问题；日常决策用类比即可
    en: 'Cost of the method: Powerful but expensive — reserve it for high-stakes or stuck problems; reasoning by analogy is fine for routine decisions'
confusables:
  - term: five-whys
    boundary:
      zh: 五问法沿因果链连续追问为什么来找根因，用于排查问题而非重建方案
      en: Five Whys repeatedly asks why along a causal chain to find a root cause, rather than rebuilding a solution
    src: ai-draft-claude-sonnet-5-5
  - term: second-order-thinking
    boundary:
      zh: 二阶思维关注决策带来的后续连锁后果，而非拆解到基本事实
      en: Second-Order Thinking looks at downstream consequences of a decision, not at decomposing to basic truths
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Reasoning from First Principles
    lang: en
    src: semantic-anchors
  - text: Reasoning from Fundamentals
    lang: en
    src: semantic-anchors
  - text: 回归本质思考
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 从零推导
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 追问到底层事实
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不按惯例想问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: reason from the ground up
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: break a problem down to basics
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply first principles thinking: break the problem down to irreducible basic truths, challenge inherited assumptions rather than reasoning by analogy, then rebuild the solution from the ground up.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 运用第一性原理（First Principles Thinking）：把问题拆解到不可再分的基本事实，质疑既有假设而非类比，再从底层重建方案。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - feynman-technique
    - socratic-method
    - five-whys
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:first-principles-thinking
---

### Core concepts

- **Reduce to fundamentals:** Break a problem down to the basic truths that cannot be deduced from anything more fundamental, then reason upward from those
- **Reason vs. analogy:** Contrast with reasoning by analogy ("we do it this way because that's how it's done") — first principles rebuild the answer from the ground up
- **Challenge inherited assumptions:** Each "requirement" or "constraint" is interrogated: is it a law of nature, or merely convention/legacy that can be discarded?
- **Ground-up synthesis:** After identifying the irreducible elements, recombine them into a solution unconstrained by how the problem was solved before
- **Cost of the method:** Powerful but expensive — reserve it for high-stakes or stuck problems; reasoning by analogy is fine for routine decisions

### When to use

- A problem feels blocked because "that's just how it's done"
- Re-examining requirements, cost structures, or architecture constraints
- High-stakes design decisions where analogy may mislead
- Teaching learners to separate fundamental truths from convention

### When not to use

- Routine decisions where established patterns are good enough — the method is costly
- When proven best practices already encode hard-won fundamentals

### Key proponents

Rooted in Aristotle (the "first cause"/archē); sharpened by René Descartes' methodical doubt; popularized in modern engineering discourse (e.g. Elon Musk's cost-of-batteries example)

Keywords: first-principles, reasoning, decomposition, problem-solving, assumptions
