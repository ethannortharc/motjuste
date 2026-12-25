---
id: mj-bhy6thya
slug: data-locality-pattern
name:
  zh: 数据局部性模式
  en: Data Locality pattern
type: code-pattern
domains:
  - engineering/patterns/performance-optimization
definition:
  zh: 把常一起访问的数据紧挨着放在内存里
  en: Arranges frequently used data close together in memory so the processor uses its cache efficiently and access is faster.
checklist:
  - id: p1
    zh: 经常一起访问的数据在内存中连续存放
    en: Data accessed together is stored contiguously in memory
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 数据按顺序、可预测的方式被处理
    en: Data is processed in sequential, predictable order
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 数据布局的目的是提高 CPU 缓存利用率
    en: Layout is chosen to improve CPU cache utilization
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用于对访问速度要求高的场景，如游戏或实时处理
    en: Used where access speed is critical, such as games or real-time processing
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: object-pool-pattern
    boundary:
      zh: 对象池模式复用已创建的对象以减少创建开销，不关注内存布局
      en: Object Pool reuses created objects to cut allocation cost and does not focus on memory layout
    src: ai-draft-claude-sonnet-5-5
  - term: flyweight-pattern
    boundary:
      zh: 享元模式通过共享相同数据来节省内存，而非优化相邻访问
      en: Flyweight pattern saves memory by sharing identical data rather than optimizing adjacent access
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Cache-Friendly Design
    lang: en
    src: java-design-patterns
  - text: Data-Oriented Design
    lang: en
    src: java-design-patterns
  - text: 缓存友好设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据面向设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 连续内存布局
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把相关数据放一起
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: cache-friendly data layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: keep related data together in memory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Data Locality
    lang: en
    src: java-design-patterns
  - text: 数据局部性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Data Locality: store data that is accessed together contiguously in memory (e.g. arrays of structs or components) and iterate sequentially to make good use of the CPU cache.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用数据局部性（Data Locality）：把会一起访问的数据连续存放在内存中（如数组形式的结构体或组件），并按顺序遍历，以充分利用 CPU 缓存。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - flyweight-pattern
    - object-pool-pattern
    - iterator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:data-locality
---

The Data Locality design pattern aims to minimize data access times and improve cache utilization by arranging data in memory to take advantage of spatial locality. This pattern is particularly useful in high-performance computing, real-time data processing, and game development where access speed is crucial.

### In plain words

The Data Locality pattern organizes data in memory to reduce access times and improve performance by ensuring that data frequently accessed together is stored close together. This is crucial for high-performance applications like game engines and real-time data processing systems.

### When to use

- Game development for efficient rendering and physics calculations.
- High-performance computing tasks that require rapid access to large data sets.
- Real-time data processing systems where latency is a critical factor.
- Scientific computing applications needing optimized matrix operations.
- Data-intensive applications requiring enhanced memory access patterns.

### Trade-offs

- Improved Cache Utilization: By enhancing spatial locality, data frequently accessed together is stored close together in memory, improving cache hit rates.
- Reduced Access Latency: Minimizes the time taken to fetch data from memory, leading to performance improvements.
- Enhanced Performance: Overall system performance is improved due to reduced memory access times and increased efficiency in data processing.
- Complexity in Implementation: Managing data layout can add complexity to the system design and implementation.
- Maintenance Overhead: As data access patterns evolve, the layout may need to be re-evaluated, adding to the maintenance overhead.
- Less Flexibility: The tight coupling of data layout to access patterns can reduce flexibility in how data structures are used and evolved over time.

Keywords: Caching, Data access, Game programming, Memory management, Performance
