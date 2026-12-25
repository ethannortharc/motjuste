---
id: mj-qwz3ntqh
slug: a3-problem-solving
name:
  zh: A3 问题解决法
  en: A3 Problem Solving
type: methodology
domains:
  - thinking/problem-solving
  - engineering/documentation
definition:
  zh: 在一页纸上按固定顺序讲清问题与对策的方法
  en: A Toyota-derived method that tells a problem-solving story on one sheet, from background and root cause to countermeasures and follow-up.
checklist:
  - id: p1
    zh: 这里指的是方法，而不是纸张尺寸：A3 有两种用法，常被混淆
    en: 'The Name Means the Method, Not the Paper Size: "A3" is used in two different ways, and they get confused constantly.'
  - id: p2
    zh: 叙事从左到右：从背景（为什么重要）开始
    en: 'The Story Runs Left to Right: Background — why this matters.'
  - id: p3
    zh: 一页纸上的 PDCA：左半边是计划
    en: 'It Is PDCA on One Page: Left half is Plan.'
  - id: p4
    zh: 限制本身就是方法：只用一页纸不是风格偏好
    en: 'The Constraint Is the Method: One sheet is not a stylistic preference.'
  - id: p5
    zh: 它是对话而非文档：按 Shook 的说法，A3 会反复撰写、经导师质疑并重写
    en: 'It Is a Dialogue, Not a Document: In Shook''s account the A3 is written iteratively, challenged by a mentor, and rewritten.'
confusables:
  - term: pdca
    boundary:
      zh: PDCA 是计划-执行-检查-行动的循环，没有一页纸的固定叙事格式
      en: PDCA is the plan-do-check-act cycle, without A3's fixed one-page narrative format
    src: ai-draft-claude-sonnet-5-5
  - term: five-whys
    boundary:
      zh: 五问法只是追问根因的一个技巧，A3 用它作为其中一步
      en: Five Whys is a single root-cause questioning technique, which A3 may use as one step
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: A3 thinking
    lang: en
    src: semantic-anchors
  - text: the A3 management process
    lang: en
    src: semantic-anchors
  - text: the A3 report
    lang: en
    src: semantic-anchors
  - text: 一页纸问题分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 丰田A3报告
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: A3报告
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一张纸讲清问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one-page problem solving report
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Toyota A3 report
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write this as an A3 problem-solving report on one page, reading left to right: background, current condition, goal, root cause analysis, countermeasures, implementation plan, and follow-up.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 A3 问题解决法（A3 Problem Solving）写成一页纸，从左到右依次是：背景、现状、目标、根因分析、对策、实施计划和跟进。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - five-whys
    - pdca
    - dmaic
    - hoshin-kanri
    - value-stream-mapping
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:a3-problem-solving
---

### Core concepts

- **The Name Means the Method, Not the Paper Size:** "A3" is used in two different ways, and they get confused constantly. One is a *format* — a single sheet 297 × 420 mm, as in the X-Matrix of Hoshin Kanri. The other, meant here, is a *problem-solving method* with a fixed narrative sequence. Anything printed on one big sheet is an A3 in the first sense. Only the sequence below is A3 problem solving.
- **The Story Runs Left to Right:** Background — why this matters. Current condition, with data and a drawing. Goal, stated as a measurable target. Root cause analysis, usually Five Whys or a fishbone. Countermeasures. Implementation plan with owners and dates. Follow-up: how you will know it worked, and what you learned. The Lean Enterprise Institute describes the same span, from the current situation to the evidence that the issue has been dealt with.
- **It Is PDCA on One Page:** Left half is Plan. Right half is Do, Check, Act. The paper enforces the cycle's order and makes a skipped step visible as a gap on the sheet.
- **The Constraint Is the Method:** One sheet is not a stylistic preference. It forces selection, forbids the appendix, and makes an unclear problem statement impossible to hide behind volume. If the analysis does not fit, the problem is not yet understood.
- **It Is a Dialogue, Not a Document:** In Shook's account the A3 is written iteratively, challenged by a mentor, and rewritten. The owner has responsibility without authority and must gain agreement by argument. LEI is explicit that it is "a management process learned through dialogue rather than merely a document", and that the systematic approach holds "regardless of whether they are guided by or record their findings on an A3 document."

### When to use

- A recurring problem that needs an owner, a cause, and a check — not a ticket and a guess
- Incident and post-mortem write-ups where the discipline is to reach a cause and a countermeasure, not to narrate
- Proposals that must win agreement across teams without positional authority
- Coaching: the A3 is a mentoring instrument first, a report second
- As the container for Five Whys, which supplies the cause-analysis box but nothing around it

### Common misreadings

- ✗ "An A3 is any one-page summary" — that is the format sense; the method is the sequence
- ✗ "The A3 is the deliverable" — Shook: "The A3 itself is nothing–it's just a blank piece of paper you use to tell a story"
- ✗ "Fill in the template and you are done" — the named failure mode, and Shook's own objection to templates
- ✗ "One pass is enough" — the method assumes rewriting under challenge
- ✓ "It is PDCA made visible on a single sheet" — a fair and useful compression

### Criticism and later changes

- *Without a coach and a management system it does not take.* Mike Loughrin of Transformance Advisors lists why A3 efforts fail: organisations underestimate the process, treating it as "one piece of paper, one pencil, and one eraser"; they short-change coaching, with no coach named or with leaders who were never trained for it; there is no system for launching, monitoring and closing projects; and the methodology gets forced onto problems better suited to other approaches, with poor scoping leaving efforts to stagnate past 120 days. Loughrin, "Why do A3 problem solving efforts often fail?" (no date given on the page).
- *The power is claimed to sit outside the artifact, which makes the method hard to adopt piecemeal.* Sobek and Smalley hold that the strength of the A3 report comes from the culture and the mindset it takes to run the A3 system, not from the report. Read as criticism it is an admission: buying the form buys nothing. _Understanding A3 Thinking_, Productivity Press, 2008.
- *LEI still separates the thinking from the sheet.* Its lexicon defines A3 thinking as "a systematic approach to resolving problems" and notes that "someone can follow this systematic approach, regardless of whether they are guided by or record their findings on an A3 document." LEI Lexicon, "A3 Report".

### Key proponents

John Shook, whose _Managing to Learn: Using the A3 Management Process to Solve Problems, Gain Agreement, Mentor, and Lead_ (Lean Enterprise Institute, 2008) is the reference text; and Durward K. Sobek II with Art Smalley, _Understanding A3 Thinking_ (Productivity Press, 2008).

Keywords: A3 problem solving, A3 thinking, A3 report, Managing to Learn, Shook, PDCA, root cause, countermeasure, one page, Toyota
