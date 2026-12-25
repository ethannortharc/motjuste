---
id: mj-qqrq1crz
slug: style
name:
  zh: 字体样式
  en: Font style
type: visual-style
domains:
  - design/typography
definition:
  zh: 同一字体内的正体、斜体、小型大写等变体
  en: Regular, italic, oblique, and small caps are all examples of styles that can exist within a single typeface.
checklist:
  - id: p1
    zh: 是单一字体家族内的变体
    en: A variant that exists within a single typeface
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 例如正体、斜体、倾斜体和小型大写
    en: Examples include regular, italic, oblique, and small caps
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在 CSS 中用 font-style 在 normal、italic、oblique 间切换
    en: In CSS, switched with font-style between normal, italic, and oblique
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: italic
    boundary:
      zh: 斜体只是样式之一，是专门设计的倾斜强调字形
      en: 'Italic is just one style: a slanted form designed for emphasis.'
    src: ai-draft-claude-sonnet-5-5
  - term: oblique
    boundary:
      zh: 倾斜体只是样式之一，是正体的倾斜版本
      en: 'Oblique type style is just one style: a slanted version of the Roman.'
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 斜体正体切换
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体变体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: italic or regular variant
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Style
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Specify the type style (normal, italic, oblique, or small caps) within the chosen typeface; in CSS use font-style for normal, italic, or oblique.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在所选字体内指定字体样式（Style），如正体、斜体、倾斜体或小型大写；CSS 中用 font-style 设置 normal、italic 或 oblique。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - regular
    - italic
    - oblique
    - small-caps
    - stylistic-sets
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:style
---

In CSS, the font-style property is most commonly used to switch between normal (i.e., upright) and italic or oblique type.
