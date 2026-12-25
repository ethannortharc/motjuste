---
id: mj-135x2s7m
slug: currying-pattern
name:
  zh: 柯里化
  en: Currying
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把多参数函数拆成一连串单参数函数
  en: Transforms a function that takes several arguments into a chain of functions that each take just one.
checklist:
  - id: p1
    zh: 多参数函数被转成嵌套的单参数函数
    en: A multi-argument function is turned into nested single-argument functions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每次调用接收一个参数并返回函数，直到参数齐全
    en: Each call takes one argument and returns a function until all are supplied
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 提前给出部分参数可得到专用函数
    en: Supplying some arguments early yields a specialized function
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: function-composition-pattern
    boundary:
      zh: 函数组合是把多个函数串起来依次执行，而非拆分参数
      en: Function Composition chains several functions in sequence rather than splitting one function's arguments.
    src: ai-draft-claude-sonnet-5-5
  - term: parameter-object-pattern
    boundary:
      zh: 参数对象把多个参数打包成一个对象，方向与柯里化相反
      en: Parameter Object bundles many parameters into one object, the opposite direction of currying.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Currying pattern
    lang: en
    src: java-design-patterns
  - text: Partial Function Application
    lang: en
    src: java-design-patterns
  - text: 函数拆成单参数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一次传一个参数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 部分应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 科里化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: function returning function per argument
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one argument at a time
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply currying: rewrite the multi-argument function as a chain of single-argument functions, each returning the next, so partial application yields specialized functions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用柯里化（Currying）：把多参数函数改写成一连串单参数函数，每个返回下一个函数，从而可以通过提前传入部分参数得到专用函数。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - factory-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:currying
---

Currying decomposes a function that takes multiple arguments into a sequence of functions that each take a single argument. This technique is integral in functional programming, enabling the creation of higher-order functions through partial application of its arguments. Using currying can lead to more modular, reusable, and maintainable code.

### In plain words

Decompose a function that takes multiple arguments into a chain of functions that each take a single argument.

### When to use

- When functions need to be called with some arguments preset.
- In functional programming languages or paradigms to simplify functions that take multiple arguments.
- To improve code reusability and composability by breaking down functions into simpler, unary functions, which makes the code more modular.

### Trade-offs

- Increases function reusability by allowing the creation of specialized functions from more generic ones.
- Enhances code readability and maintainability by breaking complex functions into simpler, single-argument functions.
- Facilitates function composition, leading to more declarative and concise code.
- Can lead to performance overhead due to the creation of additional closures.
- May make debugging more challenging, as it introduces additional layers of function calls.
- Can be less intuitive for developers unfamiliar with functional programming concepts.
- Curried functions with several parameters have a cumbersome type signature in some languages.

Keywords: Code simplification, Functional decomposition, Generic, Immutable
