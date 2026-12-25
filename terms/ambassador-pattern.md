---
id: mj-31m9cjq4
slug: ambassador-pattern
name:
  zh: 大使模式
  en: Ambassador pattern
type: code-pattern
domains:
  - engineering/patterns/integration
  - engineering/patterns/cloud
definition:
  zh: 放在客户端旁边的辅助服务，代为处理重试、日志、监控等网络杂务
  en: A helper service placed beside a client that handles network chores such as retries, logging and monitoring on its behalf.
checklist:
  - id: p1
    zh: 客户端一侧有一个辅助服务实例
    en: A helper service instance sits on the client side
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 监控、日志、路由等通用功能被转移到其中
    en: Common functions like monitoring, logging and routing are moved into it
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对共享资源的请求经由该辅助服务
    en: Requests to the shared resource go through the helper
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端或服务的核心业务逻辑不变
    en: Core business logic of the client or service is untouched
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: proxy-pattern
    boundary:
      zh: 代理模式是控制对某个对象的访问，不专指把监控日志等通用功能分离出来
      en: Proxy pattern controls access to an object and is not specifically about offloading monitoring or logging.
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器是给对象动态增加职责，而非另起一个辅助服务实例
      en: Decorator pattern dynamically adds responsibilities to an object rather than running a separate helper service.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 客户端代理辅助服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 边车式辅助代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 代办日志监控的小服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ambassador service
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: helper service for logging and routing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: client-side helper proxy
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Ambassador
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Ambassador pattern: put a helper service instance next to the client to handle monitoring, logging, and routing for calls to the shared resource.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用大使模式(Ambassador pattern):在客户端旁放一个辅助服务实例，代为处理对共享资源调用的监控、日志和路由。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
    - decorator-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:ambassador
---

The Ambassador Pattern helps offload common functionalities such as monitoring, logging, and routing from a shared resource to a helper service instance, enhancing performance and maintainability in distributed systems.

### In plain words

A helper beside the client makes the calls to the remote service for it, and adds retries, latency checks and logging on the way.

### When to use

- Cloud native and microservice systems: monitoring, logging and securing the calls between services.
- Legacy System Integration: Facilitates communication with newer services by handling necessary but non-core functionalities.
- Performance Enhancement: Can be used to cache results or compress data to improve communication efficiency.
- Control access to another object
- Implement logging
- Implement circuit breaking
- Offload remote service tasks
- Facilitate network connection

### Trade-offs

- Separation of Concerns: Offloads cross-cutting concerns from the service logic, leading to cleaner, more maintainable code.
- Reusable Infrastructure Logic: The ambassador pattern allows the same logic (e.g., logging, monitoring) to be reused across multiple services.
- Improved Security: Centralizes security features like SSL termination or authentication, reducing the risk of misconfiguration.
- Flexibility: Makes it easier to update or replace infrastructure concerns without modifying the service code.
- Increased Complexity: Adds another layer to the architecture, which can complicate the system design and debugging.
- Potential Performance Overhead: The additional network hop can introduce latency and overhead, particularly if not optimized.
- Deployment Overhead: Requires additional resources and management for deploying and scaling ambassador services.

Keywords: API design, Decoupling, Fault tolerance, Proxy, Resilience, Scalability

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

Resilient cloud-based applications require features like circuit breaking, routing, metering and monitoring, and network-related configuration updates. If the development team doesn't maintain the code or can't easily modify it, it might be difficult or even impossible to update legacy applications or existing code libraries to add these features.

### Solution

Put client frameworks and libraries into an external process that acts as a proxy between your application and external services. To provide control over routing, resiliency, and security features and to avoid host-related access restrictions, deploy the proxy on the same host environment as your application. Use the ambassador pattern to standardize and extend instrumentation. The proxy can monitor performance metrics, like latency or resource usage, in the same host environment as the application.

### When to use

- You must build a common set of client connectivity features for multiple languages or frameworks.
- You must offload cross-cutting client connectivity concerns to infrastructure developers or other more specialized teams.
- You must support cloud or cluster connectivity requirements in a legacy application or an application that's difficult to modify.
- You must support protocols or connectivity patterns that API gateways, service meshes, or standard ingress and egress controls don't handle easily.

### When not to use

- Network request latency is critical. A proxy introduces minimal overhead, and this overhead might affect the application.
- Client connectivity features are consumed by a single language. In that case, a better option might be a client library that's distributed to the development teams as a package.
- Connectivity features can't be generalized and these features require deeper integration with the client application.
- Your application platform supports prebuilt solutions, like a service mesh, to handle mutual TLS (mTLS), traffic management, and policy capabilities. Use these solutions instead of creating a custom ambassador solution.

### Issues and considerations

- The proxy adds some latency overhead. Consider whether a client library that the application directly invokes is a better approach.
- Consider the possible impact of including generalized features in the proxy. For example, the ambassador could handle retries, but that approach might not be safe unless all operations are idempotent.
- Consider a mechanism that the client can use to pass some context to the proxy and back to the client. For example, include HTTP request headers to opt out of retry or specify the maximum number of times to retry.
- Consider how to package and deploy the proxy.
- Consider whether to use a single shared instance for all clients or an instance for each client.
