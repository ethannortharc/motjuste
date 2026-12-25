---
id: mj-cz01g06t
slug: value-stream-mapping
name:
  zh: 价值流图（VSM）
  en: Value Stream Mapping
type: methodology
domains:
  - thinking/problem-solving
  - engineering/workflow
definition:
  zh: 画出产品与信息流动全过程，找出等待和浪费的图
  en: A lean method that maps the material and information flow of a product from start to finish to expose waiting and waste.
checklist:
  - id: p1
    zh: 成对的两张图：现状图和未来状态图
    en: 'Two Maps, Not One: The method''s backbone is the pair.'
  - id: p2
    zh: 物料流与信息流同画一张图：下半部分跟踪产品，上半部分跟踪指示各步骤做什么、何时做的信号
    en: 'Material Flow and Information Flow on One Sheet: The lower half of the sheet follows the product; the upper half follows the signals that tell each step what to make and when.'
  - id: p3
    zh: 底部时间线区分加工时间与等待时间：阶梯线把总交付周期拆成实际作业的分钟和等待的数小时或数天
    en: 'The Timeline Separates Process Time from Waiting Time: A stepped line along the bottom splits total lead time into the minutes work is actually being done and the hours or days it spends waiting.'
  - id: p4
    zh: 从进门到出门、只针对一个产品族：范围是一个工厂或一项端到端服务，不是整个公司，也不是单个工位
    en: 'Door to Door, One Product Family: The scope is a single product family across one facility or one end-to-end service, not the whole company and not one workstation.'
  - id: p5
    zh: 浪费是找出来的而非假设的：图是诊断工具
    en: 'Waste Is Found, Not Assumed: The map is a diagnostic.'
  - id: p6
    zh: 计划是交付物的一部分：Rother 和 Shook 以价值流计划收尾，写明谁在何时前做什么，未来状态有排期而不只是画出来
    en: 'A Plan Is Part of the Deliverable: Rother and Shook end with a value-stream plan — who does what by when — so the future state is scheduled, not merely drawn.'
confusables:
  - term: muda-mura-muri
    boundary:
      zh: Muda、Mura、Muri 是丰田对浪费、不均衡、过载的分类，而不是画流程图的方法
      en: Muda, Mura, Muri name three kinds of problems in Toyota's system; it is a classification, not a mapping method.
    src: ai-draft-claude-sonnet-5-5
  - term: a3-problem-solving
    boundary:
      zh: A3 把一个问题的分析与对策写在一张纸上，不绘制端到端的流程
      en: A3 tells one problem's story on a single sheet; it does not map an end-to-end flow.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 流程等待时间图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 物料和信息流图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 精益流程图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 找流程浪费的图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: VSM
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: material and information flow mapping
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: value stream analysis
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Value Stream Mapping: draw a current-state and a future-state map for one product family, door to door. Show material flow and information flow on one sheet, add a timeline separating process time from waiting time, and finish with an improvement plan.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用价值流图（Value Stream Mapping）：针对一个产品族从头到尾绘制现状图和未来状态图，在同一张图上画出物料流和信息流，底部加时间线区分加工时间与等待时间，最后给出改进计划。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - muda-mura-muri
    - dmaic
    - a3-problem-solving
    - jidoka
    - five-whys
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:value-stream-mapping
---

### Core concepts

- **Two Maps, Not One:** The method's backbone is the pair. A *current-state map* records the value stream as it actually runs today, walked backwards from the customer. A *future-state map* shows the stream as it should run after improvement. A map without its counterpart is a picture, not a method.
- **Material Flow and Information Flow on One Sheet:** The lower half of the sheet follows the product; the upper half follows the signals that tell each step what to make and when. Drawing both together is what exposes the scheduling decisions that create the queues — the reason Toyota called it *material and information flow mapping*.
- **The Timeline Separates Process Time from Waiting Time:** A stepped line along the bottom splits total lead time into the minutes work is actually being done and the hours or days it spends waiting. The ratio of the two is *flow efficiency*, and in most real streams it is shockingly small. This separation is the single most transferable idea in the method.
- **Door to Door, One Product Family:** The scope is a single product family across one facility or one end-to-end service, not the whole company and not one workstation. Too narrow and you optimise a local step; too broad and the map becomes wallpaper.
- **Waste Is Found, Not Assumed:** The map is a diagnostic. Inventory piles, rework loops, and batch-and-queue scheduling become visible as symbols, which is why the book is called _Learning to See_.
- **A Plan Is Part of the Deliverable:** Rother and Shook end with a value-stream plan — who does what by when — so the future state is scheduled, not merely drawn.

### When to use

- Diagnosing why an end-to-end delivery takes weeks when the work in it takes hours
- Making queueing and handover cost visible to people who only ever see their own step
- Before a larger improvement programme, as the Define/Measure groundwork a DMAIC project needs
- In software delivery, to measure flow efficiency across commit, review, test, and release rather than optimising one stage
- Any linear, repeatable flow with a recognisable product family

### Common misreadings

- ✗ "A value stream map is a process flowchart" — a flowchart shows steps; a VSM adds information flow, inventory between steps, and a lead-time timeline
- ✗ "You map the whole organisation" — one product family, door to door
- ✗ "The current-state map is the deliverable" — without a future state and a plan, nothing changes
- ✗ "It works anywhere" — it assumes a reasonably linear flow
- ✓ "The point is the gap between process time and lead time" — that gap is what the method was built to reveal

### Criticism and later changes

- *It ignores variability, a main cause of queues.* Todd R. Zabelle argues from operations science that variability has to be buffered by capacity, inventory or time, however much waste is removed. The map does not show the causes of long cycle times, and it often leaves out utilisation, so it misses demand in excess of capacity. Zabelle, "Operations Science View of Value Stream Mapping" (6 December 2018).
- *Nothing checks whether the future state is reachable.* Zabelle again: the method has a step to design the future state, but none to confirm that it can be achieved.
- *It does not fit unstructured work.* Christoph Roser rules out job shops, where the flow of material may differ for every part, and administrative work, which often has no structured flow; swim lanes suit that better. Roser, "When to Do Value Stream Maps (and When Not!)" (28 July 2015, updated 21 August 2025).
- *Mapping can crowd out improving.* Roser again: many put so much time into the map that none is left to improve anything on the shop floor, and consultants often push for maps because they have to get to know the client's shop floor themselves.
- *Detail kills it.* Roser recommends 4 to 15 process boxes and calls anything above 30 a waste of time; a map with more than 60 once led to nothing useful at all. Roser, "Practical Tips for Value Stream Mapping" (18 August 2015, updated 21 August 2025).
- *The 1999 workbook is still the reference text.* _Learning to See_ (Lean Enterprise Institute, 1999) is still in print and teaches the two steps named here: map the current state and find the waste, then draw a leaner future state and a plan to reach it.
- *Rother's own work moved on.* His later books are _Creating Continuous Flow_ (2001) and _Toyota Kata_ (2009), which teaches an iterative improvement routine rather than a map. Wikipedia, Mike Rother. Whether he moved because mapping alone failed to produce lasting change is a common claim in the lean community; no statement to that effect could be confirmed from a primary source, so it is not asserted here.
- *In software the term has drifted.* "Value stream management" in DevOps tooling usually means dashboards over delivery-pipeline metrics, not a hand-drawn current-state and future-state pair. When precision matters, say which one you mean.

### Key proponents

Mike Rother and John Shook, whose workbook _Learning to See: value-stream mapping to create value and eliminate muda_ (Lean Enterprise Institute, Brookline MA, 1999) introduced the technique to an English-speaking audience. The practice itself comes from Toyota.

Keywords: Value Stream Mapping, VSM, lean, current state map, future state map, flow efficiency, lead time, muda, material and information flow, Learning to See
