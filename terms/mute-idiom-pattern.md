---
id: mj-b9n8vw9t
slug: mute-idiom-pattern
name:
  zh: 静默异常惯用法（Mute Idiom）
  en: Mute Idiom pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 忽略不重要的异常，让代码不用处理它们
  en: Silently ignores non-critical exceptions so the calling code does not have to deal with them.
checklist:
  - id: p1
    zh: 抑制对琐碎或非关键异常的处理
    en: Suppresses handling of trivial or non-critical exceptions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 适用于可预见且不影响整体结果的异常
    en: Applies to predictable exceptions that don't affect overall outcome
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 减少样板式的错误处理代码
    en: Reduces boilerplate error-handling code
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 常见于日志、清理操作或调用第三方 API
    en: Typical uses are logging, cleanup, or third-party API calls
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: null-object-pattern
    boundary:
      zh: 空对象模式用无操作对象代替空值，而不是压制异常
      en: Null Object substitutes a do-nothing object for absent values rather than suppressing exceptions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Exception Suppression
    lang: en
    src: java-design-patterns
  - text: Quiet Exception
    lang: en
    src: java-design-patterns
  - text: 吞掉异常
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 忽略次要异常
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 静默异常
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 空catch简化写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: swallow non-critical exceptions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Mute Idiom
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Mute Idiom: suppress only trivial, predictable, non-critical exceptions (e.g. in logging or cleanup) to cut boilerplate. Never mute exceptions that could hide critical issues.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用静默异常惯用法（Mute Idiom）：只压制琐碎、可预见的非关键异常（如日志、清理）以减少样板代码，不要静默可能掩盖严重问题的异常。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - null-object-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:mute-idiom
---

The Mute Idiom is a design pattern that simplifies error handling by suppressing non-critical exceptions. This approach is especially useful in multithreaded applications and complex control flow scenarios.

### In plain words

The Mute Idiom design pattern suppresses the handling of trivial or non-critical exceptions to simplify code.

### When to use

- Scenarios where certain exceptions are predictable and do not affect the overall logic or outcome.
- Commonly used in logging, cleanup operations, or interacting with third-party APIs.

### Trade-offs

- Simplifies error handling by reducing boilerplate code for expected exceptions.
- Enhances code readability and maintainability.
- Allows uninterrupted execution for non-critical exceptions.
- Can lead to missed critical issues if overused or misapplied.
- Makes debugging harder if exceptions are muted indiscriminately.

Keywords: Context, Decoupling, Idiom, Error handling, Synchronization, Thread management
