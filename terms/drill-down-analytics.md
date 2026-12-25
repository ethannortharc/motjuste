---
id: mj-rtbcgkv5
slug: drill-down-analytics
name:
  zh: 下钻分析
  en: Drill-Down Analytics
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 从汇总数据逐层点开，查看更细节数据的交互方式
  en: An interaction pattern where users move from summary data to progressively more detailed levels through expandable sections and navigable paths.
checklist:
  - id: p1
    zh: 从汇总视图开始，逐级展示更细的细节
    en: Starts with a summary view and reveals finer detail level by level
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 数据按层级组织(如地区→城市→门店)
    en: Data is organized in a hierarchy (e.g. region → city → store)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 选中某项会展开或跳转到其下一级内容
    en: Selecting an item opens its child level, by expanding or navigating
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 当前路径可见，且可返回上级
    en: The current path is visible and lets users step back to higher levels
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 查看细节时仍保留上级背景或所选项
    en: Parent context or selection stays visible while viewing detail
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-dense-dashboard
    boundary:
      zh: 数据密集仪表盘把大量图表同时紧凑铺开，不强调逐层深入
      en: A data-dense dashboard shows many charts at once in a compact grid, without level-by-level descent.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 点进去看明细
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐层展开数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据钻取
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 从汇总到明细
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: click to see detailed data
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: summary to detail view
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hierarchical data exploration
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a drill-down analytics dashboard. Use: breadcrumb navigation, expandable sections, summary-to-detail flow, back button prominent, level indicators, context preservation, hierarchical data display.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用下钻分析（Drill-Down Analytics）：用户可从汇总图表逐层点进明细，配有清晰的面包屑、便捷的返回、流畅的展开动画，保留上下文并支持层级深度链接。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - data-dense-dashboard
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/drill-down-analytics
---

Keywords: Hierarchical data exploration, expandable sections, interactive drill-down paths, summary-to-detail flow, context preservation

### Effects & animation

Drill-down expand animations, breadcrumb click transitions, smooth detail reveal, level change smooth, data reload animation

### Colors

Primary brand, breadcrumb colors, drill-level indicator colors, hierarchy depth colors
Drill-down path indicator colors, level-specific colors, highlight colors for selected level, transition colors

### Best for

Sales analytics, product analytics, funnel analysis, multi-dimensional data exploration, business intelligence

### Do not use for

Simple linear data, single-metric dashboards, streaming real-time dashboards

### Era / origin

2020s Modern

### CSS

`breadcrumb nav with separators, details/summary for expand, transition for drill animation, position: sticky breadcrumb, nested grid layouts, smooth scroll to detail`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Breadcrumbs clear
- Back navigation easy
- Expand animation smooth
- Context preserved
- Mobile drill works
- Deep links supported
