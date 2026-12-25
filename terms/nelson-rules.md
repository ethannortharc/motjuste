---
id: mj-0yav4wzh
slug: nelson-rules
name:
  zh: Nelson 规则
  en: Nelson Rules
type: methodology
domains:
  - data/statistics
definition:
  zh: 判断控制图里数据点是否异常的八条检验规则
  en: Eight tests applied to a control chart to detect non-random patterns that signal special-cause variation in a process.
checklist:
  - id: p1
    zh: 规则1：一个点超出3σ（离群点）
    en: 'Rule 1: One point beyond 3σ (Outlier)'
  - id: p2
    zh: 规则2：连续9点在均值同一侧（偏移）
    en: 'Rule 2: 9 consecutive points on the same side of the mean (Shift/Bias)'
  - id: p3
    zh: 规则3：连续6点持续上升或下降（趋势）
    en: 'Rule 3: 6 consecutive points steadily increasing or decreasing (Trend)'
  - id: p4
    zh: 规则4：连续14点上下交替（振荡）
    en: 'Rule 4: 14 points alternating up and down (Oscillation)'
  - id: p5
    zh: 规则5：3点中有2点在同侧超出2σ
    en: 'Rule 5: 2 out of 3 points beyond 2σ on the same side'
  - id: p6
    zh: 规则6：5点中有4点在同侧超出1σ
    en: 'Rule 6: 4 out of 5 points beyond 1σ on the same side'
  - id: p7
    zh: 规则7：连续15点都在1σ以内（波动异常小）
    en: 'Rule 7: 15 points within 1σ (suspiciously low variance)'
  - id: p8
    zh: 规则8：连续8点在±1σ之外，但都未超出±3σ（系统性振荡）
    en: 'Rule 8: 8 points outside ±1σ, but none beyond ±3σ (systematic oscillation)'
confusables:
  - term: control-chart-shewhart
    boundary:
      zh: 控制图是画出数据与控制限的图表，Nelson 规则是在图上判断异常的检验规则
      en: A control chart is the chart plotting data against limits; Nelson Rules are the tests applied on it to flag anomalies
    src: ai-draft-claude-sonnet-5-5
  - term: spc
    boundary:
      zh: SPC 是用统计方法监控过程的整体方法，Nelson 规则只是其中的判异工具
      en: SPC is the overall practice of monitoring processes statistically; Nelson Rules are just one detection tool within it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Nelson Rules (Tests for Special Causes)
    lang: en
    src: semantic-anchors
  - text: 控制图判异规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 八大判异准则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 控制图异常检测规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SPC判异规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: control chart rules
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tests for special causes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: rules for detecting out-of-control points
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Nelson Rules to the control chart: flag a point beyond 3σ, 9 points on one side of the mean, 6 points trending, 14 alternating, and the remaining zone-based tests, labeling each violation by rule number.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 对控制图应用 Nelson 规则（Nelson Rules）：标出超出3σ的点、同侧连续9点、连续6点趋势、连续14点交替等八条检验的违规情况，并注明触发的规则编号。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - control-chart-shewhart
    - spc
    - dmaic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:nelson-rules
---

### Core concepts

- **Rule 1:** One point beyond 3σ (Outlier)
- **Rule 2:** 9 consecutive points on the same side of the mean (Shift/Bias)
- **Rule 3:** 6 consecutive points steadily increasing or decreasing (Trend)
- **Rule 4:** 14 points alternating up and down (Oscillation)
- **Rule 5:** 2 out of 3 points beyond 2σ on the same side
- **Rule 6:** 4 out of 5 points beyond 1σ on the same side
- **Rule 7:** 15 points within 1σ (suspiciously low variance)
- **Rule 8:** 8 points outside ±1σ, but none beyond ±3σ (systematic oscillation)
- **Common Cause vs. Special Cause:** Distinguishing inherent from assignable variation
- **Zones A/B/C:** Dividing the Control Chart into 6 zones (each 1σ wide)
- **False Positive Trade-off:** More active rules = higher sensitivity, but more false alarms
- **Key Proponent:** Lloyd S. Nelson (1984, Journal of Quality Technology)
- **Control Chart (Shewhart):** Nelson Rules are applied to Control Charts
- **SPC:** Nelson Rules are a tool within Statistical Process Control
- **Western Electric Rules:** Predecessor; Nelson Rules extend these with Rules 5-8

### When to use

- Detecting non-random patterns in time series data
- Process monitoring in manufacturing, pharmaceuticals, healthcare
- Potential application in IT monitoring (memory leaks, performance degradation)
- Quality assurance in Six Sigma / DMAIC Control Phase

Keywords: Nelson rules, control chart, SPC, statistical process control, out of control
