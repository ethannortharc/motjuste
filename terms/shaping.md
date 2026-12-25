---
id: mj-0a6jtjvc
slug: shaping
name:
  zh: 文字整形
  en: Text shaping
type: visual-style
domains:
  - design/typography
definition:
  zh: 按字体和规则把字符转成字形并排好位置的过程
  en: The automatic process of combining plain text with a font, according to rules supplied by the shaping engine and the font itself.
checklist:
  - id: p1
    zh: 以纯文本和字体作为输入
    en: Takes plain text and a font as input
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 为字符分配正确的字形（替换）
    en: Assigns characters the correct glyphs (substitution)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 把字形移到行内正确位置（定位）
    en: Moves glyphs to the correct positions on the line (positioning)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 遵循整形引擎和字体提供的规则
    en: Follows rules from both the shaping engine and the font
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: ligature
    boundary:
      zh: 连字是整形可能产生的一种合字字形，不是整个过程
      en: Typographic ligature is one glyph result that shaping may produce, not the whole process
    src: ai-draft-claude-sonnet-5-5
  - term: kerning-kerning-pairs
    boundary:
      zh: Kerning 只是整形中调整字形间距的一种定位操作
      en: Kerning is just one positioning adjustment performed during shaping
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 文本整形
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字符转字形
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 排版引擎处理文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字形替换与定位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: turning characters into positioned glyphs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Shaping
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Apply text shaping: combine plain text with the font via a shaping engine, substituting characters with correct glyphs (e.g. fi ligatures) and positioning them on the line (e.g. kerning).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用文字整形（Shaping）：通过整形引擎把纯文本与字体结合，为字符替换正确字形（如 fi 合字）并在行内定位（如字距调整）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - glyph
    - ligature
    - kerning-kerning-pairs
    - legibility
tasks:
  - id: visual-style/type-handbook
    prompt: 'Write a section (about 200 words) of the typography handbook of a product design team, with one concrete example and one practical rule. Topic: {{term}}. Reply with the section only.'
    output: text
    zh: 给产品设计团队的排版手册写一节（约 200 词），带一个具体例子和一条实用规则，主题：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:shaping
---

Shaping refers to the automatic process of combining plain text with a font, according to rules supplied by the shaping engine and the font itself.

When converting typed characters into readable text, there are two main operations that occur in any typesetting software, from the humble word processor to advanced print design apps: assigning the characters the correct glyphs (substitution), and moving them into the correct locations on the line (positioning).

For Latin, this is often an almost subliminal finessing of type, such as substituting the f and i characters into the single fi ligature glyph, or applying kerning rules to shift the position of a glyph closer to the one preceding it. If no ligatures or kerns in the font are processed by a shaping engine, the text will remain legible, although less readable.
