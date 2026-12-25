---
id: mj-dam70j3h
slug: cqrs
name:
  zh: CQRS（命令查询职责分离）
  en: CQRS (Command Query Responsibility Segregation)
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/architectural
  - engineering/patterns/cloud
definition:
  zh: 读和写用各自独立的模型来处理
  en: An architecture that separates write operations (commands) from read operations (queries) into independent models.
checklist:
  - id: p1
    zh: 命令查询分离（CQS）：Bertrand Meyer 的原则，方法要么改变状态（命令），要么返回数据（查询），不能两者兼有
    en: 'Command Query Separation (CQS): Bertrand Meyer''s principle — methods either change state (commands) or return data (queries), never both'
  - id: p2
    zh: 命令：改变状态且返回 void 的写操作，用不可变的命令对象表达意图
    en: 'Commands: Write operations that change state and return void; represent intent as immutable command objects'
  - id: p3
    zh: 查询：返回数据且无副作用的读操作，可安全重试和缓存
    en: 'Queries: Read operations that return data with no side effects; safe to retry and cache'
  - id: p4
    zh: 读写模型分离：各自独立的数据模型，按各自用途优化
    en: 'Separate read/write models: Independent data models optimized for their respective purpose'
  - id: p5
    zh: 最终一致性：读模型可能落后于写模型，为可扩展性可接受这一权衡
    en: 'Eventual consistency: Read model may lag behind write model; acceptable trade-off for scalability'
  - id: p6
    zh: 基于事件的同步：领域事件把变更从写端传播到读端的投影
    en: 'Event-based synchronization: Domain events propagate changes from write side to read side projections'
  - id: p7
    zh: 独立扩展：读写两端可独立扩展、部署和优化
    en: 'Independent scalability: Read and write sides can be scaled, deployed, and optimized independently'
  - id: p8
    zh: 事件溯源可选：CQRS 不要求事件溯源，两者互补但相互独立
    en: 'Event sourcing optional: CQRS does not require event sourcing; the patterns are complementary but independent'
confusables:
  - term: command-query-separation
    boundary:
      zh: CQS 是单个方法层面的原则，CQRS 把它扩展到读写模型层面
      en: CQS is a method-level principle; CQRS extends the idea to separate read and write models.
    src: ai-draft-claude-sonnet-5-5
  - term: command-pattern
    boundary:
      zh: 命令模式把请求封装成对象，并不要求读写模型分离
      en: The Command pattern encapsulates a request as an object and does not require separate read and write models.
    src: ai-draft-claude-sonnet-5-5
  - term: event-sourcing-pattern
    boundary:
      zh: 事件溯源是把状态变化存成事件序列，常与 CQRS 搭配但不是读写分离
      en: Event Sourcing stores state changes as a sequence of events; it often pairs with CQRS but is not itself read/write separation
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 读写分离架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 命令查询分离架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 读模型写模型分开
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 查询和命令分开建模
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: separate read and write models
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: split reads and writes architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Command Query Responsibility Segregation (CQRS) pattern
    lang: en
    src: java-design-patterns
  - text: CQRS
    lang: en
    src: java-design-patterns
  - text: CQRS pattern
    lang: en
    src: azure-architecture-center
  - text: 读写分离模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 读写模型分开
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 读写职责分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split commands and queries
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: read write separation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Command Query Responsibility Segregation (CQRS)
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply CQRS: split commands (state-changing writes) from queries (side-effect-free reads) with separate models. Sync the read side via domain events and accept eventual consistency; event sourcing is optional.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用 CQRS（命令查询职责分离）：把命令（改变状态的写）与查询（无副作用的读）拆成独立模型，通过领域事件同步读端，接受最终一致性；事件溯源可选。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Apply CQRS: separate commands that modify state from queries that read state, using distinct models for each side. Queries must not change state, and the read and write sides can be optimized independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 CQRS（命令查询职责分离）：将修改状态的命令与读取状态的查询分开，两侧使用各自的模型。查询不得改变状态，读写两侧可独立优化。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-driven-design
    - hexagonal-architecture
    - fowler-patterns
    - command-query-separation
    - event-sourcing-pattern
    - repository-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:cqrs
merged_from:
  - mj-5bjqjmgf
---

### Core concepts

- **Command Query Separation (CQS):** Bertrand Meyer's principle — methods either change state (commands) or return data (queries), never both
- **Commands:** Write operations that change state and return void; represent intent as immutable command objects
- **Queries:** Read operations that return data with no side effects; safe to retry and cache
- **Separate read/write models:** Independent data models optimized for their respective purpose
- **Eventual consistency:** Read model may lag behind write model; acceptable trade-off for scalability
- **Event-based synchronization:** Domain events propagate changes from write side to read side projections
- **Independent scalability:** Read and write sides can be scaled, deployed, and optimized independently
- **Event sourcing optional:** CQRS does not require event sourcing; the patterns are complementary but independent

### When to use

- Systems with asymmetric read/write workloads
- Complex domains where read and write models diverge significantly
- Event-sourced systems requiring materialized views
- High-performance systems needing independent scaling of reads and writes
- Collaborative domains with task-based UIs

### Criticism and later changes

- Martin Fowler, bliki: CQRS — warns that "for most systems CQRS adds risky complexity", a "significant mental leap" that pays off only in specific bounded contexts, not as a default pattern
- Udi Dahan, one of CQRS's main proponents, opens "When to avoid CQRS" (2011) with "Most people using CQRS (and Event Sourcing too) shouldn't have done so" — and adds that CQRS "should not be your top-level architectural pattern"
- Greg Young himself pushed back on scope creep in "CQRS is not an Architecture" (2012, archived): CQRS is a pattern applied inside a single component, not an architectural style for a whole system

### Key proponents

Greg Young (coined CQRS), Bertrand Meyer (CQS origin, "Object-Oriented Software Construction", 1988), Udi Dahan

Keywords: cqrs, cqs, architecture, commands, queries, read-write-separation

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

Command Query Responsibility Segregation (CQRS) aims to segregate the operations that modify the state of an application (commands) from the operations that read the state (queries). This separation enhances scalability, performance, and maintainability in complex software systems.

### In plain words

The CQRS design pattern separates the actions of modifying data (commands) from the actions of retrieving data (queries) to enhance performance, scalability, and maintainability in software systems. By implementing CQRS, you can optimize your system's read and write operations independently, allowing for more efficient data handling and improved overall system performance.

### When to use

- Systems requiring distinct models for read and write operations for scalability and maintainability, such as e-commerce platforms and high-traffic websites.
- Complex domain models, like financial services or healthcare applications, where the task of updating objects differs significantly from the task of reading object data.
- Scenarios where performance optimization for read operations is crucial, and the system can benefit from different data models or databases for reads and writes, enhancing data retrieval speed and accuracy.

### Trade-offs

- Scalability: By separating read and write models, each can be scaled independently according to their specific demands.
- Optimization: Allows for the optimization of read models for query efficiency and write models for transactional integrity.
- Maintainability: Reduces complexity by separating the concerns, leading to cleaner, more maintainable code.
- Flexibility: Offers the flexibility to choose different technologies for the read and write sides according to their requirements.
- Complexity: Introduces complexity due to synchronization between read and write models, especially in consistency maintenance.
- Overhead: Might be an overkill for simple systems where the benefits do not outweigh the additional complexity.
- Learning Curve: Requires a deeper understanding and careful design to implement effectively, increasing the initial learning curve.

Keywords: Event-driven, Performance, Scalability

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

In a traditional architecture, a single data model is often used for both read and write operations. This approach is straightforward and is suited for basic create, read, update, and delete (CRUD) operations.

### Solution

Use the CQRS pattern to separate write operations, or *commands*, from read operations, or *queries*. Commands update data. Queries retrieve data. The CQRS pattern is useful in scenarios that require a clear separation between commands and reads.

### When to use

- You work in collaborative environments. In environments where multiple users access and modify the same data simultaneously, CQRS helps reduce merge conflicts. Commands can include enough granularity to prevent conflicts, and the system can resolve any conflicts that occur within the command logic.
- You have task-based user interfaces. Applications that guide users through complex processes as a series of steps or with complex domain models benefit from CQRS.
- The write model has a full command-processing stack with business logic, input validation, and business validation. The write model might treat a set of associated objects as a single unit for data changes, which is known as an *aggregate* in domain-driven design terminology. The write model might also help ensure that these objects are always in a consistent state.
- The read model has no business logic or validation stack. It returns a DTO for use in a view model. The read model is eventually consistent with the write model.
- You need performance tuning. Systems where the performance of data reads must be fine-tuned separately from performance of data writes benefit from CQRS. This pattern is especially beneficial when the number of reads is greater than the number of writes. The read model scales horizontally to handle large query volumes. The write model runs on fewer instances to minimize merge conflicts and maintain consistency.
- You have separation of development concerns. CQRS allows teams to work independently. One team implements the complex business logic in the write model, and another team develops the read model and user interface components.
- You have evolving systems. CQRS supports systems that evolve over time. It accommodates new model versions, frequent changes to business rules, or other modifications without affecting existing functionality.
- You need system integration: Systems that integrate with other subsystems, especially systems that use the Event Sourcing pattern, remain available even if a subsystem temporarily fails. CQRS isolates failures, which prevents a single component from affecting the entire system.

### When not to use

- The domain or the business rules are simple.
- A simple CRUD-style user interface and data access operations are sufficient.

### Issues and considerations

- Increased complexity. The core concept of CQRS is straightforward, but it can introduce significant complexity into the application design, specifically when combined with the Event Sourcing pattern.
- Messaging challenges. Messaging isn't a requirement for CQRS, but you often use it to process commands and publish update events. When messaging is included, the system must account for potential problems such as message failures, duplicates, and retries. For more information about strategies to handle commands that have varying priorities, see Priority queues.
- Eventual consistency. When the read databases and write databases are separated, the read data might not show the most recent changes immediately. This delay results in stale data. Ensuring that the read model store stays up-to-date with changes in the write model store can be challenging. Also, detecting and handling scenarios where a user acts on stale data requires careful consideration.

### More key points

- Operations that modify state (commands) are separated from operations that read state (queries)
- Read and write sides use distinct models
- Read and write sides can be optimized independently
- Queries do not change state
