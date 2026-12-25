---
id: mj-azy3k28p
slug: financial-dashboard
name:
  zh: 财务仪表盘
  en: Financial Dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 集中展示收入、盈亏、预算等财务指标的数据看板
  en: A dashboard that presents financial metrics such as revenue, profit and loss, budget variance and cash flow with precise number formatting.
checklist:
  - id: p1
    zh: 以收入、损益、现金流、预算等财务指标为核心
    en: Centers on financial measures such as revenue, profit/loss, cash flow, budget
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 金额带货币符号且精度一致
    en: Money values use currency symbols and consistent precision
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 实际值与预算或上期对比并显示差异
    en: Actuals are compared with budget or prior period as variance
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 盈亏通过正负号和颜色区分
    en: Gains and losses are distinguished by sign and color
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 数据可追溯来源或可导出以供审计
    en: Figures are traceable to sources or exportable for audit
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: executive-dashboard
    boundary:
      zh: 高管仪表盘只放少量大号高层 KPI 供快速决策，不要求财务明细和审计
      en: Executive Dashboard shows a few large high-level KPIs for quick decisions, without financial detail or audit trails
    src: ai-draft-claude-sonnet-5-5
  - term: data-dense-dashboard
    boundary:
      zh: 高密度数据仪表盘强调紧凑堆叠大量图表表格，不限于财务数据
      en: Data-Dense Dashboard is about packing many charts and tables compactly, for any kind of data
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 财务报表看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 账目数据看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 盈亏看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 记账数据大屏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: finance metrics dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: profit and loss dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: budget tracking dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a financial dashboard. Use: revenue/expense charts, profit margins, budget vs actual, cash flow waterfall, financial ratios, audit trail table, currency formatting, period comparisons.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 做一个财务仪表盘（Financial Dashboard）：金额按货币格式且小数位一致，清楚显示盈亏和预算差异，审计轨迹完整，并支持导出 Excel。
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
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/financial-dashboard
---

Keywords: Revenue metrics, profit/loss visualization, budget tracking, financial ratios, portfolio performance, cash flow, audit trail

### Effects & animation

Number animations (count-up), trend direction indicators, percentage change animations, profit/loss color transitions

### Colors

Financial colors: profit (green #22C55E), loss (red #EF4444), neutral (grey), trust (dark blue #003366)
Revenue highlight (green), expenses (red), budget variance (orange/red), balance (grey), accuracy (blue)

### Best for

Financial reporting, accounting dashboards, portfolio tracking, budget monitoring, banking analytics

### Do not use for

Simple business dashboards, entertainment/social metrics, non-financial data

### Era / origin

2020s Modern

### CSS

`number formatting (Intl.NumberFormat), waterfall chart (positive/negative bars), variance coloring, table with totals row, sparkline for trends, sticky column headers`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Currency formatted
- Decimals consistent
- P&L clear
- Budget variance shown
- Audit trail complete
- Export to Excel

### Implementation checklist

- Shows financial measures: revenue, profit/loss, cash flow, budget
- Money values use currency symbols and consistent precision
- Actual figures are compared with budget or prior period as variance
- Gains and losses are signaled by sign and color (e.g. green/red)
- Numbers are traceable to sources or exportable for audit
