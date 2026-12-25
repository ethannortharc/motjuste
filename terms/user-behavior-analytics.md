---
id: mj-2gbd6h66
slug: user-behavior-analytics
name:
  zh: 产品分析看板
  en: Product analytics dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 用漏斗、流程图和留存图展示用户行为的看板
  en: A dashboard pattern that visualizes how users move through a product using funnels, flow diagrams, cohorts and retention charts.
checklist:
  - id: p1
    zh: 有序漏斗各阶段显示步骤间的流失
    en: Ordered funnel stages show drop-off between steps
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 流程或路径图展示用户在页面间的流转
    en: A flow or path diagram shows movement between screens
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用户被分为群组并随时间对比
    en: Users are grouped into cohorts compared over time
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 展示随时间变化的留存或参与度
    en: Retention or engagement over time is displayed
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 重点是用户旅程与转化，而非业务总量
    en: Focus is user journeys and conversion, not business totals
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: drill-down-analytics
    boundary:
      zh: 下钻分析是从汇总数据逐层深入明细的交互，不专指用户漏斗与留存
      en: Drill-Down Analytics is an interaction moving from summary to detail, not specifically funnels and retention.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 转化漏斗看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用户路径分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 留存分析面板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用户行为漏斗图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: conversion funnel dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: user journey analytics
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: User Behavior Analytics
    lang: en
    src: ui-ux-pro-max
  - text: 用户行为分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a user behavior analytics dashboard. Use: funnel visualization, user flow diagrams (Sankey), conversion metrics, engagement heatmaps, cohort tables, retention curves, session replay indicators.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 构建用户行为分析（User Behavior Analytics）视图：包含清晰的转化漏斗、易读的用户流程图、已计算的转化率、可比较的群组和可见的留存趋势，并符合隐私合规。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - data-dense-dashboard
tasks:
  - id: ui-pattern/dashboard-meal-kit
    prompt: 'Build a dashboard for the product team of a meal-kit delivery app as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries; generate sample data in the script. Dashboard design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript，自己生成示例数据）给一款净菜配送应用的产品团队做仪表盘，设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/user-behavior-analytics
---

Keywords: Funnel visualization, user flow diagrams, conversion tracking, engagement metrics, user journey mapping, cohort analysis

### Effects & animation

Funnel animation (fill-down), flow diagram animations (connection draw), conversion pulse, engagement bar fill

### Colors

Funnel stage colors: high engagement (green), drop-off (red), conversion (blue), user flow arrows (grey)
Stage completion colors (success), abandonment colors (warning), engagement levels (gradient), cohort colors

### Best for

Conversion funnel analysis, user journey tracking, engagement analytics, cohort analysis, retention tracking

### Do not use for

Real-time operational metrics, technical system monitoring, financial transactions

### Era / origin

2020s Modern

### CSS

`SVG funnel with gradients, Sankey diagram library, percentage labels, cohort grid cells, retention chart (line/area), click heatmap overlay, session timeline`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Funnel stages clear
- Flow diagram readable
- Conversions calculated
- Cohorts comparable
- Retention trends visible
- Privacy compliant

### Implementation checklist

- Shows ordered funnel stages with drop-off between steps
- Includes a flow or path diagram of how users move between screens
- Groups users into cohorts compared over time
- Displays retention or engagement over time, e.g. a retention curve or cohort grid
- Focus is on user journeys and conversion, not general business totals
