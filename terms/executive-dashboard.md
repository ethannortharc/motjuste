---
id: mj-dcxbjgkv
slug: executive-dashboard
name:
  zh: 高管仪表盘
  en: Executive Dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 只放少量核心指标和趋势的一页式概览看板
  en: A one-page summary dashboard showing a few large high-level KPIs and trends for quick decisions by senior leaders.
checklist:
  - id: p1
    zh: 仅有少量大号核心KPI,而非堆满指标
    en: Only a few large headline KPIs, not a wall of metrics
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 单页呈现，一眼可读，无需滚动查看细节
    en: Fits one page and reads at a glance, without scrolling into detail
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个KPI附带与目标或上期相比的趋势或变化
    en: Each KPI shows trend or change versus a target or prior period
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 以颜色或图标标示状态(良好、中性、需关注)
    en: Status is flagged by color or icon (good, neutral, concern)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 仅含战略级汇总数据，省略运营明细
    en: Strategic, high-level figures only; operational detail is omitted
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-dense-dashboard
    boundary:
      zh: 数据密集型仪表盘在紧凑网格里塞满图表和表格，细节多
      en: Data-Dense Dashboard packs many charts and tables into a compact grid with much detail.
    src: ai-draft-claude-sonnet-5-5
  - term: financial-dashboard
    boundary:
      zh: 财务仪表盘专注财务数据，面向会计或财务分析而非整体业务概览
      en: Financial Dashboard focuses on financial data rather than a general business summary.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 老板看的数据看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 管理层驾驶舱
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: KPI 概览页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 领导看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: C-suite KPI dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: executive summary dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: big numbers overview page
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design an executive dashboard. Use: large KPI cards (4-6 max), trend sparklines, high-level summary only, clean layout with white space, traffic light indicators (red/yellow/green), at-a-glance insights, minimal detail.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 设计高管仪表盘（Executive Dashboard）：一页概览，最多 4 到 6 个大号 KPI 卡片，带清晰的趋势指示和状态颜色（绿/红/灰），移动端简化，并适合打印。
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
upstream_key: ui-ux-pro-max:styles/executive-dashboard
---

Keywords: High-level KPIs, large key metrics, minimal detail, summary view, trend indicators, at-a-glance insights, executive summary

### Effects & animation

KPI value animations (count-up), trend arrow direction animations, metric card hover lift, alert pulse effect

### Colors

Brand colors, professional palette (blue/grey/white), accent for KPIs, red for alerts/concerns
KPI highlight colors: positive (green), negative (red), neutral (grey), trend arrow colors

### Best for

C-suite dashboards, business summary reports, decision-maker dashboards, strategic planning views

### Do not use for

Detailed analyst dashboards, technical deep-dives, operational monitoring

### Era / origin

2020s Modern

### CSS

`display: flex for KPI row, large font-size (24-48px) for metrics, sparkline SVG inline, status indicators (border-left color), card shadows for hierarchy, responsive breakpoints`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- KPIs 4-6 maximum
- Trends visible
- Status colors clear
- One-page view
- Mobile simplified
- Print-friendly layout
