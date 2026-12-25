---
id: mj-3gy2frhm
slug: spaces
name:
  zh: 空格字符
  en: Space characters
type: visual-style
domains:
  - design/typography
definition:
  zh: 没有可见笔画、但占有一定宽度的字符
  en: Characters without any visible stroke that still take up a set width, such as the hair space, the thin space and the no-break space.
checklist:
  - id: p1
    zh: 字形没有可见笔画
    en: Glyph has no visible strokes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有明确规定的宽度
    en: Has a specific defined width
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每种空格都有自己的 Unicode 码位
    en: Each kind of space has a Unicode code point of its own
    src: ai-draft-claude-opus-5-6
  - id: p4
    zh: 有多种宽度，如发丝空格、细空格（约 em 的 15%–20%）等
    en: Comes in widths such as hair space, thin space (about 15%–20% of an em), and others
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不换行空格可让相关词语留在同一行
    en: Non-breaking variants keep words together on one line
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: spacing
    boundary:
      zh: 字距与间距设置是设置字形左右间距的字体设计工作，不是空格字符本身
      en: Glyph spacing is the type-design act of setting space around glyphs, not a space character itself
    src: ai-draft-claude-sonnet-5-5
  - term: dashes
    boundary:
      zh: 破折号是有可见横线的字符，常与细空格搭配使用
      en: Dashes are visible horizontal-bar characters, often paired with thin or hair spaces
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 空白字符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 各种空格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 细空格发丝空格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不换行空格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hair space and thin space
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: non-breaking space
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: whitespace characters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Spaces
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use the appropriate space characters (Spaces): hair or thin spaces (about 15%–20% of an em) around dashes per the style guide, and non-breaking spaces to keep related words together.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用合适的空格字符（Spaces）：按风格指南在破折号两侧用发丝空格或细空格（约 em 的 15%–20%），并用不换行空格让相关词语保持在同一行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - stroke
    - unicode
    - dashes
    - em
    - widows-orphans
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:spaces
---

Spaces are characters without visible strokes. Each kind has a width and a Unicode code point of its own.

A hair space is the thinnest of all spaces and can be used either side of an en dash or em dash—although that’s down to the style guide we’re referencing. A thin space is slightly wider (around 15%–20% of an em) and again can be employed around dashes according to the preferences of the style guide.

Non-breaking spaces are added between words that need to stay together in any event. If the last word in the sequence doesn’t fit on the end of the line, all words connected with non-breaking spaces will shift to the next line. This is useful when avoiding orphans, but should be used with care.
