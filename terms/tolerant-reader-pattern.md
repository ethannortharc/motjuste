---
id: mj-g1njtgvp
slug: tolerant-reader-pattern
name:
  zh: 容错读取器模式（Tolerant Reader）
  en: Tolerant Reader
type: code-pattern
domains:
  - engineering/patterns/resilience
definition:
  zh: 读取数据时忽略不认识的字段，不因变化出错
  en: Makes a consumer of data ignore fields it does not recognise, so changes to the format do not break it.
checklist:
  - id: p1
    zh: 消费方忽略数据中不认识的字段或元素
    en: Consumer ignores unrecognized fields or elements in incoming data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 只读取自己真正需要的数据
    en: Reads only the data it actually needs
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 生产方的变更不会导致消费方出错
    en: Producer changes do not break the consumer
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 生产方与消费方可以独立演进
    en: Producers and consumers can evolve independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: postels-law
    boundary:
      zh: Postel 定律是更宽泛的原则：发送严格、接收宽容；容错读取器是其在读取端的具体实现
      en: Postel's Law is the broader principle of strict output and tolerant input; Tolerant Reader is a concrete reader-side application.
    src: ai-draft-claude-sonnet-5-5
  - term: adapter-pattern
    boundary:
      zh: 适配器模式把一个接口转换成另一个接口，而不是忽略未知元素
      en: Adapter pattern converts one interface into another rather than ignoring unknown elements.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Tolerant Reader pattern
    lang: en
    src: java-design-patterns
  - text: Lenient Consumer
    lang: en
    src: java-design-patterns
  - text: 忽略多余字段的读取
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 宽容解析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 向后兼容的数据读取
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不认识的字段就跳过
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ignore unknown fields
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tolerant parsing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Tolerant Reader pattern: the consumer reads only the fields it needs and ignores unrecognized ones, so producer changes don''t break it and both sides can evolve independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用容错读取器模式（Tolerant Reader）：消费方只读取所需字段并忽略不认识的字段，使生产方的变更不会导致其出错，双方可独立演进。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - facade-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:tolerant-reader
---

The Tolerant Reader pattern enhances system resilience to changes in data structures by strategically ignoring unrecognized elements, promoting robust API design.

### In plain words

Utilize the Tolerant Reader pattern to establish robust and resilient communication between services, ensuring data compatibility and integration.

### When to use

- Apply the Tolerant Reader pattern when your system consumes data from evolving external sources, maintaining efficiency and data integrity.
- Applicable when backward compatibility is required in API design.
- Suitable for integration scenarios where different systems exchange data and evolve independently.

### Trade-offs

- Increases the robustness and flexibility of the system.
- Allows independent evolution of producers and consumers in a distributed system.
- Simplifies versioning by enabling backward compatibility.
- May result in silent failures if important data is ignored.
- Can complicate debugging and tracing of issues due to missing or unrecognized data.

Keywords: API design, Decoupling, Fault tolerance, Integration
