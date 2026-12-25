---
id: mj-63j0cv95
slug: uppercase-lowercase
name:
  zh: 大小写
  en: Uppercase & lowercase
type: visual-style
domains:
  - design/typography
definition:
  zh: 字母的大写与小写两种形式
  en: 'The two forms of each letter in alphabets such as Latin: capitals, and the smaller letters used for running text.'
checklist:
  - id: p1
    zh: 大写是较大的一套字母，用于句首、专有名词和缩写
    en: Uppercase letters are the larger set, used for sentence starts, proper nouns and abbreviations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 其余情况使用小写字母
    en: Lowercase letters are used for all other text
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个字符在两套字母中都有对应形式
    en: Each character has an equivalent in both sets
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 大写文字（尤其小字号）使用更宽松的字距
    en: Uppercase text, especially when small, has more open tracking
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可用 CSS text-transform 切换大小写
    en: Case can be switched with CSS text-transform
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: all-caps
    boundary:
      zh: 全大写指整段文字全部用大写字母排版
      en: All-caps is text set entirely in uppercase letters.
    src: ai-draft-claude-sonnet-5-5
  - term: small-caps
    boundary:
      zh: 小型大写字母是与小写字母搭配的小号大写字形
      en: Small caps are small-scale uppercase forms designed to sit alongside lowercase.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 大写字母小写字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母大小写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 首字母大写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 英文大小写转换
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: capital and small letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: upper case vs lower case
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use uppercase only for sentence starts, proper nouns and abbreviations, and lowercase elsewhere. If setting text in uppercase, open up the tracking (letter-spacing), especially at small sizes.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 仅在句首、专有名词和缩写使用大写（uppercase），其余用小写（lowercase）。若整段使用大写，尤其小字号时，应加大字距（letter-spacing）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - display
    - latin
    - text
    - readability
    - tracking
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:uppercase_lowercase
---

Writing systems that use uppercase and lowercase sets have characters with equivalents in each set. Uppercase (or capital) letters—the larger of the two— are used for the beginning of sentences, proper nouns, and abbreviations. They can also be used for purely aesthetic purposes, such as in display signage. Lowercase letters are used for every other scenario.

The original version of the Latin alphabet contained only uppercase forms. Lowercase letters were based on cursive handwritten forms.

When spacing uppercase text, especially at small sizes, it’s usually beneficial to aid readability by applying more open tracking (letter-spacing). To transform between uppercase and lowercase, many applications and word processors have built-in options; in CSS, it’s achieved using text-transform.
