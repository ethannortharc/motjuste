---
id: mj-1zbvmspm
slug: gantt-chart
name:
  zh: 甘特图
  en: Gantt Chart
type: ui-pattern
domains:
- design/diagram
definition:
  zh: 左侧列任务，右侧沿时间轴用横条表示每项任务的起止时间，并用连线标出前后依赖。
  en: Tasks listed down the side with horizontal bars along a time axis, linked by arrows where one depends on another.
checklist:
- id: p1
  zh: 左侧一列任务名称
  en: Task names in a column on the left
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 顶部是日、周或月的时间刻度
  en: Time scale in days, weeks or months across the top
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 横条长度代表工期
  en: Bar length shows duration
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 细箭头连接有依赖关系的任务
  en: Thin arrows link dependent tasks
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 菱形标记里程碑
  en: Diamonds mark milestones
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 竖线标出今天
  en: Vertical line marks today
  src: ai-draft-claude-opus-5-6
aliases:
- text: 项目进度图
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 横道图
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Gantt
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Project Timeline
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Gantt Chart: task names in a column on the left; time scale in days, weeks or months across the top; bar length shows duration; thin arrows link dependent tasks; diamonds mark milestones; vertical line marks today.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用甘特图（Gantt Chart）：左侧一列任务名称；顶部是日、周或月的时间刻度；横条长度代表工期；细箭头连接有依赖关系的任务；菱形标记里程碑；竖线标出今天。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Bar chart: bars start from a common baseline and show amounts; here each bar starts on its own date and shows a time span.

条形图：所有横条从同一基线出发，表示数量；甘特图的横条从各自的开始日期出发，表示时间段。
