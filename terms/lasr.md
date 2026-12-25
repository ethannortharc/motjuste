---
id: mj-9wgnvtb8
slug: lasr
name:
  zh: LASR（轻量级软件评审方法）
  en: LASR according to Toth/Zörner
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 以质量目标为基准、基于风险的轻量软件架构评审方法
  en: A lightweight software architecture review that checks a system against prioritised, measurable quality goals and their risks.
checklist:
  - id: p1
    zh: 评审方法：LASR 是高效的结构化软件评审方法，用来发现方案弱点并质疑技术与架构想法
    en: 'A review method: LASR is a structured method for efficient software reviews — it uncovers weaknesses in software solutions and challenges technical and architectural ideas.'
  - id: p2
    zh: 精简使命陈述：把系统愿景浓缩成简短的共识陈述，作为评审的参照点
    en: 'Lean Mission Statement: Condense the system''s vision into a short, shared statement as the review''s reference point'
  - id: p3
    zh: 评价标准：确定系统最重要的质量属性，量化的目标构成评审基准
    en: 'Evaluation Criteria: Identify the system''s top quality attributes — the quantified objectives form the review benchmark'
  - id: p4
    zh: 基于风险的评审：针对这些目标找出最重大的风险
    en: 'Risk-based Review: Identify the most significant risks against those objectives'
  - id: p5
    zh: 聚焦质量的分析：深入分析有争议的差距（或差距的缺失）
    en: 'Quality-focused Analysis: Analyze the controversial gaps (or their absence) in depth'
  - id: p6
    zh: LASR 结果图：量化评审结果，目标为基准线，系统评估为第二条线，两线间的差距驱动深入分析
    en: 'LASR Result Diagram: Quantifies the review: the objectives form a benchmark line, the system assessment a second line — the gaps between them drive the deeper analysis'
  - id: p7
    zh: 工作坊形式：有主持、类似游戏的团队活动（LASR 卡片、模板和清单可打印使用），人少即可，现场或远程均可
    en: 'Workshop format: a moderated, game-like team event with cards, templates and checklists to print; works with few people, on site or remote'
  - id: p8
    zh: 社区驱动且免费：开放许可，可免费用于商业场景，由 embarc 支持
    en: 'Community-driven and free: Open license, free to use in commercial contexts; supported by embarc'
confusables:
  - term: atam
    boundary:
      zh: ATAM 是更重量级的架构评估方法，LASR 则更精简
      en: ATAM is a heavier, more extensive architecture evaluation method; LASR is more streamlined.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Lightweight Approach for Software Reviews
    lang: en
    src: semantic-anchors
  - text: LASR Reviews
    lang: en
    src: semantic-anchors
  - text: 轻量架构评审
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 软件评审工作坊
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 质量目标对比评审
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: LASR 评审
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: lightweight software architecture review
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: review workshop with quality goals
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run a LASR review (Toth/Zörner): write a lean mission statement, define quantified top quality objectives, identify the main risks, and analyze the controversial gaps. Summarize in a LASR result diagram with objectives as a benchmark line and the system assessment as a second line.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 LASR（Toth/Zörner）做评审：先写精简使命陈述，定义量化的核心质量目标，找出主要风险并深入分析有争议的差距。用 LASR 结果图呈现，目标为基准线，系统评估为第二条线。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - atam
    - arc42
    - quality-attribute-scenario
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:lasr
---

### Core concepts

- **A review method:** LASR is a structured method for efficient software reviews — it uncovers weaknesses in software solutions and challenges technical and architectural ideas. More streamlined than ATAM, but still focused on key quality aspects
- **Lean Mission Statement:** Condense the system's vision into a short, shared statement as the review's reference point
- **Evaluation Criteria:** Identify the system's top quality attributes — the quantified objectives form the review benchmark
- **Risk-based Review:** Identify the most significant risks against those objectives
- **Quality-focused Analysis:** Analyze the controversial gaps (or their absence) in depth
- **LASR Result Diagram:** Quantifies the review: the objectives form a benchmark line, the system assessment a second line — the gaps between them drive the deeper analysis
- **Workshop format:** A moderated, game-like team event (LASR-Cards, templates and checklists as Print & Play material); works with few people, on site or remote, first results within hours
- **Community-driven and free:** Open license, free to use in commercial contexts; supported by embarc

### When to use

- Reviewing a software system or solution idea when ATAM is too heavyweight
- Validating an architecture against its most important quality attributes
- Uncovering and prioritising technical risks with the whole team in a short workshop
- Establishing a recurring, lightweight review practice

### Criticism and later changes

- The canonical sources are lasr-reviews.org and the book "Reviewing Software Systems" (Toth & Zörner, Leanpub, 2023)

### Key proponents

Stefan Toth & Stefan Zörner ("Reviewing Software Systems", Leanpub, 2023; German edition "Software-Systeme reviewen"); canonical site lasr-reviews.org

Keywords: software-reviews, architecture-review, quality-attributes, risks, lightweight, atam-alternative
