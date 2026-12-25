---
id: mj-1r68fw30
slug: cap-height
name:
  zh: 大写字母高度（Cap height）
  en: Cap height
type: visual-style
domains:
  - design/typography
definition:
  zh: 大写字母从基线到平顶顶端的高度
  en: The height of a typeface’s uppercase letters, measured from the baseline to the top of the glyph.
checklist:
  - id: p1
    zh: 从基线量到平顶大写字母的顶端
    en: Measured from the baseline to the top of flat-topped uppercase glyphs
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通常略低于上伸部高度
    en: Usually slightly lower than the ascender height
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不同字体之间可能不同
    en: Can vary between typefaces
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: O、A 等圆形或尖顶大写字母会略微超出该高度
    en: Round and pointed capitals like O and A overshoot slightly above it
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: x-height
    boundary:
      zh: x 高度是无上伸、下伸的小写字母的高度，不是大写
      en: X-height is the height of lowercase letters without ascenders or descenders, not capitals
    src: ai-draft-claude-sonnet-5-5
  - term: line-height-leading
    boundary:
      zh: 行高是两行文字之间的垂直间距，而非字母本身的高度
      en: Line height is the vertical space between lines of type, not the height of a letter
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 大写字母高度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大写字高
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大写字母有多高
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体大写高度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: capital letter height
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: height of uppercase letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Align elements to the cap height: the distance from the baseline to the top of flat-topped uppercase letters. Remember round capitals like O overshoot slightly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按大写字母高度（Cap height）对齐：即从基线到平顶大写字母顶端的距离。注意 O 等圆形大写字母会略微超出。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - uppercase-lowercase
    - baseline
    - glyph
tasks:
  - id: visual-style/type-handbook
    prompt: 'Write a section (about 200 words) of the typography handbook of a product design team, with one concrete example and one practical rule. Topic: {{term}}. Reply with the section only.'
    output: text
    zh: 给产品设计团队的排版手册写一节（约 200 词），带一个具体例子和一条实用规则，主题：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:cap_height
---

Cap height is the height of a typeface’s uppercase letters, measured from the baseline to the top of flat-topped glyphs. This is usually slightly lower than the ascender height, and cap height can vary between typefaces.

Note that due to optical illusion, round and pointed capitals (for instance the O and A) will extend a little above the cap height to make them appear as tall as the flat-topped capitals.
