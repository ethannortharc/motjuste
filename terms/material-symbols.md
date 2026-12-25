---
id: mj-etya3j8e
slug: material-symbols
name:
  zh: Material Symbols（Material 图标字体）
  en: Material Symbols
type: visual-style
domains:
  - design/typography
definition:
  zh: 谷歌的可变图标字体，一个文件含两千多个图标
  en: The variable version of the Material Icons font, combining over 2,000 glyphs into a single font file with a wide range of design variants.
checklist:
  - id: p1
    zh: 一个可变图标字体，每个图标是一个字形，用名称作连字输入（如 format_bold）
    en: One variable icon font in which each icon is a glyph, typed by its name as a ligature (for example format_bold)
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 有描边、圆角、尖角三种样式，各自作为单独的字体族加载
    en: Comes in three styles, Outlined, Rounded and Sharp, each loaded as its own font family
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 通过可变轴调整字重、填充、光学尺寸和等级
    en: Variable axes adjust weight, fill, optical size, and grade
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可通过 Google Fonts 获取
    en: Available through Google Fonts
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: icon-font
    boundary:
      zh: 图标字体是泛指只含图标字形的字体，Material Symbols 是其中一个具体的可变版本
      en: Icon font is the generic category of fonts holding only icon glyphs; Material Symbols is one specific variable example
    src: ai-draft-claude-sonnet-5-5
  - term: variable-fonts
    boundary:
      zh: 可变字体是通用格式，Material Symbols 是用该格式制作的图标字体
      en: Variable fonts is the general format; Material Symbols is an icon font built with it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 谷歌图标字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Material 可变图标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 谷歌图标库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Material Design 图标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Google variable icon font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Material Icons variable version
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use Material Symbols, the variable icon font from Google Fonts. Pick Outlined, Rounded, or Sharp, and tune weight, fill, optical size, and grade to match the surrounding text.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Material Symbols（谷歌的可变图标字体）：选择描边、圆角或尖角样式，并调整字重、填充、光学尺寸和等级，以匹配周围文字。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - icon-font
    - font
    - variable-fonts
    - glyph
    - axis
    - type
tasks:
  - id: visual-style/editor-toolbar
    prompt: 'Write the HTML and CSS for a text editor toolbar with bold, italic, link, image, undo and redo buttons. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写文本编辑器的工具栏（加粗、斜体、链接、图片、撤销、重做）的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:material_symbols
---

Google Fonts offers two collections as icon fonts: Material Icons and Material Symbols. The Material Symbols font is the variable version of the Material Icons font, combining over 2,000 glyphs into a single font file with a wide range of design variants, adjusted by variable axes.

Both Material Icons and Material Symbols support three styles: Outlined, Rounded, and Sharp. Material Icons also supports a two-tone and a filled version. However, the variable axes in Material Symbols allow for further refinement. The axes allow you to vary weight, fill, optical size, and grade. This fine level of control allows the icons to be adjusted to perfectly match any type they might sit alongside.

Material Symbols can also be incorporated into working design files thanks to the official Figma plugin.
