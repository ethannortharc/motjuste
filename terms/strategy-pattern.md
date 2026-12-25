---
id: mj-m0yqav80
slug: strategy-pattern
name:
  zh: 策略模式（Strategy）
  en: Strategy pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 把一组可以互换的算法各自封装起来，运行时选用或更换其中一个
  en: Defines a family of interchangeable algorithms, each encapsulated separately, so the one used can be chosen or swapped at runtime.
checklist:
  - id: p1
    zh: 算法族中的每个算法被单独封装
    en: Each algorithm in the family is encapsulated separately
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 这些算法在统一接口下可以互相替换
    en: The algorithms are interchangeable behind a common interface
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 算法可在运行时选择或切换
    en: The algorithm can be chosen or switched at runtime
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 算法的变化独立于使用它的客户端，取代条件分支语句
    en: The algorithm varies independently of the clients that use it, replacing conditional statements
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: state-pattern
    boundary:
      zh: 状态模式的行为随对象内部状态自动变化，策略模式由客户端主动选择算法
      en: State pattern changes behavior automatically as the object's internal state changes; with Strategy pattern the client picks the algorithm.
    src: ai-draft-claude-sonnet-5-5
  - term: template-method-pattern
    boundary:
      zh: 模板方法通过继承固定骨架、子类改步骤，策略则通过组合替换整个算法
      en: Template Method fixes a skeleton and varies steps via inheritance; Strategy pattern swaps the whole algorithm via composition.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Policy
    lang: en
    src: java-design-patterns
  - text: 算法可替换
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 运行时切换算法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用类代替if else
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 策略类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: swappable algorithms
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: policy pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Strategy Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 可替换算法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 算法封装成类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 换算法不改调用方
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: interchangeable algorithm classes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pluggable behavior
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 策略模式（GoF Strategy）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Strategy
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Strategy pattern: encapsulate each algorithm in its own class behind a common interface so they are interchangeable, and let the client select or swap one at runtime instead of using conditionals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用策略模式（Strategy）：把每个算法封装在各自的类中并实现统一接口，使其可互换，由客户端在运行时选择或切换，而不是写条件分支。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Strategy pattern: define a strategy interface, implement each algorithm variant as its own class, and have the context hold and delegate to a swappable strategy.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用策略模式（GoF Strategy）：定义策略接口，每种算法变体实现为独立类，由上下文持有并委托给可替换的策略。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - state-pattern
    - gof-design-patterns
    - template-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:strategy
merged_from:
  - mj-08s2hzwk
---

The Strategy pattern puts each of several interchangeable algorithms into an object of its own. The code that uses them can go from one to another without being changed itself.

### In plain words

Strategy pattern allows choosing the best-suited algorithm at runtime.

### When to use

- You need to use different variants of an algorithm within an object and want to switch algorithms at runtime.
- There are multiple related classes that differ only in their behavior.
- An algorithm uses data that clients shouldn't know about.
- A class defines many behaviors and these appear as multiple conditional statements in its operations.

### Trade-offs

- Families of related algorithms are reused.
- An alternative to subclassing for extending behavior.
- Avoids conditional statements for selecting desired behavior.
- Allows clients to choose algorithm implementation.
- Clients must be aware of different Strategies.
- Increase in the number of objects.

Keywords: Decoupling, Extensibility, Gang of Four, Interface, Polymorphism

### More key points

- A common strategy interface declares the algorithm
- Each algorithm variant is a separate concrete class
- A context holds a reference to a strategy
- The strategy can be swapped without changing the context
- Algorithm-specific data stays inside the strategy
