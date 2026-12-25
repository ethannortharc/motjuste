---
id: mj-yz3ccy77
slug: multiplexed
name:
  zh: 等宽度字重字体（Multiplexed）
  en: Multiplexed typeface
type: visual-style
domains:
  - design/typography
definition:
  zh: 各字重占用水平宽度完全相同的字体
  en: A typeface in which each of its weights takes up exactly the same horizontal space.
checklist:
  - id: p1
    zh: 字体家族中每个字重的字符宽度完全一致
    en: Every weight in the family has identical character widths
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 切换字重不会改变文本宽度或换行
    en: Switching weight does not change text width or line breaks
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 按钮文字等在悬停变粗时尺寸保持不变
    en: Text such as a button label keeps the same size when weight changes on hover
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: width
    boundary:
      zh: 字宽泛指字符的水平宽度，不要求不同字重间宽度一致
      en: Font width is just the horizontal space characters take; it does not require widths to match across weights.
    src: ai-draft-claude-sonnet-5-5
  - term: weight
    boundary:
      zh: 字重指笔画粗细，等宽度字重字体强调粗细变化时宽度不变
      en: Font weight is stroke thickness; multiplexed means width stays fixed as weight changes.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: duplexed
    lang: en
    src: google-fonts-knowledge
  - text: uniwidth
    lang: en
    src: google-fonts-knowledge
  - text: 粗细变化宽度不变的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一宽度字重
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 变粗不变宽字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 等宽字重
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: same width at every weight
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: uniwidth font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: duplexed typeface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Multiplexed
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a multiplexed (uniwidth) typeface so every weight occupies exactly the same horizontal space. Switching weight, such as on button hover, must not change text width or layout.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用等宽度字重字体（Multiplexed，也叫 uniwidth）：所有字重占用完全相同的水平空间，切换字重（如按钮悬停）时文本宽度和布局不变。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - weight
    - font
tasks:
  - id: visual-style/nav-tabs
    prompt: 'Write the HTML and CSS for a navigation bar and a tab bar whose items get bolder on hover and when selected. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写悬停和选中时字会变粗的导航栏和标签栏的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:multiplexed_duplexed_uniwidth
---

A multiplexed/duplexed/uniwidth typeface is one in which each of its weights takes up exactly the same horizontal space. This is unlike most typefaces, where increasing font weight will usually result in that type taking up more space.

Multiplexed faces can be useful to employ in scenarios where font weights are often switched, such as in screen-based design, where a button might switch to a heavier weight when hovered. Maintaining the same horizontal spacing means the button size can stay the same in both states.
