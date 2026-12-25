---
id: mj-hvpmmp3v
slug: caching-pattern
name:
  zh: 缓存模式（Caching）
  en: Caching
type: code-pattern
domains:
  - engineering/patterns/performance-optimization
definition:
  zh: 把代价高的结果留在手边，下次直接用，不必重新获取
  en: Keeps the result of an expensive operation close at hand so later requests reuse it instead of repeating the work.
checklist:
  - id: p1
    zh: 资源用完后保存在快速存储中
    en: Resources are kept in fast-access storage after use
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 资源保持其标识并被复用
    en: Resources keep their identity and are reused
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 复用可避免重复获取或重新计算
    en: Reuse avoids repeated acquisition or recomputation
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 有明确策略（如 write-through、read-through、LRU）管理读写与淘汰
    en: A strategy such as write-through, read-through or LRU governs reads, writes and eviction
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cache-aside-pattern
    boundary:
      zh: 旁路缓存是缓存的一种具体做法，由应用按需把数据从数据存储加载进缓存
      en: Cache-Aside is one specific caching approach where the application loads data from the store into the cache on demand.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Caching pattern
    lang: en
    src: java-design-patterns
  - text: Cache
    lang: en
    src: java-design-patterns
  - text: Temporary Storage
    lang: en
    src: java-design-patterns
  - text: 缓存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 临时存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 热点数据缓存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把数据存起来重复用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: store frequently used data in memory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: speed up repeated reads
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Caching pattern: keep frequently needed data in fast-access storage and reuse it instead of re-fetching. Specify the strategy (read-through, write-through, LRU eviction) and how stale entries are handled.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用缓存模式（Caching）：把常用数据保存在快速存储中复用，而不是重复获取。明确策略（read-through、write-through、LRU 淘汰）以及过期数据的处理方式。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - proxy-pattern
    - observer-pattern
    - decorator-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:caching
---

The Caching Design Pattern is crucial for performance optimization and resource management. It involves various caching strategies such as write-through, read-through, and LRU cache to ensure efficient data access. The caching pattern avoids expensive re-acquisition of resources by not releasing them immediately after use. The resources retain their identity, are kept in some fast-access storage, and are re-used to avoid having to acquire them again.

### In plain words

Caching pattern keeps frequently needed data in fast-access storage to improve performance.

### When to use

- Repetitious acquisition, initialization, and release of the same resource cause unnecessary performance overhead
- In scenarios where the cost of recomputing or re-fetching data is significantly higher than storing and retrieving it from cache
- For read-heavy applications with relatively static data or data that changes infrequently

### Trade-offs

- Improved Performance: Significantly reduces data access latency, leading to faster application performance
- Reduced Load: Decreases the load on the underlying data source, which can lead to cost savings and increased longevity of the resource
- Scalability: Enhances the scalability of applications by efficiently handling increases in load without proportional increases in resource utilization
- Complexity: Introduces complexity in terms of cache invalidation, consistency, and synchronization
- Resource Utilization: Requires additional memory or storage resources to maintain the cache
- Stale Data: There's a risk of serving outdated data if the cache is not properly invalidated or updated when the underlying data changes

Keywords: Caching, Data access, Performance, Resource management
