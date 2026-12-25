---
id: mj-9q937w3q
slug: specification-pattern
name:
  zh: 规格模式（Specification）
  en: Specification pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把业务规则封装成可组合复用的判断条件对象
  en: Encapsulate business rules and criteria that an object must satisfy to enable checking these rules in various parts of the application.
checklist:
  - id: p1
    zh: 每条业务规则封装为独立的规格对象
    en: Each business rule is encapsulated in its own specification object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 规格对象用于判断某对象是否满足规则
    en: A specification checks whether an object satisfies the rule
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 规格可动态组合（如与、或、非）
    en: Specifications can be combined (e.g. and, or, not) dynamically
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 同一规则在应用多处复用
    en: The same rule is reused across different parts of the application
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式封装可互换的算法，而规格模式封装用于判定的规则条件
      en: Strategy pattern encapsulates interchangeable algorithms, whereas Specification pattern encapsulates rule criteria used for checking objects
    src: ai-draft-claude-sonnet-5-5
  - term: composite-pattern
    boundary:
      zh: 组合模式表示树形的部分-整体结构，规格模式只是常借它来组合条件
      en: Composite pattern represents part-whole tree structures; Specification pattern only often uses such composition to combine criteria
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Filter
    lang: en
    src: java-design-patterns
  - text: Criteria
    lang: en
    src: java-design-patterns
  - text: 可组合的过滤条件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务规则对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 条件对象组合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 筛选规则封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: composable filter criteria
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: business rules as objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: combinable validation rules
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Specification
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Specification pattern: encapsulate each business rule as a reusable object that checks whether an item satisfies it, and allow specifications to be combined with and/or/not.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用规格模式（Specification）：把每条业务规则封装为可复用的对象，用来判断某项是否满足规则，并支持用与/或/非组合多个规格。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - decorator-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:specification
---

Encapsulate business rules and criteria that an object must satisfy to enable checking these rules in various parts of the application.

### In plain words

The Specification design pattern enables the efficient encapsulation and reuse of business rules, offering a flexible and dynamic way to combine criteria for robust software development

### When to use

- You need to filter objects based on different criteria.
- The filtering criteria can change dynamically.
- Ideal for use cases involving complex business rules that must be reused across different parts of an application.

### Trade-offs

- Enhances the flexibility and reusability of business rules.
- Promotes single responsibility principle by separating business rules from the entities.
- Facilitates unit testing of business rules.
- Can lead to a proliferation of small classes, increasing complexity.
- Might introduce performance overhead due to the dynamic checking of specifications.

Keywords: Business, Domain, Encapsulation, Enterprise patterns, Extensibility
