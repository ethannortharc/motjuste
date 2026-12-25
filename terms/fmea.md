---
id: mj-m71285rr
slug: fmea
name:
  zh: FMEA（失效模式与影响分析）
  en: FMEA
type: methodology
domains:
  - engineering/testing
  - thinking/problem-solving
definition:
  zh: 自下而上逐项找出可能故障及其影响的分析方法
  en: A bottom-up method that lists how each component or step can fail and rates the effect, cause and controls of each failure.
checklist:
  - id: p1
    zh: 自下而上而非自上而下：从组件或流程步骤出发，问这里会出什么故障，再向外追溯影响
    en: 'Bottom-Up, Not Top-Down: FMEA starts at the component or process step and asks what can fail *here*, then traces the effect outward.'
  - id: p2
    zh: 每个失效模式回答三个问题：记录其影响（客户或系统察觉到什么）、原因（为何发生）和控制措施
    en: 'Three questions per failure mode: its effect (what the customer or system notices), its cause (why it happens) and its controls (what prevents or detects it)'
  - id: p3
    zh: 三项评分：每个失效模式按严重度、发生度、探测度打分，传统上为1到10分
    en: 'Three Ratings, and What Used to Be Done With Them: Each failure mode is rated for Severity, Occurrence and Detection, classically on a 1–10 scale.'
  - id: p4
    zh: 预防优于探测：阻止失效发生的控制比事后发现的更有价值，评分体系应体现这一点
    en: 'Prevention Beats Detection: A control that stops a failure mode from occurring is worth more than one that catches it afterwards, and the rating scheme is meant to reflect that.'
  - id: p5
    zh: 面向未来，不同于根因分析：五问法和鱼骨图是从已发生的事情往回追溯
    en: 'Forward-Looking, Unlike Root Cause Analysis: the Five Whys and Ishikawa diagrams work backwards from something that already happened.'
  - id: p6
    zh: 是持续更新的文档而非一次性交付物：只为审核写一次就不再翻看的 FMEA 已失去作用
    en: 'A Living Document, Not a Deliverable: An FMEA that is written once for an audit and never reopened has lost its function.'
  - id: p7
    zh: 关键里程碑：1949年美军文件 MIL-P-1629 描述了该流程，1980年修订为 MIL-STD-1629A；NASA 承包商在阿波罗等项目中应用了变体
    en: 'Key milestones: described in the US military document MIL-P-1629 in 1949, revised as MIL-STD-1629A in 1980; NASA contractors used variants on Apollo and other programmes'
confusables:
  - term: ishikawa-diagram
    boundary:
      zh: 鱼骨图从已发生的问题倒推原因，FMEA 是向前预判可能的故障
      en: Ishikawa works backward from a problem that already happened; FMEA looks forward at possible failures.
    src: ai-draft-claude-sonnet-5-5
  - term: premortem
    boundary:
      zh: 事前验尸是团队设想项目已失败并找原因，不按组件逐项评分
      en: Premortem imagines the project has failed and finds reasons; it does not rate failures component by component.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Failure Mode and Effects Analysis
    lang: en
    src: semantic-anchors
  - text: FMECA (Failure Mode, Effects and Criticality Analysis)
    lang: en
    src: semantic-anchors
  - text: DFMEA (design FMEA)
    lang: en
    src: semantic-anchors
  - text: PFMEA (process FMEA)
    lang: en
    src: semantic-anchors
  - text: 失效模式分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障模式影响分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐项找故障的表格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障风险评分表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: failure mode analysis
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: failure risk rating table
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run an FMEA: go bottom-up through each component or step, list failure modes with their effect, cause and controls, and rate Severity, Occurrence and Detection.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 进行 FMEA（失效模式与影响分析）：自下而上逐个组件或步骤列出失效模式，记录影响、原因和控制措施，并对严重度、发生度、探测度评分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dmaic
    - ishikawa-diagram
    - premortem
    - stride
    - iec-61508-sil-levels
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:fmea
---

### Core concepts

- **Bottom-Up, Not Top-Down:** FMEA starts at the component or process step and asks what can fail *here*, then traces the effect outward. Fault tree analysis works the other way, from an undesired event down to its causes. Picking the wrong direction produces a plausible-looking document that answers a question nobody asked.
- **Three Questions Per Failure Mode:** For every way an item can fail, the analysis records its *effect* (what the customer or system notices), its *cause* (why it happens), and its *controls* (what prevents it or detects it). These are separate columns because they have separate remedies: prevention attacks the cause, detection attacks the escape.
- **Three Ratings, and What Used to Be Done With Them:** Each failure mode is rated for Severity, Occurrence and Detection, classically on a 1–10 scale. The traditional Risk Priority Number is their product — RPN = S × O × D — used to rank what gets fixed first. That multiplication is where the method's central controversy sits; see Criticism and later changes.
- **Prevention Beats Detection:** A control that stops a failure mode from occurring is worth more than one that catches it afterwards, and the rating scheme is meant to reflect that. Systems that chase a low RPN often improve Detection because it is cheapest, which lowers the number without lowering the risk.
- **Forward-Looking, Unlike Root Cause Analysis:** The Five Whys and Ishikawa diagrams work backwards from something that already happened. FMEA works forwards from something that has not happened yet, which makes it a sibling of premortem in intent and of STRIDE in structure — both enumerate failure modes against a model before there is damage to investigate.
- **A Living Document, Not a Deliverable:** An FMEA that is written once for an audit and never reopened has lost its function. Its value is in being revisited when the design, the process or the field data change.
- **Key Milestones:** Procedures were described in 1949 in the US military document MIL-P-1629, revised as MIL-STD-1629A in 1980; NASA contractors applied variants across Apollo, Viking, Voyager and Skylab; Ford introduced FMEA after the Pinto affair and extended it to process FMEA; AIAG published the first automotive FMEA standard in 1993.

### When to use

- Designing or changing something whose failure is expensive, dangerous or hard to reverse
- Before a launch, migration or cutover, to enumerate failure modes while there is still time to add controls
- Safety and regulatory work, where the failure modes that were considered have to be on record
- In software: dependency and interface failure analysis, resilience reviews, and anything where "what happens when this call never returns?" needs a written answer
- As the risk counterpart to DMAIC: FMEA is a standard tool in its Analyze and Improve phases

### Common misreadings

- ✗ "FMEA finds the root cause of an incident" — it is a prospective method. For an incident that already happened, use the Five Whys or an Ishikawa diagram.
- ✗ "A low RPN means low risk" — a severity-10 failure mode with a low RPN is still a severity-10 failure mode. The number hides exactly what matters most.
- ✗ "FMEA covers combined failures" — used bottom-up it finds single-point failure modes. Failures that require two subsystems to fail together are largely invisible to it.
- ✗ "RPN is what FMEA is" — the automotive standard has dropped RPN in favour of Action Priority. The ratings survived; the multiplication did not.
- ✓ "FMEA is a structured pessimism exercise with an audit trail" — fair, and the reason it pairs well with premortem.

### Criticism and later changes

- *The RPN can rank things wrongly, by construction.* Multiplying the three ratings may put a less serious failure mode above a more serious one: 4 × 6 × 6 for severity, occurrence and detection gives 144, while 9 × 4 × 3 gives 108. That is no mistake in applying the method. It follows from multiplying ratings that only state an order.
- *Arithmetic on ordinal scales is not a small sin.* Michael Krisper catalogues the problem class that the RPN belongs to — "ordinal scales, semi-quantitative arithmetics, range compression, risk inversion, ambiguity, and neglection of uncertainty" — across 24 documented problems with ordinal risk matrices, and argues for fully quantitative risk assessment instead. Krisper, "Problems with Risk Matrices Using Ordinal Scales", arXiv:2103.05440, 2021.
- *The replacement drew its own criticism, from FMEA practitioners.* Richard Harpster argued against the AIAG-VDA design FMEA before it shipped, holding that its trees of structures, functions and failures are ineffective for managing risk and inefficient besides, that the result looks more like a fault tree analysis than a design FMEA, and that engineers will not spend the effort to write verifiable requirements for every sub-assembly. Harpster, "The Case Against the AIAG-VDA DFMEA", _Quality Digest_, 31 January 2018.
- *Complexity is a risk of its own.* Carl S. Carlson, author of _Effective FMEAs_, lists five concerns with the new handbook: it adds terminology and complexity, it spends time on tasks that may carry little risk, its rule to look for causes one level down can miss important ones, it was published before a corresponding standard existed, and it is poor at showing which interfaces carry a high risk. Carlson, "Reviewing AIAG / VDA FMEA Handbook", Accendo Reliability, 1 December 2022. His point is that complexity can bury the high-risk items it was meant to surface.
- *Used alone it does not carry the weight put on it.* Tried in the same clinic on the same day, a healthcare FMEA found 72 risks and a structured what-if workshop 61, and less than half of what one found was also found by the other. The authors conclude that neither gives the whole picture alone, and that the way the problem is scoped decides much of the result. Potts et al., "Assessing the validity of prospective hazard analysis methods: a comparison of two techniques", _BMC Health Services Research_ 14:41, 2014.
- *The AIAG & VDA handbook replaced RPN with Action Priority in 2019.* Its first edition (June 2019) took the place of AIAG's fourth-edition FMEA manuals and of VDA Volume 4. A table over the three ratings now gives each failure mode a high, medium or low Action Priority instead of one number. Mary Rowzee, "Understanding AIAG-VDA's FMEA Process and Approach", _Quality Digest_, 18 June 2020.
- *RPN has not disappeared outside automotive.* Guidance in other fields often still multiplies severity, occurrence and detection. Say which of the two you mean.

Keywords: FMEA, FMECA, failure mode and effects analysis, RPN, risk priority number, action priority, severity occurrence detection, reliability, DFMEA, PFMEA
