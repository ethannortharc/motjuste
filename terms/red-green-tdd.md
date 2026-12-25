---
id: mj-hv3t25ry
slug: red-green-tdd
name:
  zh: 红绿重构 TDD
  en: Red/Green TDD
type: methodology
domains:
  - engineering/testing
definition:
  zh: 先写失败测试，再写最少代码通过，然后重构
  en: 'A test-driven development cycle: write a failing test, write minimal code to pass it, then refactor with tests passing.'
checklist:
  - id: p1
    zh: 红灯阶段：先写失败的测试，再写任何生产代码
    en: 'Red phase: Write a failing test *first*, before any production code.'
  - id: p2
    zh: 绿灯阶段：只写让失败测试通过所需的最少生产代码
    en: 'Green phase: Write the *minimum* production code required to make the failing test pass.'
  - id: p3
    zh: 重构阶段：测试通过后改进设计（重命名、提取、去重），由测试套件兜底回归
    en: 'Refactor phase: With tests passing, improve the design — rename, extract, deduplicate — confident the test suite will catch regressions.'
  - id: p4
    zh: 小步前进：每个循环刻意很小，几秒到几分钟而非数小时
    en: 'Small steps: Each cycle is deliberately small (seconds to minutes), not hours.'
  - id: p5
    zh: 亲眼看它失败：实现前确认测试确实失败，可发现恒真测试和测试本身的笔误
    en: 'Watch it fail: Verifying that the test actually fails *before* implementation catches tautological tests and typos in the test itself.'
  - id: p6
    zh: 测试名描述行为，而不是方法名
    en: 'Test names describe behavior: Not method names.'
  - id: p7
    zh: 最少通过：可以伪实现（return 42）、硬编码或复制粘贴，怎么最快通过就怎么写
    en: 'Minimum to pass: Fake it (''return 42''), hardcode, or copy-paste — whatever makes the test pass fastest.'
  - id: p8
    zh: 一次一个测试：任何时刻测试集中只有一个失败的测试
    en: 'One test at a time: Only one failing test in the suite at any moment.'
confusables:
  - term: bdd-given-when-then
    boundary:
      zh: BDD 用 Given-When-Then 的示例描述系统行为，侧重共享的行为规格而非红绿循环本身
      en: BDD specifies behavior through shared Given-When-Then examples rather than the red-green-refactor loop itself.
    src: ai-draft-claude-sonnet-5-5
  - term: tdd-london-school
    boundary:
      zh: 伦敦学派是由外向内、大量使用 mock 的 TDD 流派，而不是基础的红绿循环
      en: London School is an outside-in TDD style that relies on mocks, not the basic red-green loop.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Red-Green-Refactor
    lang: en
    src: semantic-anchors
  - text: Classical TDD Cycle
    lang: en
    src: semantic-anchors
  - text: Test-First Development
    lang: en
    src: semantic-anchors
  - text: 先写测试再写代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 红灯绿灯重构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试先行循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 红绿灯开发法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: write failing test first then code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: red green refactor cycle
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow Red/Green TDD: write one failing test first and watch it fail, write the minimum code to pass, then refactor with tests green. Keep each cycle small and name tests by behavior.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循红绿重构 TDD（Red/Green TDD）：先写一个失败的测试并确认它失败，再写最少代码让它通过，然后在测试全绿时重构。每个循环保持很小，测试名描述行为。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-chicago-school
    - tdd-london-school
    - bdd-given-when-then
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:red-green-tdd
---

### Core concepts

- **Red phase:** Write a failing test *first*, before any production code. The test must actually run and fail for the right reason — compilation errors don't count as red.
- **Green phase:** Write the *minimum* production code required to make the failing test pass. Resist the urge to add functionality the test does not demand.
- **Refactor phase:** With tests passing, improve the design — rename, extract, deduplicate — confident the test suite will catch regressions.
- **Small steps:** Each cycle is deliberately small (seconds to minutes), not hours. Large leaps break the feedback loop.
- **Watch it fail:** Verifying that the test actually fails *before* implementation catches tautological tests and typos in the test itself.
- **Test names describe behavior:** Not method names. "Returns empty list when no users exist" tells you what the code does; "test getUsers" does not.
- **Minimum to pass:** Fake it ('return 42'), hardcode, or copy-paste — whatever makes the test pass fastest. Generalization happens in the refactor phase via triangulation.
- **One test at a time:** Only one failing test in the suite at any moment. Never add a second failing test before the first is green.

### When to use

- Instructing LLM coding agents that default to implementing features first and writing tests afterwards
- New production code where requirements can be expressed as concrete examples
- Bug fixes — write a failing test that reproduces the bug, then fix
- Refactoring legacy code that lacks test coverage (start by characterizing behavior)
- Teaching disciplined incremental development

### Criticism and later changes

- David Heinemeier Hansson, "TDD is dead. Long live testing." (2014) — test-first as dogma leads to "test-induced design damage"; the follow-up "Is TDD Dead?" conversation series with Kent Beck and Martin Fowler maps the whole debate
- James O. Coplien, "Why Most Unit Testing is Waste" (2013) — most low-level unit tests provide little assurance relative to their maintenance cost
- Empirical results are mixed: replication studies (e.g. Fucci et al., "A Dissection of the Test-Driven Development Process", IEEE TSE 2017) suggest observed benefits stem from working in small iterative steps rather than from writing the test first

### Key proponents

Kent Beck ("Test-Driven Development: By Example", 2002); popularized for LLM coding agents by Simon Willison

Keywords: tdd, testing, red-green-refactor, test-first, classical
