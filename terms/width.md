---
id: mj-37h89ffr
slug: width
name:
  zh: 字宽
  en: Font width
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体字符所占的横向空间大小
  en: The amount of horizontal space taken up by a typeface’s characters.
checklist:
  - id: p1
    zh: 描述字符占用的横向空间
    en: Describes horizontal space taken by characters
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 范围从窄体到宽体
    en: Ranges from condensed to wide
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可变字体可通过字宽轴提供包括中间值的宽度
    en: Variable fonts can offer widths via a width axis, including in-between values
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 多数字体中更粗的字重通常更宽
    en: Heavier weights usually take more width than regular
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: condensed
    boundary:
      zh: 窄体指字宽较窄的一类变体，而字宽是整个度量范围
      en: Condensed typeface is one narrow variant on the width spectrum, not the measure itself.
    src: ai-draft-claude-sonnet-5-5
  - term: wide
    boundary:
      zh: 宽体指字宽较大的一类变体，而字宽是整个度量范围
      en: Extended typeface is one broad variant on the width spectrum, not the measure itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体宽度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字符宽窄
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体胖瘦
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 宽度轴
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: how wide a typeface is
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Width
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Set the typeface width deliberately, from condensed to wide. If using a variable font, adjust its width axis, and remember bolder weights usually take more horizontal space.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请有意选择字体字宽（Width），范围从窄体到宽体。若使用可变字体，可调整字宽轴；注意较粗字重通常更宽。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - character
    - condensed
    - wide
    - font
    - variable-fonts
    - type-foundry
    - instance
    - axis
    - weight
    - multiplexed
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:width
---

Width is the result of how much horizontal space is taken up by a typeface’s characters. A condensed face takes up considerably less space than a wide one.

Although different widths of a single typeface family have traditionally been separated out into individual font files, variable fonts allow foundries to distribute all widths in one unified file. Variable fonts also give freedom to the end user (the designer) to use bespoke widths in between the pre-defined instances by adjusting a variable font’s width axis.

It’s also worth noting that in the majority of typefaces, a font’s weight affects its width: A bold style normally takes up more horizontal space than a regular style. The exception to this rule is a multiplexed design.
