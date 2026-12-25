---
id: mj-kt2y282h
slug: bold
name:
  zh: 粗体
  en: Bold weight
type: visual-style
domains:
  - design/typography
definition:
  zh: 比常规字重更粗、常用来强调的字体字重
  en: A common weight of a typeface—one that’s heavier than a Regular, but not as heavy as an Extra Bold or Black.
checklist:
  - id: p1
    zh: 笔画比常规字重更粗
    en: Stroke is heavier than the Regular weight
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 比特粗或黑体字重更轻
    en: Lighter than Extra Bold or Black
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在CSS中对应font-weight 700
    en: Maps to font-weight 700 in CSS
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通常用于强调
    en: Typically used for emphasis
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: weight
    boundary:
      zh: 字重指字重这一整体属性，粗体只是其中一档具体字重
      en: Font weight is the whole thickness property; Bold weight is just one specific level of it.
    src: ai-draft-claude-sonnet-5-5
  - term: regular
    boundary:
      zh: 常规体是常规字重，通常为400，笔画比粗体细
      en: Regular font style is the normal weight, usually 400, with thinner strokes than Bold weight.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 加粗
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 粗字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体加粗
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 黑体加粗
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: bold text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: heavier font weight
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font-weight 700
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Bold
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use Bold (font-weight 700) for emphasis: a heavier stroke than Regular but lighter than Extra Bold or Black. Do not fake it by stretching or outlining.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 强调处使用粗体（Bold，font-weight 700）：笔画比常规字重粗，但比特粗或黑体轻。不要靠拉伸或描边来伪造。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - weight
    - typeface
    - stroke
    - regular
    - type-designer
    - axis
    - variable-fonts
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:bold
---

Bold is one of the most common weights of a typeface, always with a heavier stroke than the regular/upright version. Bold is commonly used for emphasis.

Exactly *how* much heavier than the weight that precedes it (usually Regular, but possibly Medium), and exactly how much lighter than the weight that follows (usually Extra Bold or Black) is arbitrary, and down to the discretion of the type designer. The weight axis of variable fonts puts more of this control into the hands of the end user, but, in CSS, Bold has the font-weight value of 700.
