---
id: mj-ffsk29cn
slug: cjk
name:
  zh: 中日韩文字（CJK）
  en: CJK scripts
type: visual-style
domains:
  - design/typography
definition:
  zh: 中文、日文、韩文三种文字系统的合称
  en: The shorthand collective name for the Chinese, Japanese, and Korean writing systems.
checklist:
  - id: p1
    zh: 涵盖中文、日文、韩文三种文字系统
    en: Covers Chinese, Japanese and Korean writing systems
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: C 同时包含繁体和简体中文
    en: C includes both Traditional and Simplified Chinese
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: J 包含平假名、片假名和汉字
    en: J covers Hiragana, Katakana and Kanji
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: K 包含谚文和汉字（Hanja）
    en: K covers Hangeul and Hanja
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 各文字系统通常使用各自独立的字体
    en: Each system usually has its own dedicated font
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: writing-system
    boundary:
      zh: 书写系统是任意文字系统的通称，中日韩文字只是其中三种的合称
      en: Writing system is the general concept for any script plus conventions; CJK scripts names just three of them together
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 中日韩文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 东亚文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 汉字文化圈文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 中日韩字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 双字节文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Chinese Japanese Korean text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: East Asian scripts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Han characters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: CJK
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use CJK (Chinese, Japanese, Korean) text with a dedicated font for each writing system, such as Noto Sans Traditional Chinese. Do not assume one font covers Simplified Chinese, Traditional Chinese, Japanese and Korean.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 处理中日韩文字（CJK）时，为每种文字系统指定专用字体，例如 Noto Sans Traditional Chinese。不要假设单一字体同时覆盖简体中文、繁体中文、日文和韩文。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - writing-system
    - character
    - font
    - glyph
    - latin
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:cjk
---

CJK is the shorthand collective name for the Chinese, Japanese, and Korean writing systems, all of which include Chinese characters and derivatives. The “C” represents both the traditional version and simplified version of Chinese; the “J” represents Japanese Hiragana, Katakana, and Kanji (the latter being Chinese characters used in Japanese); and the “K” represents the Korean Hangeul and Hanja (the latter being Chinese characters used in Korean).

These languages each have many thousands of characters and therefore their fonts also contain many glyphs (and Latin glyphs, too), which is why the individual writing systems—including the traditional and simplified versions of Chinese—are separated out into their own dedicated fonts, such as Noto Sans Traditional Chinese. It’s unusual for a single CJK font to contain more than a single writing system.
