---
id: mj-9ms1prjg
slug: regular
name:
  zh: 常规体（Regular）
  en: Regular font style
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体的常规字重（400）或直立的非斜体样式
  en: The normal, upright, standard-weight variant of a type design, as opposed to its bold or italic versions.
checklist:
  - id: p1
    zh: 作为字重，指常规字重，通常为 font-weight 400
    en: As a weight, it is the regular weight, usually font-weight 400
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 作为样式，指直立（罗马）形式，非斜体非倾斜体
    en: As a style, it is the upright/roman, non-italic, non-oblique form
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在 CSS 中样式叫 normal
    en: 'In CSS the style is called normal (font-style: normal)'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 最好说“regular roman”等，避免单独用 regular
    en: Clearer to say “regular roman” or “regular italic” than “regular” alone
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: italic
    boundary:
      zh: 斜体是倾斜的、用来强调的样式，常规体是直立样式
      en: Italic is the slanted style used for emphasis, whereas Regular font style is the upright style
    src: ai-draft-claude-sonnet-5-5
  - term: weight
    boundary:
      zh: 字重指笔画粗细这一整个维度，常规体只是其中常规的一档
      en: Font weight is the whole stroke-thickness scale; Regular font style is just the normal point on it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: upright
    lang: en
    src: google-fonts-knowledge
  - text: 常规字重
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 正常字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 直立体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不加粗不斜体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: normal weight font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: upright non-italic text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font-weight 400
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Regular
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use the Regular style: font-weight 400 and upright (font-style: normal, not italic or oblique). Be explicit, e.g. “regular roman”, to avoid ambiguity.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: '使用常规体（Regular）：font-weight 为 400 且直立（font-style: normal，非斜体或倾斜体）。请写明如“regular roman”以避免歧义。'
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - weight
    - italic
    - oblique
    - style
    - typeface
    - width
    - condensed
    - wide
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:regular_upright
---

“Regular” can refer to the regular weight, usually assigned the font-weight value of 400 in CSS, or the regular/upright/roman (i.e., non-italic or oblique) style of a typeface.

When referring to this style it’s usually best to add clarity, by avoiding “regular” as a label on its own. When the typeface is changing between a roman and italic (or upright and cursive, or oblique), say “regular roman”, “regular italic” or “regular upright”. Note that in CSS, the style is referred to as “normal”; i.e., font-style: normal;.

“Regular” might also casually refer to type’s width when there are condensed or wide variants available, although this is less often named explicitly, and then more often is called “normal” as in “regular normal roman” or “bold condensed italic”.
