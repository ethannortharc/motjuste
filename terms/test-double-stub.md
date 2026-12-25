---
id: mj-fntrkykb
slug: test-double-stub
name:
  zh: 桩（Stub）
  en: 'Test Double: Stub (Meszaros)'
type: methodology
domains:
  - engineering/testing
definition:
  zh: 只返回预设固定数据的测试替身
  en: A Stub is a test double that returns predefined canned responses and does not verify how it was called.
checklist:
  - id: p1
    zh: 为被测代码发出的调用提供预设(固定)的答案
    en: Supplies predefined (canned) answers to calls made by the code under test
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用于提供间接输入，而非检查输出
    en: Exists to feed indirect inputs, not to check outputs
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不记录也不验证自己如何被调用
    en: Does not record or verify how it was called
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 无论收到什么调用，自身都不会导致测试失败
    en: Never causes a test failure on its own, whatever calls it receives
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 测试断言针对被测系统的状态或结果，而非桩本身
    en: Assertions in the test target the system under test's state or result, not the stub
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-mock
    boundary:
      zh: Mock 有预设期望，调用不符会让测试失败
      en: A Mock has expectations and fails the test if interactions are wrong.
    src: ai-draft-claude-sonnet-5-5
  - term: test-double-fake
    boundary:
      zh: Fake 有真实但简化的逻辑，而非固定返回值
      en: A Fake has real but simplified logic rather than fixed return values.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 桩对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 返回固定值的假对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 打桩
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 写死返回值的替身
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fake that returns hardcoded values
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: canned response object
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a Stub (Meszaros test double) that returns this fixed data regardless of input. It only supplies data and never asserts or fails based on how it is called.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 创建一个 Stub（桩，Meszaros 测试替身），无论输入如何都返回这份固定数据。它只提供数据，不对调用方式做断言，也不会因此让测试失败。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - test-double-meszaros
    - test-double-spy
    - test-double-mock
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-double-stub
---

### Core concepts

- **Purpose:** Provides predefined (canned) responses to calls made during a test. Does not verify interactions — only supplies data.
- **Behavior:** Returns fixed values regardless of input. No assertion on whether or how it was called.
- **Distinction from Mock:** A Stub never fails a test. It only provides data. A Mock has expectations and can fail the test if interactions are wrong.
- **Key Proponent:** Gerard Meszaros ("xUnit Test Patterns", 2007)

### When to use

- Tell an LLM: "Create a Stub test double that returns this fixed data"
- Isolating the system under test from external dependencies (database, API)
- State-based testing (Chicago School TDD)
- When you care about the *result*, not about *how* it was obtained

Keywords: test-double, stub, testing, isolation, canned-response
