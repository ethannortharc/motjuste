---
id: mj-00vsgf6s
slug: icon-font
name:
  zh: 图标字体
  en: Icon font
type: visual-style
domains:
  - design/typography
definition:
  zh: 只包含图标字形、不含字母数字的字体
  en: A font that exclusively contains icon glyphs rather than alphanumeric glyphs.
checklist:
  - id: p1
    zh: 字体文件只包含图标字形，不含字母数字字形
    en: The font file contains only icon glyphs, not alphanumeric glyphs
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 图标通过字体当作文字字符来渲染
    en: Icons are rendered as text characters using the font
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个图标是映射到某个字符或名称的字形
    en: Each icon is a glyph mapped to a character or name
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 例如 Material Icons 和 Material Symbols
    en: Examples include Material Icons and Material Symbols
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: icon-symbol
    boundary:
      zh: 图标与符号讲的是图形含义（具象或抽象），不是字体文件形式
      en: Icon & symbol concerns how literal or abstract a graphic is, not the font file format.
    src: ai-draft-claude-sonnet-5-5
  - term: material-symbols
    boundary:
      zh: Material Symbols 是一种具体的可变图标字体，图标字体是更宽泛的类别
      en: Material Symbols is one specific variable icon font; icon font is the broader category.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 用字体做的图标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体图标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: iconfont
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把图标当文字用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: icons as a font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font made of icons
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use an icon font (e.g. Material Symbols) for icons: a font containing only icon glyphs, rendered as text characters so size and color follow CSS text styles.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用图标字体（Icon font，如 Material Symbols）来显示图标：字体只含图标字形，以文字字符渲染，大小和颜色随 CSS 文本样式。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - glyph
    - variable-fonts
    - axis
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
upstream_key: google-fonts-knowledge:icon_font
---

An icon font is a font that exclusively contains icon glyphs rather than alphanumeric glyphs. A couple of examples are Material Icons and Material Symbols—both are icon fonts, although Material Symbols is a variable font, allowing for fine-tuning via variable axes.
