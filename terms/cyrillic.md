---
id: mj-te15xs1b
slug: cyrillic
name:
  zh: 西里尔字母
  en: Cyrillic
type: visual-style
domains:
  - design/typography
definition:
  zh: 俄语等多种语言使用的文字系统
  en: The writing system used for Russian and various other languages across Eurasia and beyond.
checklist:
  - id: p1
    zh: 是俄语及欧亚多种语言使用的文字系统
    en: Is a writing system used for Russian and many other languages across Eurasia
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 很多字体不含西里尔字母：要先确认字体是否支持，否则缺的字母会换成另一种字体显示
    en: 'Many fonts lack it: Cyrillic support has to be checked, because missing letters fall back to another typeface'
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 部分字母有地区写法（如保加利亚语、塞尔维亚语和马其顿语），按文本的语言标记选用
    en: Some letters have local forms, such as Bulgarian and Serbian or Macedonian variants, chosen by the text's language tag
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 小写字母很少有升部和降部，同样字号下西里尔文本比拉丁文本显得更密、更匀
    en: Lowercase has few ascenders and descenders, so Cyrillic text looks denser and more even than Latin at the same size
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 斜体与正体的差别比拉丁字母大（如斜体 т 像 m，д 像 g）
    en: Italic forms differ more from upright ones than in Latin (italic т looks like m, д like g)
    src: ai-draft-claude-opus-5-5
confusables:
  - term: greek-script
    boundary:
      zh: 希腊文字是希腊语使用的文字，西里尔字母最初借鉴其大写字形但是另一套文字
      en: Greek script is the writing system of the Greek language; Cyrillic borrowed its uppercase forms originally but is a separate script
    src: ai-draft-claude-sonnet-5-5
  - term: writing-system
    boundary:
      zh: 文字系统是泛指的上位概念，西里尔字母只是其中一种具体文字
      en: Writing system is the general category; Cyrillic is one specific script within it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 俄文字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 俄语字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 斯拉夫字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 俄罗斯那种字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Russian alphabet
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Russian letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use Cyrillic script for the text, as for Russian, with a typeface that includes full Cyrillic glyph coverage. Do not substitute Latin or Greek lookalike letters.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 文本使用西里尔字母（Cyrillic），如俄语，并选择完整支持西里尔字符的字体，不要用拉丁或希腊的形近字母替代。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - writing-system
    - greek-script
    - letterform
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
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:cyrillic
---

Cyrillic is a writing system, named after the missionary work of St. Cyril in the first Bulgarian Empire. The original Cyrillic script was based on uppercase Greek letterforms.

Cyrillic was originally developed in the 10th century for speakers of the Proto-Slavic language. Today, the script is used for various languages across Eurasia and beyond.
