---
id: mj-hab1vry7
slug: combinator-pattern
name:
  zh: 组合子模式（Combinator）
  en: Combinator
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把小函数组合成更大的函数，一步步拼出复杂的行为
  en: Builds complex behaviour by combining small functions with operators that take functions and return new ones.
checklist:
  - id: p1
    zh: 由小而简单、可复用的函数构成
    en: Built from small, simple, reusable functions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用高阶函数把它们组合起来
    en: Uses higher-order functions to combine them
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 组合后得到一个更复杂的单一操作
    en: Combining yields a single, more complex operation
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 依赖语言对一等函数的支持
    en: Relies on first-class function support in the language
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: function-composition-pattern
    boundary:
      zh: 函数组合专指把函数按顺序串起来执行，组合子范围更广，也包括 and/or 等组合方式
      en: Function Composition specifically chains functions to run in sequence, while combinators are broader and include ways like and/or
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器是给对象动态添加职责，而不是组合函数
      en: Decorator pattern dynamically adds responsibilities to objects rather than combining functions
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Combinator pattern
    lang: en
    src: java-design-patterns
  - text: Function Composition
    lang: en
    src: java-design-patterns
  - text: Functional Combinator
    lang: en
    src: java-design-patterns
  - text: 函数组合器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 组合小函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拼装函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 函数拼接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: combine small functions into one
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: higher-order function combining
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Combinator pattern: build complex behavior by combining small, reusable functions with higher-order functions into a single operation. Keep each function simple and independently reusable.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用组合子模式（Combinator）：用高阶函数把小而可复用的函数组合成一个更复杂的操作，每个函数保持简单并可独立复用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - chain-of-responsibility-pattern
    - decorator-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:combinator
---

The Combinator pattern, a widely used technique of functional programming, combines functions to build complex behaviors. This pattern allows developers to combine multiple smaller functions or operations into a single, more complex operation, promoting flexible and reusable code. Built on higher-order functions, it encourages reuse and helps to keep programs modular.

### In plain words

The combinator design pattern combines simple, reusable functions to create more complex and flexible operations.

### When to use

- The solution to a problem can be constructed from simple, reusable components.
- There is a need for high modularity and reusability of functions.
- The programming environment supports first-class functions and higher-order functions.

### Trade-offs

- Enhances developer productivity by using domain-specific terms.
- Enhances modularity and reusability by breaking down complex tasks into simpler, composable functions.
- Promotes readability and maintainability by using a declarative style of programming.
- Facilitates lazy evaluation and potentially more efficient execution through function composition.
- Can lead to a steep learning curve for those unfamiliar with functional programming principles.
- May result in performance overhead due to the creation of intermediate functions.
- Debugging can be challenging due to the abstract nature of function compositions.

Keywords: Abstraction, Code simplification, Functional decomposition, Idiom, Reactive
