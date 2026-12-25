---
id: mj-9scffjbb
slug: conways-law
name:
  zh: 康威定律
  en: Conway's Law
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 系统结构会复制组织的沟通结构
  en: Organizations design systems whose structure mirrors their own communication structure, so team boundaries shape system boundaries.
checklist:
  - id: p1
    zh: 同构力：任何设计系统的组织，产出的设计结构都是其沟通结构的复制，系统边界映射团队边界
    en: 'Homomorphic force: whatever an organization designs comes out as a copy of its communication structure, so system boundaries mirror team boundaries'
  - id: p2
    zh: 沟通路径：两个团队需要协调的地方就会出现软件接口，跨团队沟通的成本和摩擦决定模块在哪里拆分
    en: 'Communication paths: Interfaces in the software appear wherever two teams must coordinate; the cost and friction of cross-team communication shapes where modules are split'
  - id: p3
    zh: 逆康威操作：有意按目标架构来组织团队，而不是任由偶然形成的组织架构决定系统
    en: 'Inverse Conway Maneuver: Deliberately structure teams to match the desired architecture, rather than letting an accidental org chart dictate the system'
  - id: p4
    zh: 团队拓扑：现代落地方式（Skelton 与 Pais），含流对齐、平台、赋能和复杂子系统团队，规模以认知负荷可控为准
    en: 'Team Topologies: Modern operationalization (Skelton & Pais) — stream-aligned, platform, enabling, and complicated-subsystem teams sized for a manageable cognitive load'
  - id: p5
    zh: 社会技术视角：架构不只是技术问题，组织设计与系统设计是同一决策的两面
    en: 'Sociotechnical view: Architecture is not purely technical; org design and system design are two sides of the same decision'
confusables:
  - term: team-topologies
    boundary:
      zh: 团队拓扑是依据康威定律设计团队类型与交互方式的具体方法，而非定律本身
      en: Team Topologies is a concrete method for designing team types and interactions, built on the law rather than the law itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: The Mirroring Hypothesis
    lang: en
    src: semantic-anchors
  - text: 组织结构决定系统架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 团队怎么分系统就怎么分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构随组织走的定律
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 镜像假说
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: org structure mirrors architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: team structure shapes software design
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Conway''s Law: assume system boundaries will mirror team communication boundaries. Align team structure with the target architecture (Inverse Conway Maneuver) and place module interfaces where teams must coordinate.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 运用康威定律（Conway's Law）：系统边界会映射团队沟通边界。按目标架构组织团队（逆康威操作），并把模块接口放在团队需要协作之处。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-driven-design
    - cohesion-criteria
    - vertical-slice-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:conways-law
---

### Core concepts

- **Homomorphic force:** "Any organization that designs a system will produce a design whose structure is a copy of the organization's communication structure" — system boundaries mirror team boundaries
- **Communication paths:** Interfaces in the software appear wherever two teams must coordinate; the cost and friction of cross-team communication shapes where modules are split
- **Inverse Conway Maneuver:** Deliberately structure teams to match the desired architecture, rather than letting an accidental org chart dictate the system
- **Team Topologies:** Modern operationalization (Skelton & Pais) — stream-aligned, platform, enabling, and complicated-subsystem teams sized for a manageable cognitive load
- **Sociotechnical view:** Architecture is not purely technical; org design and system design are two sides of the same decision

### When to use

- Planning team structure for a new system or a re-architecture
- Diagnosing why module boundaries are awkward or why integration is painful
- Justifying microservice/bounded-context splits along team lines
- Reviewing whether the org chart is fighting the intended architecture

### When not to use

- As a deterministic prediction — it is a strong tendency, not a law of physics
- For tiny single-team systems where there is only one communication path

### Key proponents

Melvin E. Conway ("How Do Committees Invent?", Datamation 1968); popularized by Fred Brooks ("The Mythical Man-Month"); modern form in Matthew Skelton & Manuel Pais ("Team Topologies", 2019)

Keywords: conways-law, organization, architecture, team-topologies, communication-structure, sociotechnical, feedback
