---
id: mj-6kgpde77
slug: event-storming
name:
  zh: 事件风暴
  en: Event Storming according to Alberto Brandolini
type: methodology
domains:
  - product/requirements
  - engineering/architecture
definition:
  zh: 用便利贴在长墙上按时间梳理业务事件的协作建模工作坊
  en: A collaborative workshop where people map a business domain as past-tense domain events on sticky notes along a timeline.
checklist:
  - id: p1
    zh: 领域事件按时间线：用过去式的领域事件（橙色便利贴）从左到右贴在宽墙上，还原业务随时间的真实进展
    en: 'Domain events on a timeline: Model the domain as past-tense *domain events* (orange stickies) placed left-to-right on a wide wall, reconstructing how the business actually unfolds over time'
  - id: p2
    zh: 颜色约定：橙色=领域事件，蓝色=命令，黄色=聚合，淡紫色=策略（“每当……就……”），绿色=读模型，粉色=外部系统，红色=热点
    en: 'The colour notation: orange for domain events, blue for commands, yellow for aggregates, lilac for policies ("whenever… then…"), green for read models, pink for external systems, red for hot spots'
  - id: p3
    zh: 三个层级：大图景（与所有相关方探索整个领域）、流程建模（聚焦单个流程：命令→事件→策略→命令）、设计层（把聚合、命令和事件细化到能指导实现）
    en: 'Three levels: Big Picture for the whole domain with all stakeholders, Process Modeling for a single flow, Design Level for aggregates, commands and events in enough detail to build from'
  - id: p4
    zh: 关键事件：标志阶段转换或边界的事件，是划分限界上下文边界的有力候选
    en: 'Pivotal events: Events that mark phase transitions or boundaries — strong candidates for *bounded context* seams'
  - id: p5
    zh: 热点：把冲突、未知和假设明确贴在墙上而不是含糊带过，它们会成为后续议程
    en: 'Hotspots: Make conflicts, unknowns and assumptions explicit on the wall instead of glossing over them — they become the agenda'
  - id: p6
    zh: 先混乱探索再强制排时间线：大家先并行贴出事件（发散），再由小组排序去重，形成连贯的时间线（收敛）
    en: 'Chaotic exploration → enforced timeline: Everyone adds events in parallel first (diverge), then the group orders and de-duplicates them into a coherent line (converge)'
confusables:
  - term: domain-driven-design
    boundary:
      zh: 领域驱动设计是整体的软件设计方法论，事件风暴只是其中用于探索领域的一种工作坊
      en: Domain-Driven Design is the overall design approach; Event Storming is just one workshop technique for exploring the domain.
    src: ai-draft-claude-sonnet-5-5
  - term: event-sourcing-pattern
    boundary:
      zh: 事件溯源是把状态变化存成事件序列的实现模式，而不是建模工作坊
      en: Event Sourcing is an implementation pattern that stores state changes as events, not a modeling workshop.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Event Storming
    lang: en
    src: semantic-anchors
  - text: EventStorming (Brandolini)
    lang: en
    src: semantic-anchors
  - text: 贴便利贴梳理业务流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 彩色便利贴建模工作坊
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务事件时间线墙
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DDD 贴纸工作坊
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: sticky note domain modeling workshop
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: orange sticky events timeline
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run this as an Event Storming session (Brandolini): lay out past-tense domain events left-to-right on a timeline, using the colour notation (events, commands, aggregates, policies, read models, external systems, hotspots). Mark pivotal events and hotspots.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按事件风暴（Event Storming，Brandolini 版）来做：把过去式的领域事件从左到右排成时间线，使用固定颜色标记（事件、命令、聚合、策略、读模型、外部系统、热点），并标出关键事件和热点。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-driven-design
    - user-story-mapping
    - cqrs
    - event-driven-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:event-storming
---

### Core concepts

- **Domain events on a timeline:** Model the domain as past-tense *domain events* (orange stickies) placed left-to-right on a wide wall, reconstructing how the business actually unfolds over time
- **The colour notation:** A fixed sticky vocabulary — orange = Domain Event, blue = Command, yellow = Aggregate, lilac = Policy (reactive "whenever… then…"), green = Read Model, pink = External System, red = Hotspot (conflict, question, assumption)
- **Three levels:** *Big Picture* (explore the whole domain with all stakeholders), *Process Modeling* (zoom into one flow: command → event → policy → command), *Design Level* (aggregates, commands and events detailed enough to drive implementation)
- **Pivotal events:** Events that mark phase transitions or boundaries — strong candidates for *bounded context* seams
- **Hotspots:** Make conflicts, unknowns and assumptions explicit on the wall instead of glossing over them — they become the agenda
- **Chaotic exploration → enforced timeline:** Everyone adds events in parallel first (diverge), then the group orders and de-duplicates them into a coherent line (converge)

### When to use

- Kicking off a Domain-Driven Design effort — discovering bounded contexts and aggregate boundaries collaboratively
- Aligning business and engineering on a shared, visual domain model
- Before deciding on an event-driven or CQRS architecture — discover the events/commands first
- *Reverse Event Storming* on legacy systems (well suited to an AI agent): extract state transitions → map to Domain Events → cluster into Aggregates → surface Bounded Contexts

### When not to use

- Trivial CRUD domains with no meaningful process or business rules
- Solo modeling where the collaborative, cross-role discovery — the whole point — is absent

### Key proponents

Alberto Brandolini (first run 2012, "Introducing EventStorming" blog post 2013; Leanpub book, continuously updated)

Keywords: event-storming, ddd, domain-events, collaborative-workshop, bounded-contexts, aggregates, big-picture, design-level, process-modeling
