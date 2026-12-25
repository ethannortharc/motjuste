---
id: mj-vg95kdqz
slug: test-double-dummy
name:
  zh: 哑对象（Dummy）
  en: 'Test Double: Dummy (Meszaros)'
type: methodology
domains:
  - engineering/testing
definition:
  zh: 只用来凑参数、测试中从不真正使用的对象
  en: A test double passed only to fill a required parameter; it has no behavior and is never actually used.
checklist:
  - id: p1
    zh: 仅用于满足必需的参数
    en: Passed only to satisfy a required parameter
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 测试中从不被实际使用或调用
    en: Never actually used or called during the test
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 没有任何行为，也不返回预设数据
    en: Has no behavior and returns no canned data
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一旦被调用即说明测试设置有问题
    en: Any call to it signals a flawed test setup
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 事后不做验证或检查
    en: Not verified or inspected afterward
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-stub
    boundary:
      zh: Stub 会返回预设的固定响应，而 Dummy 不提供任何响应
      en: Stub returns canned responses, whereas a Dummy provides none
    src: ai-draft-claude-sonnet-5-5
  - term: test-double-fake
    boundary:
      zh: Fake 有可用的简化真实实现，Dummy 完全没有行为
      en: Fake has a working simplified implementation, while a Dummy has no behavior at all
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 占位对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 凑参数的假对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不会被调用的替身
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 占位参数对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: placeholder object for unused parameter
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dummy argument in tests
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Dummy test double (Meszaros) for this parameter: an object with no behavior that only satisfies the signature and should never be called.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: '此参数使用 Dummy 测试替身（Test Double: Dummy，Meszaros）：它没有任何行为，仅用于满足方法签名，不应被调用。'
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - test-double-meszaros
    - test-double-stub
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-double-dummy
---

### Core concepts

- **Purpose:** An object passed to fill a required parameter but never actually used in the test. The simplest form of test double.
- **Behavior:** Has no behavior. Calls to a Dummy should not occur — if they do, something is wrong with the test setup.
- **Typical use:** Satisfying constructor or method signatures where the parameter is irrelevant to the test scenario.
- **Key Proponent:** Gerard Meszaros ("xUnit Test Patterns", 2007)

### When to use

- Tell an LLM: "Create a Dummy test double for this parameter — it should never be called"
- When a method requires parameters that are irrelevant to the behavior being tested
- Filling dependency injection containers with unused dependencies

Keywords: test-double, dummy, testing, isolation
