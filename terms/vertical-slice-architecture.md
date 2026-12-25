---
id: mj-mypzz6rj
slug: vertical-slice-architecture
name:
  zh: 垂直切片架构（VSA）
  en: Vertical Slice Architecture (VSA)
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 按功能而非技术层来组织代码的架构
  en: An architecture that organizes code by feature, with each feature as an end-to-end slice across all technical layers.
checklist:
  - id: p1
    zh: 垂直切片：每个功能是贯穿所有层（请求、校验、领域逻辑、持久化、API）的端到端切片
    en: 'Vertical slices: Each feature is organized as an end-to-end slice spanning all layers (request, validation, domain logic, persistence, API)'
  - id: p2
    zh: 功能内聚：同一功能的代码放在一起，不论技术层
    en: 'Feature cohesion: Code for a feature lives together regardless of technical layer'
  - id: p3
    zh: 没有水平分层：不以控制器、服务、仓储等传统分层作为主要组织方式
    en: 'No horizontal layers: Avoids traditional layered architecture (controllers, services, repositories) as primary organizing principle'
  - id: p4
    zh: 契合 CQRS：每个切片自然对应命令/查询分离
    en: 'CQRS alignment: Naturally pairs with Command/Query separation per slice'
  - id: p5
    zh: 共享层很薄：共享基础设施极少，每个切片自己负责行为
    en: 'Thin shared layer: Minimal shared infrastructure; each slice owns its behavior'
  - id: p6
    zh: 目录体现意图：文件夹或命名空间反映功能，而非技术关注点
    en: 'Screaming intent: Folder/namespace structure reflects features, not technical concerns'
  - id: p7
    zh: 独立演进：切片可独立演进，几乎不需要跨切片改动
    en: 'Independent evolution: Slices can evolve independently with minimal cross-cutting changes'
  - id: p8
    zh: 耦合降低：改动一个功能很少影响其他功能
    en: 'Reduced coupling: Changes to one feature rarely affect other features'
confusables:
  - term: layered-architecture-pattern
    boundary:
      zh: 分层架构按技术层（表现、业务、数据）横向划分代码
      en: Layered Architecture splits code horizontally by technical layer such as presentation, business and data.
    src: ai-draft-claude-sonnet-5-5
  - term: thin-vertical-slice
    boundary:
      zh: 薄垂直切片是交付方式，指端到端做一个小功能，而非代码组织结构
      en: Thin Vertical Slice is a delivery technique for building a small feature end-to-end, not a code structure.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: VSA
    lang: en
    src: semantic-anchors
  - text: Feature Slices
    lang: en
    src: semantic-anchors
  - text: 按功能分文件夹
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按功能切片的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 功能优先的代码组织
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不分层按特性组织
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: organize code by feature not layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: feature folders architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Vertical Slice Architecture (VSA): organize code by feature, with each slice holding its own request, validation, domain logic and persistence. Avoid primary horizontal layers, keep shared code minimal, and name folders after features.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用垂直切片架构（Vertical Slice Architecture，VSA）：按功能组织代码，每个切片自带请求、校验、领域逻辑和持久化；不以水平分层为主，共享代码尽量少，文件夹以功能命名。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - clean-architecture
    - hexagonal-architecture
    - cqrs
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:vertical-slice-architecture
---

### Core concepts

- **Vertical slices:** Each feature is organized as an end-to-end slice spanning all layers (request, validation, domain logic, persistence, API)
- **Feature cohesion:** Code for a feature lives together regardless of technical layer
- **No horizontal layers:** Avoids traditional layered architecture (controllers, services, repositories) as primary organizing principle
- **CQRS alignment:** Naturally pairs with Command/Query separation per slice
- **Thin shared layer:** Minimal shared infrastructure; each slice owns its behavior
- **Screaming intent:** Folder/namespace structure reflects features, not technical concerns
- **Independent evolution:** Slices can evolve independently with minimal cross-cutting changes
- **Reduced coupling:** Changes to one feature rarely affect other features

### When to use

- Applications with many distinct business features
- When feature teams own end-to-end delivery
- To reduce merge conflicts in large teams
- When traditional layered architecture creates too much coupling across features

### Key proponents

Jimmy Bogard

Keywords: feature slices, vertical slices, VSA, feature cohesion, CQRS
