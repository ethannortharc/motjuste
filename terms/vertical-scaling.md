---
id: mj-tvgysfj1
slug: vertical-scaling
name:
  zh: 垂直伸缩
  en: Vertical Scaling
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 给单台机器加 CPU 和内存来提升容量
  en: Increasing a single machine's capacity by giving it more processors and memory, rather than adding more machines.
checklist:
  - id: p1
    zh: 通过给现有节点增加 CPU 或内存来扩容
    en: Capacity grows by adding CPU or memory to existing nodes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 节点数量不变
    en: Node count stays the same
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 无需修改应用代码
    en: No application code change is needed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 也称为纵向扩缩、scale up
    en: Also called scaling up and down
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: horizontal-scaling
    boundary:
      zh: 水平伸缩靠增加节点数量扩容，应用需可复制
      en: Horizontal Scaling adds more nodes instead of enlarging one, and the app must be replicable.
    src: ai-draft-claude-sonnet-5-5
  - term: thin-vertical-slice
    boundary:
      zh: 薄垂直切片是端到端交付一个小功能的方法，与资源扩容无关
      en: Thin Vertical Slice is a delivery technique for building a small feature end-to-end, unrelated to resource capacity.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 加内存加CPU扩容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 升级服务器配置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 纵向扩容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: scale up
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: upgrade the server size
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Scale vertically: increase capacity by adding CPU and memory to the existing node, for example resizing from 4GB to 16GB RAM, without changing application code or adding nodes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用垂直伸缩（Vertical Scaling）：给现有节点增加 CPU 和内存，例如把 4GB 内存升到 16GB，不改应用代码，也不增加节点。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:vertical-scaling
---

Vertical scaling, also known as "scaling up and down", is a technique where a system's capacity is increased by adding CPU and memory to individual nodes as the workload increases. Let's say, you have a computer of 4GB RAM and want to increase its capacity to 16GB RAM, scaling it vertically means switching to a 16GB RAM system. (Please refer to horizontal scaling for a different scaling approach.)

### Problem it addresses

As demand for an application grows beyond the current capacity of that application instance, we need to find a way to scale (add capacity to) the system. We can either add more compute resources to existing nodes (vertical scaling) or more nodes to the system (horizontal scaling). Being able to scale helps a business stay competitive, efficient and reliable.

### How it helps

Vertical scaling allows you to resize your server without changing the application code. That contrasts to horizontal scaling, where the app must be replicable to scale, potentially requiring code updates. Vertical scaling increases the capacity of an existing application by adding compute resources, allowing the app to process more requests and do more work concurrently.
