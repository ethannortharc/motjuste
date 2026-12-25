---
id: mj-sr6xe3gr
slug: aida-model
name:
  zh: AIDA 模型
  en: AIDA Model
type: writing
domains:
  - communication/presentation
definition:
  zh: 注意、兴趣、欲望、行动四步递进的说服文案结构
  en: A four-stage persuasion model, Attention, Interest, Desire, Action, that guides an audience step by step toward a response.
checklist:
  - id: p1
    zh: 注意：先抓住注意力，用标题、钩子或视觉让受众停下来
    en: 'Attention: First *capture awareness* — a headline, hook, or visual that makes the audience stop and notice.'
  - id: p2
    zh: 兴趣：通过切中读者的问题、好奇或利益来保持关注
    en: 'Interest: *Hold engagement* by making the message relevant — speak to the reader''s problem, curiosity, or benefit so they keep reading.'
  - id: p3
    zh: 欲望：用利益、证据、情感和化解异议，把“相关”变成“我想要”
    en: 'Desire: *Create wanting* — turn "this is relevant" into "I want this" through benefits, proof, emotion, and addressing objections.'
  - id: p4
    zh: 行动：给出单一明确的下一步号召（购买、注册、回复）
    en: 'Action: *Prompt a single, clear next step* — the call to action (buy, sign up, reply).'
  - id: p5
    zh: 顺序漏斗：各阶段有先后且逐步收窄，层层筛选受众
    en: 'A sequential funnel: The stages are ordered and narrowing — each filters the audience to the next.'
  - id: p6
    zh: 效果层级模型：AIDA 是描述说服从不知道到转化的步骤模型家族中最知名的一个，是经验法则而非实测
    en: 'A hierarchy-of-effects model: the best-known of the step models of how persuasion moves a person from unaware to converted; a rule of thumb, not a measured law'
confusables:
  - term: bluf
    boundary:
      zh: BLUF 开头先给结论，而 AIDA 是循序渐进铺垫到行动
      en: BLUF states the conclusion first, whereas AIDA builds step by step toward the action.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Attention, Interest, Desire, Action
    lang: en
    src: semantic-anchors
  - text: AIDA Funnel
    lang: en
    src: semantic-anchors
  - text: Hierarchy of Effects
    lang: en
    src: semantic-anchors
  - text: AIDAS (+Satisfaction)
    lang: en
    src: semantic-anchors
  - text: AIDCA / AIDCAS (+Conviction)
    lang: en
    src: semantic-anchors
  - text: AIDA-R (+Retention)
    lang: en
    src: semantic-anchors
  - text: 注意兴趣欲望行动
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 营销漏斗四步法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文案四步法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 爱达模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: copywriting funnel formula
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the copy using the AIDA model: grab Attention with a hook, hold Interest with relevance, build Desire with benefits and proof, then end with one clear Action.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用AIDA模型（AIDA Model）组织文案：用钩子抓住注意（Attention），用相关性保持兴趣（Interest），用利益和证据激发欲望（Desire），最后给出一个明确行动（Action）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - inverted-pyramid-style
    - pyramid-principle
    - bluf
tasks:
  - id: writing/sales-letter
    prompt: 'Write a one-page sales letter (about 300 words) for a height-adjustable standing desk. Structure: {{term}}. Reply with the letter only.'
    output: text
    zh: 给一款升降桌写一页销售信（约 300 词），结构：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:aida-model
---

### Core concepts

- **Attention:** First *capture awareness* — a headline, hook, or visual that makes the audience stop and notice. Nothing else works until this stage lands.
- **Interest:** *Hold engagement* by making the message relevant — speak to the reader's problem, curiosity, or benefit so they keep reading.
- **Desire:** *Create wanting* — turn "this is relevant" into "I want this" through benefits, proof, emotion, and addressing objections.
- **Action:** *Prompt a single, clear next step* — the call to action (buy, sign up, reply). Without an explicit ask, the funnel leaks at the end.
- **A sequential funnel:** The stages are ordered and narrowing — each filters the audience to the next. The model's value is forcing copy to do each job in turn rather than jumping to the ask.
- **A hierarchy-of-effects model:** AIDA is the best-known member of a family of step-models describing how persuasion moves a person from unaware to converted; it is a heuristic, not a measured cognitive law.

### When to use

- Structuring marketing copy, landing pages, ads, cold emails, or pitch openings
- Reviewing a draft for a missing stage — most often a weak hook (Attention) or an absent call to action (Action)
- LLM prompting for persuasive text: "Write this product announcement using the AIDA model"
- Sequencing a sales conversation from hook to close

### When not to use

- Informational or reference writing where persuasion is not the goal — use BLUF or the Inverted Pyramid instead
- As a measured model of buyer psychology — it is a copywriting heuristic, not validated cognitive science
- Long, relationship-based B2B sales, where multi-touch journeys outgrow a single linear funnel

### Criticism and later changes

- Robert Heath & Paul Feldwick, "Fifty years using the wrong model of advertising" (International Journal of Market Research, 2008) — the rational, sequential persuasion model behind AIDA misrepresents how advertising actually works: largely through emotional, low-attention processing rather than attentive information processing
- Demetrios Vakratsas & Tim Ambler, "How Advertising Works: What Do We Really Know?" (Journal of Marketing, 1999) — reviewing over 250 studies, they found little empirical support for any fixed hierarchy of effects and recommended abandoning the hierarchy concept as a planning assumption
- The model's age is part of the critique: AIDA originates around 1898, pre-dating formal marketing science, yet still dominates campaign planning — precisely the persistence Heath and Feldwick criticize

### Key proponents

Commonly attributed to E. St. Elmo Lewis (1898), an American advertising advocate; popularised in 20th-century advertising and sales literature

Keywords: aida, marketing-funnel, copywriting, persuasion, advertising, conversion, attention-interest-desire-action
