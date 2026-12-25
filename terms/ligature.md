---
id: mj-rr9csse5
slug: ligature
name:
  zh: 连字
  en: Typographic ligature
type: visual-style
domains:
  - design/typography
definition:
  zh: 把几个字符合并成一个字形的特殊字符
  en: A glyph that combines the shapes of two (or more) characters into a new form, making for a more harmonious reading experience.
checklist:
  - id: p1
    zh: 一个字形替代一组字符序列
    en: A single glyph replaces a sequence of characters
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字符形状合并成新的形态
    en: Shapes of the characters are merged into a new form
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 避免碰撞，如 f 的肩部撞到 i 的点
    en: Avoids clashes such as the f shoulder hitting the i dot
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 取决于字体是否包含
    en: Depends on the font containing it
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 默认连字 liga 自动启用，可选连字 dlig 需手动开启
    en: Default ligatures (liga) are on, discretionary ones (dlig) need activating
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是任意单个字符的图形表示，连字只是其中合并多个字符的一种
      en: A glyph is any single representation of a character; a ligature is the kind that merges several.
    src: ai-draft-claude-sonnet-5-5
  - term: alternates
    boundary:
      zh: 替代字形是替换单个字母的另一种样式，不合并多个字符
      en: Alternate glyphs are substitute forms for a letter, not merged combinations of several characters.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 连体字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母连写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fi连在一起
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 合字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: joined letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fi ligature
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: combined characters glyph
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Ligature
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Enable ligatures: combine sequences like fi into a single glyph so letter shapes don''t clash. Use default liga and turn on dlig only for decorative effect.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 启用连字（Ligature）：把 fi 等字符序列合并为单一字形以避免字形碰撞。默认使用 liga，仅在装饰需要时开启 dlig。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - character
    - readability
    - opentype
    - alternates
tasks:
  - id: visual-style/article-opening
    prompt: 'Write the HTML and CSS for the opening page of a long-form magazine article. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写一篇长篇杂志文章的开篇页的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:ligature
---

A ligature is a glyph that combines the shapes of certain sequences of characters into a new form that makes for a more harmonious reading experience. A common example is the “fi” ligature, which combines a lowercase “f” and a lowercase “i” into a single glyph so that the shoulder of the f doesn’t clash with the dot of the i.

Not all fonts contain ligatures and they won’t necessarily be visible by default. In some circumstances, such as in some desktop design apps, they’ll need to be turned on via OpenType feature controls. On the web, default ligatures (liga) should work by default, but discretionary ligatures (dlig) need to be activated manually.
