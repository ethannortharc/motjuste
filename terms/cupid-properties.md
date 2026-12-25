---
id: mj-4602y0z8
slug: cupid-properties
name:
  zh: CUPID 属性（快乐代码五特性）
  en: CUPID Properties
type: code-pattern
domains:
  - engineering/design-principles
  - engineering/architecture
definition:
  zh: Dan North 提出的五个好代码特性
  en: 'CUPID is Dan North''s set of five properties of joyful code: composable, Unix philosophy, predictable, idiomatic, domain-based.'
checklist:
  - id: p1
    zh: 可组合：易与其他代码配合
    en: 'Composable: plays well with other code'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: Unix 哲学：只做一件事并做好
    en: 'Unix philosophy: does one thing well'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可预测：行为符合预期
    en: 'Predictable: does what you expect'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 符合惯用法：贴合语言和代码库风格
    en: 'Idiomatic: feels natural in its language and codebase'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 基于领域：命名和结构反映问题领域
    en: 'Domain-based: code models the problem domain in its naming and structure'
    src: ai-draft-claude-sonnet-5-5
  - id: p6
    zh: 当作程度性品质，而非打分清单
    en: Treated as non-binary qualities, not a scorecard
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: solid-principles
    boundary:
      zh: SOLID 是五条面向对象设计规则，CUPID 是描述代码品质的特性
      en: SOLID is five object-oriented design rules; CUPID describes qualities of code, not rules.
    src: ai-draft-claude-sonnet-5-5
  - term: domain-driven-design
    boundary:
      zh: DDD 是完整的建模方法，CUPID 的 D 只涉及命名与结构
      en: DDD is a full modelling method; CUPID's D is only about naming and structure.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: CUPID
    lang: en
    src: semantic-anchors
  - text: The CUPID properties
    lang: en
    src: semantic-anchors
  - text: joyful code
    lang: en
    src: semantic-anchors
  - text: 快乐代码五原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CUPID 原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SOLID 的替代
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 好代码五特性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: joyful code properties
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: alternative to SOLID
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Review this code against the CUPID properties: composable, Unix philosophy, predictable, idiomatic, domain-based. Treat them as non-binary qualities, not a checklist score.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按 CUPID 属性（CUPID Properties）评审这段代码：可组合、Unix 哲学、可预测、符合惯用法、基于领域。把它们当作程度性品质，不要打分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - unix-philosophy
    - domain-driven-design
    - deep-modules
    - cohesion-criteria
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:cupid-properties
---

### When to use

- Reviewing a module whose problems are qualities rather than rule violations -- a class that breaks no principle and is still unpleasant to work in
- As a vocabulary for code review, where "this is hard to compose" is a more useful sentence than a principle acronym
- When SOLID has become a checklist and the discussion has stopped being about the code

### Common misreadings

- *Reading the I as "Intelligible".* It is *Idiomatic*. Intelligibility is a consequence North argues for, not the property he named.
- *Treating them as five boxes to tick.* They are deliberately not binary, and a scorecard turns them back into the thing they were proposed against.

### Criticism and later changes

- *The properties are hard to tell apart from the principles they replace.* Stephan Roth, author of _Clean C++_, measures CUPID by what a good principle should do, such as give orientation, be usable by the team without help and show in the code, and finds that not always met. How the single purpose in CUPID's Unix philosophy differs from the Single Responsibility of SOLID, for example, may be hard to say. The verdict is no rejection: in Roth's view CUPID and SOLID do not contradict each other. Roth, developer-world.de (16 June 2025).
- *The five letters are a selection, not a derivation -- and North says so.* From the canonical article: "Because CUPID is a backronym, I had several candidates for each letter. I chose these five because they feel 'foundational' somehow". A reader who expects the set to be complete or minimal is expecting something the author did not claim.
- *One frequently misattributed source.* Jeroen De Dauw's "Why Every Single Argument of Dan North is Wrong" (2017) is a defence of SOLID against North's earlier talk. It predates CUPID by five years and does not mention it. It is worth reading for the dispute CUPID grew out of, and it is not a critique of CUPID.
- *The property set has not changed since publication.* "CUPID: for joyful coding" (10 February 2022) lists the five: composable, Unix philosophy, predictable, idiomatic, domain-based. The earlier "CUPID: the back story" (16 March 2021) tells how the idea came about and does not name them.
- *A dedicated site, cupid.dev, restates the same five with the same one-line definitions.* Its own description calls it "based on an article by Daniel Terhorst-North". Whether North maintains it could not be established from the page.

Keywords: CUPID, composable, Unix philosophy, predictable, idiomatic, domain-based, joyful code, SOLID alternative, North
