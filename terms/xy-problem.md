---
id: mj-f7ccfbkf
slug: xy-problem
name:
  zh: XY 问题
  en: XY Problem
type: writing
domains:
  - communication/dialogue
  - thinking/problem-solving
definition:
  zh: 只问自己选的办法，没说真正想解决的问题
  en: Asking about your attempted solution (Y) instead of the real underlying problem (X) you are trying to solve.
checklist:
  - id: p1
    zh: X 是真正的问题：提问者实际想达成的底层目标
    en: 'X is the Real Problem: The underlying goal the asker actually wants to achieve'
  - id: p2
    zh: Y 是尝试的方案：提问者选的做法，常基于对 X 的不完整理解
    en: 'Y is the Attempted Solution: The approach the asker has chosen, often based on an incomplete model of X'
  - id: p3
    zh: 问题隐藏了 X：提问者只问“怎么做 Y”，X 从未说明，只是自己默认
    en: 'The Question Hides X: The asker phrases their request as "How do I do Y?" — X is never stated, only assumed by the asker'
  - id: p4
    zh: 方案执念：执着于 Y，看不清 Y 是否真能解决 X，还可能排除更简单的办法
    en: 'Solution Fixation: Commitment to Y obscures whether Y solves X at all, and may rule out simpler approaches'
  - id: p5
    zh: 目标与步骤混淆：把“我想要的”和“我以为能达到目标的步骤”混为一谈
    en: 'Goal-Step Confusion: Conflating "what I want" with "the steps I think will get me there"'
  - id: p6
    zh: 识别线索：Y 看起来古怪、脆弱或与提问者水平不相称，通常说明 X 被隐藏了
    en: 'Recognition Heuristic: Y looks unusual, brittle, or disproportionate to the questioner''s apparent expertise — usually a sign that X is hidden'
  - id: p7
    zh: 追问化解：问“你到底想达成什么？”，先挖出 X，再针对 X 提方案（不一定包含 Y）
    en: 'Resolution by Probing: Ask "What are you actually trying to accomplish?" — surface X, then propose solutions for X (which may or may not include Y)'
  - id: p8
    zh: 提问者的自律：先说 X，再说尝试的 Y，最后说具体卡点，让帮助者能验证整条链路
    en: 'Asker''s Discipline: State X first, then your attempted Y, then the specific blocker — this lets the helper validate the whole chain'
confusables:
  - term: socratic-method
    boundary:
      zh: 苏格拉底式提问是用连续提问引导思考，不专指揭出被隐藏的真实目标
      en: The Socratic Method guides thinking through sustained questioning, not specifically uncovering a hidden real goal.
    src: ai-draft-claude-sonnet-5-5
  - term: bluf
    boundary:
      zh: BLUF 是把结论放在最前的写作结构，而不是纠正提问方式
      en: BLUF is a structure putting the conclusion first, not a fix for misdirected questions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Solution Fixation
    lang: en
    src: semantic-anchors
  - text: Asking the Wrong Question
    lang: en
    src: semantic-anchors
  - text: 问题套问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只问方案不问目标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 问错了问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 换个问题问
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: asking about the solution not the problem
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: wrong question asked
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Avoid the XY Problem: state the real goal (X) first, then the attempted solution (Y), then the specific blocker. If a request asks only about Y, ask what the user is actually trying to accomplish before answering.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 避免 XY 问题（XY Problem）：先说真正目标 X，再说尝试的方案 Y，最后说具体卡点。若请求只问 Y，先追问用户到底想达成什么再回答。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - socratic-method
    - bluf
    - problem-space-nvc
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:xy-problem
---

### Core concepts

- **X is the Real Problem:** The underlying goal the asker actually wants to achieve
- **Y is the Attempted Solution:** The approach the asker has chosen, often based on an incomplete model of X
- **The Question Hides X:** The asker phrases their request as "How do I do Y?" — X is never stated, only assumed by the asker
- **Solution Fixation:** Commitment to Y obscures whether Y solves X at all, and may rule out simpler approaches
- **Goal-Step Confusion:** Conflating "what I want" with "the steps I think will get me there"
- **Recognition Heuristic:** Y looks unusual, brittle, or disproportionate to the questioner's apparent expertise — usually a sign that X is hidden
- **Resolution by Probing:** Ask "What are you actually trying to accomplish?" — surface X, then propose solutions for X (which may or may not include Y)
- **Asker's Discipline:** State X first, then your attempted Y, then the specific blocker — this lets the helper validate the whole chain

### When to use

- As a helper, when a question feels strange, over-specific, or asks for an awkward technical workaround — pause and ask for the underlying goal
- In LLM dialogues, to break out of solution-fixation when a model keeps trying to make Y work
- In requirements clarification, when a stakeholder demands a specific feature that looks like a workaround for an unstated need
- In code review, when a change looks like a hack — check whether the wrong problem is being solved
- In support tickets and bug reports, to redirect from "this UI doesn't let me do Y" toward "what task X were you doing?"
- As an asker, to discipline yourself to state the goal before the attempt

### Key proponents

Mark Jason Dominus (coined the term in a 2001 post to comp.lang.perl.misc), Eric S. Raymond ("How To Ask Questions The Smart Way", 2001 — "describe the goal, not the step")

Keywords: communication, troubleshooting, requirements, problem-framing, anti-pattern
