---
id: mj-g3tn4gvg
slug: retry-pattern
name:
  zh: 重试模式
  en: Retry pattern
type: code-pattern
domains:
  - engineering/patterns/resilience
  - engineering/patterns/cloud
definition:
  zh: 网络调用失败时自动再试几次的做法
  en: Automatically attempts a failed operation again, typically a network call, so transient errors never reach the caller.
checklist:
  - id: p1
    zh: 只对可能临时失败的操作重试，如网络调用、数据库连接
    en: Retries are applied only to operations that can fail transiently, such as network calls or database connections
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 重试逻辑与调用代码分离，调用方看不到重试细节
    en: Retry logic is separate from the calling code, which does not see the retry details
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 重试次数有明确配置的上限
    en: The number of retries is limited by explicit configuration
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每次重试之间有配置好的等待间隔，而不是立刻死循环
    en: Delay between attempts is configured, not an immediate tight loop
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: circuit-breaker
    boundary:
      zh: 断路器在失败过多时停止调用，而不是继续重试
      en: Circuit Breaker pattern stops calling a failing service after too many failures instead of trying again.
    src: ai-draft-claude-sonnet-5-5
  - term: rate-limiting-pattern
    boundary:
      zh: 限流控制单位时间内发出的请求数量，不处理失败后的再次尝试
      en: Rate Limiting caps how many requests are sent per time window and does not re-attempt failed ones.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Retry Logic
    lang: en
    src: java-design-patterns
  - text: Retry Mechanism
    lang: en
    src: java-design-patterns
  - text: 失败自动重试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 出错再试几次
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 请求失败重发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重试机制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: retry failed requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: automatic retry on failure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: retry on error
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Retry
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Retry pattern: wrap calls to external resources so transient failures are retried transparently, with a limited number of attempts and a configured delay, keeping retry details out of the calling code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用重试模式（Retry pattern）：把对外部资源的调用包装起来，遇到临时性失败时自动重试，限定重试次数并配置间隔，调用方代码不感知重试细节。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:retry
---

The Retry pattern transparently retries certain operations that involve communication with external resources, particularly over the network, isolating calling code from the retry implementation details. It is crucial for developing resilient software systems that handle transient failures gracefully.

### In plain words

Retry pattern transparently retries failed operations over network.

### When to use

- When operations can fail transiently, such as network calls, database connections, or external service integrations.
- In scenarios where the likelihood of transient failure is high but the cost of retries is low.

### Trade-offs

- Increases the robustness and fault tolerance of applications.
- Can significantly reduce the impact of transient failures.
- May introduce latency due to retries.
- Can lead to resource exhaustion if not managed properly.
- Requires careful configuration of retry parameters to avoid exacerbating the problem.

Keywords: Fault tolerance, Performance, Retry, Resilience

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

An application that communicates with elements running in the cloud has to be sensitive to the transient faults that can occur in this environment. Faults include the momentary loss of network connectivity to components and services, the temporary unavailability of a service, or timeouts that occur when a service is busy.

### Solution

In the cloud, transient faults should be expected and an application should be designed to handle them elegantly and transparently. Doing so minimizes the effects faults can have on the business tasks the application is performing. The most common way to address them is to introduce a retry mechanism.

### When to use

- An application talks to a remote service or resource whose faults are expected to be short-lived, so that repeating the request may well succeed.

### When not to use

- When a fault is likely to be long lasting, because this can affect the responsiveness of an application. The application might be wasting time and resources trying to repeat a request that's likely to fail.
- For handling failures that aren't due to transient faults, such as internal exceptions caused by errors in the business logic of an application.
- As an alternative to addressing scalability issues in a system. If an application experiences frequent busy faults, it's often a sign that the service or resource being accessed should be scaled up.
