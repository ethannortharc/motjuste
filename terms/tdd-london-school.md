---
id: mj-t4dd1n5s
slug: tdd-london-school
name:
  zh: 伦敦学派 TDD
  en: TDD London School
type: methodology
domains:
  - engineering/testing
  - engineering/design
definition:
  zh: 从外向内写测试，用模拟对象驱动出协作接口
  en: Outside-in test-driven development that uses mocks to discover collaborator interfaces.
checklist:
  - id: p1
    zh: 从最外层的验收测试开始，再一层层向内
    en: Starts from an outer acceptance test and works inward
  - id: p2
    zh: 被测对象的协作者用模拟对象（mock）替代
    en: Collaborators of the unit under test are replaced with mocks
  - id: p3
    zh: 断言的是对象之间的交互（调用了谁、传了什么），而不只是最终状态
    en: Asserts interactions between objects (who was called with what), not just final state
  - id: p4
    zh: 协作者的接口在写测试时被"发现"出来，先有调用方的需要，再有实现
    en: Collaborator interfaces are discovered while writing tests, driven by the caller's needs
  - id: p5
    zh: 每个单元测试只覆盖一个类，与其他实现隔离
    en: Each unit test isolates a single class from other implementations
confusables:
  - term: tdd-chicago-school
    boundary:
      zh: 芝加哥学派用真实协作者、验证最终状态，通常由内向外
      en: The Chicago school uses real collaborators, verifies resulting state and usually works inside-out
  - term: bdd-given-when-then
    boundary:
      zh: BDD 关注用业务语言描述行为，不规定是否使用模拟对象
      en: BDD is about describing behaviour in business language and says nothing about mocking
aliases:
  - text: Mockist TDD
    lang: en
  - text: Outside-in TDD
    lang: en
  - text: London-style TDD
    lang: en
  - text: GOOS style
    lang: en
  - text: 伦敦派 TDD
    lang: zh
  - text: 由外向内的测试驱动开发
    lang: zh
  - text: 先写最外层的测试再一层层 mock 下去
    lang: zh
  - text: 模拟对象派 TDD
    lang: zh
snippets:
  - text: 'Follow TDD London School (outside-in, mockist): start with a failing acceptance test, then drive each layer with unit tests that mock its collaborators and assert the interactions, letting the interfaces emerge from what each caller needs.'
    lang: en
    model: '*'
  - text: 按伦敦学派 TDD（由外向内、mock 派）来做：先写一个失败的验收测试，再逐层向内，用单元测试驱动每一层，协作者一律 mock，断言交互，让接口从调用方的需要里长出来。
    lang: zh
    model: '*'
relations:
  broader:
    - red-green-tdd
  related:
    - tdd-chicago-school
    - red-green-tdd
    - test-double-mock
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': motjuste-editorial
upstream_key: semantic-anchors:tdd-london-school
---

The approach was set out in full by Steve Freeman and Nat Pryce in "Growing Object-Oriented Software, Guided by Tests" (2009, often called GOOS). It is named after the extreme programming community in London where its authors were active.

It differs from the Chicago school, also called the Detroit or classicist school, mainly in how it treats collaborators. The London school replaces them with mocks and tests which messages pass between objects; the Chicago school uses real objects where it can and tests the final state.

---

*From [Semantic Anchors](https://github.com/LLM-Coding/Semantic-Anchors) (Apache-2.0)*

TDD London School — also called mockist or outside-in TDD (Steve Freeman and Nat Pryce) — drives design from the outside in: start at the system boundary, mock collaborators to specify their interactions, and let the required interfaces emerge. It emphasises object roles and message-passing over verifying state.

### Core concepts

- **Mock-heavy testing:** Heavy use of test doubles (mocks, stubs) to isolate units
- **Outside-in development:** Start from the outermost layers (UI, API) and work inward
- **Interaction-based testing:** Focus on verifying interactions between objects
- **Behavior verification:** Test how objects collaborate rather than state
- **Interface discovery:** Use tests to discover and define interfaces
- **Walking skeleton:** Build end-to-end functionality early, then fill in details

### When to use

- Complex systems with many collaborating objects
- When designing APIs and interfaces
- Distributed systems where integration is costly

### Key proponents

Steve Freeman, Nat Pryce ("Growing Object-Oriented Software, Guided by Tests")

Keywords: TDD, London school, mockist, outside-in, Freeman, Pryce, interaction testing, mocks
