---
id: mj-m5ygdrkw
slug: event-sourcing-pattern
name:
  zh: 事件溯源
  en: Event Sourcing
type: code-pattern
domains:
  - engineering/patterns/architectural
  - engineering/patterns/cloud
  - infrastructure/cloud-native
definition:
  zh: 不改记录，只把每次状态变化存成事件序列
  en: Treats the log of everything that happened as the source of truth, rather than storing only the latest data.
checklist:
  - id: p1
    zh: 状态变化以事件序列存储，而非覆盖记录
    en: State changes are stored as a sequence of events, not by overwriting records
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 已存储的事件不可变
    en: Stored events are immutable
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 当前状态通过重放事件重建
    en: Current state is rebuilt by replaying events
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可重建任意历史时间点的状态
    en: State at any past point in time can be recreated
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 事件日志可作为完整审计记录
    en: The event log serves as a full audit trail
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cqrs
    boundary:
      zh: CQRS 是把读写模型分离，不要求把状态存成事件序列
      en: CQRS separates read and write models and does not require storing state as events
    src: ai-draft-claude-sonnet-5-5
  - term: event-queue-pattern
    boundary:
      zh: 事件队列用于异步传递并处理事件，事件处理后不作为状态的存储依据
      en: Event Queue passes events for asynchronous handling and is not the persistent source of state
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Event Sourcing pattern
    lang: en
    src: java-design-patterns
  - text: Event Logging
    lang: en
    src: java-design-patterns
  - text: 事件溯源模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只追加不修改的存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用事件记录所有变更
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重放事件还原状态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: store changes as events
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: replay events to rebuild state
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Event Sourcing: store every state change as an immutable event in an append-only log, and rebuild current or past state by replaying events, giving a full audit trail.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用事件溯源（Event Sourcing）：把每次状态变化存为不可变事件并只追加到日志中，通过重放事件重建当前或历史状态，同时获得完整审计记录。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/bank-balance
    prompt: 'Write a Go package for a bank account that supports deposit, withdraw and reading the balance. Under 120 lines. Storage design: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个支持存款、取款、查余额的 Go 银行账户包（120 行以内），存储设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:event-sourcing
---

Event Sourcing is a design pattern that advocates for the storage of state changes as a sequence of events. Instead of updating a record in a database, all changes are stored as individual events which, when replayed, can recreate the state of an application at any point in time.

### In plain words

Event Sourcing records all state changes as a sequence of immutable events to ensure reliable state reconstruction and auditability.

### When to use

- In systems where complete audit trails and historical changes are crucial.
- In complex domains where the state of an application is derived from a series of changes.
- For systems that benefit from high availability and scalability as Event Sourcing naturally lends itself to distributed systems.

### Trade-offs

- Auditability: Each change to the state is recorded, allowing for comprehensive auditing.
- Replayability: Events can be reprocessed to recreate historical states or move to new states.
- Scalability: Events can be processed asynchronously and in parallel.
- Complexity: Implementing and maintaining an event-sourced system can introduce additional complexity.
- Event store size: Storing every state change can lead to large data volumes.
- Event versioning: Changes in event structure over time require careful handling to ensure system integrity.

Keywords: Decoupling, Event-driven, Fault tolerance, Messaging, Persistence, Scalability, Transactions

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

Most applications work with data. The application typically stores the latest state of the data in a relational database and inserts or updates data as needed. For example, in the traditional create, read, update, and delete (CRUD) model, an application reads data from the store, modifies it, and updates the current state of the data with the new values, typically by using transactions that lock the data.

### Solution

The Event Sourcing pattern defines an approach to handling operations on data that a sequence of events drive. Each event is recorded in an append-only store. Application code raises events that describe each action taken on the object. It typically sends events to a queue in which a separate process, an event handler, listens to the queue and persists the events in an event store. Each event represents a logical change to the object, such as AddedItemToOrder or OrderCanceled.

### When to use

- You want to capture intent, purpose, or reason in the data. For example, you can capture changes to a customer entity as a series of specific event types, such as *Moved home*, *Closed account*, or *Deceased*.
- You must minimize or completely avoid conflicting updates to data.
- You want to record events that occur, to replay them to restore the state of a system, to roll back changes, or to keep a history and audit log. For example, when a task consists of multiple steps, you might need to run actions to revert updates and then replay some steps to bring the data back into a consistent state.
- The application already uses events as a natural feature of its operation, and event sourcing requires little extra development or implementation effort.
- You need to decouple the process of inputting or updating data from the tasks required to apply these actions. This change might be to improve UI performance or to distribute events to other listeners that act when the events occur. For example, you can integrate a payroll system with an expense submission website. Both the website and the payroll system consume events that the event store raises in response to data updated on the website.
- You want the flexibility to change the format of materialized models and entity data if requirements change, or when you use CQRS and you need to adapt a read model or the views that expose the data.
- You use CQRS and eventual consistency is acceptable while a read model is updated, or entity and data rehydration from an eventstream results in acceptable performance reduction.

### When not to use

- Systems have straightforward CRUD operations that don't require auditability, replay, or historical reconstruction of state. The operational overhead of an event store isn't justified if the only requirement is current-state reads and writes.
- Prototypes, minimum viable products (MVPs), or systems have short expected lifespans. The upfront investment in event design, schema evolution strategy, and projection infrastructure rarely yield a return in these scenarios.
- Systems require consistency and real-time updates to the views of the data. Eventual consistency between the event store and projections is inherent to event sourcing.
- Domains in which data is mostly static or for reference, such as lookup tables or catalogs. This type of data changes infrequently and doesn't benefit from change history.
- Teams don't have experience in event-driven architectures. Event sourcing changes how you test, debug, and operate a system. Adopting it without the foundational knowledge increases the risk of antipatterns that are costly to reverse.

### Issues and considerations

- Event design: Design events to capture the business intent behind each change in addition to the resulting state. For example, in the seat-reservation system, an event that records *two seats were reserved* is more valuable than an event that records *remaining seats changed to 42*. The first event tells you what happened. The second event only tells you the resulting state. State-focused events reduce the event store to a change log that has no business meaning. Intent-focused events provide more detailed projections, meaningful audit trails, and the flexibility to build new read models from historical events without having to change the write environment.
- Eventual consistency: The system is only eventually consistent when it creates materialized views or generates projections of data by replaying events. A delay exists between when an application handles a request and adds events to the event store, when the events publish, and when consumers handle the events. During this period, new events that describe further changes to entities might arrive at the event store. Ensure that your customers understand that data is eventually consistent and that the system is designed to account for eventual consistency in these scenarios.
- Versioning events: The event store is the permanent source of information, so you should never update the event data. The only way to update an entity or undo a change is to add a compensating event to the event store. A compensating event is a new event that reverses or corrects the effect of a previous event. For example, a ReservationCanceled event compensates for a prior SeatsReserved event. The original event remains in the stream, and the compensating event records that it was undone.
- Tolerant deserialization: Design event consumers to ignore unknown fields and use default values for missing fields. This approach handles additive, nonbreaking changes, such as adding an optional field, without requiring any transformation of stored events.
- Event versioning: Include a version identifier in each event, either as metadata in the event envelope or as part of the event type name. Consumers use the version to select the appropriate handling logic.
- Upcasting: Register transformation functions that convert older event schemas to the current schema during deserialization. You can chain upcasters so that the application code only needs to handle the latest version. The stored events remain unchanged, which preserves immutability.
