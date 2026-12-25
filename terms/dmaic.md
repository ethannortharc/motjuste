---
id: mj-0tfj54sc
slug: dmaic
name:
  en: DMAIC
type: methodology
domains:
  - thinking/problem-solving
  - data/statistics
definition:
  zh: 改进现有流程的六西格玛五阶段方法
  en: A structured Six Sigma roadmap for improving an existing process by measuring problems and then controlling the gains.
checklist:
  - id: p1
    zh: 按顺序五个阶段：定义、测量、分析、改进、控制
    en: 'Five phases in order: Define, Measure, Analyze, Improve, Control'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 针对表现不佳的现有流程，而非新设计
    en: Targets an existing process that underperforms, not a new design
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 提出任何改进之前先建立实测基线
    en: A measured baseline is established before any improvement is proposed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在分析阶段验证根本原因后，才在改进阶段设计方案
    en: Root causes are verified in Analyze before solutions are designed in Improve
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 以控制阶段收尾：通过监控计划、标准和移交来维持成果
    en: 'Ends with Control: monitoring plans, standards and handover to sustain the gain'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dmadv
    boundary:
      zh: DMADV 用于设计尚不存在的新流程或产品，后两步是Design和Verify
      en: DMADV designs a new process or product that does not exist yet, ending with Design and Verify.
    src: ai-draft-claude-sonnet-5-5
  - term: pdca
    boundary:
      zh: PDCA 是更通用的四步循环，没有DMAIC那样的关卡评审和独立控制阶段
      en: PDCA is a more general four-step cycle without DMAIC's gated phases and dedicated Control phase.
    src: ai-draft-claude-sonnet-5-5
  - term: five-whys
    boundary:
      zh: 五问法只是追问根因的单项技巧，可用于 DMAIC 的分析阶段，不是五阶段整体流程
      en: Five Whys is a single root-cause technique that can be used in the Analyze phase; it is not a phased project roadmap.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Define, Measure, Analyze, Improve, Control
    lang: en
    src: semantic-anchors
  - text: the Six Sigma improvement cycle
    lang: en
    src: semantic-anchors
  - text: DMAIC roadmap
    lang: en
    src: semantic-anchors
  - text: 六西格玛改进流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 定义测量分析改进控制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 六西格玛五步法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流程改进五阶段
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Six Sigma improvement cycle
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure this improvement project with DMAIC: Define, Measure, Analyze, Improve, Control, in fixed order with tollgate reviews. Establish a baseline before improving, find root causes before solutions, and finish with a Control phase.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请用 DMAIC（定义、测量、分析、改进、控制）组织这个改进项目，按固定顺序并设关卡评审。改进前先建立基线，先找根因再给方案，最后设控制阶段来巩固成果。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - spc
    - control-chart-shewhart
    - nelson-rules
    - five-whys
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:dmaic
---

### Core concepts

- **Five Gated Phases:** The cycle runs in a fixed order, and each phase owes a defined deliverable before the next begins:
  - **Define:** problem, goal, scope and time frame in a project charter, with what is critical to quality for the customer
  - **Measure:** a baseline of today's performance, and a check that the measurement can be trusted
  - **Analyze:** root causes, proven with the data
  - **Improve:** solutions for these causes, tried in a pilot first
  - **Control:** a plan that holds the gain: monitoring, reactions, an owner
- **Measurement Before Improvement:** The gate between Measure and Analyze is the method's backbone. No improvement is proposed before a baseline exists, so the effect can be demonstrated rather than asserted.
- **Root Cause Before Solution:** Analyze is deliberately separated from Improve, which forces causes to be established before remedies are designed — the opposite of the usual reflex to solution first.
- **Tollgate Reviews:** Phase transitions are formal reviews, not soft handovers. A project can be stopped at a gate.
- **The Control Phase is the Differentiator:** Most improvement approaches end when the fix ships. DMAIC treats sustaining the gain as its own phase, typically with SPC control charts — the tools are described under SPC, control charts and the Nelson Rules.
- **DMADV, the Sibling:** DMAIC improves an *existing* process. For a new product or process design, Six Sigma uses DMADV (Define, Measure, Analyze, Design, Verify), also called DFSS. Naming the wrong one sends the output down the wrong road.
- **PDCA Lineage:** The Six Sigma project methodologies are inspired by W. Edwards Deming's Plan-Do-Study-Act cycle; DMAIC is its phase-gated, measurement-heavy descendant.

### When to use

- Improving an existing process whose performance is unsatisfactory but whose cause is unknown
- Any task where the temptation is to jump straight to solutions — DMAIC forces a baseline and a validated cause first
- Quality and reliability work that has to *stay* fixed, because the Control phase is explicit
- Structuring an improvement initiative into reviewable stages with named deliverables
- As the frame around SPC: DMAIC is the project, SPC is what runs in its Control phase

### Common misreadings

- ✗ "DMAIC is for manufacturing only" — ISO 13053-1 explicitly covers service and transactional processes
- ✗ "DMAIC designs new processes" — that is DMADV; DMAIC improves existing ones
- ✗ "The phases can be reordered or skipped" — the gates are the method; without Measure before Improve it is just a to-do list
- ✓ "DMAIC is PDCA with gates and statistics" — a fair summary, and the basis of one of its criticisms

### Criticism and later changes

- *Not original.* Quality expert Joseph M. Juran, via the Six Sigma overview: "there is nothing new there. It includes what we used to call facilitators. They've adopted more flamboyant terms, like belts with different colors." The core loop is Deming's PDSA under new branding.
- *It can suppress the work it measures.* A _BusinessWeek_ report on James McNerney's introduction of Six Sigma at 3M found it stifled creativity, and the method was withdrawn from the research function. _Design News_ editor John Dodge: "excessive metrics, steps, measurements and Six Sigma's intense focus on reducing variability water down the discovery process." Variance reduction is the wrong objective where variance is the point.
- *Most projects fail.* A 2010 _Wall Street Journal_ figure cited in the same overview puts the failure rate of Six Sigma projects above 60%.
- *The statistics are contested.* Statistician Donald J. Wheeler dismissed the 1.5-sigma shift — the assumption underpinning the "3.4 defects per million" headline — as "goofy" (2004). Over-reliance on statistical method and misreading of p-values are recurring complaints.
- DMAIC is unusual among management methods in being *standardised*: ISO 13053-1:2011 ("Quantitative methods in process improvement — Six Sigma — Part 1: DMAIC methodology") specifies best practice for each phase, the project roles, and their training; Part 2 covers the tools per phase. Its scope explicitly includes service and transactional processes, not only manufacturing.

### Key proponents

Bill Smith, who introduced Six Sigma at Motorola in 1986; Mikel J. Harry; General Electric, where Jack Welch made it central to business strategy in 1995.

Keywords: DMAIC, Six Sigma, process improvement, define measure analyze improve control, root cause analysis, control plan, quality
