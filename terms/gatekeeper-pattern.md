---
id: mj-ha77ah9x
slug: gatekeeper-pattern
name:
  zh: 守门人模式
  en: Gatekeeper pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 用专门组件在客户端与服务之间代理并校验请求
  en: Protect applications and services by using a dedicated component to broker requests between clients and the application or service.
checklist:
  - id: p1
    zh: 有专门的外观层面向客户端，与处理代码分离
    en: A dedicated façade tier faces clients, separate from the processing code
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 负责校验并清理请求
    en: It validates and sanitizes requests
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 只有通过的请求经内部端点、队列或代理转发
    en: Only approved requests are routed on via an internal endpoint, queue or broker
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端不能直接访问存储或业务组件
    en: Clients never reach storage or the workload components directly
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gateway-pattern
    boundary:
      zh: 网关模式侧重简化接口集成和访问，而非隔离并校验不可信请求
      en: Gateway pattern simplifies API integration and access rather than isolating and validating untrusted requests.
    src: ai-draft-claude-sonnet-5-5
  - term: valet-key-pattern
    boundary:
      zh: 代客钥匙模式是给客户端受限令牌直接访问资源，绕过中间代理
      en: Valet Key pattern gives clients a restricted token for direct resource access, bypassing a broker.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 请求守卫
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 前置校验层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 门卫模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全代理层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: security front tier for requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Gatekeeper
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Apply the Gatekeeper pattern: put a dedicated façade between clients and the service that validates requests and forwards only approved ones through an internal endpoint or queue, so clients never touch storage directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用守门人模式（Gatekeeper）：在客户端与服务之间放一个专用外观层，校验请求并只把通过的请求经内部端点或队列转发，客户端不直接接触存储。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:gatekeeper
---

### Context and problem

Many cloud services expose endpoints that allow client applications to call their APIs across the internet or another untrusted network. The code that implements the APIs triggers or performs several tasks, including but not limited to authentication, authorization, parameter validation, and some or all request processing. The API code is likely to access storage and other services on the client's behalf.

### Solution

One solution to this problem is to decouple the code that implements public endpoints from the code that processes requests and accesses storage. Decouple the code by using a façade tier that interacts with clients and routes approved requests through an internal endpoint, queue, or broker to the workload components that handle the business operation. The diagram provides a high-level overview of this pattern.

### When to use

- You handle sensitive information.
- You expose services that require strong protection from malicious traffic.
- You perform mission-critical operations that can't tolerate direct exposure of back-end services.
- You need request validation and sanitization to be separated from core business processing.

### When not to use

- You can satisfy security and validation requirements through built-in platform controls on the back-end service without adding a dedicated gatekeeper tier.
- Added network hops and validation latency violate strict end-to-end latency requirements.

### Issues and considerations

- Ensure that the trusted hosts expose only internal or protected endpoints that only the gatekeeper uses. The trusted hosts shouldn't expose any external endpoints or interfaces.
- The gatekeeper must run in a limited-privilege mode. In practice, host the gatekeeper and trusted back end on separate compute boundaries, and keep back-end endpoints private.
- The gatekeeper shouldn't perform processing related to the application or services or access data. Its function is solely to validate and sanitize requests. The trusted hosts might need to perform extra request validation, but the gatekeeper should perform the core validation.
- Use a secure communication channel like HTTPS, Secure Sockets Layer (SSL), or Transport Layer Security (TLS) between the gatekeeper and the trusted hosts or tasks where possible. However, some hosting environments don't support HTTPS on internal endpoints.
- Adding the extra layer to implement the Gatekeeper pattern is likely to affect performance because of the extra processing and network communication required.
- The gatekeeper can be a single point of failure (SPoF). To minimize the impact of a failure, consider deploying redundant instances and using an autoscaling mechanism to ensure capacity and maintain availability.
