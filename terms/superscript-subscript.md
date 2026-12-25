---
id: mj-f8tcv53f
slug: superscript-subscript
name:
  zh: 上标与下标
  en: Superscript & subscript
type: visual-style
domains:
  - design/typography
definition:
  zh: 比正文小、略高于或低于基线的文字
  en: Text formatted to appear smaller than the surrounding text, usually aligned slightly above the top (super) or bottom (sub) of regular type.
checklist:
  - id: p1
    zh: 文字比周围正文小
    en: Text is set smaller than the surrounding text
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 上标位置略高于正文顶部
    en: Superscript sits slightly above the top of regular type
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 下标位置略低于基线
    en: Subscript sits slightly below the baseline
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用于脚注标记、商标符号、公式或化学式
    en: Used for footnote marks, trademark symbols, equations or chemical formulas
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 有真字形时使用字体自带的上下标字形，而非缩小模拟
    en: Uses true superscript/subscript glyphs from the font when available, not faux scaling
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 小字挂在右上角
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: H2O 里的小 2
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 脚注小数字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 角标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: small raised text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tiny text below baseline
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: footnote number style
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use superscript and subscript: set smaller text slightly above the top (super) or below the baseline (sub), using the font''s true glyphs where available rather than scaled-down faux versions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用上标与下标（superscript & subscript）：文字比正文小，上标略高于正文顶部，下标略低于基线；优先使用字体自带的真字形，避免缩放模拟。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - text
    - type
    - glyph
    - font
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:superscript_subscript
---

Superscript is text formatted to appear smaller than the surrounding text and is usually aligned slightly above the top of the regular type; subscript is similar, but aligned slightly below the baseline. In English, superscript is commonly used to add references (for footnotes), copyright or trademark symbols, and in equations for scientific and mathematical texts. Subscript is mainly reserved for chemical compounds.

Superscript and subscript can be easily applied to text with controls in most user interfaces, from word processors to design applications.

Although it’s possible for software to synthesize the smaller sizes, it’s best to use the correct superscript and subscript glyphs in a font file, if they exist—much like avoiding faux small caps.
