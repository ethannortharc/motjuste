---
id: mj-pwp9bfdq
slug: color-fonts
name:
  zh: 彩色字体
  en: Color fonts
type: visual-style
domains:
  - design/typography
definition:
  zh: 单个字形里可以含有多种颜色的字体
  en: A font that can use multiple colors in a single glyph, rather than a flat single color used by non-color (monochromatic) fonts.
checklist:
  - id: p1
    zh: 单个字形可包含多种颜色
    en: A single glyph can contain multiple colors
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 默认颜色值存储在字体文件内部
    en: Default color values are stored inside the font file itself
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 设计师可以覆盖默认颜色
    en: The designer can override the default colors
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 区别于只用单一纯色的单色字体
    en: Differs from monochromatic fonts, which render in one flat color
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: color
    boundary:
      zh: 字色指排版中文字整体的浓淡灰度，与字形是否带颜色无关
      en: Typographic color is typographic color, the overall lightness or darkness of set text, unrelated to glyphs containing actual colors
    src: ai-draft-claude-sonnet-5-5
  - term: icon-font
    boundary:
      zh: 图标字体只含图标字形，通常单色，不是多色字形
      en: An icon font only contains icon glyphs and is usually single-colored, not multicolored glyphs
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 多色字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带颜色的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 渐变彩色文字字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 彩色文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: multicolor font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: chromatic fonts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font with colors in letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use a color font (chromatic font) where each glyph can contain multiple colors, with default colors embedded in the font file. Allow the designer to override those defaults.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用彩色字体（color fonts，即 chromatic fonts）：单个字形可包含多种颜色，默认颜色内置于字体文件中，设计师可以覆盖这些默认值。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - glyph
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:color_fonts
---

Color fonts (also known as chromatic fonts) can use multiple colors in a single glyph, rather than a flat single color used by non-color (monochromatic) fonts. The default color values are also contained within the font file itself, although these can be overridden by the designer.

Google Fonts now supports a growing number of color fonts in its library. To narrow the library selection to color fonts, visit fonts.google.com/?coloronly=true or press the “Show only color fonts” toggle.
