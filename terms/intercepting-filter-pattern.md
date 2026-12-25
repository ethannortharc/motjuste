---
id: mj-8pdnqt8z
slug: intercepting-filter-pattern
name:
  zh: 拦截过滤器模式
  en: Intercepting Filter
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 请求到达前后依次经过多个过滤器处理的模式
  en: Passes each web request through a configurable chain of processors before and after the main handler, for shared concerns such as authentication.
checklist:
  - id: p1
    zh: 请求依次经过由多个过滤器组成的链
    en: Requests pass through a chain of multiple filters in sequence
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 过滤器在请求到达应用前执行，也可处理响应
    en: Filters run before the request reaches the application and can also process responses
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个过滤器处理一个横切关注点，如日志或认证
    en: Each filter handles one cross-cutting concern such as logging or authentication
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 过滤器相互独立，增删无需修改应用
    en: Filters are independent and can be added or removed without changing the application
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-responsibility-pattern
    boundary:
      zh: 责任链让处理者各自决定是否处理并可中断传递，不专指Web请求前后处理
      en: Chain of Responsibility pattern passes a request along handlers that may handle and stop it, not specifically web pre/post-processing.
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器是给单个对象动态添加职责，而非让请求依次穿过过滤链
      en: Decorator pattern wraps a single object to add responsibilities, rather than passing requests through a filter chain.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Intercepting Filter pattern
    lang: en
    src: java-design-patterns
  - text: 请求过滤链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拦截器链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Web请求前后处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 过滤器链模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: request filter chain
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pre and post processing filters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Intercepting Filter pattern: route each web request and response through a chain of independent filters, each handling one cross-cutting concern such as logging or authentication, before and after the core handler.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用拦截过滤器模式（Intercepting Filter）：让每个 Web 请求和响应在核心处理器前后依次经过一串独立过滤器，每个过滤器只处理一个横切关注点，如日志或认证。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - chain-of-responsibility-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:intercepting-filter
---

The Intercepting Filter Pattern is a design pattern that allows for efficient web request handling. This pattern enables the application of multiple filters in a filter chain to process and modify requests and responses.

### In plain words

The Intercepting Filter design pattern allows you to define processing steps (filters) that execute sequentially to handle and modify web requests and responses before they reach the application or are sent to the client.

### When to use

- In web applications to manage cross-cutting concerns.
- When you need to apply pre-processing and post-processing steps to requests and responses, typically in web applications.
- Suitable for handling cross-cutting concerns such as logging, authentication, data compression, and encryption transparently.

### Trade-offs

- Promotes separation of concerns by allowing filters to be independently developed, tested, and reused.
- Enhances flexibility through configurable filter chains.
- Simplifies application maintenance by centralizing control in filter management.
- Introducing many filters can lead to performance overhead due to the processing of each request and response through multiple filters.
- Debugging and tracing the request flow through multiple filters can be complex.

Keywords: API design, Decoupling, Layered architecture, Performance, Security, Web development
