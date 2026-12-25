---
id: mj-0c1fq6xk
slug: test-double-fake
name:
  zh: 假实现（Fake）
  en: 'Test Double: Fake (Meszaros)'
type: methodology
domains:
  - engineering/testing
definition:
  zh: 能真正运行但做了简化、不适合上线的替身实现
  en: A Fake is a test double with real but simplified working logic, such as an in-memory database, unsuitable for production.
checklist:
  - id: p1
    zh: 含有真实可运行的逻辑，能把输入处理成输出
    en: Contains real working logic that processes inputs into outputs
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通过捷径简化(如内存数据库),不适合生产环境
    en: Simplified by shortcuts, such as an in-memory database, so unsuitable for production
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 跨调用保持状态，而非返回固定值
    en: Keeps state consistently across calls rather than returning fixed values
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不是桩：响应由计算得出，而非预设
    en: 'Not a stub: responses are computed, not canned'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不是模拟对象：不断言预期调用
    en: 'Not a mock: does not assert expected calls'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-stub
    boundary:
      zh: Stub 只返回预设的固定数据，没有真实逻辑
      en: A Stub only returns canned data and has no real logic.
    src: ai-draft-claude-sonnet-5-5
  - term: service-stub-pattern
    boundary:
      zh: 服务桩是模拟远程或外部服务的轻量实现，针对的是服务层面
      en: Service Stub is a lightweight stand-in for a remote or external service, at the service level.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 内存版假数据库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简化版替身实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 能跑的假实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试用轻量实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: in-memory fake implementation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: simplified working test replacement
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a Fake (Meszaros test double) of this repository using an in-memory store. It must really process inputs and produce outputs with simplified logic, not return canned data, and it need not be production-grade.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 为这个仓储创建一个 Fake（假实现，Meszaros 测试替身），用内存存储。它必须真正处理输入并产出结果，逻辑可以简化，但不能只返回固定数据，也不必达到生产级。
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
upstream_key: semantic-anchors:test-double-fake
---

### Core concepts

- **Purpose:** A working but simplified implementation unsuitable for production. Has real behavior, but takes shortcuts.
- **Behavior:** Actually processes inputs and produces outputs — unlike Stubs which return fixed data. The simplification makes it fast and predictable for tests.
- **Typical examples:** In-memory database instead of real database, in-memory file system, local email sender that writes to a list instead of sending, simplified authentication that always succeeds.
- **Distinction from Stub:** A Stub returns canned data. A Fake has *real logic*, just simplified.
- **Key Proponent:** Gerard Meszaros ("xUnit Test Patterns", 2007)

### When to use

- Tell an LLM: "Create a Fake implementation of this repository using an in-memory store"
- Integration-style tests without external infrastructure
- When Stubs are too simplistic and the real implementation is too slow/complex
- Local development environments needing realistic but fast dependencies

Keywords: test-double, fake, testing, isolation, in-memory
