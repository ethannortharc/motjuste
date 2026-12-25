---
id: mj-ypehpvrz
slug: load-shedding-pattern
name:
  zh: 负载削减模式
  en: Load Shedding pattern
type: code-pattern
domains:
  - engineering/patterns/resilience
definition:
  zh: 服务过载时立即拒绝多余请求以保持响应
  en: Keep a service responsive when it receives more work than it can handle by measuring its own load and rejecting excess requests immediately, before they consume threads, memory or connections.
checklist:
  - id: p1
    zh: 服务自行监测负载，如线程、连接、CPU
    en: The service measures its own load (e.g. threads, connections, CPU)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 超量请求在占用线程、内存或连接之前被立即拒绝
    en: Excess requests are rejected immediately, before consuming threads, memory or connections
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 被接受的请求仍以正常延迟处理
    en: Accepted requests are served with normal latency
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 被拒请求快速失败，调用方可重试或降级
    en: Rejected requests fail fast so callers can retry or degrade gracefully
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 优先丢弃最不重要的请求，保护关键流程
    en: Least important work is dropped first, protecting critical flows
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: queue-based-load-leveling-pattern
    boundary:
      zh: 基于队列的负载均衡用队列缓冲突发请求，延后处理而非拒绝
      en: Queue-Based Load Leveling buffers bursts in a queue and processes them later instead of rejecting them.
    src: ai-draft-claude-sonnet-5-5
  - term: backpressure-pattern
    boundary:
      zh: 背压是让下游向上游施压以降低生产速率，而非服务端直接丢弃请求
      en: Backpressure pattern signals producers to slow down, rather than the server dropping requests outright.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Overload protection
    lang: en
    src: java-design-patterns
  - text: Admission control
    lang: en
    src: java-design-patterns
  - text: Graceful degradation under load
    lang: en
    src: java-design-patterns
  - text: 过载直接拒绝请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 超载丢弃请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务满了就拒绝
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 过载保护
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: reject requests when overloaded
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: drop excess traffic
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fail fast under load
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Load Shedding
    lang: en
    src: java-design-patterns
  - text: 负载脱落
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Load Shedding pattern: the service measures its own load and immediately rejects excess requests before they consume threads, memory or connections. Drop the least important work first so accepted requests keep normal latency and callers can retry or degrade.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用负载脱落（Load Shedding）模式：服务监测自身负载，在请求占用线程、内存或连接前立即拒绝超量请求，优先丢弃最不重要的工作，使被接受的请求保持正常延迟，调用方可重试或降级。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:microservices-load-shedding
---

Keep a service responsive when it receives more work than it can handle by measuring its own load and rejecting excess requests immediately, before they consume threads, memory or connections. The requests that are accepted are served with normal latency, the rest fail fast so callers can retry or degrade gracefully.

### In plain words

When a service is at capacity, say no to new requests right away instead of letting them queue up and slow everything down. Drop the least important work first.

### When to use

- A service has a known capacity (threads, connections, CPU) and traffic can exceed it, for example during marketing campaigns, retry storms or when a downstream dependency slows down.
- Latency matters more than throughput: it is better to answer some callers quickly with an error than to answer everybody late.
- Requests differ in importance and you want to protect critical flows (checkout, health checks, control plane traffic) at the expense of best-effort work.
- Callers are able to retry with backoff or to degrade gracefully when they receive a rejection.

### Trade-offs

- Keeps latency predictable for the requests that are admitted instead of degrading every request.
- Prevents an overloaded service from exhausting memory, threads or connection pools and crashing.
- Stops overload from cascading: callers get an immediate answer and can fail over, degrade or back off.
- Priority-aware shedding protects the business-critical flows first.
- Some requests are deliberately rejected, so callers must be prepared to handle a rejection.
- Choosing capacity limits and priority thresholds requires measurement; limits that are too low waste capacity and limits that are too high do not protect the service.
- A static in-flight limit does not follow changes in hardware or in the cost of individual requests. Adaptive variants measure latency or CPU instead.
- Rejected callers that retry immediately can turn shedding into a retry storm, so shedding is usually combined with exponential backoff on the client side.

Keywords: Fault tolerance, Microservices, Performance, Resource management, Scalability
