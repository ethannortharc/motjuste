---
id: mj-nxz7rs1y
slug: flyweight-pattern
name:
  zh: 享元模式
  en: Flyweight pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 让大量相似对象共享相同数据以节省内存的模式
  en: Saves memory by letting a large number of similar objects share the data they have in common.
checklist:
  - id: p1
    zh: 共享的内部状态只在享元对象中存一份
    en: Shared intrinsic state is stored once in flyweight objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 外部状态放在对象之外，由客户端传入
    en: Extrinsic state is kept outside and passed in by the client
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 享元被复用，通常通过工厂或缓存获取
    en: Flyweights are reused, often via a factory or cache
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 实际对象数量远少于逻辑上的数量
    en: Far fewer objects exist than the logical count
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: proxy-pattern
    boundary:
      zh: 代理模式是单个对象的替身来控制访问，不是为节省内存而共享大量实例
      en: Proxy pattern stands in for one object to control access; it does not share many instances to save memory.
    src: ai-draft-claude-sonnet-5-5
  - term: composite-pattern
    boundary:
      zh: 组合模式构建树形层级，常与享元搭配，但本身不负责共享实例
      en: Composite pattern builds tree hierarchies and is often paired with Flyweight pattern, but does not itself share instances.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 对象共享模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 共享相似对象省内存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象池式共享
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 轻量级对象模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: share objects to save memory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: object sharing pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: reduce object count
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Flyweight Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 轻量级对象共享
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象共享池模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 共享重复对象省内存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 蝇量模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object sharing to save memory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: shared immutable objects pool
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Flyweight
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Flyweight pattern: share intrinsic state among many similar objects via a factory or cache, and pass extrinsic state in from the client to cut memory use.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用享元模式（Flyweight）：通过工厂或缓存让大量相似对象共享内部状态，外部状态由客户端传入，以减少内存占用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Flyweight pattern: separate shared intrinsic state from extrinsic state passed in by clients, and serve shared instances from a factory or pool to reduce memory.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 享元模式（Flyweight Pattern）：把可共享的内部状态与由客户端传入的外部状态分离，并通过工厂或对象池复用共享实例以降低内存。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - state-pattern
    - gof-design-patterns
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:flyweight
merged_from:
  - mj-jbw4s4vk
---

The Flyweight design pattern is crucial for optimizing memory usage and enhancing application performance. By minimizing the number of objects created, it significantly reduces the memory footprint. The primary goal of the Flyweight pattern is to share as much data as possible among similar objects, thereby improving efficiency and performance.

### In plain words

It is used to minimize memory usage or computational expenses by sharing as much as possible with similar objects.

### When to use

When all of these hold:

- The application uses a large number of objects.
- When storage costs are high due to the quantity of objects, Flyweight helps by sharing intrinsic data and managing extrinsic state separately.
- Most of the object state can be made extrinsic.
- Many groups of objects may be replaced by relatively few shared objects once the extrinsic state is removed.
- The application doesn't depend on object identity. Since flyweight objects may be shared, identity tests will return true for conceptually distinct objects.

### Trade-offs

- Reduces the number of instances of an object, conserving memory.
- Centralizes state management, reducing the risk of inconsistent state.
- Increases complexity by adding the management layer for shared objects.
- Potential overhead in accessing shared objects if not well implemented.

Keywords: Gang of Four, Memory management, Object composition, Optimization, Performance

---

*From [Semantic Anchors](https://github.com/LLM-Coding/Semantic-Anchors) (Apache-2.0)*

Keywords: GoF, design pattern, structural, flyweight, memory optimization, sharing

### More key points

- Shared intrinsic state is stored in flyweight objects
- Context-specific extrinsic state is passed in by the client, not stored
- A factory or pool returns existing flyweights instead of creating duplicates
- Many objects share few instances, lowering memory use
