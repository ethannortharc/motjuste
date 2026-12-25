---
id: mj-90p0p71y
slug: inverted-pyramid-style
name:
  zh: 倒金字塔写作
  en: Inverted Pyramid Style
type: writing
domains:
  - communication/presentation
definition:
  zh: 先写最重要的信息，再按重要性递减补充细节
  en: A writing structure that leads with the most newsworthy facts and adds detail in decreasing order of importance.
checklist:
  - id: p1
    zh: 最重要的先写：开头给出核心的谁、什么、何时、何地、为何，再按重要性递减补充细节
    en: 'Most newsworthy first: Lead with the essential who/what/when/where/why, then present supporting detail in decreasing order of importance'
  - id: p2
    zh: 随时可停读：读者在任何位置停下都已获得最重要信息，后文只增加深度，不是前提
    en: 'Stop-anywhere readability: The reader can stop at any point and still have the most important information — later paragraphs add depth, not prerequisites'
  - id: p3
    zh: 长而可删的尾部：不同于精炼摘要，正文可带大量引语、背景和上下文，编辑或读者可从底部删去而不丢失核心
    en: 'Long, prunable tail: the body may carry quotes, background and context that can be cut from the bottom without losing the core'
  - id: p4
    zh: 对比BLUF：BLUF要求短消息且结论先行；倒金字塔同样前置结论，但允许冗长的可选后续内容
    en: 'Contrast with BLUF: BLUF demands a short message with the bottom line up front; the Inverted Pyramid front-loads the conclusion but allows an extended, optional remainder'
  - id: p5
    zh: 对比金字塔原理：明托金字塔构建读者应完整跟随的MECE论证；倒金字塔优化的是略读和提前退出，而非完整性
    en: 'Contrast with the Pyramid Principle: Minto''s pyramid builds a complete argument to be followed to the end; the inverted pyramid is made for skimming and leaving early'
confusables:
  - term: bluf
    boundary:
      zh: BLUF 要求短消息、结论放最前，不带可裁剪的长尾
      en: BLUF is a short message with the bottom line first, without a long prunable tail.
    src: ai-draft-claude-sonnet-5-5
  - term: pyramid-principle
    boundary:
      zh: 金字塔原理是读者需完整阅读的结构化论证，而非供略读的递减式排列
      en: The Pyramid Principle builds a complete structured argument to be read in full, not a decreasing-importance layout for skimming.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: News Style
    lang: en
    src: semantic-anchors
  - text: Front-Loading
    lang: en
    src: semantic-anchors
  - text: 新闻体写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 结论先行加递减细节
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重要的放最前面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 新闻稿写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: news writing structure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: most important first writing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write in Inverted Pyramid style: lead with the essential who/what/when/where/why, then add details in decreasing order of importance. Make every paragraph skippable so the reader can stop anywhere, and let background sit in a tail that can be cut.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用倒金字塔写作（Inverted Pyramid Style）：开头先给出核心的谁、什么、何时、何地、为何，再按重要性递减补充细节。每段都可跳过，读者在任何位置停下都不丢要点，背景放在可裁剪的尾部。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - bluf
    - pyramid-principle
    - diataxis-framework
tasks:
  - id: writing/news-article
    prompt: 'Write a news article (about 300 words) about a city council vote to close the main shopping street to cars on weekends. Structure: {{term}}. Reply with the article only.'
    output: text
    zh: 写一篇约 300 词的新闻：市议会投票决定周末禁止汽车驶入主商业街，结构：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:inverted-pyramid-style
---

### Core concepts

- **Most newsworthy first:** Lead with the essential who/what/when/where/why, then present supporting detail in decreasing order of importance
- **Stop-anywhere readability:** The reader can stop at any point and still have the most important information — later paragraphs add depth, not prerequisites
- **Long, prunable tail:** Unlike a tight summary, the body may carry a long tail of quotes, background, and context that an editor (or reader) can cut from the bottom without losing the core
- **Contrast with BLUF:** BLUF demands a short message with the bottom line up front; the Inverted Pyramid front-loads the conclusion but allows an extended, optional remainder
- **Contrast with the Pyramid Principle:** Minto's Pyramid builds a complete, MECE argument the reader should follow fully; the Inverted Pyramid optimizes for skimming and early exit, not for completeness

### When to use

- News-style announcements, release notes, incident updates, changelog entries
- Any text where readers skim and many will stop after the first lines
- LLM-generated summaries that should front-load the takeaway

### When not to use

- Arguments that must be followed in full → use the Pyramid Principle
- Ultra-short, single-message contexts → use BLUF
- Narrative or suspense-driven writing where withholding is intentional

### Key proponents

Journalistic convention attributed to late-19th-century American wire-service reporting (telegraph cost and editing pressure); a standard taught in journalism and technical writing

Keywords: inverted-pyramid, journalism, writing, progressive-disclosure, news-style
