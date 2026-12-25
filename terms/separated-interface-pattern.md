---
id: mj-h1crqnsz
slug: separated-interface-pattern
name:
  zh: 分离接口（Separated Interface）
  en: Separated Interface
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把接口和实现放在不同包里，调用方只依赖接口
  en: Places an interface in a different package from its implementation so clients depend only on the interface.
checklist:
  - id: p1
    zh: 接口定义在与实现分开的包中
    en: The interface is defined in a package separate from its implementation
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端代码只依赖接口，不依赖具体实现
    en: Client code depends only on the interface, not on the implementation
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可替换实现或按部署切换，无需修改客户端
    en: Implementations can be swapped or vary between deployments without changing clients
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 测试时可用模拟实现替换
    en: Mock implementations can be substituted for testing
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dependency-injection-pattern
    boundary:
      zh: 依赖注入关注对象依赖如何被提供，而不是接口放在哪个包
      en: Dependency Injection is about how dependencies are supplied to an object, not where the interface is packaged.
    src: ai-draft-claude-sonnet-5-5
  - term: bridge-pattern
    boundary:
      zh: 桥接让抽象和实现两条层次独立变化，而不只是把接口分包
      en: Bridge pattern lets an abstraction hierarchy and implementation hierarchy vary independently, rather than just packaging the interface apart.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Separated Interface pattern
    lang: en
    src: java-design-patterns
  - text: API Segregation
    lang: en
    src: java-design-patterns
  - text: Client-Server Interface
    lang: en
    src: java-design-patterns
  - text: 接口实现分包
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口和实现分开放
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口独立成包
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: interface in separate package
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: decouple interface from implementation
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Separated Interface pattern: define the interface in its own package, separate from the implementation. Clients depend only on the interface so implementations can be swapped or mocked.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用分离接口（Separated Interface）模式：把接口定义在独立于实现的包中，客户端只依赖接口，以便替换实现或使用模拟实现。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - bridge-pattern
    - dependency-injection-pattern
tasks:
  - id: code-pattern/order-email
    prompt: 'Write a Go module for an order service that sends confirmation emails, where the email provider may change later. Show the package layout and the code. Under 120 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个会发确认邮件的 Go 订单模块，邮件服务商以后可能更换，给出包结构和代码（120 行以内），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:separated-interface
---

The Separated Interface design pattern defines a client interface in a separate package from its implementation to allow for easier swapping of implementations and better separation of concerns.

### In plain words

Defines a client interface separate from its implementation to allow for flexible and interchangeable components.

### When to use

- Use when you want to decouple the interface of a component from its implementation.
- Particularly effective in large systems where separate teams handle different components.
- Ideal when the implementation might change over time or vary between deployments.

### Trade-offs

- Enhances flexibility by allowing multiple implementations to coexist.
- Facilitates testing by allowing mock implementations.
- Improves maintainability by isolating changes to specific parts of the code.
- Initial setup might be more complex.
- May lead to increased number of classes and interfaces in the codebase.

Keywords: API design, Decoupling, Interface
