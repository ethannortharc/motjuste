---
id: mj-ybj6313v
slug: tofu
name:
  zh: 豆腐块
  en: Tofu (missing glyph)
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体缺字时显示的方框占位符号
  en: The placeholder shape drawn when text contains a character that the current font lacks and no substitute exists.
checklist:
  - id: p1
    zh: 出现在字体缺少的字符位置上
    en: Appears in place of a character missing from the font
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 仅在没有回退字体提供该字符时显示
    en: Shown only when no fallback font supplies the character
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通常呈现为空白的矩形方块
    en: Typically rendered as a blank rectangular block
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 使文字无法阅读或无法获取
    en: Makes the text unreadable or inaccessible
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: fallback-pattern
    boundary:
      zh: 降级模式是出错时的备用方案；豆腐块是字体回退也失败后的结果
      en: Fallback pattern is a backup mechanism; tofu is what appears when font fallback also fails.
    src: ai-draft-claude-sonnet-5-5
  - term: font
    boundary:
      zh: 字型是字体设计的具体实现；豆腐块是缺字时显示的占位符
      en: A font is the typeface resource itself; tofu is the symbol shown when it lacks a character.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 方框乱码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体缺字的小方块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字显示成方块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: □□□ 乱码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: missing character boxes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: squares instead of text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: notdef glyph
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Tofu
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Avoid tofu: missing characters shown as blank boxes. Specify fallback fonts, such as Noto, so every character in the text renders.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 避免出现豆腐块（tofu，即缺字显示的方框）：指定回退字体（如 Noto），确保文本中的每个字符都能正常显示。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - character
    - font
    - text
    - writing-system
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:tofu
---

When a character is not present in a font, and no fallback option is available, the missing character is replaced with a symbol that has come to be known as “tofu” due to its resemblance to a block of tofu.

Software for general use, such as web browsers and Microsoft Word, use font fallback systems to make tofu rare. Professional applications, such as Adobe Creative Cloud suite, inform users when a character is not available in the selected font.

Tofu should be avoided at all costs and is arguably worse than no text appearing at all, because it makes the text inaccessible and the author or brand appear unprofessional. The Noto fonts (“no tofu”) are an attempt to provide fonts for as many writing systems as possible, whether as the intended fonts or as fallback fonts.
