---
id: mj-7986sav6
slug: heat-map-and-heatmap-style
name:
  zh: 热力图
  en: Heat Map & Heatmap Style
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 用颜色深浅表示数据强弱的网格图
  en: A color-coded grid or matrix that shows data intensity through a gradient of colors.
checklist:
  - id: p1
    zh: 数据值映射到连续的色阶
    en: Data values map to a continuous color scale
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 以网格、矩阵或地理区域单元呈现
    en: Laid out as a grid, matrix or geographic area of cells
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以颜色深浅而非条长或位置表示数值大小
    en: Color intensity, not bar length or position, conveys magnitude
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 图例将颜色与数值对应
    en: A legend ties colors to values
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 模式、聚集和热点一目了然
    en: Patterns, clusters and hotspots are visible at a glance
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-dense-dashboard
    boundary:
      zh: 高密度数据仪表盘是塞满图表、表格和指标卡的整体仪表盘，热力图只是其中一种图
      en: Data-Dense Dashboard is a whole dashboard packed with charts, tables and KPI cards; a heat map is just one chart.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Heat Map
    lang: en
    src: ui-ux-pro-max
  - text: Heat Map & Heatmap
    lang: en
    src: ui-ux-pro-max
  - text: 颜色深浅的格子图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 红蓝渐变数据图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 温度分布图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用颜色表示数值的图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: color grid chart of intensity
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: red-blue gradient data matrix
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a heatmap visualization. Use: color gradient scale (cool to hot), cell-based grid, intensity legend, hover tooltips, geographic or matrix layout, divergent color scheme for +/- values, accessible color alternatives.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用热力图（heat map）：用颜色编码的网格展示数据强度，色阶清晰、图例可见、悬停提示信息丰富，并提供色盲友好的替代方案。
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
upstream_key: ui-ux-pro-max:styles/heat-map-and-heatmap-style
---

Keywords: Color-coded grid/matrix, data intensity visualization, geographical heat maps, correlation matrices, cell-based representation, gradient coloring

### Effects & animation

Color gradient transitions on data change, cell highlighting on hover, tooltip reveal on click, smooth color animation

### Colors

- Gradient scale: Cool (blue #0080FF) to hot (red #FF0000), neutral middle (white/yellow)
- Support gradients: Light (cool blue) to dark (warm red), divergent for positive/negative data, monochromatic options

### Best for

Geographical analysis, performance matrices, correlation analysis, user behavior heatmaps, temperature/intensity data

### Do not use for

Linear data representation, categorical comparisons (use bar charts), small datasets

### Era / origin

2020s Modern

### CSS

`display: grid, background: linear-gradient for legend, cell hover states, tooltip positioning, color scale (blue→white→red), SVG for geographic, canvas for large datasets`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Color scale clear
- Legend visible
- Tooltips informative
- Colorblind alternatives
- Zoom/pan for geo
- Performance for large data
