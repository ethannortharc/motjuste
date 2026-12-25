---
id: mj-a08wr59y
slug: occams-razor
name:
  zh: 奥卡姆剃刀
  en: Occam's Razor
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 解释相当时优先选假设最少的那个
  en: A principle that, among competing explanations, prefers the one with the fewest assumptions.
checklist:
  - id: p1
    zh: 在同等符合证据的解释中，选择假设最少的一个
    en: Among explanations that fit the evidence equally well, prefers the one with the fewest assumptions.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 是决定先检验哪个假设的取舍准则，而非证明较简单者为真
    en: Is a tie-breaker for choosing which hypothesis to test first, not a proof that the simpler one is true.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 衡量的是所设定的假设或实体数量，而非解释听起来多简短或容易
    en: Counts assumptions or entities posited, not how short or easy the explanation sounds.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 仅在各解释对数据同样适用时成立；更简单但不符数据的解释应被淘汰
    en: Applies only when the competing explanations explain the data equally well. A simpler account that fails the data loses.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 是可被新证据推翻的启发式准则，真实原因可能很复杂
    en: Is a heuristic that can be overridden by new evidence; the real cause may be complex.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: kiss-principle
    boundary:
      zh: KISS 要求方案本身保持简单，而奥卡姆剃刀用于在解释中选假设最少者
      en: KISS keeps solutions simple, while Occam's Razor picks among explanations by fewest assumptions
    src: ai-draft-claude-sonnet-5-5
  - term: yagni
    boundary:
      zh: YAGNI 针对未来需求，不要构建无法证明需要的东西
      en: 'YAGNI applies to future requirements: don''t build what you can''t justify'
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Occam's Razor (also spelled Ockham's Razor)
    lang: en
    src: semantic-anchors
  - text: Law of Parsimony
    lang: en
    src: semantic-anchors
  - text: Principle of Parsimony
    lang: en
    src: semantic-anchors
  - text: lex parsimoniae
    lang: en
    src: semantic-anchors
  - text: Entities should not be multiplied beyond necessity
    lang: en
    src: semantic-anchors
  - text: 如无必要勿增实体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 最简单解释优先
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简约原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别把事情想复杂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: simplest explanation wins
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fewest assumptions rule
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Occam''s Razor: among competing explanations that fit the evidence, prefer the one with the fewest assumptions, then verify it. Do not treat simplicity as proof.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 运用奥卡姆剃刀（Occam's Razor）：在都符合证据的多种解释中，优先选择假设最少的，再加以验证，不要把简单当作证明。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - kiss-principle
    - yagni
    - five-whys
    - mece
    - devils-advocate
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:occams-razor
---

### Core concepts

- **Core rule:** Among explanations that fit the facts equally well, prefer the one that needs the fewest assumptions
- **What it is *not*:** Proof that the simpler explanation is true, or leave to ignore facts that do not fit
- **How it is used:** To choose which hypothesis to test first, and to strip assumptions that explain nothing
- **Limits and counters:** Some causes are plural: a patient can have two illnesses at once, and the simplest account then leaves one out

### When to use

- Debugging: triage competing theories of a bug before instrumenting for all of them
- Architecture review: challenge proposals that introduce new components to explain observed requirements
- Root-cause analysis: pair with Five Whys to avoid stopping at an elaborate but unjustified explanation
- Incident response: the outage likely has *one* cause matching the data, not a conspiracy
- Requirements clarification: pick the interpretation that requires fewest hidden assumptions about the user
- LLM prompting: ask the model to prefer the explanation with the fewest moving parts when diagnosing

### Key proponents

William of Ockham (c. 1287–1347, _Summa Logicae_, _Quodlibetal Questions_); the principle predates Ockham in Aristotle and Scotus but carries his name due to his repeated methodological use of it. Modernised by Bertrand Russell and formalised as minimum-description-length / Bayesian simplicity priors in 20th-century philosophy of science.

Keywords: heuristic, parsimony, epistemology, simplicity, hypothesis-selection
