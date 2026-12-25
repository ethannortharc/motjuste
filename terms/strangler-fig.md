---
id: mj-jd8a1rzm
slug: strangler-fig
name:
  zh: 绞杀者模式（Strangler Fig）
  en: Strangler Fig pattern
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/cloud
  - engineering/patterns/structural
definition:
  zh: 在旧系统外围逐块替换功能，最终淘汰旧系统的迁移法
  en: Incrementally migrate a legacy system by gradually replacing specific pieces of functionality with new applications and services.
checklist:
  - id: p1
    zh: 在遗留系统前设置路由外观/代理，将每个请求分发到旧系统或新系统
    en: A routing facade or proxy sits in front of the legacy system and directs each request to old or new code
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 功能逐块替换，新旧系统并行运行
    en: Functionality is replaced slice by slice, with old and new running side by side
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端接口不变，对迁移无感知
    en: Clients keep the same interface and are unaware of the migration
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 遗留系统保持可用、可回滚，直到最后一部分被替换后下线
    en: Legacy stays live and rollback is possible until the last piece is replaced, then is retired
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不是一次性重写，也不是并行重建后单次切换
    en: Not a big-bang rewrite or a parallel rebuild with one final cutover
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: event-driven-architecture
    boundary:
      zh: 事件驱动架构是围绕事件的生产与消费组织系统，并非迁移策略
      en: Event-Driven Architecture organizes a system around producing and consuming events; it is not a migration strategy.
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式只是为子系统提供统一接口，本身并不替换旧系统
      en: Facade pattern only provides a unified interface to a subsystem and does not itself replace the old system.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Strangler Fig Application
    lang: en
    src: semantic-anchors
  - text: Strangler Application
    lang: en
    src: semantic-anchors
  - text: 绞杀者模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐步替换老系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 新系统包住旧系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 渐进式遗留系统迁移
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: incrementally replace legacy system
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: gradual legacy migration behind a proxy
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Strangler pattern
    lang: en
    src: java-design-patterns
  - text: 逐步替换旧系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 新旧系统并行迁移
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 渐进式重构旧系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: replace legacy system gradually
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: build new system alongside old
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Strangler
    lang: en
    src: java-design-patterns
  - text: 绞杀者模式（Strangler）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Strangler Fig
    lang: en
    src: semantic-anchors
snippets:
  - text: 'Migrate using the Strangler Fig approach: put a routing facade in front of the legacy system, replace functionality piece by piece with new services, and retire the legacy system once nothing routes to it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用绞杀者模式（Strangler Fig）迁移：在旧系统前放置路由门面，逐块用新服务替换功能，待不再有流量路由到旧系统后将其下线。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Apply the Strangler pattern: build the new system alongside the legacy one, migrate functionality gradually while the old system keeps running, and retire the legacy system once everything is replaced.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用绞杀者模式（Strangler）：在旧系统旁并行构建新系统，在旧系统持续运行的同时逐步迁移功能，全部替换后再下线旧系统。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-driven-design
    - event-driven-architecture
    - clean-architecture
    - residuality-theory
    - adapter-pattern
    - facade-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:strangler-fig
merged_from:
  - mj-mxz8bhyb
---

### Core concepts

- **Routing facade:** A proxy intercepts requests bound for the legacy system and routes each one to either the old system or its new replacement; clients keep the same interface and stay unaware that a migration is in progress
- **Incremental replacement:** Functionality is migrated piece by piece rather than in a single big-bang rewrite; the new system grows around the old one until the legacy host can be decommissioned
- **Botanical metaphor:** Named after the strangler fig vine that germinates in a host tree, sends roots to the ground, and gradually envelops the host until it stands self-supporting in its place — the new system "strangles" the legacy
- **Event interception:** Intercepting the events or calls that flow into the legacy system so new behaviour can be layered in and routed away from the old code
- **Asset capture:** Progressively taking ownership of the data and capabilities ("assets") that the legacy system holds, moving each into the new system as it is replaced
- **Transitional architecture:** The facade and any anti-corruption layers are scaffolding meant to be torn down once migration completes; both systems coexist and may share data stores during the transition
- **Avoids big-bang rewrite:** Reduces risk by keeping the legacy system live and rolling back-able throughout, instead of betting on a single cutover
- **Key Proponent:** Martin Fowler (StranglerFigApplication, 2004)

### When to use

- Modernizing a large, complex, or legacy monolith where a full rewrite would be too risky
- Decomposing a monolith into microservices by extracting one capability or domain at a time
- When the original system can keep running for an extended period during migration
- When requests to the back-end can be intercepted and the legacy source can be modified to redirect calls

### Criticism and later changes

- Microsoft, Azure Architecture Center — Strangler Fig pattern (2026) — warns that the facade must keep pace with the migration and must not become a single point of failure or performance bottleneck, and that both systems sharing data stores requires careful concurrent access; recommends an Anti-corruption Layer for cross-system calls
- Amazon Web Services, Decomposing monoliths into microservices — Strangler fig pattern — notes the legacy and modernized systems "live together for a period of time," which imposes dual-maintenance cost; the pattern is unsuitable when requests cannot be intercepted, the legacy source is inaccessible, or the system must be fully decommissioned quickly
- Widely adopted in cloud-modernization guidance beyond Fowler's original essay: documented as a first-class pattern by both the Microsoft Azure Architecture Center and AWS Prescriptive Guidance, typically framed as monolith-to-microservices decomposition

Keywords: legacy-modernization, migration, refactoring, incremental, facade, resilience

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

As systems age, the development tools, hosting technology, and system architectures that they're built on can become obsolete. As new features and functionality are added, these applications become more complex, which can make them harder to maintain or extend.

### Solution

After you identify new service boundaries, use an incremental process to replace specific pieces of functionality with new applications and services. Customers continue to use the same interface and are unaware that a migration is in progress.

### When to use

- You gradually migrate a back-end application to a new architecture, especially when replacing large systems, key components, or complex features introduces risk.
- The original system can continue to exist for an extended period of time during the migration effort.

### When not to use

- Requests to the back-end system can't be intercepted.
- You can't access the legacy system's source code. To disable migrated features and redirect internal calls, you need to be able to modify the legacy system's source code.
- You migrate a small system and replacing the whole system is simple.
- You need to fully decommission the original solution quickly.

### Issues and considerations

- Consider how to handle services and data stores that both the new system and the legacy system might use. Make sure that both systems can access these resources at the same time.
- Structure new applications and services so that you can easily intercept and replace them in future strangler fig migrations. For example, strive to have clear demarcations between parts of your solution so that you can migrate each part individually.
- After the migration is complete, you typically remove the strangler fig façade. Alternatively, you can maintain the façade as an adapter for legacy clients to use while you update the core system for newer clients.
- Make sure that the façade keeps up with the migration.
- Make sure that the façade doesn't become a single point of failure or a performance bottleneck.
- Plan for cross-system dependencies. During migration, both systems need to coexist and communicate. For example, the new system might need to call unmigrated functionality from the legacy system, and unmigrated legacy components might need to call migrated functionality from the new system. To manage these calls, use the Anti-corruption Layer pattern. An anti-corruption layer acts as an adapter that translates requests between the two systems. This layer protects the new system's design from legacy semantics so that the legacy system can reach new services without significant code changes. Without this adapter, cross-system dependencies can break components or force the new system to adopt legacy conventions.

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

The Strangler Pattern incrementally replaces the legacy system by building a new system alongside the old one, eventually strangling the old system. Using the pattern offer a seamless transition from old to new systems.

### In plain words

The Strangler Design Pattern incrementally replaces a legacy system by developing a new system alongside it and gradually migrating functionality until the old system is entirely replaced.

### When to use

- Use when you need to replace a monolithic or legacy system incrementally.
- Ideal for scenarios where the system cannot be replaced in one go due to risk or complexity.
- Suitable when you need to modernize parts of an application while ensuring continuous operation.
- Perfect for applications requiring updates with zero downtime, the Strangler pattern supports incremental updates in complex Java systems.

### Trade-offs

- Reduces risk by allowing gradual replacement.
- Enables continuous delivery and operation during migration.
- Allows for testing and validating new components before full replacement.
- Requires managing interactions between new and old systems, which can be complex.
- May introduce temporary performance overhead due to coexistence of old and new systems.
- Potentially increases the initial development time due to the need for integration.

Keywords: Migration, Modernization, Refactoring

### More key points

- A new system is built alongside the existing legacy system
- Functionality is migrated gradually, piece by piece, not in one go
- The legacy system keeps running throughout, so operation is continuous
- The old system is retired once all functionality has been replaced
