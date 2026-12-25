---
id: mj-vz82zf73
slug: zone-of-proximal-development
name:
  zh: 最近发展区（ZPD）
  en: Zone of Proximal Development
type: writing
domains:
  - communication/presentation
definition:
  zh: 学习者独立能做与在他人帮助下能做之间的差距范围
  en: The range between what a learner can do alone and what they can achieve with guidance from a more knowledgeable person.
checklist:
  - id: p1
    zh: 学习差距：学习者独立能做的（“实际发展水平”）与在更有知识者指导下能达到的水平之间的距离
    en: 'The learning gap: the distance between what a learner can do alone and what they can do with guidance from someone who knows more'
  - id: p2
    zh: 更有知识者（MKO）：在相关领域更有能力的任何人，如老师、同伴、导师
    en: 'More-Knowledgeable Other (MKO): Any person — teacher, peer, mentor — with greater competence in the relevant domain.'
  - id: p3
    zh: 脚手架：临时且有针对性的支持，帮助学习者在最近发展区内完成任务
    en: 'Scaffolding: Temporary, targeted support that enables the learner to work within the ZPD.'
  - id: p4
    zh: 逐步撤除：随着能力增长，逐渐收回脚手架
    en: 'Fading: Gradual withdrawal of scaffolding as competence grows.'
confusables:
  - term: blooms-taxonomy
    boundary:
      zh: 布鲁姆分类法把认知能力分成六个层级，描述学什么层次，而非有人帮助时能达到的范围
      en: Bloom's Taxonomy ranks six cognitive levels of what is learned, rather than the gap reachable with guidance.
    src: ai-draft-claude-sonnet-5-5
  - term: feynman-technique
    boundary:
      zh: 费曼技巧是学习者自己用简单语言讲解来发现知识漏洞的方法，不涉及他人的脚手架
      en: The Feynman Technique is self-explanation in simple words to find gaps, without an external guide providing scaffolding.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: ZPD
    lang: en
    src: semantic-anchors
  - text: ZPD
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 下一步发展区
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跳一跳够得着的难度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 脚手架学习区
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: zone of next development
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: just-beyond-reach learning level
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Zone of Proximal Development: pitch tasks between what the learner can do alone and what they can do with a More-Knowledgeable Other. Provide temporary scaffolding, then fade it as competence grows.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用最近发展区（Zone of Proximal Development）：任务难度设在学习者独立能做与在更有知识者帮助下能做之间。提供临时脚手架，并随能力提升逐步撤除。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - blooms-taxonomy
    - 4mat
    - feynman-technique
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:zone-of-proximal-development
---

### Core concepts

- **The learning gap:** The distance between what a learner can do independently ("actual development level") and what they can achieve with guidance from a More-Knowledgeable Other ("level of potential development"). Instruction is productive only inside this gap — above it the task exceeds the learner's reach; below it nothing new is learned.
- **More-Knowledgeable Other (MKO):** Any person — teacher, peer, mentor — with greater competence in the relevant domain. The MKO need not be a formal authority; a marginally more advanced peer often fulfils the role just as well.
- **Scaffolding:** Temporary, targeted support that enables the learner to work within the ZPD. *Vygotsky never used the term "scaffolding."* David Wood, Jerome S. Bruner, and Gail Ross introduced it in 1976 — after Vygotsky's death — to name the practical support structures their tutoring experiments revealed.
- **Fading:** Gradual withdrawal of scaffolding as competence grows. Fading is the sign that learning has occurred and the ZPD has shifted upward. Without fading, support breeds dependency rather than autonomy.

### When to use

- Designing instruction or onboarding content: pitch difficulty just above the learner's current independent ability, not at or below it
- LLM prompting: "Explain X at the level of someone who knows Y but not yet Z" — targeting the ZPD rather than explaining from scratch or over-explaining
- Coaching and mentoring: identify what the mentee can almost do alone; scaffold from there and withdraw support as skill grows
- Documentation review: check whether explanations assume too much (beyond the reader's ZPD) or repeat what is already known (below it)
- Calibrating AI-assisted tutoring: use demonstrated learner performance as the baseline and target the next challenge level

### Criticism and later changes

- Moll (1990) argued that interpretations focused on skill-transfer from expert to novice are "too narrow, theoretically misleading, and of limited instructional utility," calling instead for collective, activity-based zones rather than individual expert–novice dyads. See: Luis C. Moll, "Vygotsky's zone of proximal development: Rethinking its instructional implications", _Infancia y Aprendizaje_, 1990

### Key proponents

Lev Vygotsky (_Mind in Society: The Development of Higher Psychological Processes_, Harvard University Press, 1978 — introduced the ZPD definition); David Wood, Jerome S. Bruner & Gail Ross ("The Role of Tutoring in Problem Solving", _Journal of Child Psychology and Psychiatry_, 17, 89–100, 1976 — coined "scaffolding")

Keywords: learning, pedagogy, scaffolding, education, zpd
