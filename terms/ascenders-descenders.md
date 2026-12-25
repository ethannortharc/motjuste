---
id: mj-1212c37f
slug: ascenders-descenders
name:
  zh: 上伸部与下伸部
  en: Ascenders & descenders
type: visual-style
domains:
  - design/typography
definition:
  zh: 字母伸出x高度之上或基线之下的笔画部分
  en: The parts of letters that rise above the x-height, as in b, or drop below the baseline, as in p.
checklist:
  - id: p1
    zh: 上伸部是升到x高度之上的笔画，通常高过大写字母高度，如b、d
    en: An ascender is a stroke rising above the x-height, usually above the cap height, as in b or d.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 下伸部是落到基线之下的笔画，如g、p
    en: A descender is a stroke dropping below the baseline, as in g or p.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 两者都是字母本身的一部分
    en: Both are parts of letterforms, not separate marks.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 上下伸部越长，x高度相对越小
    en: Long ascenders and descenders make the x-height look smaller relative to overall height.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 上一行下伸部碰到下一行上伸部，说明行高太紧
    en: Descenders touching the ascenders of the next line signal too tight a line height.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: x-height
    boundary:
      zh: x 高度是无上下伸部的小写字母高度，不是伸出的部分
      en: X-height is the height of lowercase letters without ascenders or descenders, not the protruding parts
    src: ai-draft-claude-sonnet-5-5
  - term: cap-height
    boundary:
      zh: 大写字母高度是大写字母从基线到顶部的高度，上伸部通常比它更高
      en: Cap height is the baseline-to-top height of uppercase letters; ascenders usually rise above it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字母上冒出的部分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母下面拖尾的笔画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: b d 的竖笔
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: g p 的尾巴
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: letter stems above and below the line
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tails and tall strokes of letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Choose a typeface with ascenders and descenders in mind: ascenders extend above the x-height (like b, d) and descenders drop below the baseline (like g, p). Set line height so descenders do not touch the next line''s ascenders.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 选字体时留意上伸部与下伸部（Ascenders & descenders）：上伸部（如b、d）高出x高度，下伸部（如g、p）低于基线。行高要足够，避免上一行下伸部碰到下一行上伸部。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - stroke
    - x-height
    - cap-height
    - baseline
    - line-height-leading
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:ascenders_descenders
---

An ascender is an upward part of a letterform (often a vertical stroke) that extends above the x-height and usually above the cap height, such as the stem of a lowercase b or d. A descender goes the other way: It’s a downward vertical stroke that extends below the baseline, such as the stem of a lowercase g or p.

Because very pronounced ascenders or descenders add to a typeface’s overall height, they effectively reduce the x-height. Similarly, if a typeface is said to have a high x-height, it’s usually safe to assume that it therefore has short ascenders and descenders.

In paragraph text, the interplay between the descenders of one line with the ascenders of the line below can be a good indicator of an appropriate line height setting. If they touch, the line height is too tight.
