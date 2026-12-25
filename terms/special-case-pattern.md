---
id: mj-4kv51eqf
slug: special-case-pattern
name:
  zh: 特例模式（Special Case）
  en: Special Case pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把特殊情况封装成专门对象，免得主代码到处判断
  en: Encapsulates an unusual or exceptional condition in a dedicated object, so the main code need not test for it everywhere.
checklist:
  - id: p1
    zh: 异常情形被封装在专门的类或对象中
    en: Exceptional conditions are encapsulated in dedicated classes or objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 主逻辑中没有散落的特例条件判断
    en: Main logic has no scattered conditional checks for those cases
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 特例对象与正常情形对外接口一致
    en: The special case object exposes the same interface as the normal case
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 特殊处理集中隔离在一处
    en: Special handling is isolated in one place
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: null-object-pattern
    boundary:
      zh: 空对象专门处理“值缺失”这一种特例，特例模式涵盖更广的各类特殊情形
      en: Null Object handles only the absent-value case, while Special Case pattern covers a broader range of exceptional conditions
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式让多种算法可互换，而非封装异常情形
      en: Strategy pattern makes a family of algorithms interchangeable, rather than encapsulating exceptional conditions
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Exceptional Case
    lang: en
    src: java-design-patterns
  - text: 特殊情况封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把异常情形做成对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 去掉满屏 if 判断
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 特殊情形类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: encapsulate exceptional cases
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: replace special-case conditionals with objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Special Case
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Special Case pattern: encapsulate each exceptional condition in its own object with the same interface as the normal case, so the main logic has no scattered conditionals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用特例模式（Special Case）：把每种异常情形封装为与正常情形接口一致的独立对象，使主逻辑中不再散落条件判断。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - null-object-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:special-case
---

The Special Case design pattern offers a framework for addressing unique or exceptional conditions in software development without complicating the main codebase.

### In plain words

The Special Case design pattern encapsulates and isolates exceptional conditions and specific scenarios to simplify the main code logic and enhance maintainability.

### When to use

- Use when you want to encapsulate and handle special cases or error conditions in a manner that avoids conditional logic scattered throughout the main codebase.
- Useful in scenarios where certain operations have known exceptional cases that require different handling.

### Trade-offs

- Simplifies the main logic by removing special case handling from the core algorithms.
- Enhances code readability and maintainability by isolating special cases.
- May introduce additional classes or interfaces, increasing the number of components in the system.
- Requires careful design to ensure that special cases are correctly encapsulated and do not introduce unexpected behaviors.

Keywords: Abstraction, Code simplification, Decoupling, Error handling, Polymorphism, Runtime
