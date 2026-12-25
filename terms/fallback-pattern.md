---
id: mj-p9hdqf7m
slug: fallback-pattern
name:
  zh: 降级模式
  en: Fallback pattern
type: code-pattern
domains:
  - engineering/patterns/resilience
definition:
  zh: 主调用失败时改用备用方案的容错做法
  en: Switches to an alternative response or service when the primary call fails, so the system degrades gracefully.
checklist:
  - id: p1
    zh: 先调用主服务，通常经过网络
    en: A primary service call is made over the network
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 能检测到失败、不可用或超时
    en: Failure, unavailability or timeout is detected
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 失败时改走预设的备用方案，如缓存、默认值或简化服务
    en: A predefined backup strategy runs instead (cached response, default value or simplified service)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 调用方拿到可用结果而不是报错
    en: The caller gets a usable response rather than an error
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-architecture
    boundary:
      zh: 微服务架构是把应用拆成独立服务的整体架构方式，降级只是其中一种容错手段
      en: Microservices architecture is the overall style of splitting an app into services; fallback is one resilience tactic used within it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 失败后走备用方案
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务挂了返回默认值
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务降级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 兜底方案
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: backup plan when service fails
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: default value on failure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Fallback
    lang: en
    src: java-design-patterns
  - text: 降级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Fallback pattern: when the primary service call fails, times out or is unavailable, return a predefined alternative such as a cached response, default value or simplified service instead of raising an error.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用降级（Fallback）模式：主服务调用失败、超时或不可用时，返回预设的备用结果（如缓存、默认值或简化服务），而不是抛出错误。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:fallback
---

The Fallback design pattern is a resiliency pattern used in microservices architecture to handle failures gracefully. It ensures that when a service is unavailable, fails, or times out, the system can continue to operate by providing an alternative response or executing a predefined fallback mechanism. This pattern enhances robustness and reliability by preventing cascading failures and improving the overall user experience.

### In plain words

Fallback ensures that if a primary service call fails, the application falls back to a backup strategy (e.g. cached response, default value, or simplified service) rather than raising an error and failing completely.

### When to use

- In microservices architectures where dependencies are called over the network and are prone to network partitions, timeouts, and outages.
- When returning a default, empty, or cached value is preferable to failing the entire request.
- In user-facing systems where maintaining a working UI (even with degraded features) is critical for user satisfaction.

### Trade-offs

- Graceful Degradation: Improves user experience by returning partial/cached data instead of errors.
- Cascading Failure Prevention: The caller goes on working when a service it depends on fails.
- Fault Tolerance: Improves system uptime and reliability.
- Stale Data: Fallback cached responses may present out-of-date information to the user.
- Increased Complexity: Requires writing alternative execution flows and testing fallback scenarios.

Keywords: Cloud distributed, Fault tolerance, Microservices
