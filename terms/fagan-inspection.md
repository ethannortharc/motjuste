---
id: mj-werg0s7f
slug: fagan-inspection
name:
  zh: Fagan 检查（正式代码审查）
  en: Fagan Inspection
type: methodology
domains:
  - engineering/testing
definition:
  zh: 分角色、分阶段、有准入准出标准的正式评审流程
  en: A formal, multi-stage peer review of software work products with defined roles, entry and exit criteria, and recorded metrics.
checklist:
  - id: p1
    zh: 正式检查流程：针对需求、设计、代码等软件制品的结构化多阶段评审，有明确角色和准入准出标准
    en: 'Formal inspection process: A structured, multi-phase review process for software artifacts (requirements, design, code) with defined roles and entry/exit criteria'
  - id: p2
    zh: 角色：主持人（组织并记录）、作者（制品创建者）、检查员（评审者）、记录员（记录缺陷）
    en: 'Roles: Moderator (facilitates and logs), Author (created the artifact), Inspectors (reviewers), Recorder (documents defects)'
  - id: p3
    zh: 六个阶段：计划 → 概述 → 准备 → 检查会议 → 返工 → 跟进
    en: 'Six phases: Planning → Overview → Preparation → Inspection Meeting → Rework → Follow-up'
  - id: p4
    zh: 准入准出标准：进入和离开每个阶段前必须满足的明确条件，防止过早推进
    en: 'Entry and exit criteria: Explicit conditions that must be met before entering and leaving each phase, preventing premature progression'
  - id: p5
    zh: 缺陷分类：按类型（缺失、错误、多余）和严重程度分类，便于通过成因分析改进流程
    en: 'Defect classification: Defects are categorized by type (missing, wrong, extra) and severity, enabling process improvement through causal analysis'
  - id: p6
    zh: 数据驱动：收集缺陷率、检查速率等数据，用于改进产品和检查流程本身
    en: 'Metrics-driven: Inspection data (defect rate, inspection rate) are collected and used to improve both the product and the inspection process itself'
aliases:
  - text: Formal Code Inspection
    lang: en
    src: semantic-anchors
  - text: Software Inspection
    lang: en
    src: semantic-anchors
  - text: Fagan's Inspection Method
    lang: en
    src: semantic-anchors
  - text: 正式代码审查
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 正式评审会
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 六阶段评审
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 走查评审流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: structured peer review meeting
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply a Fagan Inspection: run a formal review with Moderator, Author, Inspectors and Recorder through six phases (Planning, Overview, Preparation, Meeting, Rework, Follow-up), with entry/exit criteria, classified defects and collected metrics.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用 Fagan 检查（Fagan Inspection）：由主持人、作者、检查员和记录员按计划、概述、准备、会议、返工、跟进六阶段进行正式评审，设定准入准出标准，分类缺陷并收集度量数据。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - mutation-testing
    - testing-pyramid
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:fagan-inspection
---

### Core concepts

- **Formal inspection process:** A structured, multi-phase review process for software artifacts (requirements, design, code) with defined roles and entry/exit criteria
- **Roles:** Moderator (facilitates and logs), Author (created the artifact), Inspectors (reviewers), Recorder (documents defects)
- **Six phases:** Planning → Overview → Preparation → Inspection Meeting → Rework → Follow-up
- **Entry and exit criteria:** Explicit conditions that must be met before entering and leaving each phase, preventing premature progression
- **Defect classification:** Defects are categorized by type (missing, wrong, extra) and severity, enabling process improvement through causal analysis
- **Metrics-driven:** Inspection data (defect rate, inspection rate) are collected and used to improve both the product and the inspection process itself

### When to use

- Safety-critical or high-assurance software where defect escape is costly
- Reviewing requirements, architecture, design, or code artifacts early in development
- Establishing a culture of quality and shared code ownership in teams
- When you want measurable, process-level quality improvement over time
- Regulated environments (medical devices, avionics, finance) requiring documented review evidence

### Criticism and later changes

- The definition is intact and unchanged since Fagan's 1976 paper (IBM Systems Journal 15(3)): a formal, multi-role inspection with defined phases and measured defect data
- The formal meeting-based inspection is rarely practiced today; asynchronous, tool-based pull-request review has largely replaced it — a documented shift with its own trade-offs: modern review finds fewer defects per hour of rigor but adds knowledge transfer and team awareness (Bacchelli & Bird, "Expectations, Outcomes, and Challenges of Modern Code Review", ICSE 2013; Rigby & Bird, FSE 2013)

### Key proponents

Michael Fagan ("Design and Code Inspections to Reduce Errors in Program Development", IBM Systems Journal, 1976)

Keywords: code-review, inspection, defect-detection, formal-review, static-analysis
