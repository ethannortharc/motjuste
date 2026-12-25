---
id: mj-75zy3sj6
slug: effective-go
name:
  en: Effective Go
type: methodology
domains:
  - engineering/workflow
definition:
  zh: Go语言官方的地道写法与惯用法指南
  en: The official guide to writing clear, idiomatic code in the Go language, covering its conventions and typical idioms.
checklist:
  - id: p1
    zh: 格式化（gofmt）：代码自动格式化，用工具消除风格争论
    en: 'Formatting (gofmt): Code is auto-formatted; style debates are eliminated by tooling'
  - id: p2
    zh: 包名：简短、小写、无下划线；包名是限定标识符的一部分
    en: 'Package names: Short, lowercase, no underscores; package name is part of the qualified identifier'
  - id: p3
    zh: 命名返回值：返回值可命名并起到文档作用
    en: 'Named return values: Return values can be named and used as documentation'
  - id: p4
    zh: Defer：延迟调用在外层函数返回时按后进先出执行，用于清理（关闭、解锁）
    en: 'Defer: Deferred function calls run in LIFO order when the surrounding function returns; used for cleanup (close, unlock)'
  - id: p5
    zh: Goroutine：轻量的并发执行函数；“不要通过共享内存来通信，而要通过通信来共享内存”
    en: 'Goroutines: Lightweight concurrently executing functions; "Don''t communicate by sharing memory; share memory by communicating"'
  - id: p6
    zh: Channel：goroutine 间通信的带类型管道；一等同步原语
    en: 'Channels: Typed conduits for goroutine communication; first-class synchronization primitive'
  - id: p7
    zh: 接口：隐式实现，类型只要实现方法即满足接口，支持鸭子类型
    en: 'Interfaces: Implicit satisfaction — a type implements an interface simply by implementing its methods; enables duck typing'
  - id: p8
    zh: 错误处理：错误是值；惯用写法是在每个调用处判断 if err != nil；没有异常
    en: 'Error handling: Errors are values; idiomatic pattern is if err != nil at each call site; no exceptions'
confusables:
  - term: effective-java
    boundary:
      zh: Effective Java 是Java语言的最佳实践条目集，而非Go
      en: Effective Java is a catalog of best practices for Java, not Go
    src: ai-draft-claude-sonnet-5-5
  - term: effective-python
    boundary:
      zh: Effective Python 是Python语言的最佳实践条目集，而非Go
      en: Effective Python is a catalog of best practices for Python, not Go
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Go语言惯用法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Go官方写法指南
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 地道Go代码风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Go最佳实践
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: idiomatic Go guide
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Go best practices
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow Effective Go: gofmt formatting, short lowercase package names, defer for cleanup, goroutines and channels for concurrency, implicit interfaces, and errors as values checked with if err != nil.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 Effective Go：使用 gofmt 格式化，包名简短小写，用 defer 做清理，用 goroutine 和 channel 做并发，隐式接口，错误当作值并用 if err != nil 处理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - effective-java
    - conventional-commits
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:effective-go
---

### Core concepts

- **Formatting (gofmt):** Code is auto-formatted; style debates are eliminated by tooling
- **Package names:** Short, lowercase, no underscores; package name is part of the qualified identifier
- **Named return values:** Return values can be named and used as documentation
- **Defer:** Deferred function calls run in LIFO order when the surrounding function returns; used for cleanup (close, unlock)
- **Goroutines:** Lightweight concurrently executing functions; "Don't communicate by sharing memory; share memory by communicating"
- **Channels:** Typed conduits for goroutine communication; first-class synchronization primitive
- **Interfaces:** Implicit satisfaction — a type implements an interface simply by implementing its methods; enables duck typing
- **Error handling:** Errors are values; idiomatic pattern is if err != nil at each call site; no exceptions
- **Blank identifier (_):** Discard unwanted values from multi-value returns without compiler error
- **Embedding:** Composition over inheritance; types can embed other types to gain their methods
- **Key Proponent:** The Go Authors (https://go.dev/doc/effective_go)

### When to use

- Onboarding new Go developers to idiomatic Go style
- Code review discussions about Go conventions
- Establishing team-wide Go coding standards
- Explaining Go idioms that differ from other languages (e.g. error handling, interfaces)
- Prompting an LLM to produce idiomatic, production-quality Go code

### Criticism and later changes

- Dated by its own admission — the document opens by saying that it was written for the 2009 release and is not actively updated: still a good guide to the core language, but silent on generics, modules and the libraries added since. The Go team has deliberately frozen it (golang/go #28782, still open)
- It predates the entire modern toolchain era — modules (2018/19) and generics (Go 1.18, 2022) — so its guidance is *silent* on these topics rather than wrong about the core language
- Modern complements: the curated Go Code Review Comments (self-described "supplement to Effective Go") and Google's maintained Go Style series (Guide, Decisions, Best Practices)

Keywords: go, golang, best-practices, idiomatic, style-guide
