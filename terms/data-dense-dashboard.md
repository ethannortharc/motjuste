---
id: mj-rm5d0rh3
slug: data-dense-dashboard
name:
  zh: 高密度数据仪表盘
  en: Data-Dense Dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 紧凑排布大量图表和表格的仪表盘
  en: A dashboard that packs many charts, tables and KPI cards into a compact grid with minimal padding to maximize visible data.
checklist:
  - id: p1
    zh: 大量图表、表格和 KPI 卡片同时可见
    en: Many charts, tables and KPI cards are visible at once
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 内边距和留白极少
    en: Padding and whitespace are minimal
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 组件构成大小不一的紧凑网格，没有唯一主角指标
    en: Widgets form a compact grid of varied sizes with no single hero metric
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 细节直接展示，而非藏在点击之后
    en: Detail is shown directly rather than hidden behind clicks
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 中性背景让数据颜色承载含义
    en: Neutral background lets data colors carry meaning
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: executive-dashboard
    boundary:
      zh: 高管仪表盘面向管理层，只展示少量核心指标，而非密集数据
      en: Executive Dashboard targets leadership and shows a few key metrics rather than dense data
    src: ai-draft-claude-sonnet-5-5
  - term: financial-dashboard
    boundary:
      zh: 财务仪表盘专注财务数据这一领域，不一定追求高密度排布
      en: Financial Dashboard is defined by its finance subject matter and not necessarily by dense layout
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Data-Dense
    lang: en
    src: ui-ux-pro-max
  - text: 数据密集型仪表盘
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 信息很满的看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: BI看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 紧凑数据大屏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dense analytics dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: compact BI dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dashboard with lots of charts
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a data-dense dashboard. Use: multiple chart widgets, KPI cards row, data tables with sorting, minimal padding (8-12px), efficient grid layout, filter sidebar, dense but readable typography, maximum information density.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 构建高密度数据仪表盘（Data-Dense Dashboard）：使用 12 列网格、较小间距和内边距，包含响应式 KPI 卡片、可排序表格、可用的筛选器、加载状态和导出功能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/data-dense-dashboard
---

Keywords: Multiple charts/widgets, data tables, KPI cards, minimal padding, grid layout, space-efficient, maximum data visibility

### Effects & animation

Hover tooltips, chart zoom on click, row highlighting on hover, smooth filter animations, data loading spinners

### Colors

Neutral primary (light grey/white #F5F5F5), data colors (blue/green/red), dark text #333333
Chart colors: success (green #22C55E), warning (amber #F59E0B), alert (red #EF4444), neutral (grey)

### Best for

Business intelligence dashboards, financial analytics, enterprise reporting, operational dashboards, data warehousing

### Do not use for

Marketing dashboards, consumer-facing analytics, simple reporting

### Era / origin

2020s Modern

### CSS

`display: grid, grid-template-columns: repeat(12, 1fr), gap: 8px, padding: 12px, font-size: 12-14px, overflow: auto for tables, compact card design, sticky headers`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Grid layout 12 columns
- KPI cards responsive
- Tables sortable
- Filters functional
- Loading states for data
- Export functionality

### Implementation checklist

- Many charts, tables and KPI cards are visible together on one screen
- Tight spacing and small padding; space is used for data, not whitespace
- Modular grid of varied-size widgets, not one hero metric
- Detail is shown directly (tables, small labels), not hidden behind clicks
- Neutral background so data colors carry meaning
