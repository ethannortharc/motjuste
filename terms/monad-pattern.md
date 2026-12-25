---
id: mj-y9c5pg7q
slug: monad-pattern
name:
  zh: 单子（函数式编程）
  en: Monad (functional programming)
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把计算包起来、可链式串联并统一处理副作用的结构
  en: A structure that wraps values with a context, such as possible failure, and lets operations be chained while handling that context.
checklist:
  - id: p1
    zh: 值或计算被包装在一个容器类型中
    en: Values or computations are wrapped in a container type
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有操作把普通值放进容器
    en: A wrapping operation lifts a plain value into the container
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通过 bind/flatMap 串联返回包装值的函数
    en: A bind/flatMap operation chains functions that return wrapped values
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 错误、状态、异步等上下文在容器内处理，而非靠异常
    en: Context such as errors, state, or async is handled inside the container, not by exceptions
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: railway-oriented-programming
    boundary:
      zh: 面向铁路编程是用成功/失败两条轨道串联函数的错误处理风格，是单子的具体应用
      en: Railway Oriented Programming is an error-handling style chaining functions on success/failure tracks, a specific application of monads.
    src: ai-draft-claude-sonnet-5-5
  - term: pipeline-pattern
    boundary:
      zh: 管道模式只是把数据依次传过各处理阶段，不要求包装类型和 bind 规则
      en: Pipeline pattern just passes data through sequential stages, without requiring a wrapper type or bind rules.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Monad pattern
    lang: en
    src: java-design-patterns
  - text: Computation Wrapper
    lang: en
    src: java-design-patterns
  - text: Monadic Interface
    lang: en
    src: java-design-patterns
  - text: 单子模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: flatMap 链式包装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把值包起来再链式调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 函数式的包装容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: flatMap chaining wrapper
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Monad
    lang: en
    src: java-design-patterns
  - text: Monad
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement the Monad pattern: wrap values in a container type with a unit operation and a bind/flatMap operation so steps can be chained while errors, state, or async context are handled inside the container.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现 Monad（单子）模式：用容器类型包装值，提供包装操作和 bind/flatMap 操作以便链式串联，并在容器内处理错误、状态或异步上下文。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - command-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:monad
---

The Monad design pattern provides a mechanism for encapsulating computations or side effects, enabling the chaining of operations while managing context and data flow in a side-effect-free manner.

### In plain words

A monad wraps a value together with its context and defines how to pass it to the next operation. If a step fails, for example, the steps after it are skipped and the failure is carried to the end.

### When to use

- Consistent and unified error handling is required without relying on exceptions, particularly in functional programming paradigms.
- Asynchronous computations need clear and maintainable chaining.
- State needs to be managed and encapsulated within functional flows.
- Dependencies and lazy evaluations are to be handled cleanly and efficiently.

### Trade-offs

- Increases code readability and reduces boilerplate.
- Encourages a declarative programming style.
- Promotes immutability and thread safety.
- Simplifies complex error handling and state management.
- Can be challenging for developers new to functional programming.
- May introduce performance overhead due to additional abstraction layers.
- Debugging can be difficult due to less transparent operational flow.

Keywords: Abstraction, Accumulation, Decoupling, Encapsulation, Functional decomposition, Generic, Idiom, Instantiation, Interface, Layered architecture, Object composition
