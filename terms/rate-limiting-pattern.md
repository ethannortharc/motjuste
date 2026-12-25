---
id: mj-xdqkfs48
slug: rate-limiting-pattern
name:
  zh: 限流
  en: Rate Limiting
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/patterns/cloud
definition:
  zh: 限制一段时间内服务可处理的请求数量
  en: Limits how many requests may be sent to a service in a given time, so that its resources are not used up.
checklist:
  - id: p1
    zh: 为特定时间窗口设定最大请求数
    en: A maximum request count is defined for a specific time window
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 按客户端、密钥或服务统计请求数
    en: Incoming requests are counted per client, key, or service
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 超出限额的请求被延迟或拒绝
    en: Requests beyond the limit are delayed or rejected
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 限额可调整，以匹配容量和公平性需求
    en: Limits are tunable to match capacity and fairness needs
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: backpressure-pattern
    boundary:
      zh: 背压让下游反向告知上游放慢速度，而非按固定窗口设限
      en: Backpressure pattern has downstream signal upstream to slow down, rather than enforcing a fixed per-window cap.
    src: ai-draft-claude-sonnet-5-5
  - term: retry-pattern
    boundary:
      zh: 重试是请求失败后再次发送，限流是控制请求发送量
      en: Retry pattern resends failed requests; rate limiting caps how many requests are allowed.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Rate Limiting pattern
    lang: en
    src: java-design-patterns
  - text: Throttling
    lang: en
    src: java-design-patterns
  - text: Request Limiting
    lang: en
    src: java-design-patterns
  - text: API Rate Limiting
    lang: en
    src: java-design-patterns
  - text: 请求限流
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口限流
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 限制访问频率
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每分钟最多多少次请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: limit requests per minute
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: API request cap
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Rate Limiting pattern: cap the number of requests a client or service may make within a defined time window, and delay or reject requests over the limit to prevent overload.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用限流（Rate Limiting）模式：为客户端或服务设定时间窗口内的最大请求数，超出限额的请求予以延迟或拒绝，以防止过载。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
    - retry-pattern
    - throttling-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:rate-limiting-pattern
---

To regulate the number of requests sent to a service in a specific time window, avoiding resource exhaustion and ensuring system stability. This is especially useful in distributed and cloud-native architectures.

### In plain words

Regulate the number of requests a system handles within a time frame to protect availability and performance.

### When to use

- APIs receiving unpredictable traffic
- Shared cloud resources (e.g., DB, compute)
- Services requiring fair client usage
- Preventing DoS or abuse

### Trade-offs

- Protects backend from overload
- Fair distribution of resources
- Better user experience under load
- May delay valid requests
- Requires tuning of limits
- Could create bottlenecks if misused

Keywords: Resilience, System Overload Protection, API Throttling, Concurrency, Cloud Patterns

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

Performing large numbers of operations against a throttled service can result in increased traffic and reduced throughput, because you need to track rejected requests and then retry the operations. As the number of operations increases, a throttling limit might require multiple passes of resending data, which results in a larger performance impact.

### Solution

Rate limiting can reduce your traffic and potentially improve throughput by reducing the number of records sent to a service over a given period of time.

### When to use

- You need to reduce throttling errors raised by a rate-limited service.
- You want to minimize traffic, as compared to naive retry-on-error approaches.
- You need to reduce memory consumption by dequeuing records only when there's sufficient capacity to process them.

### When not to use

- The operation requires immediate, synchronous completion with very low latency and can't tolerate queuing or deferred processing.
- The primary bottleneck isn't request rate, but instead is concurrency or resource contention (for example, CPU saturation or long-running in-flight work). In these cases, scaling or concurrency controls are more appropriate.

### Issues and considerations

- Although the Rate Limiting pattern can reduce the number of throttling errors, your application still needs to properly handle any throttling errors that might occur.
- Ensure that retries are coordinated with rate limiting. Blind or overly aggressive retries can increase load and create retry storms, so propagate back-pressure signals (for example, HTTP 429 with Retry-After) and use a limited number of retries with small random delays between attempts.
- If your application has multiple workstreams that access the same throttled service, you need to integrate all of them into your rate limiting strategy. For instance, you might support bulk loading records into a database but also querying for records in that same database. You can manage capacity by ensuring that all workstreams are gated through the same rate limiting mechanism. Alternatively, you might reserve separate pools of capacity for each workstream.
- The throttled service might be used in multiple applications. In some cases, it's possible to coordinate that usage. If you start to see a larger than expected number of throttling errors, that increased number might indicate contention between applications accessing a service. In this case, you might need to consider temporarily reducing the throughput imposed by your rate limiting mechanism until the usage from other applications decreases.
