---
id: mj-x03nj389
slug: family
name:
  zh: 字体家族
  en: Font family
type: visual-style
domains:
  - design/typography
definition:
  zh: 同一字体设计下各种字重和样式的集合
  en: A collection of variations on a typeface design.
checklist:
  - id: p1
    zh: 基于同一个核心字体设计
    en: Built on one core typeface design
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 包含多个字重和样式，每个都是一个字体
    en: Contains multiple weights and styles as separate fonts
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通常含常规、斜体、粗体、粗斜体
    en: Usually includes Regular, Italic, Bold and Bold Italic
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 大型家族字重从极细到极粗
    en: Larger families range from very light to very heavy weights
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: typeface
    boundary:
      zh: 字体是一套字的视觉设计，字体家族是它所有变体的集合
      en: Typeface is the core design itself; a family is the full set of its variations
    src: ai-draft-claude-sonnet-5-5
  - term: variable-fonts
    boundary:
      zh: 可变字体把多个字重和样式放进单个字体文件
      en: Variable fonts pack multiple weights and styles into a single font file
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: type family
    lang: en
    src: google-fonts-knowledge
  - text: 字体系列
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 同一字体的各种粗细
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字族
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体全家桶
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: set of weights and styles
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Family
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a single font family (type family) with its Regular, Italic, Bold and Bold Italic variants, and add lighter or heavier weights only if the family provides them.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用同一个字体家族（font family），包含常规、斜体、粗体、粗斜体；仅在该家族提供时才使用更细或更粗的字重。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - weight
    - style
    - font
    - regular
    - italic
    - bold
    - variable-fonts
    - serif
    - sans-serif
    - slab-serif
    - monospaced
    - superfamily
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:family_or_type_family_or_font_family
---

If we consider a typeface to be the core design, then the different weights and styles could be said to be instances of that design, and together they form a family (or type family, or font family).

Although we’re always keen to explain the seemingly subtle difference between a typeface (the thing you see) and a font (the thing you use), “font family” is a valid term because each variation is indeed a font.

Most families include Regular, Italic, Bold, and Bold Italic fonts; however, the most robust families will include weights that vary from the very light (e.g. Hairline) to the very heavy (e.g. Ultra), and everything in between. With variable fonts, the traditional notion of the family becomes less relevant, because those weights and styles are baked right into the core font file itself.
