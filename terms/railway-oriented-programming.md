---
id: mj-vmf81670
slug: railway-oriented-programming
name:
  zh: 面向铁路编程（Railway Oriented Programming）
  en: Railway Oriented Programming
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 用成功和失败两条轨道串联函数来处理错误的写法
  en: A functional style that composes fallible steps into a two-track pipeline, where failures are returned as values and bypass later steps.
checklist:
  - id: p1
    zh: 是一种组合风格而非库：代码形状是两条轨道、每步一个道岔，加上把它们连起来的组合运算符
    en: 'A Composition Style, Not a Library: ROP names the shape of the code: two tracks, a switch at every step, and a composition operator that keeps them connected.'
  - id: p2
    zh: 两条轨道和一个道岔：一条轨道承载成功，一条承载失败
    en: 'Two Tracks and a Switch: One track carries success, one carries failure.'
  - id: p3
    zh: 错误是值而非控制流：失败成为返回类型的一部分，而不是函数隐形的第二个出口
    en: 'Errors Are Values, Not Control Flow: Failures become part of the return type instead of an invisible second exit from the function.'
  - id: p4
    zh: 组合子就是词汇：bind（也叫 flatMap、andThen）把道岔函数提升为双轨函数
    en: 'The Combinators Are the Vocabulary: bind (also flatMap, andThen) lifts a switch function into a two-track function.'
  - id: p5
    zh: 跨语言对应物：F# Result；Rust 的 Result 加 ? 短路；Scala 的 Either 和 Try，Java 的 Vavr，TypeScript 的 fp-ts 和 neverthrow，Kotlin 的 Arrow 等
    en: 'Equivalents in other languages: Result in F#; Result in Rust, with ? as the short circuit; Either and Try in Scala, Vavr in Java, fp-ts and neverthrow in TypeScript, Arrow in Kotlin'
  - id: p6
    zh: 短路与累积：流水线各步骤短路，第一个失败即为结果，适用于第二步依赖第一步的情况
    en: 'Short-Circuit Versus Accumulate: Pipeline steps short-circuit — the first failure wins, which is right when step two depends on step one.'
  - id: p7
    zh: 领域错误要建模而非字符串化：失败轨道携带设计过的类型，通常是该操作可能出现的失败的可辨识联合，而不是字符串
    en: 'Domain Errors Are Modelled, Not Stringified: The failure track carries a designed type — typically a discriminated union of the failures this operation can actually have — not a string.'
  - id: p8
    zh: 用在边界而非处处使用：适用于失败可预期且属于契约的地方，如解析、校验、用例编排
    en: 'Boundaries, Not Everywhere: The style belongs where failure is expected and part of the contract — parsing, validation, use-case orchestration.'
confusables:
  - term: defensive-programming
    boundary:
      zh: 防御式编程在边界校验并用断言捕捉缺陷，不是把失败作为值串联传递
      en: Defensive Programming validates at boundaries and asserts internally; it does not chain failures as values along a pipeline.
    src: ai-draft-claude-sonnet-5-5
  - term: design-by-contract
    boundary:
      zh: 契约式设计用前置、后置条件和不变量约束例程，而非双轨组合
      en: Design by Contract specifies pre/postconditions and invariants per routine rather than composing two-track pipelines.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: ROP
    lang: en
    src: semantic-anchors
  - text: two-track programming
    lang: en
    src: semantic-anchors
  - text: the railway metaphor
    lang: en
    src: semantic-anchors
  - text: Result-based error handling
    lang: en
    src: semantic-anchors
  - text: errors as values
    lang: en
    src: semantic-anchors
  - text: 双轨编程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 铁路式错误处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 成功失败两条轨道
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Result 串联函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: errors as values pipeline
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Railway Oriented Programming: chain steps as functions returning a Result/Either, with a success track and a failure track. Failures are typed values that short-circuit later steps, composed via bind/flatMap rather than exceptions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用面向铁路编程（Railway Oriented Programming）：各步骤返回 Result/Either，分成功和失败两条轨道，用 bind/flatMap 串联；失败是带类型的值，会跳过后续步骤，而不是抛异常。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - design-by-contract
    - domain-driven-design
    - postels-law
    - code-smells
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:railway-oriented-programming
---

### Core concepts

- **A Composition Style, Not a Library:** ROP names the shape of the code: two tracks, a switch at every step, and a composition operator that keeps them connected. It is not a package you install. Naming ROP in a Java or TypeScript codebase asks for that shape, implemented with whatever Either-style type is already there.
- **Two Tracks and a Switch:** One track carries success, one carries failure. Each step is a railway switch: it either keeps the value on the happy path or diverts it to the error track. Once on the failure track, later steps are bypassed — short-circuiting — so the pipeline reads top to bottom with no nested conditionals counting failure cases.
- **Errors Are Values, Not Control Flow:** Failures become part of the return type instead of an invisible second exit from the function. A signature that returns Result tells the caller that failure is expected and has to be handled; a signature that throws tells the caller nothing.
- **The Combinators Are the Vocabulary:** bind (also flatMap, andThen) lifts a switch function into a two-track function. map lifts an ordinary one-track function onto the success track. mapError transforms the failure track. Naming these is usually the fastest way to get a pipeline instead of a cascade of early returns.
- **Cross-Language Equivalents:** F# Result; Rust Result with ? for the short-circuit; Scala Either and Try, Vavr's Either and Try in Java, fp-ts and neverthrow in TypeScript, Arrow in Kotlin, Go's explicit (value, err) pair as the non-monadic cousin. The metaphor is F#-born, so the translation has to be named explicitly in other languages.
- **Short-Circuit Versus Accumulate:** Pipeline steps short-circuit — the first failure wins, which is right when step two depends on step one. Validation usually wants the opposite: collect every error and report them together. That is an applicative, not a monadic bind, and conflating the two produces forms that report one field at a time.
- **Domain Errors Are Modelled, Not Stringified:** The failure track carries a designed type — typically a discriminated union of the failures this operation can actually have — not a string. This is where ROP meets Domain-Driven Design: the error cases are part of the domain model.
- **Boundaries, Not Everywhere:** The style belongs where failure is expected and part of the contract — parsing, validation, use-case orchestration. Inside a pure calculation that cannot fail, a Result adds ceremony and nothing else.

### Where it comes from

Scott Wlaschin introduced the metaphor in an article on his site _F# for Fun and Profit_ (2013) and in a talk at NDC (2014), and took it further in the book _Domain Modeling Made Functional_ (2018).

### When to use

- Use-case orchestration where several fallible steps compose in sequence: validate, check uniqueness, persist, notify
- Parsing and validation at a boundary, where the caller must be told what was wrong
- Replacing a chain of try/catch blocks whose only purpose is to translate one exception into another
- Making expected failure visible in signatures, so a reviewer or a model can see which calls need handling
- Naming the style across languages when the team's type is Either, Try or a hand-rolled Result, and you want the two-track shape rather than that library's idioms
- Alongside Design by Contract: contracts push failure to pre-conditions, ROP carries it in the return type — the choice between them is worth making deliberately

### Common misreadings

- ✗ "Railway Oriented Programming is an F# library" — it is a composition style; Result is a type, and the style predates and outlives any one package
- ✗ "Use Result for every error" — Wlaschin wrote a whole post against exactly that; infrastructure failures and programmer bugs are not domain errors
- ✗ "ROP replaces exceptions" — it replaces exceptions for *expected* failures only; panics and unrecoverable faults stay outside the two tracks
- ✗ "The failure track is for error messages" — it carries a modelled type; a string failure track throws away the information the caller needs to branch on
- ✗ "Bind and applicative are interchangeable" — bind short-circuits, applicative accumulates; validation usually needs the second

### Criticism and later changes

- *Wlaschin wrote the counterweight himself, and it is the sharpest criticism available.* Five years after the talk, Wlaschin finds the technique often used without thought. A result type is for failures you expect, not for unexpected situations, where the stack trace of an exception is wanted. It should not rebuild try/catch, and inside a module, where nobody outside sees the control flow, it is not needed for its own sake. "Against Railway-Oriented Programming" (20 December 2019).
- *Two objections recur in forum threads.* Containers get nested once a second monad is in play, and the code grows wordy in languages without do-notation or ?.
- *Wlaschin's own caveats are now part of the canon.* The 2014 talk and the 2019 "Against ROP" post are both current on _F# for Fun and Profit_, which means the term's definitive source carries its own limits. Citing ROP without those limits quotes half of it.

Keywords: ROP, railway oriented programming, two-track, success track, failure track, Result, Either, errors as values, bind, flatMap, map, mapError, short-circuiting, F#, Rust, Wlaschin
