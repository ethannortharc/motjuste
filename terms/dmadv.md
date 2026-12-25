---
id: mj-qmze6ztn
slug: dmadv
name:
  en: DMADV
type: methodology
domains:
  - thinking/problem-solving
  - data/statistics
definition:
  zh: 为全新流程或产品做设计的六西格玛五阶段方法
  en: A structured Six Sigma roadmap for designing a brand-new process or product that meets customer requirements.
checklist:
  - id: p1
    zh: 按顺序五个阶段：定义、测量、分析、设计、验证
    en: 'Five phases in order: Define, Measure, Analyze, Design, Verify'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用于创建新流程或产品，或彻底重新设计，而非修补现有流程
    en: Used to create a new process or product, or to redesign one beyond repair, not to fix an existing one
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 测量阶段获取客户需求和关键质量指标，而非现有绩效基线
    en: Measure captures customer requirements and critical-to-quality targets, not a baseline of current performance
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 设计阶段依据这些目标构建并评估新设计，使用预测的能力
    en: Design builds and evaluates the new design against those targets, using predicted capability
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 最后阶段是验证(试点证明设计满足需求),而非对既有改进的控制
    en: Final phase is Verify (pilot proving the design meets requirements), not Control of an existing gain
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dmaic
    boundary:
      zh: DMAIC 用于改进已有流程，最后是Improve和Control，而不是设计和验证
      en: DMAIC improves an existing process and ends with Improve and Control, rather than Design and Verify.
    src: ai-draft-claude-sonnet-5-5
  - term: qfd
    boundary:
      zh: QFD 是把客户需求逐级转成技术特性的矩阵工具，只是设计阶段可用的一种手段，不是完整的五阶段路线
      en: QFD is a matrix tool that turns customer needs into technical characteristics; it can serve inside a design phase but is not a full phased roadmap.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Define, Measure, Analyze, Design, Verify
    lang: en
    src: semantic-anchors
  - text: DFSS
    lang: en
    src: semantic-anchors
  - text: Design for Six Sigma
    lang: en
    src: semantic-anchors
  - text: 六西格玛设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 新流程设计的六西格玛
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 定义测量分析设计验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Six Sigma for new products
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 新产品六西格玛
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DFSS方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Apply DMADV (Define, Measure, Analyze, Design, Verify) because the process does not exist yet. Use predicted capability through Design, end phases with tollgate reviews, and make Verify prove the design met its model.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 DMADV（定义、测量、分析、设计、验证），因为该流程尚不存在。在设计阶段以预测能力为依据，各阶段以关卡评审结束，并让验证阶段证明设计达到了模型预期。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dmaic
    - fmea
    - sipoc
    - pugh-matrix
    - kano-model
    - qfd
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:dmadv
---

### Core concepts

- **Quality is Designed In, Not Inspected In:** DMADV exists because the cheapest place to remove a defect is the drawing board. Once a product or process is built, DMAIC can only push its capability toward the limit the design allows. DMADV sets that limit.
- **The Five Phases Owe Different Deliverables Than DMAIC's:** Same first three letters, different work:
  - **Define:** the mandate: for whom, why it pays, and what is to be created
  - **Measure:** the voice of the customer turned into measurable requirements (CTQs) with targets and tolerances
  - **Analyze:** design concepts compared against the CTQs, and one of them chosen
  - **Design:** the detailed design, with a predicted capability for each CTQ
  - **Verify:** a pilot that shows the result meets the CTQs before it is handed over
- **Verify is Not Control:** DMAIC's last phase sustains a gain that already exists. DMADV's last phase proves a prediction. The question is not "is it still holding?" but "did the design do what the model said it would?" Handover to an operational control plan happens *after* Verify, which is where the two roadmaps meet.
- **Predicted Capability Instead of Measured Capability:** Through Analyze and Design there is no *process* to measure, because it does not exist yet. Prototypes, DOE runs and simulations do produce data, but the capability of the future process is *predicted* from models — transfer functions, tolerance stacks, capability estimates — and only confirmed against the real thing in Verify. That gap between predicted and demonstrated capability is the method's core bet and the source of most of its criticism.
- **Design Freeze as a Tollgate:** Like DMAIC, phases end in formal reviews and a project can be stopped at one. The tollgate at the end of Design is the expensive one: after it, changes cost an order of magnitude more.
- **The Trigger That Picks DMADV:** Use DMADV when the process does not exist yet, or when an existing process is so far from the requirement that improving it cannot close the gap. If a capable process is merely running badly, DMADV is the wrong tool and DMAIC is the right one.

### When to use

- Designing a new product, service or process where the quality target is fixed before the first prototype
- Replacing a process whose *entrenched* capability cannot reach the requirement, no matter how well it is tuned
- Translating fuzzy customer wishes into numeric, testable acceptance targets before the architecture is chosen — the CTQ step is useful far outside manufacturing
- Comparing design concepts on explicit criteria rather than on whoever argues loudest
- As the counterpart to DMAIC in a portfolio: naming which of the two applies is itself a decision worth making out loud

### Common misreadings

- ✗ "DMADV and DMAIC differ only in the last two letters" — they differ in what Measure and Analyze *mean*. DMAIC measures a process; DMADV quantifies a requirement. DMAIC analyses causes; DMADV analyses concepts.
- ✗ "DFSS is a standardised roadmap like DMAIC" — it is not. DMADV, IDOV and DDICA all circulate under the DFSS label, and no single one won.
- ✗ "Verify means testing the finished product" — Verify means demonstrating the *predicted* capability on pilot output, against the CTQs fixed in Measure.
- ✓ "DMADV is a stage-gate design process with a statistics habit" — fair, and the reason it collides with design cultures that work by iteration.

### Criticism and later changes

- *In a research lab it can get in the way of invention.* The best-known case is 3M, where the chief executive James McNerney brought in Six Sigma and DFSS. Art Fry, inventor of the Post-it note, blamed Six Sigma in the labs for the lack of innovation; Larry Wendling, vice president of research, conceded that the process had got in the way of the inventing. The next chief executive, George Buckley, freed the scientists from the Six Sigma targets. Brian Hindo, "At 3M, A Struggle Between Efficiency And Creativity", _BusinessWeek_, 11 June 2007.
- *The translation tool at DMADV's heart produces numbers that do not mean what designers think they mean.* Andrew Olewnik and Kemper Lewis studied the House of Quality, the QFD matrix that converts customer attributes into engineering targets in the Measure phase, and concluded that "while the tool offers conceptual support to the design process, the quantitative information that results is largely invalid." Olewnik & Lewis, "Limitations of the House of Quality to provide quantitative design information", _International Journal of Quality & Reliability Management_ 25(2), 2008, pp. 125–146.
- *Its optima are model optima.* The Design for Six Sigma overview states the standing objection to the statistical-modelling step plainly: even the best statistical model is an approximation to reality, so an estimated optimum need not be an actual optimum. DMADV inherits every weakness of the model it designs against, and it commits to that model before there is anything to measure.
- *DMAIC was standardised; DMADV was not.* Six Sigma's improvement road became ISO 13053-1:2011, whose title says "Part 1: DMAIC methodology". The design road has no comparable single roadmap: DMADV shares the DFSS label with IDOV (identify, design, optimise, verify) and DDICA, among others. Anyone who says "we run DFSS" has said less than they think.

Keywords: DMADV, DFSS, Design for Six Sigma, define measure analyze design verify, new product development, CTQ, QFD, House of Quality, design verification, tollgate
