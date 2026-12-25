---
id: mj-60pkcjm2
slug: all-caps
name:
  zh: 全大写
  en: All-caps
type: visual-style
domains:
  - design/typography
definition:
  zh: 整段文字全部用大写字母排版
  en: Text set entirely in uppercase letters.
checklist:
  - id: p1
    zh: 文字中的所有字母都是大写
    en: All letters in the text are uppercase
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 文字很短，如标题或强调
    en: Text is short, such as a title or emphasis
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不用于正文
    en: Not used for body text
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 小字号下超过两三个字符时加大字距
    en: Extra tracking added when longer than two or three characters at smaller sizes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: small-caps
    boundary:
      zh: 小型大写字母是专为与小写字母搭配设计的矮个大写字形，没那么“吼叫”
      en: Small caps are shorter uppercase forms designed to sit with lowercase text and shout less.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 全是大写字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母全部大写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大写标题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全大写字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: all uppercase text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: all capital letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text in capitals
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Set the heading in all-caps (all uppercase letters). Keep it short, add slightly wider letter-spacing, and don't use it for body text.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 标题使用全大写(All-caps)。保持文字简短，适当加大字距，不要用于正文。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - text
    - uppercase-lowercase
    - body
    - tracking
    - small-caps
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:all_caps
---

When text is set in only uppercase letters, it’s commonly abbreviated as all-caps. All-caps text can be hard to read unless that text is very short, so it’s best to keep it brief, such as for titles or emphasis. Don’t use it for body text. At any but the larger sizes, we often add additional tracking/letter-spacing to all-caps type that’s longer than two or three characters—this helps improve overall readability.

If you have to use uppercase text within body text, consider using small caps. Small caps are designed to feel more at home with the rest of the lowercase type and won't “shout” so much at the reader.
