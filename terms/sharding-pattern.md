---
id: mj-f85cxhfj
slug: sharding-pattern
name:
  zh: 分片（Sharding）
  en: Sharding
type: code-pattern
domains:
  - engineering/patterns/data-access
  - engineering/patterns/cloud
definition:
  zh: 把数据按规则水平拆到多个数据库分开存放
  en: Splits a large dataset across multiple databases according to a rule, so each holds only a part of the data.
checklist:
  - id: p1
    zh: 数据被水平拆分为多个分区（分片）
    en: Data is split horizontally into multiple partitions (shards)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个分片保存不同的数据子集
    en: Each shard holds a distinct subset of the data
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 读写请求分散到各个分片
    en: Reads and writes are distributed across shards
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 故障被隔离在单个分片内
    en: A failure is isolated to an individual shard
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: deployment-stamps-pattern
    boundary:
      zh: 部署印章模式是部署多份完整独立的应用副本，而非只拆分数据
      en: Deployment Stamps deploys multiple complete independent copies of the application, not just split data
    src: ai-draft-claude-sonnet-5-5
  - term: caching-pattern
    boundary:
      zh: 缓存模式是保存数据副本以加速读取，不拆分数据所有权
      en: Caching keeps copies of data for faster reads without splitting data ownership
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Sharding pattern
    lang: en
    src: java-design-patterns
  - text: Data Partitioning
    lang: en
    src: java-design-patterns
  - text: Horizontal Partitioning
    lang: en
    src: java-design-patterns
  - text: 分库分表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据水平拆分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据库切片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按规则拆库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split database across servers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: horizontal database partitioning
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Sharding: horizontally partition the data into shards that each hold a distinct subset, route reads and writes to the right shard, and keep failures isolated to individual shards.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用分片（Sharding）：把数据水平拆分为多个分片，每个分片存放不同的数据子集，将读写路由到对应分片，并让故障隔离在单个分片内。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - caching-pattern
    - data-mapper-pattern
    - repository-pattern
    - service-locator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:sharding
---

Sharding, a pivotal design pattern, significantly boosts database scalability and performance through horizontal partitioning.

### In plain words

Splits one big set of rows into parts and keeps each part on a different database server.

### When to use

- Use when dealing with large datasets that exceed the capacity of a single database.
- Suitable when one database cannot keep up with the load, because sharding spreads the load over several.
- Useful for applications requiring high availability and fault tolerance.
- Effective in environments where read and write operations can be parallelized across shards.

### Trade-offs

- Enhances performance by distributing load.
- Improves scalability by allowing horizontal scaling.
- Increases availability and fault tolerance by isolating failures to individual shards.
- Complexity in managing and maintaining multiple shards.
- Potential challenges in rebalancing shards as data grows.
- Increased latency for cross-shard queries.

Keywords: Data access, Optimization, Scalability

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

A data store on a single server has the following limitations:

- Storage space: there is an end to the disks that one server can hold.
- Computing resources: many users running queries at once can ask for more processing power and memory than one server has.
- Network bandwidth: one server can receive and answer only so many requests.
- Geography: laws, compliance or response times may ask for data to be kept near its users, in more than one region.

### Solution

Divide the data store into horizontal partitions or shards. Each shard has the same schema but contains its own distinct subset of the data. Each shard is a complete data store that can contain data for many entities of different types. A shard runs on a server that functions as a storage node.

### When to use

- The total data volume exceeds the storage capacity of a single database instance, and no vertical scaling option addresses the shortfall.
- The transaction throughput or query concurrency exceeds what a single instance can sustain, and read replicas alone don't resolve the bottleneck because write load is also high.
- Regulatory or compliance requirements mandate that specific data subsets reside in specific geographic jurisdictions, and no single-region deployment can meet all requirements.
- Distinct tenants or customer segments require physical data isolation for security, performance, or contractual reasons.

### When not to use

- Your data volume and throughput fit within a single database instance, even with projected growth. Vertical scaling preserves query simplicity and transactional integrity.
- Your bottleneck is read volume, not write volume or storage capacity. Read replicas and caching layers can offload read traffic without the cross-shard query complexity that sharding introduces.
- Your database engine supports table-level partitioning that meets your performance needs. Partitioning within a single instance doesn't require multiple servers or routing logic.
- Your dominant query patterns require cross-entity joins, multientity transactions, or full-dataset aggregations. Sharding makes these operations expensive, and the overhead of fan-out queries and distributed coordination can outweigh the scaling benefits.

### Issues and considerations

- Use sharding complementary to other forms of partitioning, such as vertical partitioning and functional partitioning. For example, a single shard can contain vertically partitioned entities, and you can implement a functional partition as multiple shards. For more information, see Horizontal, vertical, and functional data partitioning.
- Keep shards balanced so that they can all handle a similar input/output (I/O) volume. Data skew accumulates over time when records are inserted and deleted, which leads to hotspots. Plan to rebalance periodically.
- Use stable data for the shard key. If the shard key changes, you might need to move the corresponding data item between shards, which increases update operation overhead. Avoid basing the shard key on potentially volatile information. Choose attributes that are invariant or naturally form a key.
- Ensure that shard keys are unique. For example, avoid using autoincrementing fields as the shard key. In some systems, autoincremented fields can't coordinate across shards, which can result in items in different shards having the same shard key.
- Shard the data to support the most frequently performed queries. You might not be able to design a shard key that matches the requirements of every query against the data. If necessary, create secondary index tables to support queries that retrieve data by attributes that aren't part of the shard key. For more information, see Index Table pattern.
- Design your shard key and data model to keep most operations scoped to a single shard. Queries that access only a single shard are more efficient than queries that retrieve data from multiple shards. Denormalize your data to keep related entities that are commonly queried together, such as customers and their orders, in the same shard to reduce the number of separate reads.
