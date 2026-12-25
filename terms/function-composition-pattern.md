---
id: mj-zc2bmjmy
slug: function-composition-pattern
name:
  zh: 函数组合
  en: Function Composition
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把多个小函数按顺序串成一个新函数
  en: Combine multiple small functions into a single operation that executes them in a sequence, producing a new function as the result.
checklist:
  - id: p1
    zh: 由多个单一职责的小函数构成
    en: Built from several small, single-purpose functions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 函数按顺序执行，前一个输出作为后一个输入
    en: Functions run in sequence, each output feeding the next
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 结果是一个可复用的新函数
    en: The result is a new function that can be reused
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个小函数都可单独测试
    en: Each piece can be tested on its own
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-responsibility-pattern
    boundary:
      zh: 责任链是把请求依次传给处理者，各自决定是否处理或终止，而非组合出新函数
      en: Chain of Responsibility pattern passes a request along handlers that each may handle or stop it, rather than building a new function.
    src: ai-draft-claude-sonnet-5-5
  - term: combinator-pattern
    boundary:
      zh: 组合子模式是用组合子把简单函数拼成复杂规则，侧重规则的组合而非单纯顺序串联
      en: Combinator joins simple functions with combinators into richer rules, focusing on rule combination rather than plain sequencing.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Function Composition pattern
    lang: en
    src: java-design-patterns
  - text: Function Chaining
    lang: en
    src: java-design-patterns
  - text: Higher-Order Function Wrapping
    lang: en
    src: java-design-patterns
  - text: 函数串联
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 函数链式组合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小函数拼成大函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 管道式函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chaining functions together
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: combine small functions into one
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Function Composition pattern: combine small single-purpose functions so each output feeds the next, returning a new reusable function. Keep each piece independently testable.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用函数组合（Function Composition）模式：把多个单一职责的小函数按顺序串联，前一个输出作为后一个输入，返回一个可复用的新函数，并保证每个小函数可单独测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - chain-of-responsibility-pattern
    - composite-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:function-composition
---

Combine multiple small functions into a single operation that executes them in a sequence, producing a new function as the result.

### In plain words

The Function Composition pattern allows building complex functions by combining simpler ones, making it easier to manage, test, and reuse individual pieces of functionality.

### When to use

- When you want to build complex transformations by chaining smaller, reusable functions.
- When the logic is best expressed through a series of operations that naturally feed one into another.
- When you want to reduce code duplication and improve readability by isolating each operation in its own function.

### Trade-offs

- Encourages highly modular and reusable code.
- Simplifies complex logic by breaking it down into smaller, testable units.
- Makes the code more expressive and easier to maintain.
- Excessive chaining can reduce readability if taken too far.
- May introduce performance overhead due to multiple function calls.
- Errors can be harder to trace in a deeply composed function pipeline.

Keywords: Code simplification, Composition, Functional decomposition, Reusability
