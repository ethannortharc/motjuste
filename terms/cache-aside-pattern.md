---
id: mj-dedr3121
slug: cache-aside-pattern
name:
  zh: 旁路缓存（Cache-Aside）
  en: Cache-Aside
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 应用先查缓存，没有再读数据库并写入缓存
  en: Load data on demand into a cache from a data store.
checklist:
  - id: p1
    zh: 应用先查询缓存
    en: The application checks the cache first
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 未命中时，应用从数据存储读取
    en: On a miss, the application reads from the data store
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用随后把读到的数据放入缓存
    en: The application then adds the fetched data to the cache
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 加载和更新由应用而非缓存自身负责
    en: The application, not the cache, manages loading and updates
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 过期的缓存数据会被发现或失效
    en: Stale cached data is detected or invalidated
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: caching-pattern
    boundary:
      zh: 缓存模式是泛指的缓存思路，旁路缓存是由应用自己负责加载缓存的具体做法
      en: Caching is the general idea; Cache-Aside is the specific approach where the application itself loads the cache.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Cache-Aside pattern
    lang: en
    src: azure-architecture-center
  - text: 旁路缓存模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先查缓存再查库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按需加载缓存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 缓存旁路
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: lazy loading cache
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: check cache then database
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement Cache-Aside: the application checks the cache first, on a miss reads from the data store and populates the cache, and invalidates or updates the entry when data changes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现旁路缓存（Cache-Aside）：应用先查缓存，未命中则读数据存储并写入缓存，数据变更时使对应缓存项失效或更新。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:cache-aside
---

### Context and problem

Applications use a cache to improve performance for repeated access to information in a data store. But cached data can't always remain consistent with the data store. Applications should implement a strategy that keeps the data in the cache as up-to-date as possible. The strategy should also detect when cached data becomes stale and handle it appropriately.

### Solution

Many commercial caching systems provide read-through and write-through or write-behind operations. In these systems, an application retrieves data by referencing the cache. If the data isn't in the cache, the application retrieves it from the data store and adds it to the cache. The system automatically writes any changes made to cached data back to the data store.

### When to use

- A cache doesn't provide native read-through and write-through operations.
- Resource demand is unpredictable. This pattern enables applications to load data on demand. It doesn't assume which data an application requires in advance.

### When not to use

- The data is sensitive or security related. Storing data in a cache might be inappropriate, especially when multiple applications or users share the cache. Always retrieve this type of data from the primary source.
- The cached data set is static. If the data fits into the available cache space, prime the cache with the data on startup and apply a policy that prevents the data from expiring.
- Most requests don't experience a cache hit. In this situation, the overhead of checking the cache and loading data into it might outweigh the benefits of caching.
- You cache session state information in a web application hosted in a web farm. In this environment, avoid introducing dependencies based on client-server affinity.

### Issues and considerations

- Lifetime of cached data: Many caches use an expiration policy to invalidate data and remove it from the cache if it isn't accessed for a set period. To make cache-aside effective, ensure that the expiration policy matches the pattern of access for applications that use the data. Don't make the expiration period too short because premature expiration can cause applications to continually retrieve data from the data store and add it to the cache. Similarly, don't make the expiration period so long that the cached data becomes stale. Caching works best for relatively static data or data that applications read frequently.
- Evicting data: Most caches have a limited size compared to the data store where the data originates. If the cache exceeds its size limit, it evicts data. Most caches adopt a least-recently-used policy to select items for eviction, but some allow customization.
- Configuration: You can configure cache behavior globally or per cached item. A single global eviction policy might not suit all items. If an item is expensive to retrieve, configure the cache item individually. In this situation, it makes sense to keep the item in the cache, even if it gets accessed less frequently than cheaper items.
- Priming the cache: Many solutions prepopulate the cache with data that an application likely requires as part of the startup processing. The Cache-Aside pattern remains useful when some of this data expires or gets evicted.
- Consistency: The Cache-Aside pattern doesn't guarantee consistency between the data store and the cache. For example, an external process can change an item in the data store at any time. This change doesn't appear in the cache until the item loads again. In a system that replicates data across data stores, frequent synchronization can make consistency challenging.
- Staleness after writes: The Cache-Aside pattern invalidates the cached entry on write and repopulates it on the next read. Between the write and the next read, a reader can experience a cache miss or briefly see stale data. This behavior distinguishes the Cache-Aside pattern from write-through caching, which updates the data store and the cache in the same write operation so that readers see the new value immediately after a successful write. If read-heavy paths need read-after-write freshness, consider write-through caching instead.
