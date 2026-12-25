---
id: mj-f5h3amby
slug: curse-of-knowledge
name:
  zh: 知识的诅咒
  en: Curse of Knowledge
type: writing
domains:
  - communication/presentation
definition:
  zh: 懂了之后就想不起不懂时的感受
  en: A cognitive bias that makes it hard for knowledgeable people to imagine what it is like not to know something.
checklist:
  - id: p1
    zh: 懂了就回不去：一旦理解某事，就很难还原不懂时的状态，新手的心理状态变得无法触及
    en: 'Knowing makes un-knowing impossible: Once you understand something, you cannot easily reconstruct what it was like not to know it; the mental state of the novice becomes inaccessible.'
  - id: p2
    zh: 高估共同背景：专家总以为听众具备其实并不具备的背景、词汇和中间步骤
    en: 'Overestimated shared context: Experts systematically assume the audience holds background, vocabulary, and intermediate steps that the audience does not actually have.'
  - id: p3
    zh: 术语不解释、步骤被跳过：表现为未定义的晦涩术语，以及作者心领神会而读者看不出的逻辑环节
    en: 'Unexplained jargon and skipped steps: The bias surfaces as opaque terms left undefined and logical links the writer "divines" but the reader cannot.'
  - id: p4
    zh: 共情缺口：问题在于没有推想受众实际的知识状态，而不是受众不够聪明
    en: 'Empathy gap: A failure to model the audience''s actual knowledge state, not a failure of the audience''s intelligence.'
  - id: p5
    zh: 解药是显性化：把隐含假设说明白，定义术语，补全跳过的步骤，并用有代表性的读者而非自己来检验
    en: 'Antidote — surface and externalize: Make hidden assumptions explicit, define terms, spell out skipped steps, and test against a representative reader instead of yourself.'
confusables:
  - term: feynman-technique
    boundary:
      zh: 费曼技巧是用简单语言复述来检验理解的学习方法，不是认知偏差
      en: Feynman Technique is a learning method that tests understanding by explaining simply; it is not a bias.
    src: ai-draft-claude-sonnet-5-5
  - term: bluf
    boundary:
      zh: BLUF 是把结论放最前的写作结构，不涉及读者知识预设
      en: BLUF is a structure putting the conclusion first; it does not address assumptions about reader knowledge.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Curse of Expertise
    lang: en
    src: semantic-anchors
  - text: Knowledge Gap Bias
    lang: en
    src: semantic-anchors
  - text: 专家想不到新手不懂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文档太跳跃
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 默认读者都懂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 专家盲区
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: experts forget what beginners know
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: assuming the reader knows
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Check this text for the curse of knowledge: flag undefined jargon, skipped steps and hidden assumptions, and rewrite for a reader who lacks the background.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请检查这段文字是否有知识的诅咒（Curse of Knowledge）：找出未定义的术语、被跳过的步骤和隐含假设，并改写成背景知识不足的读者也能看懂的版本。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - feynman-technique
    - blooms-taxonomy
    - bluf
    - inverted-pyramid-style
tasks:
  - id: writing/explain-to-finance
    prompt: |-
      Rewrite this paragraph from an engineer's design document so the finance team can follow it, then add a short note (under 100 words) to the engineer on what you changed and why. Approach: {{term}}.

      Paragraph:
      "We're moving the ledger service off the monolith onto an event-driven topology. Writes go through the outbox to Kafka, consumers are idempotent, and the read side is eventually consistent, so p99 staleness on the balance projection should stay under 2s. Cutover is a strangler-fig rollout behind a flag, with dual writes and a reconciliation job until we hit parity."

      Reply with the rewritten paragraph and the note only.
    output: text
    zh: 把工程师设计文档里的一段话改写给财务团队看，再给工程师写一段不超过 100 词的说明，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:curse-of-knowledge
---

### Core concepts

- **Knowing makes un-knowing impossible:** Once you understand something, you cannot easily reconstruct what it was like not to know it; the mental state of the novice becomes inaccessible.
- **Overestimated shared context:** Experts systematically assume the audience holds background, vocabulary, and intermediate steps that the audience does not actually have.
- **Unexplained jargon and skipped steps:** The bias surfaces as opaque terms left undefined and logical links the writer "divines" but the reader cannot.
- **Empathy gap:** A failure to model the audience's actual knowledge state, not a failure of the audience's intelligence.
- **Antidote — surface and externalize:** Make hidden assumptions explicit, define terms, spell out skipped steps, and test against a representative reader instead of yourself.

### When to use

- Reviewing documentation, tutorials, or onboarding material for an audience less expert than the author
- Diagnosing why an explanation, talk, or error message confuses its readers
- Teaching: deciding which steps and terms must be made explicit rather than assumed
- Prompting an LLM to write for a non-expert audience, or to surface and state its own assumptions and defined terms
- Code review of comments, API docs, and commit messages that assume too much context

### Criticism and later changes

- Steven Pinker reframed the bias as a writing problem in "The Sense of Style" (2014), calling it "the single best explanation I know of why good people write bad prose" and prescribing testing prose against a representative reader — the framing most likely to dominate present-day discussion of the term outside economics

### Key proponents

Colin Camerer, George Loewenstein, Martin Weber ("The Curse of Knowledge in Economic Settings: An Experimental Analysis", Journal of Political Economy 97(5):1232-1254, 1989 — coined the term); Chip Heath, Dan Heath ("Made to Stick", 2007 — popularized it, citing Elizabeth Newton's 1990 "tappers and listeners" study); Steven Pinker ("The Sense of Style", 2014 — names it the chief cause of bad writing)

Keywords: cognitive-bias, communication, audience, jargon, empathy-gap
