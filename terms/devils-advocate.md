---
id: mj-skc5dr1c
slug: devils-advocate
name:
  zh: 魔鬼代言人
  en: Devil's Advocate
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 故意站在反方提出质疑，检验想法是否经得起考验
  en: A practice of deliberately arguing the opposing view to challenge assumptions and stress-test an idea before committing to it.
checklist:
  - id: p1
    zh: 系统性反驳：即使自己不认同也提出对立观点
    en: 'Systematic Counter-Argumentation: Present opposing viewpoints even if not personally held'
  - id: p2
    zh: 质疑假设：质问前提，揭示隐藏假设
    en: 'Assumption Challenging: Question premises and surface hidden assumptions'
  - id: p3
    zh: 压力测试想法：在问题出现前找出弱点
    en: 'Stress-Testing Ideas: Identify weaknesses before they become problems'
  - id: p4
    zh: 钢人论证：给出对立论点最强的版本，而非稻草人
    en: 'Steelmanning: Present the *strongest* version of the opposing argument, not a strawman'
  - id: p5
    zh: 智识诚实：评估想法时不掺杂自我或政治考量
    en: 'Intellectual Honesty: Separate idea evaluation from ego or political concerns'
  - id: p6
    zh: 事前验尸思维：设想失败场景以预先防范
    en: 'Pre-Mortem Thinking: Imagine failure scenarios to prevent them'
  - id: p7
    zh: 辩证推理：正题 + 反题 → 合题
    en: 'Dialectical Reasoning: Thesis + Antithesis → Synthesis'
  - id: p8
    zh: 风险识别：主动暴露潜在问题
    en: 'Risk Identification: Surface potential problems proactively'
confusables:
  - term: socratic-method
    boundary:
      zh: 苏格拉底式提问通过合作式追问引导对方自己发现问题，而不是主动提出反方立场
      en: The Socratic Method guides others by cooperative questioning rather than arguing an opposing position.
    src: ai-draft-claude-sonnet-5-5
  - term: five-whys
    boundary:
      zh: 五问法连续追问“为什么”以找到根因，而不是为对立观点辩护
      en: Five Whys repeatedly asks why to find a root cause rather than arguing an opposing view.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Advocatus Diaboli
    lang: en
    src: semantic-anchors
  - text: 唱反调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故意抬杠
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 扮演反方
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 专门挑刺的人
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反方辩手
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: argue the opposite side
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: play devil's advocate
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: challenge every idea
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Act as devil''s advocate: argue the strongest opposing case (steelman, not strawman), challenge hidden assumptions, and identify likely failure modes. Then synthesize the objections into concrete risks and revisions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 扮演魔鬼代言人（Devil's Advocate）：提出最强的反方论证（钢人而非稻草人），质疑隐藏假设并找出可能的失败方式，最后把反对意见整合为具体风险和修改建议。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - socratic-method
    - five-whys
    - consent-vs-consensus
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:devils-advocate
---

### Core concepts

- **Systematic Counter-Argumentation:** Present opposing viewpoints even if not personally held
- **Assumption Challenging:** Question premises and surface hidden assumptions
- **Stress-Testing Ideas:** Identify weaknesses before they become problems
- **Steelmanning:** Present the *strongest* version of the opposing argument, not a strawman
- **Intellectual Honesty:** Separate idea evaluation from ego or political concerns
- **Pre-Mortem Thinking:** Imagine failure scenarios to prevent them
- **Dialectical Reasoning:** Thesis + Antithesis → Synthesis
- **Risk Identification:** Surface potential problems proactively
- **Key Origin:** Catholic Church canonization process (Promotor Fidei role, formalized 1587), secularized in critical thinking and decision-making
- **Historical Context:** 400+ years as formalized practice in the Church, adopted widely in law, philosophy, business strategy, and red teaming

### When to use

- Critical design or architecture decisions where failure is costly
- Security threat modeling (red teaming)
- Evaluating business strategies or proposals
- Pre-mortems before launching significant initiatives
- Code review where you want to challenge assumptions
- Risk assessment and contingency planning
- Any high-stakes decision where being wrong is expensive
- Red teaming (security context)
- Pre-mortem analysis
- Dialectical reasoning
- Critical thinking frameworks
- Steelmanning (vs. strawmanning)

Keywords: devil's advocate, dissent, critical thinking, challenge assumptions, red team
