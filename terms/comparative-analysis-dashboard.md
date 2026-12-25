---
id: mj-zxvjdfmy
slug: comparative-analysis-dashboard
name:
  zh: 对比分析仪表盘
  en: Comparative Analysis Dashboard
type: ui-pattern
domains:
  - design/dashboard
definition:
  zh: 并排对比不同时期、版本或地区指标的仪表盘
  en: A dashboard that places metrics side by side to compare periods, A/B variants, regions or benchmarks, with deltas highlighted.
checklist:
  - id: p1
    zh: 两组或更多数据（时期、变体、地区、基准）并排呈现
    en: Two or more datasets (periods, variants, regions, benchmarks) appear side by side
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 差异以差值、百分比或箭头明确显示
    en: Differences are shown explicitly as deltas, percentages or arrows
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个被比较的数据系列颜色一致且可区分
    en: Each compared series keeps a consistent distinct color
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 优劣结果有视觉编码
    en: Better and worse results are visually coded
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 以基线或基准作为参照
    en: A baseline or benchmark serves as the reference
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-dense-dashboard
    boundary:
      zh: 数据密集型仪表盘强调在有限空间塞入大量数据，不一定做并排对比
      en: Data-Dense Dashboard packs in lots of data in little space, not necessarily side-by-side comparison
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 数据对比看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 同比环比看板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: A/B 结果对比面板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 并排指标对比页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: side-by-side metrics dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: period-over-period dashboard
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a comparison dashboard. Use: side-by-side metrics, period selectors (vs last month), delta indicators (+/-), benchmark lines, A/B comparison tables, winning/losing highlights, percentage change badges.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 设计对比分析仪表盘（Comparative Analysis Dashboard）：并排展示指标，含时间段选择器、差值计算、有含义的颜色（绿升红降）、基准线、移动端堆叠和对比导出。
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
upstream_key: ui-ux-pro-max:styles/comparative-analysis-dashboard
---

Keywords: Side-by-side comparisons, period-over-period metrics, A/B test results, regional comparisons, performance benchmarks

### Effects & animation

Comparison bar animations (grow to value), delta indicator animations (direction arrows), highlight on compare

### Colors

Comparison colors: primary (blue), comparison (orange/purple), delta indicator (green/red)
Winning metric color (green), losing metric color (red), neutral comparison (grey), benchmark colors

### Best for

Period-over-period reporting, A/B test dashboards, market comparison, competitive analysis, regional performance

### Do not use for

Single metric dashboards, future projections (use forecasting), real-time only (no historical)

### Era / origin

2020s Modern

### CSS

`display: flex for side-by-side, gap for comparison spacing, color coding (green up, red down), arrow indicators, diff highlighting, comparison table zebra striping`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Period selector works
- Deltas calculated
- Colors meaningful
- Benchmarks shown
- Mobile stacks properly
- Export comparison

### Implementation checklist

- Two or more datasets (periods, variants, regions, benchmarks) are shown side by side
- Differences are explicitly shown as deltas, percentages or direction arrows
- Each compared series has a consistent, distinct color across charts
- Better and worse outcomes are visually coded, for example green and red
- A baseline or benchmark serves as the reference for comparison
