---
id: mj-0e0wxe17
slug: font
name:
  zh: 字型
  en: Font
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体设计的具体可用版本，如某一字重或样式
  en: A specific installable version of a type design, such as one weight or style, that is applied to text.
checklist:
  - id: p1
    zh: 是字体设计在某种技术中的具体实现
    en: A concrete implementation of a typeface in a specific technology
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对应字体设计的某一特定字重或样式
    en: Represents a particular weight or style of a typeface
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不限于数字领域，实体活字也算
    en: Not limited to digital; exists in physical type too
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 例如 Roboto 是字体，Roboto Bold 是一个字型
    en: 'Example: Roboto is a typeface, Roboto Bold is a font'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: typeface
    boundary:
      zh: 字体是看到的视觉设计本身，可有多种实现
      en: A typeface is the underlying visual design that fonts implement
    src: ai-draft-claude-sonnet-5-5
  - term: font-format
    boundary:
      zh: 字体格式是存放字体数据的文件类型
      en: Font file format is the file type that holds font data
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体文件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可用的那份字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 某个字重的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 装到电脑里的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font file
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: specific weight of a typeface
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Distinguish font from typeface: a typeface is the design (Roboto), a font is a specific usable instance (Roboto Bold).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 区分字型（font）与字体（typeface）：字体是设计本身（Roboto），字型是具体可用的实例（Roboto Bold）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - typography
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: motjuste-editorial
upstream_key: google-fonts-knowledge:font
---

A typeface is the underlying visual design that can exist in many different typesetting technologies and a font is one of these implementations. In other words, a typeface is what you see and a font is what you use.

Decades of choosing type via software “font” menus has caused the majority of us to think of “font” and “typeface” as interchangeable terms for the same thing, but the difference is important for anyone serious about typography. Another useful analogy is that a typeface is to a song as a font is to an MP3 file: It’s a manifestation of the typeface/song, but the typeface/song exists outside of the format.

Fonts aren’t limited to the digital domain, either. The term “fonts” has always been used to describe an instance of a particular weight or style of a typeface. To put that into practice, consider that Roboto is a typeface and Roboto Bold is a font.
