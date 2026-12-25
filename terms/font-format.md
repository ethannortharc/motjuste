---
id: mj-m8jkh8b8
slug: font-format
name:
  zh: 字体格式
  en: Font file format
type: visual-style
domains:
  - design/typography
definition:
  zh: 用来存放字体数据的特定文件类型
  en: The specific file type(s) designated for font data, with a font itself being the manifestation of a typeface.
checklist:
  - id: p1
    zh: 是专门用来存放字体数据的文件类型
    en: A specific file type designated to hold font data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字体设计必须先以字体文件形式存在才能使用
    en: A typeface must exist as a font file before it can be used
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: OpenType 是标准格式，包含 TrueType（.ttf）和 CFF（.otf）两种子格式
    en: OpenType is the standard format, with TrueType (.ttf) and CFF (.otf) subformats
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可无损转换为网页格式 WOFF（.woff）或 WOFF2（.woff2）
    en: Can be converted losslessly to web formats WOFF (.woff) or WOFF2 (.woff2)
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: opentype
    boundary:
      zh: OpenType 是其中一种具体的标准字体格式，而非格式这一类别本身
      en: OpenType is one specific, standard font format, not the general category of font formats
    src: ai-draft-claude-sonnet-5-5
  - term: font
    boundary:
      zh: 字型是承载字体设计的具体实例，格式是装它的文件类型
      en: A font is the usable instance of a typeface; the format is the file type that holds it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体文件类型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ttf otf woff是什么
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体文件后缀
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体文件格式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font file type
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ttf vs otf vs woff
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Font format
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Specify the font format explicitly: use OpenType (.ttf or .otf) for desktop files and WOFF2 (.woff2), with WOFF as fallback, for web delivery.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 明确指定字体格式（Font format）：桌面使用 OpenType（.ttf 或 .otf），网页使用 WOFF2（.woff2），WOFF 作为后备。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - typeface
    - variable-fonts
    - web-font
tasks:
  - id: visual-style/otf-to-web
    prompt: 'Write the HTML and CSS for a website whose designer delivered the brand typeface as desktop .otf files; include the file preparation steps as comments. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写设计师只给了桌面 .otf 字体文件的网站（把字体文件的处理步骤写成注释）的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:font_format
---

A font format is a specific file type(s) designated to hold font data, with a font itself being the manifestation of a typeface. In other words, for a typeface to be used, it first has to exist as a font.

OpenType is the standard font format in common use. There are two subformats: TrueType (with the extension of .ttf) and CFF (.otf). Both can be variable (although for CFF, only in CFF v2). Both can be converted losslessly (using free tools) into web fonts; i.e., WOFF (Web Open Font Format, .woff) or WOFF2 (Web Open Font Format v2, .woff2). The WOFF and WOFF2 formats are widely supported in browsers.
