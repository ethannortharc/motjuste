---
id: mj-vvejp6wv
slug: web-font
name:
  zh: 网络字体
  en: Web font
type: visual-style
domains:
  - design/typography
definition:
  zh: 网页通过 CSS 加载、用户设备没预装的字体
  en: Any font that’s used in a website’s design that isn’t installed by default on the end user’s device—a counterpart to a “system font.”
checklist:
  - id: p1
    zh: 用户设备上默认没有安装
    en: Not installed by default on the user's device
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由页面加载，通常通过 CSS @font-face 声明
    en: Loaded by the page, typically via a CSS @font-face declaration
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通常以压缩的 WOFF 或 WOFF2 文件提供
    en: Usually delivered as compressed WOFF or WOFF2 files
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 与系统字体相对
    en: Counterpart to a system font
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: system-font
    boundary:
      zh: 系统字体已预装在绝大多数设备上，无需网页下载
      en: A system font is already on most users' devices and needs no web download
    src: ai-draft-claude-sonnet-5-5
  - term: font-format
    boundary:
      zh: 字体格式指承载字体数据的文件类型，而非字体的使用方式
      en: Font file format is the file type holding font data, not how the font is used on a site
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 网页字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 在线字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自定义网页字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: '@font-face 字体'
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: custom website font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: downloaded font for web
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use a web font loaded via CSS @font-face rather than relying on fonts installed on the user's device. Serve it as WOFF2 (or WOFF) and include a system font fallback.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用通过 CSS @font-face 加载的网络字体（web font），不要依赖用户设备上已安装的字体。字体文件用 WOFF2（或 WOFF）格式，并提供系统字体作为后备。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - system-font
    - font-format
    - opentype
    - licensing
    - variable-fonts
tasks:
  - id: visual-style/brand-blog
    prompt: 'Write the HTML and CSS for a company blog set in the company''s own typeface, Northwind Sans. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个用公司自有字体 Northwind Sans 的公司博客的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:web_font
---

A web font is any font used in a website’s design that isn’t installed by default on the end user’s device—a counterpart to a system font.

The widespread adoption of web fonts happened around 2009–2011 thanks to mainstream browsers’ increased support for two things: @font-face declarations in CSS and the WOFF file format.

WOFF (and its successor WOFF2) are compressed file formats created specifically for web fonts. Although regular OpenType fonts (TTF and OTF files) can be used as web fonts, such usage is not recommended as it usually contravenes license agreements—and the files are significantly larger. WOFF and WOFF2 fonts cannot usually be installed on desktop computers.
