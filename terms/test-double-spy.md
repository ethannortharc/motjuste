---
id: mj-4w1zw8wn
slug: test-double-spy
name:
  zh: 间谍对象（Spy）
  en: 'Test Double: Spy (Meszaros)'
type: methodology
domains:
  - engineering/testing
definition:
  zh: 返回预设结果并记录调用情况的测试替身
  en: A Spy is a stub that also records how it was called, so the test can assert on those calls afterward.
checklist:
  - id: p1
    zh: 像桩一样返回预设的响应，以替代真实依赖
    en: Returns canned responses, like a stub, in place of a real dependency
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 悄悄记录每次调用：哪个方法、什么参数、调用几次
    en: 'Silently records each call: which method, which arguments, how many times'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 测试在执行动作之后才对记录的调用做断言，而非事先设定
    en: The test asserts on the recorded calls after the action, not beforehand
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 被意外调用时自身不会失败；与模拟对象不同，它没有预设期望
    en: Does not fail by itself when called unexpectedly; unlike a mock, it holds no preset expectations
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 验证由测试代码完成，而非由替身自身完成
    en: Verification is done by the test code, not by the double
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-mock
    boundary:
      zh: Mock 预设期望，执行中违反就立刻失败
      en: A Mock has pre-set expectations and fails immediately when violated.
    src: ai-draft-claude-sonnet-5-5
  - term: test-double-stub
    boundary:
      zh: Stub 只返回预设数据，不记录调用
      en: A Stub only returns canned data and does not record calls.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 间谍对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 记录调用的假对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事后检查调用的替身
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 偷偷记账的假对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stub that records calls
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: call-recording test object
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a Spy (Meszaros test double) that returns canned responses and silently records every call with its method, arguments, and count. Assert on the recorded calls after the action, not as upfront expectations.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 创建一个 Spy（间谍对象，Meszaros 测试替身），返回预设响应并默默记录每次调用的方法、参数和次数。在操作之后再对记录做断言，而不是事先设定期望。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - test-double-meszaros
    - test-double-stub
    - test-double-mock
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-double-spy
---

### Core concepts

- **Purpose:** A Stub that also records how it was called — which methods, with what arguments, how many times. Assertions happen *after* the action, not as expectations *before*.
- **Behavior:** Returns canned responses (like a Stub) and silently records all interactions for later inspection.
- **Distinction from Mock:** A Spy records and lets *you* assert afterward. A Mock has pre-programmed expectations that fail immediately if violated.
- **Key Proponent:** Gerard Meszaros ("xUnit Test Patterns", 2007)

### When to use

- Tell an LLM: "Create a Spy test double that records calls for later assertion"
- When you need to verify interactions but want assertions in the test body, not in setup
- Auditing what happened during a test without constraining the order of operations
- When the exact interaction pattern matters but you want flexible assertion

Keywords: test-double, spy, testing, isolation, call-recording
