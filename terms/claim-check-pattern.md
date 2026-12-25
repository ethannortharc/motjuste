---
id: mj-4vav71bn
slug: claim-check-pattern
name:
  zh: 认领凭证模式（Claim Check）
  en: Claim Check pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 大数据存外部，消息里只传一个取件引用
  en: Store a large message payload in an external data store and send only a reference to the stored payload through the messaging system.
checklist:
  - id: p1
    zh: 发送方把完整数据写入外部存储
    en: Sender writes the full payload to an external data store
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 消息系统中只传递指向数据的引用
    en: Only a reference to the payload goes through the messaging system
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 消息系统不接触也不存储实际数据
    en: Messaging system never sees or stores the payload
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 接收方用引用直接从存储中取回数据
    en: Receiver resolves the reference to retrieve the payload directly from the store
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: enterprise-integration-patterns
    boundary:
      zh: 企业集成模式是一整套消息模式目录，认领凭证模式只是其中一个具体模式
      en: Enterprise Integration Patterns is a whole catalog of messaging patterns; Claim Check pattern is one pattern within it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 消息大附件外存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 消息里只放链接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 取件码模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大消息转存引用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pass reference instead of large message
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: offload message payload to storage
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Claim Check
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Apply the Claim Check pattern: write the large payload to an external data store and send only a reference through the message queue. Consumers resolve the reference to fetch the payload directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用认领凭证模式（Claim Check）：把大体积数据写入外部存储，只通过消息队列发送其引用。消费者用该引用直接从存储中取回数据。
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
upstream_key: azure-architecture-center:claim-check
---

### Context and problem

Traditional messaging systems are optimized to manage a high volume of small messages, and often restrict the message size they can handle. Large messages not only risk exceeding size limits, but can also degrade system performance when the messaging system stores them.

### Solution

The Claim Check pattern separates payload storage from message delivery. A sending application writes the full payload to an external data store and sends a reference to that payload through the messaging system. The messaging system never sees or stores the payload. Receiving applications use the reference to retrieve the payload directly from the data store. The reference is an identifier that the receiving application must resolve.

### When to use

- Message payloads regularly exceed the maximum message size that the messaging system supports. Offloading the payload to an external data store and transmitting only a lightweight claim check token avoids size-limit rejections.
- Large messages consume disproportionate broker resources. Large messages affect messaging system performance by increasing serialization and transfer time or by degrading throughput for all producers and consumers that share the messaging system.
- Payloads contain sensitive information that shouldn't be visible to the messaging system or to intermediary components such as queue-monitoring tools. Apply the pattern to the entire payload or only to its sensitive portions. Store the sensitive content in a secured data store with dedicated access controls to keep it out of the messaging path.
- Messages have complex routing with repeated serialization. Messages traverse multiple routing components that perform serialization, deserialization, encryption, or decryption. Transmit only a small token through intermediaries to eliminate repeated processing of the full payload at each hop and reduce cumulative latency.

### When not to use

- Latency sensitivity outweighs payload size concerns. Workloads that require the lowest possible end-to-end latency between producer and consumer might not tolerate the added network hops for payload storage and retrieval. If messages can be delivered inline without exceeding size or performance limits, direct delivery is simpler and faster.
- You can choose a transport or tier that supports the payload size. When payloads stay within a transport's supported limit and don't create unacceptable throughput or latency, send them inline to avoid the external-store dependency. For example, Azure Service Bus Premium tier supports Advanced Message Queuing Protocol (AMQP) messages up to 100 MB. Keep messages as small as possible, because large messages reduce throughput and increase latency.
- Coordination across two systems isn't possible. The pattern requires coordination across two independent systems. The claim check value needs to be written in a way that the receiving system can understand, and its format might need to be adjusted over time.
- Reduce the inline payload size. Compression can reduce repetitive text or binary payloads, and a more compact serializer can reduce message overhead. Choose this approach when the reduced payload fits comfortably within the transport limit and every producer and consumer can use the same compression and serialization format.
- Split and aggregate the payload naturally. Divide a large payload into a sequence of smaller messages when consumers can process chunks independently or reassemble them after delivery. This approach keeps the data in the messaging system, but it adds sequencing, correlation, duplicate handling, and reassembly requirements. For more information, see the Splitter and Aggregator patterns from Enterprise Integration Patterns.

### Issues and considerations

- Payload lifecycle ownership. Define which component owns payload deletion and how the component determines that the payload isn't needed. Coordinate message expiration and payload retention so that a valid claim check doesn't point to deleted data.
- Conditional application. Decide whether to make all messages claim checks or to make the claim-check decision per message. If it's conditional, ensure that the schema defines whether the payload is inline or external.
- Token and store security. Don't embed security tokens as part of the claim check. Leave authorization as an independent interaction between producer or consumer systems and the data store. If your solution requires consumers to be explicitly granted temporary access, use the Valet Key pattern instead.
- Payload and token consistency. Payload write and token publication occur in separate systems and aren't in one atomic transaction. A failure after payload write but before token publication can leave a payload orphaned. A token published before its payload is retrievable can mean consumers receive references they can't resolve. Publish the token only after the payload write succeeds. Because retries can deliver the same claim check more than once, use the Idempotent Consumer pattern to process duplicates safely.
- Payload integrity. When consumers must verify payload integrity, include a content hash or digital signature in the message. Define a protocol for mismatches, such as rejecting the payload, retrying retrieval, or routing the message for investigation.
- Payload availability and durability. The external data store must remain available and durable for the entire period that receiving applications need to retrieve a payload. If the store experiences an outage or data loss, consumers that hold valid tokens can't retrieve their payloads and their message processing stalls.
