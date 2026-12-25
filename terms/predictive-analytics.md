---
id: mj-c9pfaeds
slug: predictive-analytics
name:
  zh: 预测分析看板
  en: Predictive analytics dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 用预测线和置信区间展示未来趋势与异常的数据界面
  en: A dashboard pattern that shows forecast lines, confidence bands, anomalies and switchable scenarios to project future trends from data.
checklist:
  - id: p1
    zh: 预测值与历史实际值在视觉上明显区分
    en: Forecast is visually distinct from historical actuals
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 预测周围有置信区间带，且越远越宽
    en: A confidence band surrounds the forecast and widens further out
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 偏离预期的异常点被标记
    en: Anomalies or deviations from expected values are flagged
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用户可切换假设情景以改变预测
    en: Users can switch what-if scenarios to change the projection
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 重点是未来趋势，而非仅展示当前状态
    en: Emphasis is on future trends, not just current status
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-dense-dashboard
    boundary:
      zh: 数据密集看板强调在紧凑网格中堆叠大量图表，不一定含预测
      en: Data-Dense Dashboard packs many charts and KPIs compactly, without necessarily forecasting.
    src: ai-draft-claude-sonnet-5-5
  - term: drill-down-analytics
    boundary:
      zh: 下钻分析是从汇总逐层查看明细，而非预测未来
      en: Drill-Down Analytics moves from summary to detail rather than projecting future values.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 带预测线的数据看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 趋势预测图表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AI预测仪表盘
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 虚线预测加阴影区间
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dashboard with forecast line
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: forecast chart with confidence interval
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Predictive Analytics
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: 'Design a predictive analytics dashboard. Use: forecast lines (dashed), confidence intervals (shaded bands), trend projections, anomaly highlights, scenario toggles, AI insight cards, probability indicators.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 设计预测分析（Predictive Analytics）视图：预测线与实际线区分（如虚线），用阴影显示置信区间，高亮异常点，支持切换情景，并标注预测日期和准确度。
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
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/predictive-analytics
---

Keywords: Forecast lines, confidence intervals, trend projections, scenario modeling, AI-driven insights, anomaly detection visualization

### Effects & animation

Forecast line animation on draw, confidence band fade-in, anomaly pulse alert, smoothing function animations

### Colors

Forecast line color (distinct from actual), confidence interval shading, anomaly highlight (red alert), trend colors
High confidence (dark color), low confidence (light color), anomaly colors (red/orange), normal trend (green/blue)

### Best for

Forecasting dashboards, anomaly detection systems, trend prediction dashboards, AI-powered analytics, budget planning

### Do not use for

Historical-only dashboards, simple reporting, real-time operational dashboards

### Era / origin

2020s Modern

### CSS

`stroke-dasharray for forecast lines, fill-opacity for confidence bands, anomaly markers (circles), tooltip for predictions, toggle switches for scenarios, gradient for probability`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Forecast line distinct
- Confidence bands visible
- Anomalies highlighted
- Scenarios switchable
- Predictions dated
- Accuracy shown

### Implementation checklist

- Projected future values are drawn distinctly from historical actuals, e.g. dashed or in another color
- A confidence band or interval surrounds the forecast and widens with time
- Anomalies or deviations from expected values are flagged
- Users can switch between what-if scenarios to change the projection
- The view looks forward in time, not only at current status
