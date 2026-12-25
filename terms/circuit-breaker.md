---
id: mj-343ys1tv
slug: circuit-breaker
name:
  zh: 熔断器模式
  en: Circuit Breaker pattern
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/resilience
  - engineering/patterns/cloud
definition:
  zh: 调用连续失败时自动切断请求、快速报错的保护机制
  en: Stops calls to a failing service after repeated errors and fails fast, giving that service time to recover.
checklist:
  - id: p1
    zh: 关闭状态：正常运行，调用照常通过，同时统计失败次数
    en: 'Closed state: Normal operation; calls pass through to the protected resource while the breaker counts failures'
  - id: p2
    zh: 打开状态：失败超过阈值后熔断，后续调用立即失败，不再真正调用，避免资源耗尽
    en: 'Open state: once failures cross the threshold, further calls fail at once without being made, so that resources are not used up'
  - id: p3
    zh: 半开状态：超时后放行试探调用，成功则关闭熔断器，失败则重新打开
    en: 'Half-open state: after a timeout a trial call is let through; success closes the breaker, failure opens it again'
  - id: p4
    zh: 失败阈值：触发熔断器从关闭变为打开的失败次数或比例
    en: 'Failure threshold: Configured count or rate of failures that trips the breaker from closed to open'
  - id: p5
    zh: 快速失败：对已知失败的调用立即返回错误，不再阻塞，释放线程和连接
    en: 'Fail-fast: Returning an error instantly instead of blocking on a call known to be failing, freeing threads and connections'
  - id: p6
    zh: 降级兜底：熔断打开时客户端返回缓存、默认值、排队请求或友好错误
    en: 'Fallback: The client-side strategy when the breaker is open — return cached data, a default, a queued request, or a graceful error'
  - id: p7
    zh: 组合使用：与超时、重试、舱壁隔离等稳定性模式搭配使用
    en: 'Composes with: Pairs with timeout (bound each call), retry (recover from transient faults), and bulkhead (isolate failures) as a stability-pattern set'
confusables:
  - term: bulkhead
    boundary:
      zh: 舱壁模式把资源分区隔离，限制故障波及范围，而不是按失败次数切断调用
      en: Bulkhead partitions resources into isolated pools to contain failures, rather than cutting calls after repeated failures
    src: ai-draft-claude-sonnet-5-5
  - term: health-endpoint-monitoring-pattern
    boundary:
      zh: 健康端点监控通过外部探测接口检查服务状态，并不拦截调用方的请求
      en: Health Endpoint Monitoring exposes endpoints for external checks of service status and does not block caller requests
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Circuit Breaker stability pattern
    lang: en
    src: semantic-anchors
  - text: Fault Tolerance Switch
    lang: en
    src: java-design-patterns
  - text: 服务熔断
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动断路保护
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 失败太多就停止调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 断路器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调用失败自动跳闸
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stop calling failing service
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fail-fast switch
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: trip after repeated failures
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Circuit Breaker
    lang: en
    src: semantic-anchors
  - text: 熔断器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Wrap the remote call in a Circuit Breaker with closed, open, and half-open states. Trip to open after a failure threshold, fail fast with a fallback, and probe recovery via a trial call after a reset timeout.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用熔断器（Circuit Breaker）包装远程调用，包含关闭、打开、半开三种状态：失败达到阈值后打开并快速失败、返回降级结果，超时后用试探调用检测是否恢复。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - fallacies-of-distributed-computing
    - cap-theorem
    - event-driven-architecture
    - residuality-theory
    - bulkhead
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: semantic-anchors:circuit-breaker
---

### Core concepts

- **Closed state:** Normal operation; calls pass through to the protected resource while the breaker counts failures
- **Open state:** Once failures cross the threshold the breaker trips; further calls fail immediately (fail-fast) without invoking the protected call, preventing resource exhaustion and cascading failure
- **Half-open state:** After a reset timeout the breaker tentatively lets a trial call through to probe whether the dependency has recovered; success closes the breaker, failure re-opens it
- **Failure threshold:** Configured count or rate of failures that trips the breaker from closed to open
- **Fail-fast:** Returning an error instantly instead of blocking on a call known to be failing, freeing threads and connections
- **Fallback:** The client-side strategy when the breaker is open — return cached data, a default, a queued request, or a graceful error
- **Composes with:** Pairs with timeout (bound each call), retry (recover from transient faults), and bulkhead (isolate failures) as a stability-pattern set

### When to use

- Calls across a network boundary to a remote service or dependency that can become slow or unavailable
- Microservice architectures where one failing service must not cascade into a system-wide outage
- Integrations with third-party APIs of uncertain reliability
- Any operation that can exhaust threads, connections, or other bounded resources while waiting on a stuck dependency
- Prompting an LLM to add resilience to inter-service communication

### Criticism and later changes

- Resilience4j is the maintained successor in the Java/Spring ecosystem and is recommended by Spring Cloud as the default circuit breaker
- In service mesh deployments, circuit breaking is increasingly handled at the infrastructure layer by the sidecar proxy (e.g. Envoy circuit breaking, used by Istio) rather than in application code

### Key proponents

Michael Nygard ("Release It!", Pragmatic Bookshelf, 2007), who introduced it as a stability pattern; Martin Fowler (bliki: CircuitBreaker), who popularized it further

Keywords: resilience, fault-tolerance, stability-pattern, microservices, fail-fast, feedback

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

The Circuit Breaker pattern is a design pattern that helps ensure fault tolerance and resilience in microservices and distributed systems. Using Circuit Breaker, it is possible to prevent a system from repeatedly trying to execute an operation likely to fail, allowing it to recover from faults and prevent cascading failures.

### In plain words

Circuit Breaker allows graceful handling of failed remote services. It's especially useful when all parts of our application are highly decoupled from each other, and failure of one component doesn't mean the other parts will stop working.

### When to use

- In distributed systems where individual service failures can lead to cascading system-wide failures
- For applications that interact with third-party services or databases that might become unresponsive or slow
- In microservices architectures where the failure of one service can affect the availability of others

### Trade-offs

- Prevents the system from performing futile operations that are likely to fail, thus saving resources
- Helps in maintaining the system stability and performance of the application during partial system failures
- Facilitates faster system recovery by avoiding the overwhelming of failing services with repeated requests
- The complexity of the system increases as the pattern requires additional logic to detect failures and manage the state of the circuit breaker
- May lead to system degradation if not properly configured, as legitimate requests might be blocked if the circuit is open
- Requires careful tuning of thresholds and timeout periods to balance between responsiveness and protection

Keywords: Cloud distributed, Fault tolerance, Microservices, Retry

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

In a distributed environment, calls to remote resources and services can fail because of transient faults. Transient faults include overcommitted or temporarily unavailable resources, slow network connections, or time-outs. These faults typically correct themselves after a short period of time. To help manage these faults, you should design a cloud application to use a strategy, such as the Retry pattern.

### Solution

The Circuit Breaker pattern helps prevent an application from repeatedly trying to run an operation that's likely to fail. This pattern enables the application to continue running without waiting for the fault to be fixed or wasting CPU cycles on determining that the fault is persistent. The Circuit Breaker pattern also enables an application to detect when the fault is resolved. If the fault is resolved, the application can try to invoke the operation again.

### When to use

- You want to prevent cascading failures by stopping excessive remote service calls or access requests to a shared resource if these operations are likely to fail.
- You want to route traffic intelligently based on real-time failure signals to enhance multiregion resilience.
- You want to protect against slow dependencies so that you can maintain your service-level objectives and avoid performance degradation from high-latency services.
- You want to manage intermittent connectivity problems and reduce request failures in distributed environments.

### When not to use

- You need to manage access to local private resources in an application, such as in-memory data structures. In this environment, a circuit breaker adds overhead to your system.
- You need to use it as a substitute for handling exceptions in the business logic of your applications.
- Well-known retry algorithms are sufficient and your dependencies are designed to handle retry mechanisms. In this scenario, a circuit breaker in your application might add unnecessary complexity to your system.
- Waiting for a circuit breaker to reset might introduce unacceptable delays.
- You have a message-driven or event-driven architecture, because they often route failed messages to a dead letter queue for manual or deferred processing. Built-in failure isolation and retry mechanisms are often sufficient.
- Failure recovery is managed at the infrastructure or platform level, such as with health checks in global load balancers or service meshes.

### Issues and considerations

- Exception handling: An application that invokes an operation through a circuit breaker must be able to handle the exceptions if the operation is unavailable. Exception management is based on the application. For example, an application might temporarily degrade its functionality, invoke an alternative operation to try to perform the same task or obtain the same data, or report the exception to the user and ask them to try again later.
- Types of exceptions: The reasons for a request failure can vary in severity. For example, a request might fail because a remote service crashes and requires several minutes to recover, or because an overloaded service causes a time-out. A circuit breaker might be able to examine the types of exceptions that occur and adjust its strategy based on the nature of these exceptions. For example, it might require a larger number of time-out exceptions to trigger the circuit breaker to the Open state compared to the number of failures caused by the unavailable service.
- Monitoring: A circuit breaker should provide clear observability into both failed and successful requests so that operations teams can assess system health. Use distributed tracing for end-to-end visibility across services.
- Recoverability: You should configure the circuit breaker to match the likely recovery pattern of the operation that it protects. For example, if the circuit breaker remains in the Open state for a long period, it can raise exceptions even if the reason for the failure is resolved. Similarly, a circuit breaker can fluctuate and reduce the response times of applications if it switches from the Open state to the Half-Open state too quickly.
- Failed operations testing: In the Open state, rather than using a timer to determine when to switch to the Half-Open state, a circuit breaker can periodically ping the remote service or resource to determine whether it's available. This ping can either attempt to invoke a previously failed operation or use a special health-check operation that the remote service provides. For more information, see Health Endpoint Monitoring pattern.
- Manual override: If the recovery time for a failing operation is extremely variable, you should provide a manual reset option that enables an administrator to close a circuit breaker and reset the failure counter. Similarly, an administrator can force a circuit breaker into the Open state and restart the time-out timer if the protected operation is temporarily unavailable.
