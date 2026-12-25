---
id: mj-70z9ghwv
slug: humanist
name:
  zh: 人文主义体
  en: Humanist typeface
type: visual-style
domains:
  - design/typography
definition:
  zh: 笔画带书写笔触感的传统字体分类
  en: A historical classification for typefaces that draws inspiration from Roman lettering and calligraphy to include forms that reference the stroke of a pen.
checklist:
  - id: p1
    zh: 字形源自罗马铭文和加洛林小写体
    en: Forms inspired by Roman lettering and Carolingian minuscule
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字形体现笔触
    en: Letterforms reference the stroke of a pen
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 最初指衬线体，如詹森的字体
    en: Originally a serif grouping, as in Jenson's type
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 无衬线字体也可具有人文主义风格
    en: Sans serifs can also be humanist in style
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: blackletter
    boundary:
      zh: 哥特体是笔画厚重密集的装饰性字体，人文主义体正是为了摆脱它而形成
      en: Blackletter is the dense, ornate style that Humanist typeface forms moved away from
    src: ai-draft-claude-sonnet-5-5
  - term: calligraphy
    boundary:
      zh: 书法是书写行为本身，人文主义体是受其启发的印刷字体分类
      en: Calligraphy is the act of writing; Humanist typeface is a type classification inspired by it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Old Style
    lang: en
    src: google-fonts-knowledge
  - text: 人文主义字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 古典衬线体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 有书法笔触的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 旧式体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: old style typeface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: calligraphic-style font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Humanist
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a Humanist (Old Style) typeface whose letterforms reference pen strokes, drawing on Roman lettering and calligraphy; a humanist sans serif is also acceptable.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用人文主义体（Humanist，即Old Style）字体，字形体现笔触，源自罗马铭文和书法；也可用人文主义无衬线体。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - classification
    - typeface
    - lettering
    - calligraphy
    - stroke
    - serif
    - blackletter
    - sans-serif
tasks:
  - id: visual-style/typeface-choice
    prompt: 'Choose the typefaces for the website of an architecture studio, and write the CSS font stacks and type scale, with a short comment on why you chose them. Typeface choice: {{term}}. Reply with the code only.'
    output: code
    zh: 给一家建筑事务所的网站选字体，写出 CSS 字体栈和字号阶梯，并简短注释理由，字体选择：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:humanist_old_style
---

“Humanist” or “Old Style” is a historical classification for typefaces that draw inspiration from Roman lettering and the Carolingian minuscule (a standardized form of calligraphy) to include forms that reference the stroke of a pen.

Nicolas Jenson printed the first books using a Humanist serif typeface. He was inspired by the simple handwriting of the Italian Humanists, who—challenged by the ornamentation of Gutenberg's Textura Blackletter—developed a style that enabled them to copy manuscripts more quickly.

Although initially a grouping for serif types, it’s also possible to have sans serifs that exhibit a humanist style.
