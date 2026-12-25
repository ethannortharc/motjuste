---
id: mj-y0fkhtb2
slug: single-level-of-abstraction-principle
name:
  zh: 单一抽象层次原则（SLAP）
  en: Single Level of Abstraction Principle (SLAP)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 一个函数里的代码只处在同一个抽象层次
  en: A design principle that each function should operate at one level of abstraction, with high-level steps delegated to lower-level helper functions.
checklist:
  - id: p1
    zh: 函数内每条语句处于同一抽象层次
    en: Every statement in a function sits at the same level of abstraction.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 高层步骤委托给命名清晰的低层辅助函数
    en: High-level steps are delegated to named lower-level helper functions.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 同一函数体内不混用流程编排与底层细节(如字符串解析、I/O细节)
    en: Orchestration is not mixed with low-level mechanics (e.g. string parsing or I/O details) in one body.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 函数自上而下读起来像简短的步骤提纲
    en: The function reads top-down like a short outline of the steps.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 关注的是函数内的抽象层次，而非类的职责数量
    en: Scope is the abstraction level within a function, not the number of responsibilities in a class.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: solid-srp
    boundary:
      zh: SRP 在类层面要求单一职责，SLAP 则是在函数层面要求单一抽象层次
      en: SRP demands a single responsibility at class level, while SLAP demands a single abstraction level at function level
    src: ai-draft-claude-sonnet-5-5
  - term: iosp
    boundary:
      zh: IOSP 要求函数要么只含逻辑、要么只做组合调用，SLAP 则要求同一函数内层次一致
      en: IOSP requires a function to be either pure logic or pure integration, while SLAP requires a consistent level within a function
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Single Level of Abstraction Principle
    lang: en
    src: semantic-anchors
  - text: SLAP
    lang: en
    src: semantic-anchors
  - text: SLA Principle
    lang: en
    src: semantic-anchors
  - text: One Level of Abstraction Per Function
    lang: en
    src: semantic-anchors
  - text: 单一抽象层级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一个函数一个抽象层次
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别混用高低层代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SLA 原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: don't mix high and low level code
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow the Single Level of Abstraction Principle (SLAP): keep every statement in a function at the same abstraction level, and extract lower-level details into well-named helper functions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循单一抽象层次原则（SLAP, Single Level of Abstraction Principle）：让函数内每条语句处于同一抽象层次，并把较低层的细节提取为命名清晰的辅助函数。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - cohesion-criteria
    - kiss-principle
    - solid-srp
    - clean-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:single-level-of-abstraction-principle
---

### Core concepts

- **Core rule:** All statements of a function stand on the same level of abstraction
- **Why it works:** The reader never has to jump between overview and detail within one function
- **Applying SLAP:** Move each block of detail into a function of its own, named after what it does
- **Relation to Clean Code:** Robert C. Martin asks for one level of abstraction per function, and for code that reads from top to bottom (_Clean Code_, 2008, chapter 3)

### When to use

- Refactoring a long function that "does too much" — SLAP tells you *how* to split it, not just that you should
- Code review: a natural smell-detector for functions that mix orchestration with mechanics
- Teaching junior developers a concrete, checkable rule that produces readable code
- Designing a new algorithm top-down: write the high-level steps as calls to not-yet-existing helpers, then fill them in
- Reconstructing the intent of legacy code — lift the orchestration out and the design becomes visible

### Key proponents

Kent Beck (_Smalltalk Best Practice Patterns_, 1996 — "Composed Method"), Robert C. Martin (_Clean Code_, 2008).

Keywords: clean-code, abstraction, function-design, readability, composed-method
