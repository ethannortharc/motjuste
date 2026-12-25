---
id: mj-4gty1g9g
slug: typewriter-effect
name:
  zh: 打字机效果
  en: Typewriter effect
type: motion
domains:
- design/motion
definition:
  zh: 文字逐个字符出现，末尾跟随闪烁光标，仿佛有人正在实时输入。
  en: Text appears one character at a time behind a blinking cursor, as if someone were keying it in live.
checklist:
- id: p1
  zh: 句子停在中途，甚至断在单词中间
  en: The sentence stops partway, even mid-word
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 最后一个字符后紧跟光标竖线
  en: A cursor bar sits right after the last character
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 已出现的字符完全不透明，没有渐隐
  en: Shown characters are fully opaque, with no fade
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 后方留有待输入文字的空位
  en: Empty space is left for the text still to come
  src: ai-draft-claude-opus-5-6
aliases:
- text: 逐字显示文字
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 字一个一个蹦出来
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 文字带光标自动打出来
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 像有人正在打字的动画
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: typing text animation
  lang: en
  src: ai-draft-claude-opus-5-6
- text: letters appear one by one
  lang: en
  src: ai-draft-claude-opus-5-6
- text: auto-typing headline with blinking cursor
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Typewriter effect: the sentence stops partway, even mid-word; a cursor bar sits right after the last character; shown characters are fully opaque, with no fade; empty space is left for the text still to come.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用打字机效果（Typewriter effect）：句子停在中途，甚至断在单词中间；最后一个字符后紧跟光标竖线；已出现的字符完全不透明，没有渐隐；后方留有待输入文字的空位。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Text scramble: random symbols flicker in every position before settling; here the untyped positions stay empty.

文字乱码解码效果：每个位置先闪现随机符号再定格；打字机效果中未输入的位置保持空白。
