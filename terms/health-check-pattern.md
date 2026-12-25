---
id: mj-n0h8sz0e
slug: health-check-pattern
name:
  zh: 健康检查模式
  en: Health Check pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 主动检测服务是否正常，以便及早发现并处理故障
  en: Periodically probes a service to see whether it is working, so failures can be detected and handled quickly.
checklist:
  - id: p1
    zh: 主动监测每个服务的健康状况
    en: Each service's health is monitored proactively
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 能报告服务是否健康可用
    en: Reports whether a service is healthy and available
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 自动化系统可读取该状态
    en: Automated systems can read the status
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 状态用于负载均衡、故障转移或恢复
    en: Status drives load balancing, failover or recovery
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: health-endpoint-monitoring-pattern
    boundary:
      zh: 健康端点监控强调通过暴露的端点，让外部工具定期访问来检查
      en: Health Endpoint Monitoring emphasizes exposed endpoints that external tools poll at regular intervals.
    src: ai-draft-claude-sonnet-5-5
  - term: self-healing
    boundary:
      zh: 自愈是系统无需人工自行恢复，而不只是检测
      en: Self Healing is a system recovering from failure without human help, not just detecting it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Health Monitoring
    lang: en
    src: java-design-patterns
  - text: Service Health Check
    lang: en
    src: java-design-patterns
  - text: 服务健康检测
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务存活检查
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 探活
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务体检
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: service health monitoring
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: check if service is alive
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Health Check
    lang: en
    src: java-design-patterns
  - text: 健康检查
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement the Health Check pattern: each service proactively reports whether it is healthy and available, so automated systems can detect failures early and trigger load balancing, failover or recovery.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现健康检查模式（Health Check）：每个服务主动报告自身是否健康可用，让自动化系统及早发现故障，并触发负载均衡、故障转移或恢复。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:health-check
---

The Health Check pattern is designed to proactively monitor the health of individual software components or services, allowing for quick identification and remediation of issues that may affect overall system functionality in microservices architectures.

### In plain words

The Health Check Pattern is like a regular doctor's visit for services in a microservices architecture. It helps in early detection of issues and ensures that services are healthy and available.

### When to use

- Use when building microservices or distributed systems where it is crucial to monitor the health of each service.
- Suitable for scenarios where automated systems need to determine the operational status of services to perform load balancing, failover, or recovery operations.

### Trade-offs

- Improved system reliability through early detection of failures.
- Enhanced system availability by allowing for automatic or manual recovery processes.
- Simplifies maintenance and operations by providing clear visibility into system health.
- Additional overhead for implementing and maintaining health check mechanisms.
- May introduce complexity in handling false positives and negatives in health status reporting.

Keywords: Fault tolerance, Microservices, Monitoring, System health
