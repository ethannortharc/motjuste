---
id: mj-6nx1kt1d
slug: viewport
name:
  zh: 视口
  en: Viewport
type: visual-style
domains:
  - design/typography
definition:
  zh: 网页或应用实际用来显示内容的可见区域
  en: The size of the browser window, or any area that a website or app uses as its display surface, not including any “chrome”.
checklist:
  - id: p1
    zh: 指页面或应用的可见显示区域
    en: Refers to the visible display area of a page or app
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不含标签页、地址栏等浏览器界面
    en: Excludes browser chrome such as tabs and address bar
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以自身宽高衡量，而非设备屏幕尺寸
    en: Measured by its own width and height, not the device screen size
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: CSS中可用vw、vh单位引用
    en: Can be referenced in CSS with vw and vh units
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: unit
    boundary:
      zh: 单位是度量尺寸的单位，视口是被度量的显示区域
      en: Typographic unit is a measurement like px or pt; the viewport is the display area that vw/vh units are relative to
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 可视区域
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 浏览器窗口大小
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 屏幕可视范围
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视窗
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: visible browser area
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: browser window size
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Size this layout relative to the viewport: the visible browser window excluding chrome. Use vw/vh units and media queries based on its width and height, not the device screen size.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请相对视口（viewport）设计布局：视口即不含浏览器界面的可见窗口区域。使用vw、vh单位和基于其宽高的媒体查询，而非设备屏幕尺寸。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:viewport
---

In responsive design, the viewport usually refers to the size of the browser window, although it can be any area that a website or app uses as its display surface, not including any “chrome” (for instance, tabs, address bar, status bars, etc.).

The horizontal and vertical dimensions of a viewport are more important than the overall screen size of the device, since that would also include any chrome and also assume that the website or app is always interacted with in fullscreen, which is not usually the case.

In CSS, two relatively new units were introduced so that elements can be resized in relation to the viewport’s width and height respectively: vw and vh. For more information, please see the “Viewport-relative units” section in the “Sizing Units” chapter of *Learn CSS!* These units of measurement are in addition to the control offered by media queries, which allow for specific CSS rules to be applied when viewport size meets certain conditions. For more information, please see the “Media queries” chapter of *Learn Responsive Design!*
