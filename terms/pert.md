---
id: mj-yqgd0tdj
slug: pert
name:
  zh: PERT（计划评审技术）
  en: PERT
type: methodology
domains:
  - business/strategy
definition:
  zh: 用三点估时和网络图预测项目工期的计划方法
  en: A scheduling method that estimates task durations with three-point guesses on a dependency network to forecast project completion.
checklist:
  - id: p1
    zh: 每项活动有三个工期估计：乐观、最可能、悲观
    en: 'Each activity gets three duration estimates: optimistic, most likely, pessimistic.'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 预期工期是偏重“最可能值”的加权平均
    en: Expected duration is a weighted average that favours the most likely value.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 活动工期被视为带方差的随机变量，而非单一固定值(区别于基础CPM)
    en: Activity durations are treated as random variables with variance, not single fixed values (unlike basic CPM).
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 活动以依赖网络呈现，并识别出关键路径
    en: Activities are laid out as a dependency network, with a critical path identified.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 输出是概率性的完工预测，例如某完工日期的置信度
    en: Output is a probabilistic completion forecast, such as a confidence level for a finish date.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Program Evaluation and Review Technique
    lang: en
    src: semantic-anchors
  - text: Three-Point Estimation
    lang: en
    src: semantic-anchors
  - text: PERT Network Analysis
    lang: en
    src: semantic-anchors
  - text: 三点估算法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 计划评审图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 工期网络图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 乐观悲观估时法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: optimistic most likely pessimistic estimate
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: project network scheduling
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use PERT: give each activity optimistic, most likely and pessimistic durations, compute E = (O + 4M + P) / 6 and σ = (P − O) / 6, and lay activities out in a dependency network to find the critical path and float.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 PERT（计划评审技术）：为每项活动给出乐观、最可能、悲观工期，计算 E = (O + 4M + P) / 6 与 σ = (P − O) / 6，并用依赖网络图找出关键路径和浮动时间。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - moscow
    - user-story-mapping
    - impact-mapping
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:pert
---

### Core concepts

- **Three-Time Estimation:** Each activity requires three duration estimates: Optimistic (O) — best case if everything goes well; Most Likely (M) — realistic expected duration; Pessimistic (P) — worst case if problems arise
- **PERT Formula:** Weighted average: *E = (O + 4M + P) / 6* — weights the most likely estimate four times more than the extreme estimates
- **Standard Deviation:** *σ = (P − O) / 6* — quantifies schedule uncertainty per activity; used to calculate confidence intervals for the project completion date
- **Network Diagram:** Activities are represented as nodes or arrows in a directed acyclic graph; dependencies between activities are modelled explicitly
- **Critical Path:** The longest path through the network determines the minimum project duration; any delay on the critical path delays the whole project
- **Float / Slack:** Time an activity can be delayed without affecting the project end date; activities on the critical path have zero float
- **Probabilistic Scheduling:** Unlike CPM (which uses single-point estimates), PERT treats duration as a random variable, enabling statistical confidence ranges for milestones
- **Origin:** Developed in 1958 by D.G. Malcolm, J.H. Roseboom, C.E. Clark, and W. Fazar at Booz Allen Hamilton for the US Navy's Polaris submarine missile programme

### When to use

- Estimating effort and schedule for projects with significant uncertainty
- Planning R&D, software development, or any novel work where duration is hard to predict
- Communicating schedule risk and confidence levels to stakeholders
- Identifying the critical path to focus risk management and resource allocation
- Complementing Story Points or T-shirt sizing with a probabilistic time dimension

### Key proponents

D.G. Malcolm, J.H. Roseboom, C.E. Clark, W. Fazar ("Application of a Technique for Research and Development Program Evaluation", 1959)

Keywords: pert, project-planning, estimation, schedule, uncertainty, three-point-estimation, critical-path, network-diagram
