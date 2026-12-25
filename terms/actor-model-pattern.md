---
id: mj-ypa8zsd4
slug: actor-model-pattern
name:
  zh: Actor 模型
  en: Actor Model
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 各自独立的角色只靠异步发消息来协作
  en: A concurrency approach in which isolated units keep private state and cooperate only by sending each other asynchronous messages.
checklist:
  - id: p1
    zh: 工作由各自拥有状态的独立 actor 完成
    en: Work is done by isolated actors that own their state
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: actor 之间只通过异步消息通信，没有共享可变状态
    en: Actors communicate only via asynchronous messages, with no shared mutable state
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个 actor 有消息队列（邮箱），按顺序处理消息
    en: Each actor has a message queue (mailbox) and processes messages in order
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 故障被隔离在单个 actor 内并可恢复
    en: Failures are isolated within an actor and can be recovered
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: reactor-pattern
    boundary:
      zh: Reactor 模式用事件循环分发 I/O 事件，不是独立 actor 之间互发消息
      en: Reactor pattern uses an event loop to dispatch I/O events, not isolated actors exchanging messages.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Actor Model pattern
    lang: en
    src: java-design-patterns
  - text: Message-passing concurrency
    lang: en
    src: java-design-patterns
  - text: Actor-based concurrency
    lang: en
    src: java-design-patterns
  - text: 演员模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息传递并发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 邮箱加消息的并发模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不共享状态靠发消息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: actors with mailboxes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Actor Model: build the system from isolated actors that own their state, communicate only through asynchronous messages via mailboxes, and share no mutable state.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Actor 模型（Actor Model）：系统由各自拥有状态的独立 actor 组成，只通过邮箱异步传递消息通信，不共享可变状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:actor-model
---

The Actor Model pattern enables the construction of highly concurrent, distributed, and fault-tolerant systems by using isolated components (actors) that interact exclusively through asynchronous message passing.

### When to use

- When building concurrent or distributed systems
- When you want no shared mutable state
- When you need asynchronous, message-driven communication
- When components should be isolated and loosely coupled

### Trade-offs

- High concurrency support
- Easy scaling across threads or machines
- Fault isolation and recovery
- Message ordering within actors
- Harder to debug due to asynchronous behavior
- Slight performance overhead due to message queues
- More complex to design than simple method calls

Keywords: Concurrency, Messaging, Isolation, Asynchronous, Distributed Systems, Actor Model
