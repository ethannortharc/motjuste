---
id: mj-g2akvxd3
slug: reversed-out
name:
  zh: 反白文字
  en: Reversed-out
type: visual-style
domains:
  - design/typography
definition:
  zh: 在深色背景上放白色或浅色文字
  en: The scenario of setting white or light-colored type on top of a black or dark-colored background.
checklist:
  - id: p1
    zh: 文字是白色或浅色
    en: Text is white or light-colored
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 文字背后的背景是黑色或深色
    en: The background behind the text is black or dark-colored
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 浅色文字相当于深色底中镂空出来的部分
    en: The light text reads as the unprinted or empty part against the dark surround
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: grade
    boundary:
      zh: 灰度级是微调字重以让文字在不同媒介或场景下看起来一致，反白只是其中一种需要调整的情形
      en: Font grade is a slight weight adjustment to keep type looking consistent across media; reversed-out is one situation that calls for it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 黑底白字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 深色背景浅色字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 镂空文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反色文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: white text on dark background
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: light text on black
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: knockout text
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Set the text reversed-out: white or light-colored type on a black or dark background. Consider slightly adjusting font weight or grade so the type does not look too heavy or bloated.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 文字使用反白（reversed-out）：在黑色或深色背景上放置白色或浅色文字，并考虑略微调整字重或字重等级（grade），避免文字显得过粗或发胀。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:reversed_out
---

When white or light-colored type is set on top of a black or dark-colored background, it’s said to be reversed-out. The term is derived from graphic design, where the white is usually the part of the paper without ink; the surrounding dark colours are the places where the ink lies.

Depending on the medium, this can have some side effects that are worth considering. In print, the darker ink may bleed into the white type, making the type appear less heavy than intended (and perhaps even missing some details, such as thin strokes in high-contrast typefaces). On screen, the reverse is true: Light type will appear to shine out from a dark background and will appear heavier. In physical signage, depending on the light source, letterforms may also appear bloated.

A way of counteracting these effects is to slightly increase or decrease the font weight (or grade). We detail this approach in our article, “Exploring typefaces with multiple weights or grades.”
