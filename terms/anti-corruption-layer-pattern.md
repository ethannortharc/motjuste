---
id: mj-6rsq3ytj
slug: anti-corruption-layer-pattern
name:
  zh: 防腐层（Anti-Corruption Layer）
  en: Anti-Corruption Layer
type: code-pattern
domains:
  - engineering/patterns/integration
  - engineering/patterns/cloud
definition:
  zh: 在新旧系统之间加一层翻译，隔开不同的数据语义
  en: A translation layer between two systems that keeps the model of one from leaking into and distorting the other.
checklist:
  - id: p1
    zh: 在语义不同的两个子系统之间有门面或适配器层
    en: A façade or adapter layer sits between two subsystems with different semantics
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 负责在两个系统间转换数据格式和模型
    en: It translates data formats and models between the systems
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 核心系统不直接使用外部或遗留系统的模型
    en: The core system never uses the external or legacy model directly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 外部变化由该层吸收，不波及业务逻辑
    en: External changes are absorbed in the layer, not in business logic
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 常用于遗留系统集成或分阶段迁移
    en: Typically used for legacy integration or staged migration
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adapter-pattern
    boundary:
      zh: 适配器模式只转换单个类的接口，ACL 是隔离整个子系统模型的一整层
      en: Adapter pattern converts one class's interface; an ACL is a whole layer isolating another subsystem's model.
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式只是简化接口，不一定做语义和模型的翻译
      en: Facade pattern merely simplifies an interface and does not necessarily translate semantics or models.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Anti-Corruption Layer pattern
    lang: en
    src: java-design-patterns
  - text: ACL
    lang: en
    src: java-design-patterns
  - text: Interface layer
    lang: en
    src: java-design-patterns
  - text: Translation layer
    lang: en
    src: java-design-patterns
  - text: 防腐层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 翻译层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 隔离新旧系统的中间层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ACL 层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: translation layer between legacy and new system
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: layer that protects my domain model from external APIs
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use an Anti-Corruption Layer between our domain and the legacy/external system. Implement it as a façade or adapter that translates data formats and models, so the core never depends on the external model.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在我们的领域与遗留/外部系统之间使用防腐层（Anti-Corruption Layer）。用门面或适配器实现，负责转换数据格式和模型，使核心代码不依赖外部模型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - facade-pattern
    - gateway-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:anti-corruption-layer
---

The Anti-Corruption Layer (ACL) is a design pattern for connecting systems without harming the model of either. Implement a façade or adapter layer between different subsystems that don't share the same semantics. It translates between different data formats and systems, ensuring that the integration between systems does not lead to corruption of business logic or data integrity.

### In plain words

The Anti-Corruption Layer design pattern protects a system from the complexities and changes of external systems by providing an intermediary translation layer.

### When to use

- A migration is planned to happen over multiple stages, but integration between new and legacy systems needs to be maintained
- Two or more subsystems have different semantics, but still need to communicate
- When integrating with legacy systems or external systems where direct integration might pollute the domain model of the new system
- In scenarios where different subsystems within a larger system use different data formats or structures
- When there is a need to ensure loose coupling between different subsystems or external services to facilitate easier maintenance and scalability

### Trade-offs

- Protects the integrity of the domain model by providing a clear boundary
- Promotes loose coupling between systems, making the system more resilient to changes in external systems
- Facilitates cleaner and more maintainable code by isolating integration code from business logic
- Introduces additional complexity and potential performance overhead due to the translation process
- Requires extra effort in design and implementation to ensure the layer is effective without becoming a bottleneck
- Can lead to duplication of models if not carefully managed

Keywords: Architecture, Decoupling, Integration, Isolation, Layered architecture, Migration, Modernization, Refactoring, Wrapping

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

Most applications rely on other systems for some data or functionality. For example, when you migrate a legacy application to a modern system, the application might continue to use existing legacy resources. New features must be able to call the legacy system. This capability is especially important for gradual migrations in which you move different features of a larger application to a modern system over time.

### Solution

Isolate the different subsystems by placing an anti-corruption layer between them. This layer translates communication between the two systems. By using this approach, you can keep one system unchanged without compromising the design and technological approach of the other.

### When to use

- You plan a migration to happen over multiple stages, but you need to maintain integration between new and legacy systems.
- Two or more subsystems have different semantics, but they need to communicate.

### When not to use

- The new and legacy systems have no significant semantic differences.

### Issues and considerations

- The anti-corruption layer adds latency to calls between the two systems.
- The anti-corruption layer adds an extra service that you must manage and maintain.
- Consider how you plan to scale the anti-corruption layer.
- Consider whether you need more than one anti-corruption layer. For example, you might want to decompose functionality into multiple services that use different technologies or languages.
- Consider how you plan to manage the anti-corruption layer in relation to your other applications or services, and how to integrate it into your monitoring, release, and configuration processes.
- Make sure that you maintain and monitor transaction and data consistency.
