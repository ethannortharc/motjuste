---
id: mj-8h4mwpwr
slug: italic
name:
  zh: 斜体
  en: Italic
type: visual-style
domains:
  - design/typography
definition:
  zh: 字形倾斜、源自手写体的字体样式，用于强调
  en: An almost-always slanted type style that's designed to create emphasis in text.
checklist:
  - id: p1
    zh: 字形几乎总是向右倾斜
    en: Letterforms are almost always slanted
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 结构参照手写体重新设计，而非简单把直立字形倾斜
    en: Structure is redrawn from cursive handwriting, not just the upright forms tilted
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用于在文本中制造强调
    en: Used to create emphasis in text
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 与直立的罗马体形成对比
    en: Contrasts with the upright roman style
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 是设计好的真斜体，而非软件合成的伪斜体
    en: Is a true designed italic, not a software-generated faux italic
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: oblique
    boundary:
      zh: 倾斜体只是把直立字形倾斜，结构不重绘；斜体则有独立的手写式结构
      en: Oblique type style merely slants the upright forms; italic has its own redrawn, cursive-informed structure
    src: ai-draft-claude-sonnet-5-5
  - term: faux
    boundary:
      zh: 伪造样式是软件在缺少真斜体时合成的假斜体，应当避免
      en: Faux bold and italic is software-synthesised slanting when no true italic exists, and should be avoided
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 斜字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 倾斜字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字倾斜样式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 强调用的斜字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: slanted text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: slanted font style
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use a true italic for emphasis, with its own cursive-informed letterforms rather than a merely slanted roman. Never rely on faux italics synthesised by software.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用真正的斜体（Italic）表示强调，字形应有源自手写体的独立设计，而不是倾斜的罗马体；不要使用软件合成的伪斜体。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type
    - style
    - text
    - regular
    - oblique
    - faux
tasks:
  - id: visual-style/novel-page
    prompt: 'Write the HTML and CSS for a page from a novel that has emphasized words and the titles of books and ships. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写一页小说正文，里面有强调的词和书名、船名的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:italic
---

Italic is a type style that's almost always slanted and is designed to create emphasis in text. Originally based on semi-cursive forms, italics are a direct contrast to the upright style.

Unlike obliques, which are slanted versions of the upright forms, italics have a different structure informed by cursive handwriting—with their own nuances. Some italics differ wildly from their roman counterparts, such as those in Bodoni Moda, IBM Plex Serif, and Source Serif 4.

When true italics (or true obliques) are not available, software may render “faux” italics, which—like faux bolds and faux small-caps—should always be avoided.
