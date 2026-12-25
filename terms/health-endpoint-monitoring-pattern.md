---
id: mj-4nfh79vb
slug: health-endpoint-monitoring-pattern
name:
  zh: 健康端点监控
  en: Health Endpoint Monitoring
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 应用暴露检查端点，供外部工具定时访问查看状态
  en: Implement functional checks in an application that external tools and services can access at regular intervals through exposed endpoints.
checklist:
  - id: p1
    zh: 应用暴露专门的健康检查端点
    en: The application exposes a dedicated health endpoint
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 请求时端点执行必要的检查
    en: The endpoint performs the necessary checks when requested
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 返回应用状态的指示
    en: It returns an indication of the application's status
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 外部工具定期调用该端点
    en: External tools call it at regular intervals
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: health-check-pattern
    boundary:
      zh: 健康检查模式是更宽泛的服务健康监测思路，不限定必须用外部访问的端点
      en: Health Check pattern is the broader idea of monitoring service health, not limited to externally polled endpoints.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Health Endpoint Monitoring pattern
    lang: en
    src: azure-architecture-center
  - text: 健康检查接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: /health 接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 探活接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 定时探测接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: health endpoint
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: /health check endpoint
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add health endpoint monitoring: expose an endpoint that runs the necessary functional checks and returns the application''s status, so external monitoring tools can call it at regular intervals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 添加健康端点监控（Health Endpoint Monitoring）：暴露一个端点，执行必要的功能检查并返回应用状态，供外部监控工具定期调用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:health-endpoint-monitoring
---

### Context and problem

Monitoring web applications and back-end services is a good practice, and business requirements often mandate it to verify that services remain available and perform correctly.

### Solution

Implement health monitoring by sending requests to an endpoint on your application. The application performs the necessary checks and returns an indication of its status.

### When to use

- You need to verify that websites and web applications are available.
- You need to check that websites and web applications operate correctly.
- You need to monitor middle-tier or shared services to detect and isolate failures that can disrupt other applications.

### When not to use

- The components you need to monitor don't expose a compatible health interface that a monitoring tool can reach. In these cases, use platform-level metrics, log-based alerts, or internal heartbeat mechanisms instead.
- No meaningful health signal can be produced without degrading the application. If health verification requires heavyweight operations such as running extended database queries, invoking expensive downstream services, or performing full integration tests on every probe request, the check itself can reduce availability or exceed monitoring timeouts. In these cases, rely on existing instrumentation data such as error rates, performance counters, and dependency telemetry that the application already collects during normal operation.
- You only need to confirm that a process or host is running, not that the application is behaving correctly. A platform-managed transport-level probe can be sufficient when there's no application-specific logic, dependency chain, or functional behavior to verify.

### Issues and considerations

- Response validation. Determine whether a basic success result, such as an HTTP 200 (OK) status code, is sufficient to verify that the application is working correctly. A protocol-level result provides a basic measure of application availability but supplies little information about operations, trends, and possible upcoming problems.
- Number of endpoints. Determine the number of endpoints to expose for an application. One approach is to expose at least one endpoint for the core services that the application uses and another for lower-priority services. If you use this approach, you can assign different levels of importance to each monitoring result. Also consider exposing one endpoint for each core service to increase monitoring granularity. Each service might require a different level of uptime and response time.
- Shared versus dedicated endpoints. Decide whether to use the same endpoint for monitoring and for general access. You can use a dedicated path, such as /health, on the general access endpoint to verify that it's reachable. Prefer read-only checks that don't change production data or trigger downstream workflows. If a synthetic transaction must change state, use isolated test accounts and data, prevent real-world side effects, and clean up the test data.
- Type of information to collect. Determine what information the service should return in response to monitoring requests. Basic probes might evaluate only the protocol-level status, while other monitoring tools can also validate response content. Choose a tool that supports the required validation. You might need a custom monitoring utility for application-specific response formats.
- Cascading failure from deep probes. A deep readiness probe that contacts an unreliable or slow dependency can report the instance as unhealthy even though the application itself is functioning. If the load balancer or orchestrator removes those instances, the result is a cascading failure where the monitoring mechanism reduces availability. Mitigate this risk by applying dependency-specific timeouts within the probe, using circuit-breaker logic for unreliable dependencies, or degrading the health status gracefully (for example, reporting degraded rather than unhealthy when a noncritical dependency is unavailable).
- Caching the endpoint status. Running the health check frequently might be expensive. For example, if the health status is reported through a dashboard, you don't want every request to the dashboard to trigger a health check. Instead, the system can periodically check health and cache the status, then expose an endpoint that returns the cached result.
