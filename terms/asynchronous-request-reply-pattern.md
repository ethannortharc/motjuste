---
id: mj-xt1sxed9
slug: asynchronous-request-reply-pattern
name:
  zh: 异步请求-响应（Asynchronous Request-Reply）
  en: Asynchronous Request-Reply
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 后端异步处理，前端通过轮询等方式拿到明确结果
  en: Decouple back-end processing from a front-end host when back-end processing needs to run asynchronously but the front end needs a clear response.
checklist:
  - id: p1
    zh: 后端处理异步运行，与前端宿主解耦
    en: The back-end work runs asynchronously, decoupled from the front-end host.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端仍能得到关于结果的明确响应
    en: The client still receives a clear response about the outcome.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端可查询进度或结果，例如 HTTP 轮询
    en: The client can check progress or result, for example by HTTP polling.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: event-based-asynchronous-pattern
    boundary:
      zh: 基于事件的异步模式通过事件通知任务完成，而不是客户端轮询
      en: Event-Based Asynchronous pattern signals completion with events rather than client polling
    src: ai-draft-claude-sonnet-5-5
  - term: async-method-invocation-pattern
    boundary:
      zh: 异步方法调用是进程内的异步调用，不涉及前后端 HTTP 请求与响应
      en: Async Method Invocation is in-process asynchronous calling, not a front-end/back-end HTTP request and reply
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Asynchronous Request-Reply pattern
    lang: en
    src: azure-architecture-center
  - text: 提交任务后轮询结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异步接口轮询
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先返回再查结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 长任务查询接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: poll for async API result
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: async HTTP job status endpoint
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Asynchronous Request-Reply pattern: run back-end processing asynchronously, decoupled from the front-end host, while giving the client a clear way to get the response, such as HTTP polling.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用异步请求-响应（Asynchronous Request-Reply）模式：后端异步处理并与前端宿主解耦，同时给客户端一个明确获取结果的方式，例如 HTTP 轮询。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:asynchronous-request-reply
---

### Context and problem

In modern application development, client applications often depend on remote APIs to provide business logic and compose functionality. Many applications run code in a web browser, and other environments also host client code. The APIs might relate directly to the application or operate as shared services from an external service. Most API calls use HTTP or HTTPS and follow REST semantics.

### Solution

One solution to this problem is to use HTTP polling. Polling works well for client-side code when callback endpoints are unavailable or when long-running connections add too much complexity. Even when callbacks are possible, the extra libraries and services that they require can increase complexity.

### When to use

- You work with client-side code, like browser applications, and those constraints make callback endpoints difficult to provide, or long-running connections add too much complexity.
- You call a service that uses only the HTTP protocol and the return service can't send callbacks because of firewall restrictions on the client side.
- You integrate with workloads that don't support modern callback mechanisms like WebSockets or webhooks.

### When not to use

- You can use a service built for asynchronous notifications instead.
- Responses must stream in real time to the client. Consider using Server-Sent Events (SSEs), which provide a lightweight, HTTP-native, unidirectional push channel from server to client without requiring the client to poll.
- The client needs to collect many results, and the latency of those results is important. Consider using a message broker instead.
- Server-side persistent network connections like WebSockets or SignalR are available. You can use these connections to notify the caller of the result.
- The network design supports open ports to receive asynchronous callbacks or webhooks.

### Issues and considerations

- Multiple ways exist to implement this pattern over HTTP, and upstream services don't always use the same semantics. For example, some implementations don't use a separate status endpoint. Instead, the client polls the target resource URL directly and receives HTTP 404 (Not Found) until the resource is created. This response is generated because the resource doesn't exist yet. However, this approach can be unclear because invalid request IDs also return HTTP 404. A dedicated status endpoint that returns HTTP 200 with a status body, as described in this pattern, avoids this confusion.
- An HTTP 202 response indicates where the client polls and how often. It should include the following headers.
- Consider including the following fields in the status endpoint response.
- You might need to use a processing proxy to adjust the response headers or payload, depending on the underlying services that you use.
- If the status endpoint redirects after completion, use HTTP 303 (See Other). A 303 instructs the client to issue a GET request to the redirect URL, regardless of the original request method. This behavior is the correct semantic for this pattern because the client is retrieving a distinct result resource, not resubmitting the original operation. HTTP 302 (Found) doesn't guarantee a method change. Some clients replay the original method on redirect. This behavior can cause unintended side effects, such as duplicate POST requests.
- After the server successfully processes the request, the resource that the Location header specifies returns an HTTP status code like 200, 201 (Created), or 204 (No Content).
