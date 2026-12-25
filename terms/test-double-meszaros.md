---
id: mj-8d2866am
slug: test-double-meszaros
name:
  zh: 测试替身（Meszaros 分类）
  en: Test Double (Meszaros)
type: methodology
domains:
  - engineering/testing
definition:
  zh: 测试时替代真实依赖的对象，分五种类型
  en: Any object that replaces a real dependency during a test so the code under test can be isolated and observed.
checklist:
  - id: p1
    zh: 泛指测试中替代真实依赖的任何对象的统称
    en: An umbrella term for any stand-in for a real dependency in a test
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 涵盖五类：Dummy、Stub、Spy、Mock、Fake
    en: 'Covers five kinds: Dummy, Stub, Spy, Mock, Fake'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各类按作用区分：未使用、预设应答、记录、验证、可运行的简化实现
    en: 'Kinds are distinguished by role: unused, canned answers, recording, verifying, working shortcut'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 是对“是什么”的分类，而非何时使用的规则
    en: Is a taxonomy of what a double is, not a rule for when to use which
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不能与泛称的“mock”混用
    en: Not interchangeable with “mock” as a single catch-all
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-mock
    boundary:
      zh: Mock 只是五种替身之一，专指预设期望并验证交互
      en: Mock is just one of the five doubles, pre-programmed with expectations that verify interactions.
    src: ai-draft-claude-sonnet-5-5
  - term: test-double-stub
    boundary:
      zh: Stub 只是其中一种，只提供预设响应
      en: Stub is just one of the types, supplying canned responses only.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Test Double taxonomy according to Gerard Meszaros
    lang: en
    src: semantic-anchors
  - text: xUnit Test Patterns test double taxonomy
    lang: en
    src: semantic-anchors
  - text: 测试替身
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 假对象分类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Mock Stub 那一堆
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试用假依赖
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: types of mocks and stubs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: test double taxonomy
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Meszaros''s Test Double vocabulary precisely: Dummy fills parameters, Stub returns canned answers, Spy records calls, Mock verifies expectations, Fake is a simplified working implementation. Name which kind each double is.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请精确使用 Meszaros 的测试替身（Test Double）术语：Dummy 填充参数，Stub 返回预设结果，Spy 记录调用，Mock 验证期望，Fake 是简化的可运行实现。并说明每个替身属于哪一种。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-london-school
    - tdd-chicago-school
    - property-based-testing
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-double-meszaros
---

### Core concepts

- **Dummy:** Object passed to fill a parameter list but never actually used
- **Stub:** Provides canned responses to calls made during a test; no verification of interactions
- **Spy:** Records calls made to it for later assertion; a stub that also captures interaction data
- **Mock:** Pre-programmed with expectations; verifies that specific interactions occurred (interaction-based verification)
- **Fake:** Working simplified implementation with shortcuts unsuitable for production (e.g., in-memory database, in-memory repository)
- **Test Double:** Umbrella term for any object substituted for a real dependency during testing
- **Vocabulary precision:** Distinguishing what a double IS (taxonomy) from when to use it (TDD school philosophy)
- **Key Proponent:** Gerard Meszaros ("xUnit Test Patterns: Refactoring Test Code", 2007)

### When to use

- Communicating precisely about test isolation strategies
- Choosing the right type of double for a given testing scenario
- Avoiding vocabulary collisions (e.g., calling a Stub a "mock" triggers wrong reasoning)
- Teaching or reviewing test code with shared terminology

Keywords: test-double, mock, stub, spy, fake, dummy, xunit, testing, isolation
