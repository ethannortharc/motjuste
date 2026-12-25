---
id: mj-gx5y6s4q
slug: foit
name:
  zh: FOIT（不可见文本闪烁）
  en: FOIT
type: visual-style
domains:
  - design/typography
definition:
  zh: 网页字体加载完前，文字完全不显示的现象
  en: An acronym for “flash of invisible text”—a phenomenon experienced when a web page loads without text before rendering the intended font(s).
checklist:
  - id: p1
    zh: 网页字体下载期间文字完全不可见
    en: Text is completely invisible while web fonts download
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 目标字体加载完成后文字才出现
    en: Text appears once the intended font has loaded
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 原因是网页字体正在下载到用户设备
    en: Caused by web fonts being downloaded to the user's device
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可用 CSS 的 font-display 属性避免
    en: Can be prevented with the CSS font-display property
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: fout
    boundary:
      zh: FOUT 先用系统字体显示文字，字体加载后再切换，FOIT 则是先完全不显示
      en: FOUT shows text in a fallback font first, then swaps; FOIT shows nothing until the font loads.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体加载时文字空白
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字先消失再出现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体没加载出来白屏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网页文字闪一下
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: invisible text while font loads
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: blank text before web font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text disappears then appears
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Avoid FOIT (flash of invisible text): use the CSS font-display property so system fonts render first and swap to the web font once it has downloaded.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 避免 FOIT（不可见文本闪烁）：使用 CSS 的 font-display 属性，先用系统字体显示文字，网页字体下载完成后再替换。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type
    - typeface
    - web-font
    - fout
tasks:
  - id: visual-style/news-mobile
    prompt: 'Write the HTML and CSS for a news site with two custom brand fonts that must show its text fast on slow mobile connections. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写用两款品牌字体、又要在慢速手机网络上快速出字的新闻网站的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:foit
---

A “flash of invisible text” (FOIT) is the phenomenon in which a web page loads without the type appearing at all, before rendering to the intended typeface(s). This delay is caused by the web fonts being downloaded to the user’s device. See also: FOUT.

In almost all scenarios, a FOIT is not a great user experience for the end user, since all written content is effectively blocked during the time it takes the fonts to load.

The effect can be prevented using the CSS font-display property, which will first render the content using system fonts before swapping to the desired typefaces once the web fonts have downloaded. For more information, please see our article “Using web fonts.”
