---
id: mj-0zda86da
slug: enterprise-integration-patterns
name:
  zh: 企业集成模式（EIP）
  en: Enterprise Integration Patterns (Hohpe/Woolf)
type: methodology
domains:
  - engineering/architecture
definition:
  zh: Hohpe 与 Woolf 总结的消息式系统集成模式目录
  en: A catalog of 65 messaging-based integration patterns by Hohpe and Woolf, built on comparing four integration styles.
checklist:
  - id: p1
    zh: 先选集成风格再选模式：先比较文件传输、共享数据库、远程过程调用和消息传递，再以耦合更松为由选择消息传递
    en: 'The Four Integration Styles Come Before Any Pattern: File Transfer, Shared Database, Remote Procedure Invocation and Messaging are compared first, and messaging is chosen for its looser coupling.'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 用目录里的名字称呼模式：设计的每个部分用目录中的名称，如消息通道、消息端点、基于内容的路由器、聚合器
    en: 'Patterns Are Named From the Catalog: Each part of the design uses the catalog''s names, such as Message Channel, Message Endpoint, Content-Based Router or Aggregator.'
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 转换格式而不是共享格式：系统之间放消息转换器或规范数据模型，任何系统都不必理解别人的格式
    en: 'Formats Are Translated, Not Shared: A Message Translator or a Canonical Data Model sits between the systems, so no system has to understand another''s format.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 管道与过滤器是基础隐喻：每个路由和转换模式都是接入管道的过滤器
    en: 'Pipes and Filters Is the Base Metaphor: Every routing and transformation pattern is a filter wired into a pipe.'
  - id: p5
    zh: 设计里考虑失败：用可靠投递、死信通道和幂等接收者处理丢失、失败和重复的消息
    en: 'Failure Is Designed In: Guaranteed Delivery, Dead Letter Channel and Idempotent Receiver cover lost, failed and duplicate messages.'
    src: ai-draft-claude-opus-5-5
  - id: p6
    zh: 图标语言：消息流用目录的图示画成通道和组件，设计可以当作一张图来读
    en: 'The Icon Language: The message flow is drawn as channels and components in the catalog''s notation, so the design can be read as a diagram.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: event-driven-architecture
    boundary:
      zh: 事件驱动架构是围绕事件的产生与响应组织系统的架构风格，EIP 是消息集成的具体模式目录
      en: Event-driven architecture is a style organizing systems around events; EIP is a catalog of concrete messaging integration patterns.
    src: ai-draft-claude-sonnet-5-5
  - term: fowler-patterns
    boundary:
      zh: PEAA 讲单个企业应用内部的架构模式，EIP 讲应用之间的消息集成
      en: PEAA covers architecture inside a single enterprise application; EIP covers messaging between applications.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Enterprise Integration Patterns
    lang: en
    src: semantic-anchors
  - text: EIP
    lang: en
    src: semantic-anchors
  - text: the Hohpe/Woolf patterns
    lang: en
    src: semantic-anchors
  - text: the messaging pattern language
    lang: en
    src: semantic-anchors
  - text: 消息集成模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Hohpe 集成模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息系统设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: EIP 模式目录
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: messaging patterns catalog
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Hohpe Woolf messaging patterns
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Enterprise Integration Patterns (Hohpe/Woolf): first justify the integration style (messaging over file transfer, shared database or RPC), then compose named patterns like Message Channel, Router and Translator as filters wired by pipes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用企业集成模式（Enterprise Integration Patterns，Hohpe/Woolf）：先论证集成风格（选择消息传递而非文件传输、共享数据库或 RPC），再用消息通道、路由器、转换器等命名模式，以管道与过滤器方式组合。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - event-driven-architecture
    - circuit-breaker
    - domain-driven-design
    - cqrs
tasks:
  - id: methodology/retail-integration
    prompt: 'A retailer must connect its order system, warehouse system and accounting package, which today exchange CSV files by email. Write the integration design. Approach: {{term}}.'
    output: outline
    zh: 一家零售商的订单、仓储、财务系统现在靠邮件互发 CSV，写出把它们连起来的集成设计，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:enterprise-integration-patterns
---

### Core concepts

- **The Four Integration Styles Come Before Any Pattern:** The book opens by comparing *File Transfer*, *Shared Database*, *Remote Procedure Invocation* and *Messaging*, and argues for messaging on the grounds of coupling -- in time, in location and in data format. That comparison belongs to it: naming EIP should produce the choice of style, not only a list of patterns. A design that never considered the other three styles has skipped the book's first chapter.
- **Sixty-Five Patterns in Six Categories:** The catalog states its own size: "This pattern catalog includes 65 integration patterns that we collected from integration projects and updated over two decades." The categories follow a message's journey -- *Messaging Channels*, *Message Construction*, *Message Routing*, *Message Transformation*, *Messaging Endpoints*, *System Management*. The categories are the usable abstraction; the full list of sixty-five is a reference, not something to recite.
- **The Handful That Carries Most Designs:** *Message Channel* -- the named pipe a sender writes to without knowing the receiver. *Message Router* -- a component that decides a message's destination from its content, keeping the decision out of both endpoints. *Message Translator* -- the seam where one system's format becomes another's. *Competing Consumers* -- several consumers on one channel, which is how messaging buys throughput and failover. *Dead Letter Channel* -- where a message goes when it cannot be delivered, so a failure becomes an inspectable object instead of a loss. *Canonical Data Model* -- one shared format at the boundary, so _n_ systems need _n_ translators and not _n²_.
- **Pipes and Filters Is the Base Metaphor:** Every routing and transformation pattern is a filter wired into a pipe. This is what makes the patterns composable: a Content Enricher followed by a Content-Based Router followed by a Splitter is a legitimate design, and each piece can be tested on its own.
- **Not the Same as Event-Driven Architecture:** Both are tied to the names Hohpe and Woolf, and the split matters. Event-driven architecture is an architectural *style*: the system reacts to events, state is distributed, consistency is eventual. EIP is the named *vocabulary* for building any messaging solution -- request/reply integration between a shop and an invoicing system is EIP territory and is not event-driven at all. Reach for EDA to decide how a system should behave; reach for EIP to name the parts once it does.
- **The Icon Language Is Part of Why It Travels:** Each pattern has a drawn symbol, and the site still distributes them: "You can create design documents using our icon language by downloading the Visio stencil or using the OmniGraffle stencil created by one of our readers." A pattern language with a notation gets drawn on whiteboards, and the names survive because the pictures do.

### Where it comes from

The book is _Enterprise Integration Patterns: Designing, Building, and Deploying Messaging Solutions_ by Gregor Hohpe and Bobby Woolf (Addison-Wesley, 2003). Its catalog of patterns is also on the web, at enterpriseintegrationpatterns.com.

### When to use

- Designing integration between systems you do not own, where the vocabulary has to be shared with another team
- Naming the parts of an existing messaging flow before changing it -- most undocumented integrations turn out to be a router plus two translators
- Error design: Dead Letter Channel, Invalid Message Channel and Idempotent Receiver answer questions that otherwise surface in production
- Deciding integration style at all, by making File Transfer, Shared Database and RPC explicit alternatives instead of defaults
- Reading Apache Camel or Spring Integration code and configuration, which use the pattern names as API

### Common misreadings

- ✗ "EIP means build an ESB" -- the patterns say nothing about where they run; the same Message Router can be a Camel route, a Lambda, a Kafka Streams stage or a switch statement
- ✗ "EIP is event-driven architecture" -- EIP covers request/reply and batch integration too; EDA is one style you can build with it
- ✗ "You need all 65" -- six categories and roughly six patterns carry most designs; the rest is a reference catalog
- ✗ "It is a 2003 book, so it is obsolete" -- the names map directly onto today's platforms; what aged are the code examples, not the patterns
- ✓ "EIP is the vocabulary for messaging design; EDA is a style" -- accurate, and the reason there are two names

### Criticism and later changes

- *James Lewis and Martin Fowler reject the architecture the patterns were usually implemented in.* Their definition of microservices turns against products that put much of the logic into the communication mechanism, the enterprise service bus above all, and asks for "smart endpoints and dumb pipes". Routing and transformation are integration patterns too; what the two object to is putting them into central middleware. Lewis and Fowler, "Microservices", 25 March 2014.
- *Hohpe's own follow-up names the gap: the patterns describe single messages, not conversations.* A request expects a response, an order leads to a payment, and when something goes wrong more messages are needed. Request-Response with Retry, Lease Renewal, Compensating Action and Tentative Operation belong to this second pattern language, still marked as work in progress (last update January 2017). Hohpe, "Conversation Patterns".
- *There is no second edition, and saying so is not a quibble.* The 2003 Addison-Wesley edition is still the only one. The _Conversation Patterns_ work is announced as Volume 2 of the series and remains unpublished, work in progress on the site rather than a shipped book (checked 2026-10-03). Cite "the 2003 edition" or "the online catalog"; never "the second edition".
- *The pattern count is confirmed, and the catalog is not the 2003 book.* The site states 65 patterns and carries the copyright line "© 2003, 2023" together with "updated over two decades" (checked 2026-10-03). A citation of "the 2003 book, 65 patterns" is correct about the count; it is not safe to assume the printed edition and today's online catalog say the same thing about any individual pattern.
- *The names outlived the platforms.* Apache Camel and Spring Integration expose EIP pattern names as API, which is why the vocabulary still resolves for anyone reading integration code. The infrastructure under it has turned over -- message brokers, Kafka, serverless functions, managed queues -- while the pattern names did not change, which is the usual sign of a pattern language that was written at the right level.

Keywords: EIP, enterprise integration patterns, messaging, integration styles, Message Channel, Message Router, Message Translator, Competing Consumers, Dead Letter Channel, Canonical Data Model, pipes and filters, Apache Camel, Spring Integration, pattern language
