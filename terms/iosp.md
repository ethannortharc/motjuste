---
id: mj-n8ch27f2
slug: iosp
name:
  zh: IOSP（集成操作分离原则）
  en: Integration Operation Segregation Principle (IOSP)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 函数要么只写逻辑，要么只调用别的函数，不能两者混用
  en: IOSP says every function is either an operation containing logic or an integration that only calls other functions, never a mix of both.
checklist:
  - id: p1
    zh: 每个函数要么是操作，要么是集成，不可兼具
    en: Every function is either an operation or an integration, never both
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 操作含逻辑(条件、循环、计算),但不调用同一代码库的函数
    en: Operations contain logic (conditions, loops, calculations) but call no functions of the same codebase
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 集成只调用其他函数，自身不含逻辑
    en: Integrations only call other functions and contain no logic of their own
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 逻辑与调用混合的函数违反该原则(混合体)
    en: A function mixing logic and calls is a violation (a hybrid)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 形成调用树：集成为枝，操作为叶
    en: Yields a call tree with integrations as branches and operations as leaves
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: single-level-of-abstraction-principle
    boundary:
      zh: SLAP 要求函数内语句处于同一抽象层级，并不禁止逻辑与调用并存
      en: SLAP requires statements in a function to sit at one abstraction level; it does not forbid mixing logic and calls
    src: ai-draft-claude-sonnet-5-5
  - term: solid-srp
    boundary:
      zh: SRP 说一个类只有一个变化原因，而非按逻辑与调用划分函数
      en: SRP says a class has one reason to change; it does not split functions into logic versus calls
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Integration Operation Segregation Principle
    lang: en
    src: semantic-anchors
  - text: IOSP
    lang: en
    src: semantic-anchors
  - text: Integration-Operation Separation
    lang: en
    src: semantic-anchors
  - text: N+1 Principle
    lang: en
    src: semantic-anchors
  - text: 逻辑和调用分开
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 函数只干活或只调度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集成与操作分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: N+1原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: separate logic from function calls
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: integration vs operation functions
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Integration Operation Segregation Principle (IOSP): every function is either an operation (logic, no calls to own-codebase functions) or an integration (only calls other functions, no logic). Avoid hybrids that mix both.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请遵循集成操作分离原则（IOSP）：每个函数要么是操作（只含逻辑，不调用本代码库其他函数），要么是集成（只调用其他函数，不含逻辑），避免两者混合的函数。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - single-level-of-abstraction-principle
    - solid-principles
    - solid-srp
    - cohesion-criteria
    - grasp
    - solid-dip
    - clean-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:iosp
---

### Core concepts

- **Core rule:** A function either contains logic or calls other functions of the same solution, never both
- **Operation:** A function that contains logic but calls no other functions of the same solution. Logic includes transformations (x + 2), control structures (if, for, while), and third-party API calls (Console.WriteLine, httpClient.Send()). Operations are the *leaves* of the function tree — they have no functional dependencies on other code of the same codebase.
- **Integration:** A function that calls other functions (operations or other integrations) but contains *no logic itself*. Its sole responsibility is composing lower-level functions into a coherent whole. Integrations are the *branches* of the function tree — they orchestrate, they do not compute.
- **Hybrid:** A function that violates IOSP by mixing both logic and calls to other functions. Hybrids are the primary source of poor testability: the logic cannot be tested in isolation without mocking the called functions, and the calling structure cannot be understood without reading the embedded logic.
- **Why it works:** Logic sits in functions that call no other function of the solution, so it can be read and tested on its own
- **How it relates to DIP (Dependency Inversion Principle):** Operations call no other function of the solution, so fewer interfaces are needed only for the sake of a test
- **Testability implications:** Operations need no test doubles for the solution's own code, though one that calls an outside service may still need one for that; integrations hold no logic and are covered by integration tests
- **Codebase structure:** Integrations above, operations at the leaves: the call tree reads from overview to detail

### When to use

- Refactoring hybrid functions that mix high-level orchestration with low-level details — IOSP tells you *how* to split, not just *that* you should
- TDD: structuring code so that operations emerge naturally as testable leaves, with integrations as trivial wiring
- Code review: a concrete, checkable rule — a function either calls other functions *or* contains logic, never both. If a reviewer spots a hybrid, it's a clear finding
- Teaching clean code: unlike SRP (which is often debated), IOSP is *crystal clear at a glance* — there is no interpretation question
- Reducing DIP/IoC complexity: if the only reason for DIP is testability, IOSP eliminates that need
- Architecture design with IODA (Integration-Operation-Data-API): IOSP scales to module level, producing dependency-free operational modules composed by integration modules
- Designing data flows: integrations become explicit "ditch-diggers" for data to flow between operations
- .NET development with IospAnalyzer: automated Roslyn Analyzer catches IOSP violations at compile time

### Criticism and later changes

- The canonical source is Ralf Westphal's own writing — "Integration Operation Segregation Principle (IOSP)" (Substack); note that clean-code-developer.de, often assumed to host it, has no IOSP page

Keywords: iosp, integration, operation, testability, flow-design, function-design, clean-code, functional-dependency
