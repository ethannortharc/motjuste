---
id: mj-ejdh6h4g
slug: sales-intelligence-dashboard
name:
  zh: 销售智能仪表盘
  en: Sales Intelligence Dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 展示销售管道、业绩排名和配额进度的仪表盘
  en: A dashboard showing deal pipeline, quota progress, territory performance and rep rankings for sales teams.
checklist:
  - id: p1
    zh: 交易按从线索到成交的管道阶段展示
    en: Deals are shown by pipeline stage from lead to close
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 按销售个人或团队展示配额完成度
    en: Quota attainment is shown per rep or team
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 有对销售人员排名对比的排行榜
    en: A ranked leaderboard compares sales reps
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 业绩按区域或地区拆分
    en: Performance is split by territory or region
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 跟踪赢单/丢单结果与预测数据
    en: Won/lost outcomes and forecast figures are tracked
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: executive-dashboard
    boundary:
      zh: 高管仪表盘只在一页展示少量高层 KPI，不含管道拖拽和销售排名
      en: Executive Dashboard shows only a few high-level KPIs on one page, without draggable pipeline or rep rankings.
    src: ai-draft-claude-sonnet-5-5
  - term: financial-dashboard
    boundary:
      zh: 财务仪表盘关注收入、损益和预算差异，而非商机管道与配额
      en: Financial Dashboard focuses on revenue, profit and loss and budget variance, not deal pipeline or quotas.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 销售看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CRM仪表盘
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 销售漏斗看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 销售业绩排行榜页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: sales pipeline dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: CRM dashboard with leaderboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a sales intelligence dashboard. Use: pipeline funnel, deal cards (kanban), quota gauges, leaderboard table, territory map, win/loss ratios, forecast accuracy, activity timeline.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 设计销售智能仪表盘（Sales Intelligence Dashboard）：包含看板式管道阶段、可拖动的商机卡片、配额仪表、实时销售排行榜和可点击的区域地图，并对接 CRM。用绿色表示赢单、红色输单、蓝色进行中。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - data-dense-dashboard
tasks:
  - id: ui-pattern/dashboard-b2b-sales
    prompt: 'Build a dashboard for the sales team of a business software company as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries; generate sample data in the script. Dashboard design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript，自己生成示例数据）给一家企业软件公司的销售团队做仪表盘，设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/sales-intelligence-dashboard
---

Keywords: Deal pipeline, sales metrics, territory performance, sales rep leaderboard, win-loss analysis, quota tracking, forecast accuracy

### Effects & animation

Deal movement animations, metric updates, leaderboard ranking changes, gauge needle movements, status change highlights

### Colors

Sales colors: won (green), lost (red), in-progress (blue), blocked (orange), quota met (gold), quota missed (grey)
Pipeline stage colors, rep performance colors, quota achievement colors, forecast accuracy colors

### Best for

CRM dashboards, sales management, opportunity tracking, performance management, quota planning

### Do not use for

Marketing analytics, customer support metrics, HR dashboards

### Era / origin

2020s Modern

### CSS

`kanban columns (flex), gauge chart (SVG arc), leaderboard ranking styles, map integration (Mapbox/Google), timeline vertical, deal card with status border`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Pipeline stages shown
- Deals draggable
- Quotas visualized
- Rankings updated
- Territory clickable
- CRM integration

### Implementation checklist

- Deals are laid out by pipeline stage, from lead to closed
- Quota or target attainment is shown per rep or team, e.g. as a progress bar or gauge
- A ranked leaderboard compares sales reps
- Performance is broken down by territory or region
- Deal outcomes are tracked as won, lost or in progress, with forecast figures
