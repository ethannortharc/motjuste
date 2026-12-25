---
id: mj-j6f8d1ga
slug: throttling-pattern
name:
  zh: 节流模式（限流）
  en: Throttling pattern
type: code-pattern
domains:
  - engineering/patterns/resource-management
  - engineering/patterns/cloud
definition:
  zh: 限制单位时间内系统处理的请求数量
  en: Limits how many requests a system will handle in a given period, protecting it from overload.
checklist:
  - id: p1
    zh: 限定时间窗口内可处理的请求数量上限
    en: Caps the number of requests processed within a defined time window
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 超出上限的请求被延迟或拒绝
    en: Requests over the limit are delayed or rejected
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 保护共享资源不被过多请求压垮
    en: Protects a shared resource from being overwhelmed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可按用户或客户端设限以保证公平使用
    en: Limits can be applied per user or client to ensure fair usage
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 阈值需调优以平衡资源保护与用户体验
    en: Thresholds are tuned to balance protection and user experience
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: rate-limiting-pattern
    boundary:
      zh: 限流侧重控制发往服务的请求速率，常是客户端或网关一侧的上限设置
      en: Rate Limiting focuses on regulating the rate of requests sent to a service within a time window, often as a fixed cap at the client or gateway.
    src: ai-draft-claude-sonnet-5-5
  - term: load-shedding-pattern
    boundary:
      zh: 负载削减模式是服务按自身过载程度主动丢弃部分请求，而非按固定配额限速
      en: Load Shedding pattern drops some requests based on the service's own measured overload, rather than enforcing a fixed quota.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Rate Limiting
    lang: en
    src: java-design-patterns
  - text: 限制请求频率
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口限流
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每秒最多请求数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 请求超限就拒绝
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: limit requests per second
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: API request cap
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: throttle requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Throttling
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Throttling pattern (rate limiting): cap requests per time window, delay or reject excess requests, and apply limits per client where fair usage matters. Tune thresholds to balance resource protection and user experience.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用节流模式（Throttling，即限流）：限定时间窗口内的请求数量，超出的请求予以延迟或拒绝，必要时按客户端分别设限。阈值需调优，以平衡资源保护与用户体验。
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
upstream_key: java-design-patterns:throttling
---

The Throttling Pattern, also known as Rate Limiting, limits the number of requests a system can process within a given time frame to prevent overload and ensure stability. It keeps the use of resources under control.

### In plain words

Throttling pattern is used to rate-limit access to a resource.

### When to use

- You need to protect resources from being overwhelmed by too many requests.
- You want to ensure fair usage of a service among multiple users.
- You need to maintain the quality of service under high load conditions.

### Trade-offs

- Prevents resource exhaustion, ensuring system stability.
- Helps in maintaining consistent performance and quality of service.
- Improves fault tolerance by avoiding system crashes under high load.
- May cause increased latency or delay in request processing.
- Requires careful tuning to balance between resource protection and user experience.
- Could lead to denial of service to legitimate users if not configured correctly.

Keywords: API design, Fault tolerance, Performance, Resilience, Scalability

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

The load on a cloud application varies over time based on active users and their activity. More users sign in during business hours, and the system runs computationally expensive analytics at the end of each month. Sudden bursts also occur. If processing demand exceeds available capacity, the system slows or fails. When the system has an agreed service level, that failure violates the SLO.

### Solution

An alternative to autoscaling is to cap resource use and throttle requests when usage exceeds that cap. The workload monitors its own resource use and throttles requests from one or more users when usage exceeds the threshold. The system continues to function and meet its SLOs.

### When to use

- To keep a system within its SLOs.
- To prevent a single tenant from monopolizing application resources.
- To handle bursts in activity.
- To limit the maximum resource level that a system needs.
- To reduce low-value compute during periods of high grid carbon intensity.

### Issues and considerations

- Make throttling decisions early. Throttling is an architectural decision that affects the whole system. Retrofitting it later is expensive.
- Align throttling limits with the component that saturates first.
- Pick a limiting algorithm intentionally. Match it to the tolerance of the component that you're protecting.
- Decide who the limit affects. Throttling at a coarse boundary, such as a regional gateway, can affect many unrelated users when only a few of them drive the load.
- Decide where the counter resides when one limit spans multiple nodes. Local counters are fast but undercount when the same caller reaches multiple replicas. A centralized counter in a shared store like Redis sees every request but adds latency to each decision. To approximate a global rate, divide the limit across replicas and reconcile periodically.
- Make throttling decisions quickly. The system must detect rising load, react, and return to normal after load eases. This process requires continuous performance instrumentation.
