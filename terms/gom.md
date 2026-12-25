---
id: mj-gyaa5cps
slug: gom
name:
  zh: GoM（正确建模原则）
  en: GoM
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 评判业务模型质量的六条建模准则
  en: A set of six quality guidelines for judging and building information or business models.
checklist:
  - id: p1
    zh: 正确性：模型须如实反映所描述的现实，语法上符合记法规则，语义上真实描述对象
    en: 'Correctness (Richtigkeit): the model reflects reality, both in syntax (it follows the rules of the notation) and in meaning (it describes the real subject)'
  - id: p2
    zh: 相关性：模型只包含与目的相关的元素，多余细节会降低可用性
    en: 'Relevance (Relevanz): A model should include only elements that are relevant to the intended purpose; unnecessary details reduce usability'
  - id: p3
    zh: 经济性：模型带来的收益要值得创建和维护的投入
    en: 'Economic Efficiency (Wirtschaftlichkeit): The benefit gained from a model must justify the effort and cost of creating and maintaining it'
  - id: p4
    zh: 清晰性：目标读者能看懂，布局、记法和细节程度都有助于理解
    en: 'Clarity (Klarheit): The model must be understandable to its intended audience; layout, notation, and level of detail must support comprehension'
  - id: p5
    zh: 可比性：同一对象的模型遵循一致约定，便于比较
    en: 'Comparability (Vergleichbarkeit): Models of the same subject should follow consistent conventions so they can be meaningfully compared'
  - id: p6
    zh: 系统性：用一致、有结构的方法建模，便于在整个模型体系中复用和整合
    en: 'Systematic Design (Systematischer Aufbau): Models should be constructed using a consistent, structured approach to enable reuse and integration across a model landscape'
confusables:
  - term: c4-diagrams
    boundary:
      zh: C4 是按四个缩放层级画架构图的具体方法，不是评判模型质量的准则
      en: C4 is a concrete method for drawing architecture diagrams at four zoom levels, not a set of model-quality criteria.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Grundsätze ordnungsmäßiger Modellierung (Principles of Proper Modeling)
    lang: en
    src: semantic-anchors
  - text: GoM Principles
    lang: en
    src: semantic-anchors
  - text: Principles of Well-formed Modeling
    lang: en
    src: semantic-anchors
  - text: 建模质量六原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 正确建模原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模型质量准则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 德国建模原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: principles of proper modeling
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: model quality guidelines
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Principles of Proper Modeling (GoM): make the model correct, relevant to its purpose, economical to maintain, clear for its audience, comparable with similar models, and built systematically.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按正确建模原则（GoM）检查模型：正确、与目的相关、维护成本合理、对读者清晰、可与同类模型比较，并且用系统化方法构建。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - arc42
    - c4-diagrams
    - morphological-box
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:gom
---

### Core concepts

- **Correctness (Richtigkeit):** The model must accurately reflect the reality it represents — both syntactically (follows notation rules) and semantically (describes the real subject matter truthfully)
- **Relevance (Relevanz):** A model should include only elements that are relevant to the intended purpose; unnecessary details reduce usability
- **Economic Efficiency (Wirtschaftlichkeit):** The benefit gained from a model must justify the effort and cost of creating and maintaining it
- **Clarity (Klarheit):** The model must be understandable to its intended audience; layout, notation, and level of detail must support comprehension
- **Comparability (Vergleichbarkeit):** Models of the same subject should follow consistent conventions so they can be meaningfully compared
- **Systematic Design (Systematischer Aufbau):** Models should be constructed using a consistent, structured approach to enable reuse and integration across a model landscape

### When to use

- Evaluating or reviewing the quality of business process models (BPMN, EPC)
- Establishing modeling standards within an organization or project
- Enterprise architecture modeling to ensure consistent, reusable model artifacts
- ERP implementation projects requiring traceable and auditable process documentation
- Assessing whether a model is fit for its intended purpose
- Onboarding teams to structured modeling practices

### Criticism and later changes

- The canonical reference is Becker, Rosemann & Schütte, "Grundsätze ordnungsmäßiger Modellierung", Wirtschaftsinformatik 37(5), 1995, pp. 435–445 — no DOI exists; stable records: dblp and the University of Münster publication page

### Key proponents

Jörg Becker, Michael Rosemann, Rolf Schütte ("Grundsätze ordnungsmäßiger Modellierung", WIRTSCHAFTSINFORMATIK, 1995)

Keywords: modeling, enterprise-architecture, business-process, bpm, principles, quality
