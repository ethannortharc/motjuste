---
id: mj-52rkgg37
slug: map-list-split-view
name:
  zh: 地图列表分屏（图列联动）
  en: Map and List Split View
type: ui-pattern
domains:
- design/layout
definition:
  zh: 一侧是可滚动的结果列表，另一侧是固定的地图，图上的标记与列表条目一一对应。
  en: Scrolling results on one side and a fixed geographic view on the other, whose pins match the results.
checklist:
- id: p1
  zh: 屏幕分为结果列和大面积地图
  en: Screen divided into a results column and a large map
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 地图标记与卡片的编号或价格一致
  en: Pins carry the same number or price as the cards
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 选中的卡片与对应标记同时高亮
  en: Active card and its pin are highlighted together
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 列表滚动时地图固定不动
  en: List scrolls while the map stays in place
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 上方有筛选条件，地图上有缩放按钮
  en: Filters above and zoom buttons on the map
  src: ai-draft-claude-opus-5-6
aliases:
- text: 左列表右地图
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 地图找房式布局
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Split Map View
  lang: en
  src: ai-draft-claude-opus-5-6
- text: List-map View
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Map and List Split View: screen divided into a results column and a large map; pins carry the same number or price as the cards; active card and its pin are highlighted together; list scrolls while the map stays in place; filters above and zoom buttons on the map.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用地图列表分屏（Map and List Split View）：屏幕分为结果列和大面积地图；地图标记与卡片的编号或价格一致；选中的卡片与对应标记同时高亮；列表滚动时地图固定不动；上方有筛选条件，地图上有缩放按钮。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Store locator with a full-screen map: details pop up over the map one at a time; here the list is always visible beside it.

全屏地图：点一个标记弹一张信息卡；地图列表分屏的列表始终在旁边，可直接对比多个结果。
