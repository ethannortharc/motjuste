---
id: mj-fwr1pham
slug: test-double-mock
name:
  zh: 模拟对象（Mock）
  en: 'Test Double: Mock (Meszaros)'
type: methodology
domains:
  - engineering/testing
definition:
  zh: 预设期望并验证调用是否发生的测试替身
  en: A Mock is a test double pre-programmed with expectations that fails the test if the expected interactions do not occur.
checklist:
  - id: p1
    zh: 预先设定了应发生哪些调用的期望
    en: Pre-programmed with expectations about which calls should happen
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 预期交互未发生时自身使测试失败
    en: Fails the test itself when expected interactions do not occur
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 验证行为(调用、参数、顺序),而非返回状态
    en: Verifies behavior (calls, arguments, order), not returned state
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不同于桩，它主动验证而非被动提供数据
    en: Unlike a stub, it actively checks rather than passively supplying data
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不同于间谍，断言预先内置，而非事后进行
    en: Unlike a spy, assertions are built in beforehand, not made afterward
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-spy
    boundary:
      zh: Spy 只记录调用，由测试在事后自己断言
      en: A Spy only records calls and the test asserts afterward.
    src: ai-draft-claude-sonnet-5-5
  - term: test-double-stub
    boundary:
      zh: Stub 只提供预设数据，从不让测试失败
      en: A Stub only supplies canned data and never fails a test.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 模拟对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 验证调用的假对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带断言的替身
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 检查有没有被调用的假对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: mock that verifies calls
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fake object with expectations
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a Mock (Meszaros test double) that verifies these interactions occur. It should be pre-programmed with expected calls and fail the test immediately on wrong methods, arguments, or order.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 创建一个 Mock（模拟对象，Meszaros 测试替身）来验证这些交互发生。它要预先设定期望的调用，一旦方法、参数或顺序错误就立即让测试失败。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - test-double-meszaros
    - test-double-spy
    - test-double-stub
    - tdd-london-school
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-double-mock
---

### Core concepts

- **Purpose:** Pre-programmed with expectations about which calls should be made. Verifies that specific interactions occurred — the test fails if the expected interactions don't happen.
- **Behavior:** Has built-in assertions. If the system under test calls the wrong method, with wrong arguments, or in the wrong order, the Mock fails the test immediately.
- **Distinction from Stub:** A Stub provides data passively. A Mock actively *verifies behavior*.
- **Distinction from Spy:** A Spy records calls for *post-hoc* assertion. A Mock enforces expectations *during* execution.
- **Key Proponent:** Gerard Meszaros ("xUnit Test Patterns", 2007)

### When to use

- Tell an LLM: "Create a Mock test double that verifies these interactions occur"
- Interaction-based testing (London School TDD)
- When the *behavior* matters more than the *result*
- Verifying that a notification was sent, a log was written, or a service was called correctly

Keywords: test-double, mock, testing, isolation, interaction-verification
