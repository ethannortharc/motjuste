---
id: mj-hbbb2qas
slug: chain-of-responsibility-pattern
name:
  zh: 责任链模式
  en: Chain of Responsibility pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 请求沿对象链传递，直到有对象处理它
  en: Passes a request along a series of handlers until one of them deals with it, so the sender need not know which.
checklist:
  - id: p1
    zh: 多个处理者对象共用同一处理接口
    en: Multiple handler objects share a common handler interface
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个处理者持有下一个处理者的引用
    en: Each handler holds a reference to the next handler
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 请求沿链传递直到某个处理者处理它
    en: A request is passed along the chain until one handler handles it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发送者不知道具体由哪个处理者处理
    en: The sender does not know which concrete handler will process the request
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 链可以动态组装或调整
    en: The chain can be assembled or changed dynamically
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: decorator-pattern
    boundary:
      zh: 装饰器是层层包装并都参与增强行为，而责任链通常由某一个处理者处理后即停止
      en: Decorator pattern wraps an object so every layer adds behavior, whereas a chain usually stops once one handler handles the request.
    src: ai-draft-claude-sonnet-5-5
  - term: pipeline-pattern
    boundary:
      zh: 管道让数据依次经过每个阶段，每阶段都处理；责任链找到合适处理者就可终止
      en: Pipeline pattern sends data through every stage in order, while a chain can end as soon as a suitable handler handles the request.
    src: ai-draft-claude-sonnet-5-5
  - term: command-pattern
    boundary:
      zh: 命令把请求封装成对象，指定接收者，不沿链传递
      en: Command pattern encapsulates a request as an object for a specific receiver instead of passing it along a chain
    src: ai-draft-claude-sonnet-5-5
  - term: mediator-pattern
    boundary:
      zh: 中介者让对象通过中心协调者通信，而不是沿链传递请求
      en: Mediator pattern has objects communicate via a central coordinator rather than passing a request along a chain
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Chain of Command
    lang: en
    src: java-design-patterns
  - text: Chain of Objects
    lang: en
    src: java-design-patterns
  - text: Responsibility Chain
    lang: en
    src: java-design-patterns
  - text: 责任链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 处理链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一个接一个传递请求的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 审批链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pass request along handlers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: handler chain
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: chain of handlers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Chain of Responsibility Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 职责链模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 处理者链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 层层传递请求的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 类似中间件的链式处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 击鼓传花式处理请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: middleware chain
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Chain of Responsibility
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Chain of Responsibility pattern: give handlers a common interface and a link to the next handler, pass the request along the chain until one handles it, and keep the sender unaware of the concrete handler.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用责任链模式（Chain of Responsibility）：让各处理者实现同一接口并持有下一个处理者的引用，请求沿链传递直到有处理者处理，发送者不需知道具体处理者。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Chain of Responsibility pattern: give handlers a common interface and a link to the next handler, so each either handles the request or forwards it, and the sender doesn''t know the receiver.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 责任链模式（Chain of Responsibility）：处理者共享统一接口并持有下一个处理者，各自处理或转发请求，发送者不知道具体接收者。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - composite-pattern
    - decorator-pattern
    - gof-design-patterns
    - mediator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:chain-of-responsibility
merged_from:
  - mj-jszhd46p
---

The Chain of Responsibility pattern is a behavioral design pattern that decouples the sender of a request from its receivers by giving more than one object a chance to handle the request. The receiving objects are chained and the request is passed along the chain until an object handles it.

### In plain words

It helps to build a chain of objects. A request enters from one end and keeps going from an object to another until it finds a suitable handler.

### When to use

- More than one object may handle a request, and the handler isn't known a priori. The handler should be ascertained automatically.
- You want to issue a request to one of several objects without specifying the receiver explicitly.
- The set of objects that can handle a request should be specified dynamically.

### Trade-offs

- Reduced coupling. The sender of a request does not need to know the concrete handler that will process the request.
- Increased flexibility in assigning responsibilities to objects. You can add or change responsibilities for handling a request by changing the members and order of the chain.
- Allows you to set a default handler if no concrete handler can handle the request.
- It can be challenging to debug and understand the flow, especially if the chain is long and complex.
- The request might end up unhandled if the chain doesn't include a catch-all handler.
- Performance concerns might arise due to potentially going through several handlers before finding the right one, or not finding it at all.

Keywords: Decoupling, Event-driven, Gang of Four, Messaging

### More key points

- A common handler interface exists with a method to handle requests
- Each handler holds a reference to the next handler
- A handler either processes the request or forwards it to the next
- The sender does not know which handler will process the request
- The chain can be composed or reordered dynamically
