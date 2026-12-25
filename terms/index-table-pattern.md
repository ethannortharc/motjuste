---
id: mj-dgk1yg23
slug: index-table-pattern
name:
  zh: 索引表模式（Index Table）
  en: Index Table
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 为常查询字段单独建一张查找表
  en: Create and maintain separate lookup tables for data that applications frequently use in queries when a data store doesn't provide suitable secondary indexes.
checklist:
  - id: p1
    zh: 有一张单独的表，按高频查询的非主键字段组织
    en: A separate table or structure is organized by a non-primary key used in frequent queries
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 数据存储本身没有合适的原生二级索引
    en: The data store lacks suitable native secondary indexes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 索引表随源数据一起维护，通常是异步刷新
    en: The index table is maintained alongside the source data, often asynchronously
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 查询先查索引表，再按主键取数据或直接从索引取
    en: Queries look up the index table first, then fetch the data by primary key or from the index itself
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 数据变化不能快到让索引永远过期
    en: Data is not so volatile that the index is permanently stale
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: sharding-pattern
    boundary:
      zh: 分片是把数据水平拆分到多个分片，而不是为查询另建查找表
      en: Sharding splits data horizontally across partitions rather than building a lookup table for queries
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Index Table pattern
    lang: en
    src: azure-architecture-center
  - text: 自建二级索引表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按其他字段查询的辅助表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反向查找表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 查询用冗余表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: secondary lookup table
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: manual secondary index
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: separate table for query keys
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Index Table pattern: since the data store has no suitable secondary index, create and maintain a separate table organized by the frequently queried non-primary key, and look up through it. Account for how it is refreshed and avoid it for highly volatile data.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用索引表模式（Index Table）：数据存储缺少合适的二级索引时，围绕常用的非主键字段单独建一张查找表并维护它，查询时通过它定位数据。说明刷新方式，数据变动过快时不要使用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:index-table
---

### Context and problem

Many data stores organize the data for a collection of entities by using the primary key. An application can use this key to locate and retrieve data.

### Solution

Create an index table that organizes the data by a specified key. Three strategies are common:

- Copy all the data into every index table, each sorted by another key. A query needs one lookup; every change has to be written several times.
- Keep only the key and a reference to the original item. The data itself is not duplicated, but fetching an item takes two lookups.
- Copy the fields that are read often and refer to the original for the rest.

### When to use

- An application often looks data up by a key other than the primary or shard key, and those queries need to be faster.

### When not to use

- Data is volatile. The data changes so frequently that the write rate exceeds the rate at which index tables can be asynchronously refreshed. The staleness window grows until the index is permanently out of date, making it ineffective and making the storage and throughput overhead of maintaining the index table greater than any query savings.
- You have non-discriminating keys. A field selected as the secondary key for an index table is nondiscriminating and can have only a small set of values (for example, a Boolean field that records whether an item is active). The index table incurs full storage and throughput cost but provides minimal query selectivity.
- Data values have a skewed distribution. The balance of the data values for a field selected as the secondary key for an index table is highly skewed. For example, if 90 percent of the records contain the same value in a field, then creating and maintaining an index table to look up data based on this field might create more overhead than sequentially scanning the data. However, if queries frequently target values that lie in the remaining 10 percent, this index can still be useful.

### Issues and considerations

- Maintenance overhead. Maintaining secondary indexes can add significant overhead. Analyze and understand the queries that your application uses. Create index tables only when you're likely to use them regularly. Don't create speculative index tables to support queries that an application doesn't perform or performs only occasionally. As the number of query patterns grows, the number of index tables grows, and each one adds operational surface area to monitor, maintain, and debug. Weigh the query benefit of each index table against the operational cost of maintaining another derived data structure. Periodically review existing index tables to identify and remove any that are no longer being queried.
- Storage and throughput cost. Duplicating data in an index table increases storage costs in proportion to the number of index tables and the size of copied fields. Maintaining multiple copies of data also adds effort. Every write to an index table consumes throughput capacity, such as transactions against the storage account's limits in Azure Table Storage or request units in Azure Cosmos DB. The cost extends beyond storage to write-side throughput.
- Double lookup penalty. Implementing an index table as a normalized structure that references the original data requires an application to perform two lookup operations to find data. The first operation searches the index table to retrieve the primary key, and the second uses the primary key to fetch the data.
- Consistency complexity. If a system incorporates a number of index tables over large datasets, maintaining consistency between index tables and the original data can be difficult. If the source data and index entries can't be updated in the same transaction, design the application around an eventual consistency model. Capture each source change durably before acknowledging the write. For example, consume a database change feed, use the Transactional Outbox pattern to write an outbox record in the same transaction as the source change, or enqueue a command before changing the source data. In the command-based approach, use a worker to process the command and update the source data and its indexes. Don't update the source data and then independently publish an index-update message, because a failure between those operations can leave the index stale.
- Partitioning index tables. Index tables might themselves be partitioned or sharded, which adds complexity to query routing and requires the partitioning strategy to align with the query patterns the index is designed to serve.
