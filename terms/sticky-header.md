---
id: mj-9gp0dzm7
slug: sticky-header
name:
  zh: 吸顶导航（固定顶栏）
  en: Sticky Header
type: ui-pattern
domains:
- design/component
definition:
  zh: 页面往下滚动时，顶部栏一直停在窗口上沿，内容从它下面滑过。
  en: A top bar that remains at the upper edge of the window while page content scrolls beneath it.
checklist:
- id: p1
  zh: 页面滚到中段，顶栏仍贴着窗口上沿
  en: The bar touches the top edge even midway down the page
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 内容从栏下穿过，被它遮住一截
  en: Content is visibly cut off by or passes under the bar
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 用投影、细线或毛玻璃和内容分开
  en: A shadow, hairline or blur separates bar from content
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 栏高较矮，常比页面顶部时更窄
  en: The bar is slim, often shorter than at the page top
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: Logo、主要链接和一个关键按钮随时可点
  en: Logo, main links and one key action stay reachable
  src: ai-draft-claude-opus-5-6
aliases:
- text: Fixed header
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Sticky nav
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 吸顶
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 顶部固定导航
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Sticky Header: the bar touches the top edge even midway down the page; content is visibly cut off by or passes under the bar; a shadow, hairline or blur separates bar from content; the bar is slim, often shorter than at the page top; logo, main links and one key action stay reachable.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用吸顶导航（Sticky Header）：页面滚到中段，顶栏仍贴着窗口上沿；内容从栏下穿过，被它遮住一截；用投影、细线或毛玻璃和内容分开；栏高较矮，常比页面顶部时更窄；Logo、主要链接和一个关键按钮随时可点。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Static header: it scrolls away with the page, so midway down there is no bar at the top.

普通页头：会随页面一起滚走，滚到中段时顶部就没有栏了。
