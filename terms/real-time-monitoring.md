---
id: mj-q1t34ebd
slug: real-time-monitoring
name:
  zh: 实时监控看板
  en: Real-time monitoring dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 持续自动刷新数据并突出告警的监控界面
  en: A dashboard pattern that streams live data, shows connection status, and highlights critical alerts as they happen.
checklist:
  - id: p1
    zh: 数据持续更新，无需手动刷新
    en: Data updates continuously without manual refresh
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 可见数据源状态(实时、过期、断开)
    en: Feed status (live, stale, disconnected) is visible
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 关键告警即时出现，并明显区别于正常读数
    en: Critical alerts appear immediately and stand out from normal readings
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 状态指示器以颜色等方式编码严重程度
    en: Severity is encoded in status indicators
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 图表随新数据点流入而追加或滚动
    en: Charts append or scroll as new points stream in
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-dense-dashboard
    boundary:
      zh: 数据密集仪表盘强调紧凑排布大量图表，不一定实时更新
      en: Data-Dense Dashboard packs many charts compactly and need not update live.
    src: ai-draft-claude-sonnet-5-5
  - term: real-time-operations-landing
    boundary:
      zh: 实时运营落地页是带实时预览的营销页面，而不是监控界面本身
      en: Live status landing page is a marketing page with a live preview, not the monitoring interface itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Real-Time
    lang: en
    src: ui-ux-pro-max
  - text: Real-Time Monitor
    lang: en
    src: ui-ux-pro-max
  - text: 实时数据大屏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据自动刷新的面板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 运维监控面板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实时告警看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: live updating dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: real-time status panel
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Real-Time Monitoring
    lang: en
    src: ui-ux-pro-max
  - text: 实时监控
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a real-time monitoring dashboard. Use: live status indicators (pulsing), streaming charts, alert notifications, connection status, auto-refresh indicators, critical alerts prominent, system health overview.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 构建实时监控（Real-Time Monitoring）界面：流式展示实时数据并标明自动刷新，显示连接状态，突出严重告警且声音可选，并提供离线降级。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - data-dense-dashboard
tasks:
  - id: ui-pattern/dashboard-water
    prompt: 'Build a dashboard for the operations team of a city water utility as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries; generate sample data in the script. Dashboard design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript，自己生成示例数据）给城市自来水公司的运行团队做仪表盘，设计：{{term}}。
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
upstream_key: ui-ux-pro-max:styles/real-time-monitoring
---

Keywords: Live data updates, status indicators, alert notifications, streaming data visualization, active monitoring, streaming charts

### Effects & animation

Real-time chart animations, alert pulse/glow, status indicator blink animation, smooth data stream updates, loading effect

### Colors

Alert colors: critical (red #FF0000), warning (orange #FFA500), normal (green #22C55E), updating (blue animation)
Status indicator colors, chart line colors varying by metric, streaming data highlight colors

### Best for

System monitoring dashboards, DevOps dashboards, real-time analytics, stock market dashboards, live event tracking

### Do not use for

Historical analysis, long-term trend reports, archived data dashboards

### Era / origin

2020s Modern

### CSS

`animation: pulse for live, WebSocket for streaming, position: fixed for alerts, status-dot with animation, chart real-time updates, notification toast, connection indicator`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Live updates working
- Alert sounds optional
- Connection status shown
- Auto-refresh indicated
- Critical alerts prominent
- Offline fallback

### Implementation checklist

- Data updates continuously without a manual refresh
- Connection or feed status (live, stale, disconnected) is shown
- Critical alerts surface immediately and stand out above normal readings
- Status indicators use severity colors such as red, amber and green
- Charts scroll or append new points as they arrive
