---
id: mj-m9ax687h
slug: control-chart-shewhart
name:
  zh: 控制图（休哈特控制图）
  en: Control Chart (Shewhart)
type: methodology
domains:
  - data/statistics
definition:
  zh: 按时间画测量值，用中线和上下限判断过程是否稳定
  en: A time-series chart of a process measurement with a centerline and control limits, used to tell stable variation from special causes.
checklist:
  - id: p1
    zh: 按时间顺序绘制过程测量值
    en: Plots a process measurement in time order
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有位于过程均值的中心线，以及由数据算出的上下控制限
    en: Has a centerline at the process average and upper and lower control limits derived from the data
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 控制限反映过程自身的波动，而非客户规格限
    en: Control limits reflect the process's own variation, not customer specification limits
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 区分普通原因波动与特殊原因波动
    en: Separates common-cause from special-cause variation
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 信号来自超出控制限的点或非随机模式，如连续同侧点和趋势
    en: Signals come from points beyond the limits or from non-random patterns, e.g. runs and trends
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: spc
    boundary:
      zh: SPC 是用统计方法监控过程的整套方法，控制图只是其中的核心工具
      en: SPC is the whole discipline of monitoring processes statistically; the control chart is just its central tool
    src: ai-draft-claude-sonnet-5-5
  - term: nelson-rules
    boundary:
      zh: Nelson 规则是在控制图上判断失控模式的 8 条规则，不是图本身
      en: Nelson Rules are 8 rules for spotting out-of-control patterns on a control chart, not the chart itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Shewhart Control Chart
    lang: en
    src: semantic-anchors
  - text: Process Control Chart
    lang: en
    src: semantic-anchors
  - text: SPC Chart
    lang: en
    src: semantic-anchors
  - text: 带上下限的趋势图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 质量波动监控图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SPC 图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 过程稳定性折线图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三西格玛图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chart with upper and lower control limits
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: process stability chart
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 3-sigma line chart
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Create a Shewhart control chart: plot the measured value over time with a centerline at the process mean and UCL/LCL at ±3σ. Mark zones A/B/C and flag out-of-control points using rules like Nelson or Western Electric.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 绘制休哈特控制图（Control Chart）：按时间绘制测量值，中心线为过程均值，上下控制限取 ±3σ。标出 A/B/C 区，并用 Nelson 或 Western Electric 规则标记失控点。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - spc
    - nelson-rules
    - dmaic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:control-chart-shewhart
---

### Core concepts

- **Time series diagram:** Measured value plotted over time
- **Centerline (CL):** Process mean
- **Upper/Lower Control Limit (UCL/LCL):** Typically at ±3σ from the mean
- **Zones A/B/C:** Division into 6 areas (each 1σ wide) for pattern recognition
- **Common Cause Variation:** Inherent, random fluctuation of a stable process
- **Special Cause Variation:** Assignable, correctable deviation
- **Chart Types:** X-bar with R or S for subgroups, I-MR for single values, p and np for defective units, c and u for defects (more in the NIST/SEMATECH e-Handbook of Statistical Methods, section 6.3)
- **In-Control vs. Out-of-Control:** Core decision based on rules (Nelson, Western Electric)
- **Normal distribution assumption:** Control limits are based on normally distributed data
- **Key Proponent:** Walter A. Shewhart (1920s, Bell Labs / Western Electric)
- **Key Work:** "Economic Control of Quality of Manufactured Product" (1931)
- **Nelson Rules:** 8 rules for pattern recognition on Control Charts
- **SPC:** Control Charts are the central tool of Statistical Process Control
- **Six Sigma:** Control Charts are used in the Control phase of DMAIC

### When to use

- Process monitoring in manufacturing and production
- Quality assurance using statistical methods
- Detection of process shifts and trends
- Foundation for rule-based anomaly detection in time series
- Conceptual basis — even when different terminology is used in IT monitoring

Keywords: control chart, Shewhart, SPC, statistical process control, quality, variation
