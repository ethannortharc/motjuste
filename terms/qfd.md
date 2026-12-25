---
id: mj-r2p6n7x2
slug: qfd
name:
  zh: QFD（质量功能展开）
  en: QFD
type: methodology
domains:
  - product/requirements
  - business/strategy
definition:
  zh: 用层层矩阵把客户需求落实到技术和生产要求的方法
  en: A method that carries customer needs through a chain of matrices into technical characteristics, part characteristics and production requirements, starting with the House of Quality.
checklist:
  - id: p1
    zh: 重在展开而非翻译：QFD 通过一串矩阵把客户需求传递为技术特性、零件特性，再到工艺和生产要求
    en: 'Deployment, not translation: a chain of matrices carries customer needs into technical characteristics, then parts, then process and production requirements'
  - id: p2
    zh: 质量屋：第一个矩阵，也是标志性产物
    en: 'The House of Quality: The first matrix, and the signature artifact.'
  - id: p3
    zh: 相关性屋顶是独有部分：三角形屋顶位于列上方，记录技术特性之间的相互关系，哪些相互促进，关键是哪些相互冲突
    en: 'The correlation roof is what nothing else has: a triangle above the columns shows which technical characteristics help each other and, above all, which conflict'
  - id: p4
    zh: 产出是目标而非愿望：结果是带数值目标的技术特性优先级排序
    en: 'Targets, Not Wishes: The output is a ranked set of technical characteristics with numeric target values.'
  - id: p5
    zh: 保留客户原声：需求先用客户自己的话记录，然后再映射
    en: 'Customer Voice Stays Customer Voice: Needs are recorded in the customer''s words and only then mapped.'
confusables:
  - term: pugh-matrix
    boundary:
      zh: Pugh 矩阵是以基准方案比较备选方案并选优，不做需求到技术特性的展开
      en: Pugh Matrix compares alternatives against a reference to pick one, without deploying needs into technical characteristics
    src: ai-draft-claude-sonnet-5-5
  - term: kano-model
    boundary:
      zh: Kano 模型把功能按对满意度的影响分类，不建立需求与技术特性的矩阵
      en: Kano Model classifies features by their effect on satisfaction, without a needs-to-characteristics matrix
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Quality Function Deployment (hinshitsu kinō tenkai)
    lang: en
    src: semantic-anchors
  - text: voice-of-the-customer deployment
    lang: en
    src: semantic-anchors
  - text: 质量屋
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 房子形状的需求矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 客户需求转技术指标的矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 品质机能展开
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: House of Quality
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: customer needs to technical specs matrix
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply QFD: build a House of Quality with customer needs (WHATs) as rows, measurable technical characteristics (HOWs) as columns, a relationship body, a correlation roof, and numeric target values, then cascade priorities into later matrices.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 QFD（质量功能展开）：建立质量屋，客户需求（WHAT）为行，可测量的技术特性（HOW）为列，包含关系矩阵主体、相关性屋顶和数值目标，并把优先级逐级传递到后续矩阵。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - pugh-matrix
    - kano-model
    - morphological-box
    - quality-attribute-scenario
    - dmaic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:qfd
---

### Core concepts

- **Deployment, Not Translation:** QFD carries customer needs through a chain of matrices — customer needs into technical characteristics, those into part characteristics, those into process and production requirements. Each matrix inherits the priorities of the one before, so a need that mattered at the start still has weight at the machine. The word in the name is *deployment*: priority propagates.
- **The House of Quality:** The first matrix, and the signature artifact. Customer needs (the WHATs) form the rows, measurable technical characteristics (the HOWs) the columns, and the body records how strongly each characteristic serves each need. Side rooms hold customer importance ratings and a competitive benchmark; the basement holds target values for each characteristic.
- **The Correlation Roof Is the Part Nothing Else Has:** The triangular roof sits above the columns and records how the *technical characteristics relate to each other* — which ones reinforce, and, crucially, which ones conflict. Lighter and stiffer; faster and cheaper to run; more secure and simpler to operate. A Pugh matrix scores options against criteria and a Kano model classifies needs; neither asks what the engineering parameters do to each other. The roof forces those tradeoffs into the open before a design is chosen.
- **Targets, Not Wishes:** The output is a ranked set of technical characteristics with numeric target values. "Responsive" becomes a millisecond figure. QFD is the machinery that gets from adjective to number.
- **Customer Voice Stays Customer Voice:** Needs are recorded in the customer's words and only then mapped. The discipline exists because the usual failure is an engineer silently substituting a solution for a need.

### When to use

- Turning a pile of vague stakeholder wishes into a ranked, measurable set of technical targets
- Early product or architecture definition, before options are generated — QFD frames the criteria a Pugh matrix will later score against
- Whenever quality attributes conflict and somebody has to name the tradeoff out loud
- As the requirements front end of a DMAIC or DMADV project, where the customer's CTQs need to be derived rather than asserted
- Cross-functional work where marketing, design, and engineering keep talking past each other

### Common misreadings

- ✗ "QFD is the House of Quality" — the House is one matrix in a chain; the QFD Institute calls this "a most common myth"
- ✗ "QFD scores options" — it derives characteristics and targets; scoring competing designs is the job of a Pugh matrix
- ✗ "QFD replaces talking to customers" — it is a way to process the voice of the customer, not a substitute for collecting it
- ✗ "Bigger matrices are more thorough" — size is the dominant failure mode
- ✓ "The roof is where the conflicts live" — the most quoted reason to reach for QFD rather than a simpler tool

### Criticism and later changes

- *The numbers it produces are not the kind of numbers engineers think they are.* Andrew Olewnik and Kemper Lewis, "Limitations of the House of Quality to provide quantitative design information", _International Journal of Quality & Reliability Management_ 25(2), 125–146 (2008), DOI 10.1108/02656710810846916. They argue that while the House supports conceptual design, "the quantitative information that results is largely invalid", because designers interpret the numerical outputs in ways the method's own assumptions do not license — and that relying on those outputs "can lead to potentially invalid and/or poor decisions". Abstract at Emerald.
- *On large projects the matrix can grow beyond use, as the QFD Institute itself points out.* The QFD Institute reckons that 1000 rows by 1000 columns make a million relationships to examine, which can take years, and that 95% of the needs and requirements found this way are too low in priority to assign engineers to. QFD Institute, "Classical, Blitz, or Reverse QFD".
- *The House on its own is not the method.* Glenn Mazur compares the House of Quality to a motorway interchange between customer and engineer: alone, it stands in an empty field with no roads to it. The QFD Institute calls QFD with nothing but the House a common myth; in most studies it is neither the start nor the end. QFD Institute, "What is House of Quality (HoQ)?".
- *The arithmetic was questionable from the start.* Mazur again, writing on the ISO standard: "Quality professionals have long decried the abacus math in Japanese models brought to the U.S. in the 1980s" — ordinal rating scales lacking "equality of intervals" were nevertheless multiplied and summed. Mazur, "ISO 16355: The New Standard for QFD, Part 1", _Quality_ magazine, 26 August 2024.
- *QFD is standardised, and in the standard the House is optional.* ISO 16355 has nine parts, with the general principles in ISO 16355-1:2021. Mazur sums up the shift: the House of Quality and other costly matrices are now optional, and leaner effect-to-cause diagrams are recommended for most projects.
- *Blitz QFD is the lean answer to the complexity complaint.* The QFD Institute created it "to address the trend towards Lean Thinking and Agile Development"; in Blitz QFD "the House of Quality may be completely unnecessary", replaced by a Maximum Value Table and an effect-to-cause wishbone that deploy only the top-priority needs.

### Key proponents

Yoji Akao and Shigeru Mizuno developed the method in Japan; Wikipedia dates the start to 1966 and records that "with the late Shigeru Mizuno, he developed Quality Function Deployment". The first large-scale application is the one everyone cites: the House of Quality "appeared in 1972 in the design of an oil tanker by Mitsubishi Heavy Industries". The yard is almost always named as Kobe; no primary source for that has been confirmed, so only the company is named here. Sources: Wikipedia, Yoji Akao and Wikipedia, Quality function deployment.

Keywords: QFD, Quality Function Deployment, House of Quality, voice of the customer, Akao, Mizuno, correlation roof, technical characteristics, requirements prioritisation, ISO 16355
