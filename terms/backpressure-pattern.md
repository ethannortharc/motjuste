---
id: mj-dg3tt72r
slug: backpressure-pattern
name:
  zh: 背压模式
  en: Backpressure pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 消费者处理不过来时，反过来让生产者放慢数据产出的机制
  en: Control the rate of data production so downstream consumers are not overwhelmed by excessive load.
checklist:
  - id: p1
    zh: 由消费者的处理能力决定生产者的产出速度
    en: Consumer capacity determines how fast the producer emits data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 存在从消费者回传给生产者的反馈信号
    en: A feedback signal flows from consumer back to producer
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 消费者饱和时生产者减速或暂停
    en: Producer slows or pauses when the consumer is saturated
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不靠无限缓冲或直接丢数据来应对过载
    en: Data is not dropped or buffered without limit to cope with overload
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 常用于响应式或事件驱动的数据流中
    en: Typically used in reactive or event-driven pipelines
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: load-shedding-pattern
    boundary:
      zh: 负载削减模式过载时直接丢弃部分请求，而不是让生产者放慢
      en: Load Shedding pattern drops excess work when overloaded instead of slowing the producer.
    src: ai-draft-claude-sonnet-5-5
  - term: queue-based-load-leveling-pattern
    boundary:
      zh: 基于队列的负载削峰用队列缓冲削峰，生产者不会收到放慢的信号
      en: Queue-Based Load Leveling buffers bursts in a queue without signaling the producer to slow down.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Flow Control
    lang: en
    src: java-design-patterns
  - text: Rate Limiting Mechanism
    lang: en
    src: java-design-patterns
  - text: 消费者慢了就让生产者慢点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反向限速
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 下游压上游的流控
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据流量反压
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: slow down producer when consumer is slow
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: consumer-driven flow control
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Backpressure
    lang: en
    src: java-design-patterns
  - text: 背压
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Backpressure pattern: let the consumer''s processing capacity regulate the producer''s rate through a feedback signal, so the producer slows or pauses when the consumer is saturated, without unbounded buffering.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用背压（Backpressure）模式：由消费者的处理能力通过反馈信号调节生产者的速度，消费者饱和时生产者减速或暂停，不使用无限缓冲。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - publisher-subscriber-pattern
tasks:
  - id: code-pattern/log-shipper
    prompt: 'Write a Go program in which a fast producer reads log lines from a file and a slow consumer sends them to a remote API. Under 100 lines. Flow control: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个 Go 程序：快速的生产者从文件读日志行，慢速的消费者把它们发给远程 API（100 行以内），流量控制：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:backpressure
---

Control the rate of data production so downstream consumers are not overwhelmed by excessive load.

### In plain words

The Backpressure design pattern is a flow control mechanism that prevents overwhelming a system by regulating data production based on the consumer’s processing capacity.

### When to use

- Use in systems where data is produced at high velocity and consumers risk overload.
- Applicable in reactive or event-driven architectures to maintain stability under varying load conditions.

### Trade-offs

- Protects consumers from saturation and resource exhaustion.
- Introduces possible delays if production must slow down to match consumer capacity.
- Requires careful orchestration in complex systems with multiple concurrent data sources.

Keywords: Asynchronous, Event-driven, Reactive, Resilience
