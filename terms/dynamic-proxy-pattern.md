---
id: mj-g29c424m
slug: dynamic-proxy-pattern
name:
  zh: 动态代理
  en: Dynamic Proxy
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 运行时自动生成代理对象，拦截并增强方法调用
  en: Creates proxies for interfaces while the program runs, so that access to an object can be controlled or extended without writing each proxy by hand.
checklist:
  - id: p1
    zh: 代理在运行时生成，而非为每个接口手写
    en: Proxy is created at runtime, not hand-written per interface
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 方法调用由处理器拦截
    en: Method calls are intercepted by a handler
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不修改原类即可增加功能
    en: Extra behavior added without modifying the original class
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 典型用途：日志、事务、安全检查
    en: 'Typical uses: logging, transactions, security checks'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: proxy-pattern
    boundary:
      zh: 普通代理模式的代理类通常在编译期手写，动态代理在运行时生成
      en: The classic Proxy pattern usually has a hand-written proxy class; a dynamic proxy is generated at runtime.
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器侧重动态叠加职责，动态代理侧重拦截调用与控制访问
      en: Decorator pattern stacks responsibilities onto an object; a dynamic proxy intercepts calls and controls access.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dynamic Proxy pattern
    lang: en
    src: java-design-patterns
  - text: Runtime Proxy
    lang: en
    src: java-design-patterns
  - text: 运行时代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动生成代理类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 方法拦截代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: JDK 动态代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: method interceptor proxy
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: auto-generated proxy
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Dynamic Proxy: generate a proxy for the target interface at runtime and route every method call through a handler that adds logging, transactions or security checks, leaving the original class unchanged.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用动态代理（Dynamic Proxy）：在运行时为目标接口生成代理，所有方法调用经由处理器拦截，添加日志、事务或安全检查，且不修改原类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - proxy-pattern
    - decorator-pattern
    - facade-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:dynamic-proxy
---

To provide a flexible proxy mechanism capable of dynamically creating proxies for various interfaces at runtime, allowing for controlled access or functionality enhancement of objects.

### In plain words

The Dynamic Proxy Pattern is a specialized form of proxy, serving as a flexible and dynamic method to intercept and manipulate method calls. By utilizing dynamic proxies, developers can implement additional functionalities without modifying the original class code. This is particularly useful in scenarios requiring enhancement of existing functionalities.

### When to use

- You want to intercept calls to methods of an object at runtime for handling purposes such as logging, transaction management, or security checks.
- You need to create a proxy object for one or more interfaces dynamically at runtime without coding it explicitly for each interface.
- You aim to simplify complex systems by decoupling the client and the real object through a flexible proxy mechanism.

### Trade-offs

- Increased flexibility in code: Dynamic proxies offer a high degree of flexibility, allowing developers to create versatile and adaptable applications. By using dynamic proxies, software engineers can modify the behavior of methods at runtime, which is particularly useful in scenarios where the behavior of classes needs to be augmented or manipulated without altering their source code. This flexibility is crucial in developing applications that require dynamic response to varying conditions or need to integrate with systems where interfaces may change over time.
- Simplifying complex operations: Dynamic proxies excel in simplifying complex operations, particularly in the areas of cross-cutting concerns such as logging, transaction management, and security. By intercepting method calls, dynamic proxies can uniformly apply certain operations across various methods and classes, thereby reducing the need for repetitive code. This capability is particularly beneficial in large-scale applications where such cross-cutting concerns are prevalent. For example, adding logging or authorization checks across multiple methods becomes a matter of implementing these features once in an invocation handler, rather than modifying each method individually.
- Enhancing code maintainability: Maintainability is a key advantage of using dynamic proxies. They promote cleaner and more organized code by separating the core business logic from cross-cutting concerns. This separation of concerns not only makes the codebase more understandable but also easier to test and debug. When the business logic is decoupled from aspects like logging or transaction handling, any changes in these areas do not impact the core functionality of the application. As a result, applications become more robust and easier to maintain and update, which is crucial in the fast-paced environment of software development where requirements and technologies are constantly evolving.
- Separation of Concerns: Promotes separation of concerns by decoupling the client code from the actual handling of method calls.
- Performance overhead: The use of reflection and method invocation through proxies can introduce latency, especially in performance-critical applications. This overhead might be negligible in most cases, but it becomes significant in scenarios with high-frequency method calls.
- Complexity of debugging: Since dynamic proxies introduce an additional layer of abstraction, tracing and debugging issues can be more challenging. It can be difficult to trace the flow of execution through proxies, especially when multiple proxies are involved.
- Limited to interface-based programming: They can only proxy interfaces, not classes. This limitation requires careful design considerations, particularly in situations where class-based proxies would be more appropriate.
- Higher level of expertise: Developers are normally not a fan of “magic code” — code that works in a non-transparent or overly complex manner. Those unfamiliar with the proxy pattern or reflection might find the codebase more complex to understand and maintain, potentially leading to errors or misuse of the feature. This complexity can be perceived as a form of “magic” that obscures the underlying process, making the code less intuitive and more challenging to debug or extend. Therefore, while dynamic proxies are powerful, their use should be approached with caution and a thorough understanding of their inner workings.

Keywords: Decoupling, Dynamic typing, Enhancement, Extensibility, Proxy, Runtime
