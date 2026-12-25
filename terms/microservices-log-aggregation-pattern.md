---
id: mj-q5j5cs6j
slug: microservices-log-aggregation-pattern
name:
  zh: 日志聚合
  en: Microservices Log Aggregation
type: code-pattern
domains:
  - engineering/patterns/integration
definition:
  zh: 把各服务的日志集中收集、存储和分析
  en: Log Aggregation is a microservices design pattern that centralizes the collection, storage, and analysis of logs from multiple sources, facilitating efficient monitoring, debugging, and operational intelligence.
checklist:
  - id: p1
    zh: 多个服务的日志被收集到同一个中心位置
    en: Logs from multiple services are collected into one central place
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 收集到的日志被集中存储
    en: Collected logs are stored centrally
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可在同一处检索和分析日志
    en: Logs can be searched and analyzed from a single place
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 单个组件故障时日志数据仍可访问
    en: Log data stays available even if an individual component fails
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: microservices-aggregator-pattern
    boundary:
      zh: Aggregator 汇总的是多个服务的业务响应，而不是日志
      en: Aggregator combines business responses from multiple services, not logs
    src: ai-draft-claude-sonnet-5-5
  - term: gateway-aggregation-pattern
    boundary:
      zh: 网关聚合把多个请求合并为一个请求，与日志收集无关
      en: Gateway Aggregation merges multiple requests into one and has nothing to do with log collection
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Microservices Log Aggregation pattern
    lang: en
    src: java-design-patterns
  - text: Centralized Logging
    lang: en
    src: java-design-patterns
  - text: Log Management
    lang: en
    src: java-design-patterns
  - text: 集中式日志
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 日志集中管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一日志平台
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把日志汇总到一起
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: collect all service logs in one place
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Log Aggregation: collect logs from all services into a central store where they can be searched and analyzed, and keep log data available even if individual components fail.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用日志聚合（Log Aggregation）：把所有服务的日志收集到中心存储，统一检索和分析，并保证个别组件故障时日志仍可访问。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/k8s-logs
    prompt: 'Twelve microservices on Kubernetes write logs to local files, and debugging an incident takes hours. Write the design and the key configuration. Approach: {{term}}.'
    output: outline
    zh: Kubernetes 上的 12 个微服务把日志写在本地文件里，排查一次故障要几个小时，写出设计和关键配置，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:microservices-log-aggregation
---

Log Aggregation is a microservices design pattern that centralizes the collection, storage, and analysis of logs from multiple sources, facilitating efficient monitoring, debugging, and operational intelligence.

### In plain words

The Log Aggregation design pattern centralizes the collection and analysis of log data from multiple applications or services to simplify monitoring and troubleshooting.

### When to use

- Microservices log aggregation is essential in distributed systems for better management and analysis of log data.
- Applicable in environments where compliance and auditing require consolidated log data.
- Beneficial in systems that require high availability and resilience, ensuring that log data is preserved and accessible despite individual component failures.

### Trade-offs

- Centralizing logs in a microservices environment improves debuggability and traceability across multiple services.
- Enhances monitoring capabilities by providing a centralized platform for log analysis.
- Facilitates compliance with regulatory requirements for log retention and auditability.
- Introduces a potential single point of failure if the log aggregation system is not adequately resilient.
- Can lead to high data volumes requiring significant storage and processing resources.

Keywords: Data processing, Decoupling, Enterprise patterns, Fault tolerance, Messaging, Microservices, Performance, Scalability
