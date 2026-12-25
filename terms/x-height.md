---
id: mj-nzt6b61m
slug: x-height
name:
  zh: x 高度
  en: X-height
type: visual-style
domains:
  - design/typography
definition:
  zh: 小写字母主体从基线到顶部的高度
  en: The height of the lowercase characters that have no ascenders nor descenders, which indicates how tall or short the type appears.
checklist:
  - id: p1
    zh: 从基线量到 x、y、z 等平顶小写字母的顶部
    en: Measured from the baseline to the top of flat lowercase glyphs like x, y, z
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不包含上伸部分和圆形溢出
    en: Excludes ascenders and overshoot
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 反映无上伸、下伸的小写字母高度
    en: Reflects the height of lowercase letters without ascenders or descenders
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: x 高度小，则上伸、下伸部分相对更长
    en: A small x-height means longer ascenders and descenders
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cap-height
    boundary:
      zh: 大写字母高度是大写字母从基线起的高度
      en: Cap height measures uppercase letters from the baseline.
    src: ai-draft-claude-sonnet-5-5
  - term: ascenders-descenders
    boundary:
      zh: 上伸/下伸是超出 x 高度的笔画部分
      en: Ascenders and descenders are the strokes extending beyond the x-height.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 小写字母高度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: x字高
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小写x的高度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字面大小
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: height of lowercase x
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: lowercase letter height
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Pay attention to x-height: the height of lowercase letters without ascenders or descenders, measured from the baseline. A larger x-height makes text look bigger and is usually discussed for legibility.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 注意 x 高度（x-height）：即无上伸、下伸的小写字母从基线起的高度。x 高度越大，文字看起来越大，常用于讨论易读性。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - typeface
    - uppercase-lowercase
    - character
    - ascenders-descenders
    - legibility
    - baseline
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:x_height
---

Although it’s based upon the height of the lowercase “x” glyph in a typeface, x-height also considers the height of the lowercase characters that have no ascenders nor descenders; this indicates how tall or short the type appears in typical lowercase or mixed-case settings.

Generally, conversations around x-height are about legibility, because a typeface with a small x-height has longer ascenders and descenders.

The x-height itself is measured from the type’s baseline to the height of lowercase glyphs, not including any ascender or overshoot. Because many glyphs have overshoots or rounded tops, the top of flat glyphs such as x, y, and z are easier to measure—hence “x-height.”
