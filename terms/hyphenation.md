---
id: mj-4nbm76fa
slug: hyphenation
name:
  zh: 连字符断词
  en: Hyphenation
type: visual-style
domains:
  - design/typography
definition:
  zh: 用连字符把单词跨行断开或把多个词连起来
  en: The act of using the hyphen character to either break single words over two lines, or join multiple words.
checklist:
  - id: p1
    zh: 使用连字符
    en: Uses the hyphen character
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 把长单词断开分到两行
    en: Breaks a long word across two lines
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在两端对齐文本中用于平衡行间距
    en: Essential in justified text to balance line spacing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 也可按风格指南连接词语，如复合修饰语
    en: Can also connect words, such as compound modifiers, per the style guide
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dashes
    boundary:
      zh: 破折号是比连字符更宽的横线，用于范围或语气停顿，不用于断词
      en: Dashes are wider bars for ranges or breaks in thought, not for splitting words
    src: ai-draft-claude-sonnet-5-5
  - term: alignment-justification
    boundary:
      zh: 对齐与两端对齐决定文本边缘形态，断词只是用来辅助它的手段
      en: Alignment and justification set the text edges; hyphenation is a tool that supports them
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 单词断行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 英文换行断字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动断字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 连字符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: word breaking at line end
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hyphenating words
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Enable hyphenation so long words break across lines with a hyphen, especially in justified text, and follow the style guide for hyphenated compounds.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 启用连字符断词（Hyphenation），让长单词在行尾用连字符断开，尤其在两端对齐文本中，复合词连字符遵循风格指南。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dashes
    - character
    - typographer
    - alignment-justification
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:hyphenation
---

Hyphenation is the act of using the hyphen character to either break single words over two lines, or connect multiple words. The former is the job of the typographer (usually aided by automatic tools built into design software or browsers); the latter is the job of the writer or editor.

When it comes to *breaking* words across lines, hyphenation is an essential part of any justified text, since it can be difficult to balance lines of text that are aligned to both and left and right margins without breaking longer words with hyphenation.

Using a hyphen to *connect* separate words can be contentious, so it’s always best to refer to the style guide we’re using. Generally, they can be used to create compound modifiers.
