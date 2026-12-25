---
id: mj-ps5m1vd8
slug: four-plus-one-view-model
name:
  zh: 4+1 视图模型
  en: 4+1 View Model according to Kruchten
type: methodology
domains:
  - engineering/architecture
  - engineering/documentation
definition:
  zh: 用四种视图加场景描述软件架构的方法
  en: Kruchten's 4+1 model describes software architecture through four views for different audiences, tied together and validated by a set of key scenarios.
checklist:
  - id: p1
    zh: 一视图一受众：每个视图都服务于特定群体提出的特定问题
    en: 'One View, One Named Audience: Each view exists because a specific group asks a specific question.'
  - id: p2
    zh: “+1”是交叉验证而非第五个主题：场景（少量关键用例）刻意与四个视图重复
    en: 'The "+1" Is the Cross-Check, Not a Fifth Topic: The scenarios -- a small set of key use cases -- are deliberately redundant with the four views.'
  - id: p3
    zh: 与 arc42 和 C4 模型的区别：三者都通过多个视图描述系统，内容重叠较多
    en: 'What Separates It From arc42 and C4 diagrams: All three describe a system through several views, and the three overlap heavily in content.'
  - id: p4
    zh: 渊源：4+1 出自 Kruchten 在 Rational 的工作，成为 RUP 的架构描述方式
    en: 'Lineage -- RUP, Then the Standard: 4+1 came out of Kruchten''s work at Rational and became the architecture description of the Rational Unified Process.'
  - id: p5
    zh: 图示语言属于 UML 时代：论文和教学材料使用 UML，如逻辑视图用类图和时序图，开发视图用组件图和包图
    en: 'The diagram vocabulary is UML-era: class and sequence diagrams for the logical view, component and package diagrams for the development view, and so on'
confusables:
  - term: arc42
    boundary:
      zh: arc42 是带固定章节的架构文档模板，而非按受众划分视图的模型
      en: arc42 is a fixed-chapter documentation template, not a model of views split by audience
    src: ai-draft-claude-sonnet-5-5
  - term: c4-diagrams
    boundary:
      zh: C4 按缩放层级画四种框线图，而不是按受众划分视图
      en: C4 draws boxes-and-arrows diagrams at four zoom levels rather than views per audience
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: The "4+1" View Model of Software Architecture
    lang: en
    src: semantic-anchors
  - text: Kruchten's 4+1
    lang: en
    src: semantic-anchors
  - text: the 4+1 views
    lang: en
    src: semantic-anchors
  - text: the RUP architecture views
    lang: en
    src: semantic-anchors
  - text: 4+1-Sichtenmodell
    lang: en
    src: semantic-anchors
  - text: 四加一视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Kruchten架构视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: RUP架构视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 五视图架构模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 4+1 architecture views
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Kruchten architectural blueprints
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Document the architecture using Kruchten''s 4+1 View Model: logical, development, process and physical views, each for a named audience, validated by key scenarios.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Kruchten 的 4+1 视图模型（4+1 View Model）记录架构：逻辑、开发、进程、物理四个视图，各对应明确受众，并用关键场景交叉验证。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - arc42
    - c4-diagrams
    - cockburn-use-cases
    - domain-driven-design
tasks:
  - id: methodology/hospital-booking
    prompt: 'Write the outline of the architecture description for a hospital appointment-booking system. Approach: {{term}}.'
    output: outline
    zh: 写一个医院预约挂号系统的架构描述大纲，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:four-plus-one-view-model
---

### Core concepts

- **One View, One Named Audience:** Each view exists because a specific group asks a specific question. The *logical view* answers the end user's question about functionality. The *development view* (also implementation view) answers the programmer's question about code organisation -- modules, packages, layers, build. The *process view* answers the integrator's question about runtime: concurrency, distribution, performance, fault tolerance. The *physical view* (also deployment view) answers the system engineer's question about which hardware runs what. The audience is part of the model, not an afterthought.
- **The "+1" Is the Cross-Check, Not a Fifth Topic:** The scenarios -- a small set of key use cases -- are deliberately redundant with the four views. They are used twice: to *discover* architectural elements while the architecture is being designed, and to *validate* the four views against each other afterwards. A scenario that cannot be walked through all four views has found an inconsistency. This is the mechanism that makes 4+1 more than a filing system.
- **What Separates It From arc42 and C4 diagrams:** All three describe a system through several views, and the three overlap heavily in content. Two things are 4+1's own. First, the explicit stakeholder-per-view mapping: the model names who each view is for, so a view with no reader is a defect. Second, the scenarios as the consistency check *between* views. C4 instead supplies one zoom hierarchy with a fixed notation; arc42 supplies a twelve-chapter document structure in which the building block, runtime and deployment views descend from the same idea.
- **Lineage -- RUP, Then the Standard:** 4+1 came out of Kruchten's work at Rational and became the architecture description of the Rational Unified Process. The idea of describing a system through stakeholder-specific views was then generalised in IEEE 1471-2000 and its successor ISO/IEC/IEEE 42010 as the *view / viewpoint* distinction: a viewpoint is the reusable template, a view is one application of it. Rozanski and Woods state the move plainly: "The IEEE standard makes this idea generic (and does not specify one set of views or another) by proposing the concept of a viewpoint."
- **The Diagram Vocabulary Is UML-Era:** The paper and all its teaching material speak UML: class and sequence diagrams for the logical view, component and package diagrams for the development view, activity diagrams for the process view, deployment diagrams for the physical view, use case diagrams for the scenarios. Naming 4+1 therefore pulls UML with it. That is the vocabulary of the model, not a defect in it, but it is worth knowing before an AI picks notation on your behalf.

### When to use

- Structuring a first architecture description when the team has no agreed view set, and the stakeholders are known
- Auditing an existing architecture document for a missing audience -- a document with no process view usually means nobody asked the integrator
- Forcing consistency between views: write the scenarios, then walk each one through all four views
- Teaching why multiple views exist at all, before introducing arc42 or C4 diagrams as the modern container
- Reading older architecture documents, RUP artefacts and ISO 42010 wording, where the vocabulary is already in use

### Common misreadings

- ✗ "4+1 means five documents" -- it means five *views* of one architecture; they may live in five chapters of one document, and a view without a reader should be dropped
- ✗ "The scenarios are the use case chapter" -- they are the cross-check; their job is to expose contradictions between the other four views
- ✗ "4+1 is the same as arc42 or C4" -- arc42 is a document structure and C4 a notation hierarchy; 4+1 is a stakeholder-to-view mapping plus a consistency mechanism
- ✗ "Physical view means the server diagram" -- it is the mapping of software elements onto nodes, which includes availability and installation, not a network drawing
- ✓ "4+1 is a view set; ISO 42010 is the grammar for view sets" -- accurate, and the reason the model survives as vocabulary even where its UML diagrams do not

### Criticism and later changes

- *The standard that formalised the idea declined to keep the view set.* IEEE 1471 and ISO/IEC/IEEE 42010 adopted Kruchten's central move -- stakeholder-driven views -- and then deliberately refused to prescribe which views. Rozanski and Woods, authors of _Software Systems Architecture_, describe the sequence: Kruchten defined four standard views, and the IEEE standard then made the idea generic with the concept of a viewpoint, without prescribing a set of views. A fixed set of four is exactly what the standard treats as the part not to generalise. Rozanski and Woods, "Views and Viewpoints", viewpoints-and-perspectives.info
- *Two concerns the four views do not carry: data and operations.* The Rozanski and Woods catalog answers 4+1 with seven viewpoints -- Context, Functional, Information, Concurrency, Development, Deployment, Operational. Information and Operational have no counterpart among Kruchten's four: there is no view that owns the data model, and none that owns running the system in production. Teams using 4+1 on information systems add these themselves, which is the practical argument for the newer catalogs. Same source as above.
- *The citation itself has drifted.* Crossref's record for doi:10.1109/52.469759 gives _IEEE Software_ 12(6), 1995, pp. 42-50, matching the German Wikipedia entry's "Band 12, Nr. 6, November 1995, S. 42-50". Kruchten's own bibliography lists the same DOI as "pp. 45-50" (philippe.kruchten.com/architecture). Use 42-50.
- *It lives on as vocabulary, not as a template.* The stakeholder-per-view idea is now standard through ISO/IEC/IEEE 42010, and the views themselves reappear inside arc42 (building block, runtime, deployment) and C4 diagrams. What has aged is the notation layer: a model naming 4+1 today still reaches for UML diagram types, which may not be what the project uses.

Keywords: 4+1, 4+1 view model, Kruchten, logical view, process view, development view, physical view, scenarios, use case view, views and viewpoints, RUP, ISO 42010, IEEE 1471, architecture description
