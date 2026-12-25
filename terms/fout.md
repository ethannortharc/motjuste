---
id: mj-nvnmx0za
slug: fout
name:
  zh: FOUT（无样式文本闪烁）
  en: FOUT
type: visual-style
domains:
  - design/typography
definition:
  zh: 网页先用系统字体显示文字，字体下载完再换成目标字体
  en: An acronym for “flash of unstyled text”—a phenomenon experienced when a web page loads with the type set using system fonts before switching to the intended typeface(s).
checklist:
  - id: p1
    zh: 页面最初用系统（备用）字体显示文字
    en: Page first renders text in a system (fallback) font
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 网页字体下载期间文字是可见的
    en: Text is visible while the web font is still downloading
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 网页字体加载完成后文字明显切换为目标字体
    en: Text visibly switches to the intended typeface once the web font loads
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 切换时会出现可见的闪动或布局变动，用度量匹配的备用字体（如 size-adjust）可以减轻
    en: The swap can cause a noticeable flash or layout shift, which a fallback font with matched metrics (for example via size-adjust) reduces
    src: ai-draft-claude-opus-5-5
confusables:
  - term: foit
    boundary:
      zh: FOIT 在字体加载完成前文字完全隐藏，而不是先显示系统字体
      en: FOIT hides the text entirely until the web font loads, instead of showing a system font first
    src: ai-draft-claude-sonnet-5-5
  - term: web-font
    boundary:
      zh: 网页字体是需要下载的字体本身，FOUT 是它加载时出现的显示现象
      en: A web font is the downloaded font itself; FOUT is the display effect seen while it loads
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体闪一下
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字先变样再变回来
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体加载后跳变
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网页字体突然切换
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font flashes after page load
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text changes font when loading
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fallback font swap
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Handle FOUT (flash of unstyled text): let the page render immediately in a system fallback font, then swap to the web font once it loads. Choose a fallback with similar metrics to minimize layout shift.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 处理 FOUT（无样式文本闪烁）：页面先用系统备用字体立即显示文字，网页字体加载完成后再替换。选用度量相近的备用字体，以减少布局偏移。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type
    - system-font
    - typeface
    - web-font
    - foit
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
upstream_key: google-fonts-knowledge:fout
---

A “flash of unstyled text” is the phenomenon in which a web page loads with the type set using system fonts before switching to the intended typeface(s). This delay is caused by the web fonts being downloaded to the user’s device.

The effect can be prevented using the CSS font-display property but is not recommended because it hides the content, resulting in FOIT.
