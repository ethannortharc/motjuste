---
id: mj-kgkwyrtc
slug: opentype
name:
  en: OpenType
type: visual-style
domains:
  - design/typography
definition:
  zh: 微软和Adobe开发的字体格式，支持更多排版功能
  en: A font technology and associated font format, developed by Microsoft and Adobe, which allows the end user to access additional features in a font.
checklist:
  - id: p1
    zh: 一种字体格式，字体文件在 OpenType 表里带有可选的排版特性（.otf、.ttf，网页上用 WOFF2）
    en: A font format whose files carry optional typographic features in OpenType tables (.otf, .ttf, or WOFF2 on the web)
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 提供可选功能，如字距调整、连字、数字样式和风格组
    en: Exposes optional features such as kerning, ligatures, numerals and stylistic sets
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 功能可由用户或通过CSS开启或关闭
    en: Features can be switched on or off by the user or via CSS
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 按场合选用特性，如表格用等宽数字、正文用比例数字、缩写用小型大写字母
    en: Features are chosen by context, such as tabular figures in tables, proportional figures in running text and small caps for abbreviations
    src: ai-draft-claude-opus-5-5
confusables:
  - term: font-format
    boundary:
      zh: 字体格式泛指各种字体文件类型，OpenType 只是其中一种并带有额外排版功能
      en: Font file format is the general idea of a font file type; OpenType is one specific format with extra typographic features
    src: ai-draft-claude-sonnet-5-5
  - term: variable-fonts
    boundary:
      zh: 可变字体是单个字体含多种变体，是 OpenType 的一项扩展而非整个技术
      en: Variable fonts put multiple variations in one font; they are an extension of OpenType, not the whole technology
    src: ai-draft-claude-sonnet-5-5
  - term: ligature
    boundary:
      zh: 连字只是一个把多个字符合并成新字形的字形，是 OpenType 可提供的功能之一
      en: A ligature is a single combined glyph, just one of the features OpenType can expose.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 高级字体格式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 支持连字的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: OTF字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体特性技术
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: OTF font features
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font format with ligatures
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use OpenType font features (OpenType) such as kerning, ligatures and proper numerals, enabled explicitly via font-feature-settings or font-variant properties.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 OpenType 字体特性（OpenType），如字距调整、连字和合适的数字样式，并通过 font-feature-settings 或 font-variant 显式开启。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - font-format
    - kerning-kerning-pairs
    - ligature
    - numerals
    - variable-fonts
tasks:
  - id: visual-style/annual-report
    prompt: 'Write the HTML and CSS for a page of a company''s annual report with running text, a table of financial figures and abbreviations such as CEO and EBITDA. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写公司年报中一页的 HTML 和 CSS，有正文、财务数字表格和 CEO、EBITDA 这类缩写，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:open_type
---

OpenType is a font technology and associated font format, developed by Microsoft and Adobe in the 1990s, which allows the end user to access additional features in a font.

OpenType became widely adopted on the web around 2010–2015, bringing previously print-specific features such as kerning, ligatures, numerals, etc. to websites.

OpenType was recently expanded to allow for variable fonts, whose proper term is OpenType Font Variations.
