---
id: mj-3rsk46v0
slug: grotesque-neo-grotesque
name:
  zh: 怪诞体与新怪诞体（Grotesque / Neo-grotesque）
  en: Grotesque & Neo-grotesque
type: visual-style
domains:
  - design/typography
definition:
  zh: 早期无衬线体及其后更规整的演变风格
  en: The earliest sans-serif typefaces of the nineteenth century and their later, more regular and neutral successors such as Helvetica.
checklist:
  - id: p1
    zh: 属于无衬线字体风格
    en: Is a sans serif typeface style
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 怪诞体：较早的风格，字形略不规则、笔画有一定粗细变化，如 Akzidenz-Grotesk、Franklin Gothic
    en: 'Grotesque: the earlier style, with slightly irregular forms and some stroke contrast, such as Akzidenz-Grotesk or Franklin Gothic'
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 新怪诞体：较晚、更规整中性的风格，如 Helvetica、Univers
    en: 'Neo-grotesque: the later, more uniform and neutral style, such as Helvetica or Univers'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 按字形而非年代挑选：笔画均匀、开口较闭合、气质中性，不同于几何无衬线和人文无衬线
    en: 'Chosen for its letterforms rather than its date: even strokes, fairly closed apertures and a neutral tone, unlike geometric or humanist sans serifs'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: humanist
    boundary:
      zh: 人文主义体是另一类历史分类，源自罗马字形与手写笔迹，而非早期无衬线的怪诞体
      en: Humanist typeface is a different historical classification, drawing on Roman lettering and penmanship rather than early grotesque sans forms.
    src: ai-draft-claude-sonnet-5-5
  - term: sans-serif
    boundary:
      zh: 无衬线是更宽泛的类别，怪诞体只是其中最早的一支及其演变
      en: Sans serif is the broad category of typefaces without serifs; grotesque is only one early lineage within it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 早期无衬线体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 怪体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 瑞士风无衬线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 老式黑体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: early sans serif
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Helvetica-style sans
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: old grotesk fonts
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Grotesque or Neo-grotesque sans serif typeface: Grotesque has slightly irregular early-19th-century forms, while Neo-grotesque is the more refined mid-20th-century evolution, such as Work Sans.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用怪诞体或新怪诞体（Grotesque / Neo-grotesque）无衬线字体：Grotesque 带有19世纪初略不规则的字形，Neo-grotesque 则是20世纪中叶更精致的演变，如 Work Sans。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - sans-serif
    - type
    - classification
tasks:
  - id: visual-style/typeface-choice
    prompt: 'Choose the typefaces for the website of an architecture studio, and write the CSS font stacks and type scale, with a short comment on why you chose them. Typeface choice: {{term}}. Reply with the code only.'
    output: code
    zh: 给一家建筑事务所的网站选字体，写出 CSS 字体栈和字号阶梯，并简短注释理由，字体选择：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:grotesque_neo_grotesque
---

Grotesque was the first form of sans serif type. It appeared in the early 19th Century, and had a somewhat irregular and awkward form (hence the name). The more refined evolution of this style, popular in the mid 20th century, became known as Neo-grotesque.

Examples of Neo-grotesque typefaces include Space Grotesk and Work Sans.

However, it’s important to note that—like any historical classification—Grotesque typefaces that fit this style don’t necessarily come from this period in history.
