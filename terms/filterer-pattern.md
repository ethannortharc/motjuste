---
id: mj-mghwhp7c
slug: filterer-pattern
name:
  zh: 过滤器模式（Filterer）
  en: Filterer pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 让容器对象返回自身过滤后版本的设计模式
  en: Lets a container object return a narrowed version of itself built from a criterion, so callers can select items flexibly.
checklist:
  - id: p1
    zh: 类似容器的对象提供返回自身过滤版本的方法
    en: A container-like object exposes a method that returns a filtered version of itself
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 过滤逻辑与核心业务逻辑分离
    en: Filtering logic is separated from core business logic
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可以连续过滤，一步步缩小范围
    en: Filters can be chained, each narrowing the result further
    src: ai-draft-claude-opus-5-6
  - id: p4
    zh: 每个过滤器可独立测试
    en: Each filter can be tested independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: specification-pattern
    boundary:
      zh: 规格模式把业务规则封装成可判断对象是否满足的条件，本身不返回过滤后的容器
      en: Specification pattern encapsulates a rule that checks whether an object satisfies it, without returning a filtered container
    src: ai-draft-claude-sonnet-5-5
  - term: intercepting-filter-pattern
    boundary:
      zh: 拦截过滤器模式在请求到达处理器前后做预处理和后处理，针对 Web 请求而非数据集合
      en: Intercepting Filter pre- and post-processes web requests around a handler, not data collections
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Filters
    lang: en
    src: java-design-patterns
  - text: 对象自己过滤自己
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可组合的过滤条件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集合过滤模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 链式筛选模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: filter a collection with composable filters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: container returns filtered copy
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Filterer
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Filterer pattern: let container-like objects return filtered versions of themselves, with filtering logic kept separate from business logic and filters composable and independently testable.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用过滤器模式（Filterer）：让容器类对象返回自身过滤后的版本，过滤逻辑与业务逻辑分离，过滤器可自由组合并能独立测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - chain-of-responsibility-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:filterer
---

The Filterer design pattern is essential for creating dynamic and scalable filtering solutions. A container object offers a filter operation that takes a criterion and returns a narrowed version of the same container.

### In plain words

Filterer pattern is a design pattern that helps container-like objects return filtered versions of themselves.

### When to use

- Use the Filterer pattern when dynamic and flexible filtering of a collection of objects is needed.
- This pattern is ideal for applications where filtering logic frequently changes or requires combination in various ways.
- Ideal for scenarios requiring separation of filtering logic from the core business logic.

### Trade-offs

- Increases flexibility by allowing different filters to be added or reorganized without affecting other parts of the system.
- Enhances testability, as filters can be tested independently.
- Callers get back the same kind of container, so they can go on using it or filter it again.
- Potential performance overhead, as each call may build a new container.
- Complexity can increase with the number of filters, potentially affecting maintainability.

Keywords: Data processing, Data transformation, Decoupling, Functional decomposition, Object composition, Performance, Runtime
