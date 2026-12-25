---
id: mj-c1dr8fev
slug: iterator-pattern
name:
  zh: 迭代器模式
  en: Iterator
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 逐个访问集合里的元素，不用知道集合内部怎么存放
  en: Gives access to the elements of a collection one after another, while the way they are stored stays hidden.
checklist:
  - id: p1
    zh: 按顺序逐个访问聚合对象的元素
    en: Elements of an aggregate are accessed one by one in sequence
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不暴露聚合对象的内部表示
    en: The aggregate's internal representation is not exposed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 遍历逻辑放在独立的迭代器对象中，而不是集合里
    en: Traversal logic lives in a separate iterator object, not in the collection
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 为不同结构提供统一的遍历接口
    en: Offers a uniform interface for traversing different structures
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 同一集合上可同时进行多个相互独立的遍历
    en: Multiple traversals can run independently on the same aggregate
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: visitor-pattern
    boundary:
      zh: 访问者模式是对结构中各元素施加新操作，而非负责遍历顺序访问
      en: Visitor pattern adds new operations to the elements of a structure; it is not about sequential access
    src: ai-draft-claude-sonnet-5-5
  - term: composite-pattern
    boundary:
      zh: 组合模式把对象组成部分-整体的树，常需配合迭代器才能遍历
      en: Composite pattern builds part-whole trees of objects and often needs an iterator to traverse them
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Iterator pattern
    lang: en
    src: java-design-patterns
  - text: Cursor
    lang: en
    src: java-design-patterns
  - text: 遍历集合的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: for each背后的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 游标模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐个取元素的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: collection traversal pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: next and hasNext pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Iterator Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 遍历器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐个取元素的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集合遍历模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: cursor over a collection
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Iterator pattern: give the collection a separate iterator object with a uniform interface (e.g. next/hasNext) so clients traverse elements sequentially without seeing the internal structure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用迭代器模式（Iterator）：为集合提供独立的迭代器对象和统一接口（如 next/hasNext），让调用方在不接触内部结构的情况下按顺序遍历元素。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Iterator pattern: give the collection a separate iterator with a uniform interface (e.g. hasNext/next) so clients traverse elements without seeing internal structure, and support multiple concurrent traversals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 GoF 迭代器模式（Iterator Pattern）：为集合提供独立的迭代器和统一接口（如 hasNext/next），让客户端无需了解内部结构即可遍历，并支持多个并行遍历。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - factory-method-pattern
    - visitor-pattern
    - gof-design-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-opus-5-6
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:iterator
merged_from:
  - mj-4rdh1v48
---

The Iterator Design Pattern provides a way to access elements of an aggregate object sequentially without exposing its underlying representation. This behavioral pattern is crucial for efficient collection traversal.

### In plain words

The Iterator Design Pattern provides a method to sequentially access elements of a collection without exposing its underlying structure. This pattern is widely used for efficient data access.

### When to use

- To access an aggregate object's contents without exposing its internal representation.
- To support multiple traversals of aggregate objects.
- To provide a uniform interface for traversing different aggregate structures.

### Trade-offs

- Reduces the coupling between data structures and algorithms used for iteration.
- Provides a uniform interface for iterating over various types of data structures, enhancing code reusability and flexibility.
- Overhead of using an iterator object may slightly reduce performance compared to direct traversal methods.
- Complex aggregate structures may require complex iterators that can be difficult to manage or extend.

Keywords: Data access, Data transformation, Decoupling, Gang of Four, Object composition, Polymorphism

### More key points

- Traversal logic lives in a separate iterator object, not in the collection
- Iterator exposes a uniform interface such as next and hasNext
- Client never accesses the collection's internal structure
- Multiple independent traversals can run on the same collection
