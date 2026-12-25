---
id: mj-c0e85bxk
slug: service-stub-pattern
name:
  zh: 服务桩（Service Stub）
  en: Service Stub
type: code-pattern
domains:
  - engineering/patterns/testing
definition:
  zh: 用简化的假服务代替外部服务，返回固定结果
  en: Provide a lightweight, simplified implementation of a remote or external service to facilitate testing in isolation.
checklist:
  - id: p1
    zh: 用轻量、简化的实现替代远程或外部服务
    en: Replaces a remote or external service with a lightweight, simplified implementation
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 返回可预测、可重复的结果
    en: Returns predictable, repeatable results
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 被测代码运行时不依赖网络或外部系统
    en: Code under test runs without network or external system dependencies
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 对外接口与真实服务一致，可直接替换
    en: Exposes the same interface the real service would, so it can be swapped in
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: test-double-stub
    boundary:
      zh: '桩是 Meszaros 分类中泛指的桩对象，不限于远程服务'
      en: 'Test Double: Stub is Meszaros''s general stub category for any dependency, not only remote services'
    src: ai-draft-claude-sonnet-5-5
  - term: proxy-pattern
    boundary:
      zh: 代理模式是代理真实对象并控制访问，背后仍调用真实对象
      en: Proxy pattern stands in for a real object and controls access, still delegating to the real one
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Service Stub pattern
    lang: en
    src: java-design-patterns
  - text: Service Mock
    lang: en
    src: java-design-patterns
  - text: 假服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模拟外部服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试用假接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务打桩
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 假的第三方服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fake external service for tests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fake service returning canned responses
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: mock remote service
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Service Stub: replace the remote or external service with a lightweight fake that exposes the same interface and returns predictable, repeatable responses, so tests run in isolation without network access.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务桩（Service Stub）：用轻量的假实现替换远程或外部服务，接口保持一致并返回可预测、可重复的结果，让测试无需网络即可独立运行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:service-stub
---

Provide a lightweight, simplified implementation of a remote or external service to facilitate testing in isolation.

### In plain words

Use a fake service to return predictable results without relying on external systems.

### When to use

- When testing systems with external or third-party service dependencies.
- In integration tests to isolate the service being tested from network or external dependencies.
- During development when the actual services are unavailable or unreliable.
- To speed up tests by avoiding calls to slower external systems.

### Trade-offs

- Simplifies testing by eliminating dependencies on external systems.
- Speeds up testing processes by removing latency from external network calls.
- Allows consistent, repeatable, and predictable testing scenarios.
- Enables parallel test execution, improving overall development productivity.
- Stubs need to be regularly updated to reflect changes in the actual external services.
- May introduce false confidence if stubs do not accurately represent external system behavior.
- Can lead to additional overhead and maintenance of stub configurations.

Keywords: API design, Decoupling, Integration, Microservices, Testing
