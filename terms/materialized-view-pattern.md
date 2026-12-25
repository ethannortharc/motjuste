---
id: mj-8gyesyb7
slug: materialized-view-pattern
name:
  zh: 物化视图（Materialized View）
  en: Materialized View
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 提前把数据整理成适合查询的现成视图
  en: Generate prepopulated views over data in one or more data stores when the data isn't ideally formatted for required query operations.
checklist:
  - id: p1
    zh: 视图是提前生成的，而非查询时才生成
    en: A view is generated in advance, not at query time
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 视图已预先填充数据
    en: The view is prepopulated with data
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 数据被整理成适合所需结果集的格式
    en: Data is shaped to suit the required result set
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 源数据位于一个或多个存储中，且不适合直接查询
    en: Source data is in one or more stores and not suited to querying
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cqrs
    boundary:
      zh: CQRS 是把读写操作分离的整体架构，物化视图只是为读取预先准备数据的一种手段
      en: CQRS is an architecture separating reads from writes; a materialized view is just one way to prepare data for reads
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Materialized View pattern
    lang: en
    src: azure-architecture-center
  - text: 预计算视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 查询结果预先存好
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 预先生成的查询表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 缓存的查询视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: precomputed view
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: prepopulated query view
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Materialized View pattern: generate a prepopulated view in advance that reshapes the source data into the format the queries need.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用物化视图模式（Materialized View）：提前生成预填充的视图，把源数据整理成查询所需的格式。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:materialized-view
---

### Context and problem

When storing data, developers and data administrators often prioritize how the data is stored rather than how it's read. The chosen storage format usually reflects the format of the data, requirements for managing data size and data integrity, and the kind of store in use. For example, when you use a NoSQL document store, you often represent the data as a series of aggregates, each containing all of the information for that entity.

### Solution

To support efficient querying, a common solution is to generate, in advance, a view that materializes the data in a format suited to the required result set. The Materialized View pattern describes generating prepopulated views of data in environments where the source data isn't in a suitable format for querying, where generating a suitable query is difficult, or where query performance is poor due to the nature of the data or the data store.

### When to use

- You need to create views over data that's difficult to query directly, or where queries must be very complex to extract data that's stored in a normalized, semi-structured, or unstructured way.
- You want to create rebuildable or transient cached projections that improve query performance, or that shape data used to construct data transfer objects for a UI, report, or display.
- You need to support occasionally connected or disconnected scenarios where connection to the data store isn't always available. You can cache the view locally in this case.
- You want to simplify queries and expose data for experimentation in a way that doesn't require knowledge of the source data format. For example, by joining different tables in one or more databases, or one or more domains in NoSQL stores, and then formatting the data to fit its eventual use.
- You want to provide access to specific subsets of the source data that, for security or privacy reasons, shouldn't be generally accessible, open to modification, or fully exposed to users.
- You want to bridge different data stores to take advantage of their individual capabilities. For example, you might use a cloud store that's efficient for writing as the reference data store, and a relational database that offers good query and read performance to hold the materialized views.
- When you use microservices, keep them loosely coupled, including their data storage. Materialized views can help you consolidate data from your services. If materialized views aren't appropriate in your microservices architecture or specific scenario, consider having well-defined boundaries that align to domain-driven design (DDD) and aggregate their data on demand.

### When not to use

- The source data is simple and easy to query.
- The source data changes very quickly, or can be accessed without using a view. In these cases, avoid the processing overhead of creating views.
- Consistency is a high priority. The views might not always be fully consistent with the original data.

### Issues and considerations

- View refresh strategy. Ideally, the view regenerates in response to an event indicating a change to the source data, although this approach can lead to excessive overhead if the source data changes rapidly. Alternatively, consider using a scheduled task, an external trigger, or a manual action to regenerate the view.
- Refresh behavior. Determine whether the implementation performs a full rebuild or applies changes incrementally. You also need to decide whether the refresh operations block reads.
- Refresh signal reliability. If the activation signal that triggers view regeneration is lost or delayed - for example, a missed change-feed event or a failed scheduled task - the view silently serves stale results. Monitor refresh recency and alert when the view age exceeds the acceptable staleness window.
- Refresh compute cost. Regenerating a view consumes compute resources proportional to the volume of source data and the complexity of the transformations. For event-driven refresh on rapidly changing source data, or for full rebuilds of large analytical views, the compute cost of refresh can be a significant cost driver. Right-size the refresh frequency and scope to balance data freshness against compute spending.
- Event Sourcing dependency. In some systems, like when you use the Event Sourcing pattern to maintain a store of only the events that modified the data, materialized views are typically necessary. Prepopulating views by examining all events to determine the current state might be the only way to obtain information from the event store. If you're not using Event Sourcing, consider whether a materialized view is helpful. Materialized views tend to be specifically tailored to one or a small number of queries. If many queries are used, materialized views can result in unacceptable storage capacity requirements and storage cost.
- Data consistency. Consider the impact on data consistency when generating the view, and when updating the view if this process occurs on a schedule. If the source data changes at the same time as the view is generated, the copy of the data in the view isn't fully consistent with the original data. The maximum staleness window is a direct consequence of the refresh interval or event-processing lag, so define the acceptable staleness before choosing between event-driven, scheduled, or manual refresh.
