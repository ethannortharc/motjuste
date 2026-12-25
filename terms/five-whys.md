---
id: mj-gf10astr
slug: five-whys
name:
  zh: 五问法（5 Why）
  en: Five Whys (Ohno)
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 连续追问“为什么”约五次，直到找到根本原因
  en: A root cause technique that asks "Why?" repeatedly, about five times, with each answer prompting the next question, until an actionable cause emerges.
checklist:
  - id: p1
    zh: 迭代因果分析：反复问“为什么”（通常约五次），层层深挖根因
    en: 'Iterative Causal Analysis: Ask "Why?" repeatedly (typically ~5 times) to drill down to root causes'
  - id: p2
    zh: 根因与症状：区分表面症状和深层原因
    en: 'Root Cause vs. Symptom: Distinguish between surface symptoms and underlying causes'
  - id: p3
    zh: 因果链：每个回答都成为下一个“为什么”的对象
    en: 'Causal Chain: Each answer becomes the subject of the next "Why?" question'
  - id: p4
    zh: 可行动的根因：一直问到能够采取行动的原因
    en: 'Actionable Root Cause: Continue until you reach a cause that can be acted upon'
  - id: p5
    zh: 简单：无需复杂工具或统计分析
    en: 'Simplicity: No complex tools or statistical analysis required'
  - id: p6
    zh: 团队调查：协作探究因果关系
    en: 'Team-Based Investigation: Collaborative exploration of causal relationships'
  - id: p7
    zh: 避免追责：关注流程失误，而非个人过错
    en: 'Avoiding Blame: Focus on process failures, not individual fault'
  - id: p8
    zh: 确定对策：找到根因后设计改进措施
    en: 'Countermeasure Identification: Once root cause is found, design interventions'
confusables:
  - term: ishikawa-diagram
    boundary:
      zh: 鱼骨图按类别并列罗列各种可能原因，而不是沿单条因果链逐层追问
      en: The Ishikawa diagram lists possible causes in parallel categories instead of drilling down a single causal chain
    src: ai-draft-claude-sonnet-5-5
  - term: socratic-method
    boundary:
      zh: 苏格拉底式提问通过一连串问题检验观点与信念，不是为了找出故障根因
      en: The Socratic Method probes beliefs through questions, not to trace the root cause of a failure
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Five Whys Root Cause Analysis
    lang: en
    src: semantic-anchors
  - text: 连问五个为什么
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 5 Why 分析法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 追问根因
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 丰田五问
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 层层追问为什么
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ask why five times
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: root cause by repeated why
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Five Whys: ask "Why?" about five times, making each answer the subject of the next question, separate symptoms from causes, and stop at an actionable root cause without blaming individuals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用五问法（Five Whys）：连续追问约五次“为什么”，每个答案作为下一问的对象，区分症状与原因，问到可采取行动的根因为止，且不归咎个人。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - socratic-method
    - xy-problem
    - first-principles-thinking
    - dmaic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:five-whys
---

### Core concepts

- **Iterative Causal Analysis:** Ask "Why?" repeatedly (typically ~5 times) to drill down to root causes
- **Root Cause vs. Symptom:** Distinguish between surface symptoms and underlying causes
- **Causal Chain:** Each answer becomes the subject of the next "Why?" question
- **Actionable Root Cause:** Continue until you reach a cause that can be acted upon
- **Simplicity:** No complex tools or statistical analysis required
- **Team-Based Investigation:** Collaborative exploration of causal relationships
- **Avoiding Blame:** Focus on process failures, not individual fault
- **Countermeasure Identification:** Once root cause is found, design interventions
- **Key Proponent:** Taiichi Ohno (Toyota Production System, 1950s)
- **Historical Context:** Core tool in Lean Manufacturing and Toyota Production System (TPS), foundational to continuous improvement (Kaizen)

### When to use

- Incident post-mortems in software/DevOps
- Debugging when surface fixes don't resolve the issue
- Process improvement initiatives
- Understanding recurring problems
- Quality defect analysis
- Any situation where symptoms are clear but causes are not

### With other methods

- Kaizen (continuous improvement)
- Root Cause Analysis (RCA)
- Fishbone Diagram (Ishikawa) – complementary tool
- A3 Problem Solving (Toyota)
- DevOps post-mortem culture

### Common mistakes

- Stopping too early at a symptom rather than root cause
- Pursuing a single causal chain when multiple factors contribute (use Fishbone Diagram for complex causality)
- Blame-focused questioning rather than system-focused

### Criticism and later changes

- Alan J. Card, "The problem with '5 whys'" (BMJ Quality & Safety, 2017) — no evidence of effectiveness despite wide institutional adoption; the technique pushes investigators down a single linear causal path and its results are not reproducible across teams
- John Allspaw, "The Infinite Hows (or, the Dangers of the Five Whys)" (2014) — "why" questions invite blame and narrative bias in complex systems; he proposes asking "how" about the conditions instead
- The deeper objection: in complex systems a single root cause often does not exist — incidents emerge from interacting contributing factors, which a five-step linear chain cannot represent

Keywords: five whys, root cause analysis, Toyota, Ohno, lean, problem solving
