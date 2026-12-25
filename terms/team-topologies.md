---
id: mj-frznxepv
slug: team-topologies
name:
  zh: 团队拓扑（Team Topologies）
  en: Team Topologies
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 用四类团队和三种协作方式组织技术团队的方法
  en: An organizing approach that structures technology teams into four fundamental team types and three interaction modes to enable fast flow of work.
checklist:
  - id: p1
    zh: 仅使用四种团队类型：流对齐、赋能、复杂子系统、平台
    en: 'Uses exactly four team types: stream-aligned, enabling, complicated-subsystem, platform'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 仅使用三种交互模式：协作、即服务、促成
    en: 'Uses exactly three interaction modes: collaboration, X-as-a-Service, facilitating'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 流对齐团队端到端负责价值流；其他类型旨在降低其认知负荷
    en: Stream-aligned teams own end-to-end flow; other types exist to reduce their cognitive load
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 团队边界与交互经过有意设计，以快速交付流动为目标
    en: Team boundaries and interactions are designed deliberately, with fast flow as the goal
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 赋能团队是临时教练，而非长期依赖
    en: Enabling teams are temporary coaches, not permanent dependencies
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: conways-law
    boundary:
      zh: 康威定律描述组织结构会映射到系统结构，是观察规律而非团队设计方法
      en: Conway's Law observes that system structure mirrors organization structure; it is an observation, not a team-design method.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 团队拓扑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 四种团队类型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流对齐团队模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 平台团队与赋能团队
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stream-aligned and platform teams
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: four team types and three interaction modes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Team Topologies: organize teams as stream-aligned, enabling, complicated-subsystem, or platform teams, and define how they interact via collaboration, X-as-a-Service, or facilitating.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用团队拓扑（Team Topologies）：将团队划分为流对齐、赋能、复杂子系统和平台四类，并用协作、即服务或促成三种模式定义团队间互动。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - conways-law
    - domain-driven-design
    - cynefin-framework
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:team-topologies
---

### Core concepts

- **Four fundamental team types:**
  - **Stream-aligned team:** Aligned to a single flow of work (a product, service, or user journey); the primary team type that delivers value end-to-end
  - **Enabling team:** Helps stream-aligned teams acquire missing capabilities; works as a temporary coach, not a permanent dependency
  - **Complicated-subsystem team:** Owns a part requiring deep specialist knowledge (e.g. a math-heavy or hardware-bound subsystem) to reduce the burden on stream-aligned teams
  - **Platform team:** Provides internal self-service products that reduce the cognitive load of stream-aligned teams
- **Three interaction modes:**
  - **Collaboration:** Two teams work closely together for a defined period to discover new patterns
  - **X-as-a-Service:** One team consumes something another team provides with minimal collaboration
  - **Facilitating:** One team helps or coaches another to remove impediments
- **Cognitive load:** Team structures are designed to limit the amount a single team must hold in its head; the platform exists to offload it
- **Conway's Law operationalized:** Team boundaries and communication paths are deliberately designed because organizations ship designs that copy their communication structures (the "Inverse Conway Maneuver")
- **Team API:** Each team makes its interfaces explicit — code, services, documentation, and ways of working — so other teams know how to interact with it
- **Fracture planes:** Natural boundaries (e.g. business domain, regulatory, change cadence) along which to split work into stream-aligned teams

### When to use

- Designing or restructuring software-delivery organizations for fast flow
- Reducing handoffs and dependencies between teams
- Deciding whether a capability belongs in a platform, an enabling team, or a stream-aligned team
- Reasoning about cognitive load when a team owns too much
- Applying the Inverse Conway Maneuver to align architecture and org structure

### Criticism and later changes

- Patricia Aas, "The fundamental misunderstanding in Team Topologies" (2025) — argues the book conflates Conway's Law (a descriptive observation) with the Inverse Conway Maneuver (a prescriptive recipe), commits the fallacy of "affirming the consequent," and that deliberately restricting team communication to force an architecture contradicts Conway's own case for adaptable organizations. She also questions the book's use of "cognitive load." The discourse she points toward favors broad collaboration over engineered communication barriers.

### Key proponents

Matthew Skelton, Manuel Pais ("Team Topologies", IT Revolution, 2019)

Keywords: org-design, team-structure, cognitive-load, conways-law, flow, feedback
