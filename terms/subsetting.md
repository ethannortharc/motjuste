---
id: mj-h672svfy
slug: subsetting
name:
  zh: 字体子集化
  en: Font subsetting
type: visual-style
domains:
  - design/typography
definition:
  zh: 只保留部分字形，做成更小的自定义字体文件
  en: The practice of creating a “subset” of a font—a file that contains a custom (and usually limited) collection of glyphs.
checklist:
  - id: p1
    zh: 从现有字体生成新的字体文件
    en: Produces a new font file from an existing font
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 包含自定义的、通常有限的字形集合
    en: Contains a custom, usually limited, collection of glyphs
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 常用于减小网页字体体积或去掉不需要的语言
    en: Often done to reduce web font file size or strip unneeded languages
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 也用于试用版字体或为客户定制字形集
    en: Also used for trial fonts or custom glyph sets for clients
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是字体里的一个具体图形，子集化是挑选一批字形做成新文件
      en: A glyph is a single letterform; subsetting selects a set of glyphs into a new file.
    src: ai-draft-claude-sonnet-5-5
  - term: web-font
    boundary:
      zh: 网络字体指网页使用的字体，子集化是优化它的一种手段
      en: A web font is a font used on a website; subsetting is one way to optimize it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体裁剪
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体瘦身
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提取部分字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体精简
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: trim a font to fewer glyphs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font file slimming
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Subsetting
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Subset the font to include only the glyphs and languages the page needs, producing a smaller custom font file.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 对字体做子集化（Subsetting），只保留页面需要的字形和语言，生成更小的自定义字体文件。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - glyph
    - file-size
    - web-font
    - type-foundry
    - character
    - type-designer
    - small-caps
    - stylistic-sets
    - opentype
    - licensing
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:subsetting
---

Subsetting is the practice of creating a “subset” of a font—a file that contains a custom (and usually limited) collection of glyphs.

There are numerous scenarios where subsetting may be desirable:

1. When a font delivery service wishes to optimize the file size of a web font. 2. When a foundry wishes to offer a limited character set as a trial font. 3. When a developer wishes to strip unrequired languages from a web font. 4. When a foundry (or designer) wishes to distribute a collection of glyphs for a specifics use, as was the way with small caps or stylistic sets prior to the arrival of OpenType. 5. When a foundry wishes to create a customized collection of glyphs (perhaps with modifications) for a client.
