---
id: mj-adsc8chh
slug: tdd-chicago-school
name:
  zh: 芝加哥学派 TDD（经典派）
  en: TDD, Chicago School
type: methodology
domains:
  - engineering/testing
definition:
  zh: 用真实对象、验证状态，由内向外的测试驱动开发
  en: Test-driven development that verifies object state using real collaborators, building inside-out from core domain logic and mocking only external dependencies.
checklist:
  - id: p1
    zh: 基于状态的测试：操作后验证对象状态
    en: 'State-based testing: Verify the state of objects after operations'
  - id: p2
    zh: 尽量少用 mock：尽可能用真实对象，只 mock 外部依赖
    en: 'Minimal mocking: Use real objects whenever possible; mock only external dependencies'
  - id: p3
    zh: 由内向外开发：从核心领域逻辑开始向外构建
    en: 'Inside-out development: Start with core domain logic and build outward'
  - id: p4
    zh: 注重简单：通过重构让设计自然浮现
    en: 'Simplicity focus: Emergent design through refactoring'
  - id: p5
    zh: 红-绿-重构：TDD 的基本循环
    en: 'Red-Green-Refactor: The fundamental TDD cycle'
  - id: p6
    zh: YAGNI：你不会需要它，避免过早抽象
    en: 'YAGNI: You Aren''t Gonna Need It - avoid premature abstraction'
confusables:
  - term: tdd-london-school
    boundary:
      zh: 伦敦学派由外向内，大量用 mock 验证对象间交互
      en: London School works outside-in and uses mocks heavily to verify interactions between objects.
    src: ai-draft-claude-sonnet-5-5
  - term: test-double-mock
    boundary:
      zh: Mock 是验证交互的测试替身，是一种工具而非整套开发流派
      en: Mock is a test double that verifies interactions; it is a tool, not a whole development school.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Classicist TDD
    lang: en
    src: semantic-anchors
  - text: Detroit School
    lang: en
    src: semantic-anchors
  - text: 经典派TDD
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 底特律学派
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态验证式TDD
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 少用mock的TDD
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Detroit school TDD
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: state-based TDD
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Practice Chicago School TDD: work inside-out with Red-Green-Refactor, assert on resulting object state, use real objects, and mock only external dependencies. Let design emerge and avoid premature abstraction (YAGNI).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用芝加哥学派 TDD（Chicago School TDD）：由内向外，遵循红-绿-重构，断言对象状态，使用真实对象，仅 mock 外部依赖，让设计自然浮现并遵循 YAGNI。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-london-school
    - red-green-tdd
    - testing-pyramid
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:tdd-chicago-school
---

### Core concepts

- **State-based testing:** Verify the state of objects after operations
- **Minimal mocking:** Use real objects whenever possible; mock only external dependencies
- **Inside-out development:** Start with core domain logic and build outward
- **Simplicity focus:** Emergent design through refactoring
- **Red-Green-Refactor:** The fundamental TDD cycle
- **YAGNI:** You Aren't Gonna Need It - avoid premature abstraction

### When to use

- Domain-driven design projects
- When business logic is central
- Smaller, cohesive modules

### Key proponents

Kent Beck, Martin Fowler

Keywords: TDD, classicist TDD, Detroit School, Chicago School, state-based testing, inside-out, Kent Beck
