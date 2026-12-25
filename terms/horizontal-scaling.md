---
id: mj-1dq5hqp1
slug: horizontal-scaling
name:
  zh: 水平伸缩
  en: Horizontal Scaling
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 靠增加更多节点来提升系统容量
  en: Raising a system's capacity by adding more machines to share the load rather than enlarging a single one.
checklist:
  - id: p1
    zh: 通过增加节点或实例来扩容
    en: Capacity grows by adding more nodes or instances
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不升级现有节点的配置
    en: Existing nodes are not upgraded with more resources
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 工作负载分散到各个节点
    en: Workload is distributed across the nodes
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 降低单台服务器的负载
    en: Reduces the load on each individual server
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: vertical-scaling
    boundary:
      zh: 垂直伸缩是给现有节点加更多 CPU、内存等资源，而不是加节点
      en: Vertical scaling adds more compute resources to existing nodes rather than adding nodes.
    src: ai-draft-claude-sonnet-5-5
  - term: auto-scaling
    boundary:
      zh: 自动伸缩指系统自动调整容量，可以是水平也可以是垂直
      en: Autoscaling is the automatic adjustment of capacity, which may be horizontal or vertical.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 加机器扩容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 横向扩展
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 水平扩展
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多加几台服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: scale out
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: add more servers
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Scale horizontally: increase capacity by adding more nodes or instances and distributing the workload across them, rather than upgrading the resources of a single node.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用水平伸缩（Horizontal Scaling）：通过增加更多节点或实例并分摊工作负载来提升容量，而不是升级单个节点的配置。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:horizontal-scaling
---

Horizontal scaling is a technique where a system's capacity is increased by adding more nodes versus adding more compute resources to individual nodes (the latter being known as vertical scaling). Let's say, we have a system of 4GB RAM and want to increase its capacity to 16GB RAM. Scaling it horizontally means doing so by adding 3 nodes x 4GB RAM rather than switching to a 16GB RAM system.

This approach enhances the performance of an application by adding new instances, or nodes, to better distribute the workload. In simple words, it aims to decrease the server's load rather than expanding capacity of the individual server.

### Problem it addresses

As demand for an application grows beyond the current capacity of that application instance, we need to find a way to scale (add capacity to) the system. We can either add more nodes to the system (horizontal scaling) or more compute resources to existing nodes (vertical scaling).

### How it helps

Horizontal scaling allows applications to scale to whatever limits the underlying cluster provides. By adding more instances to the system, the app can process a greater number of requests. If a single node can handle 1,000 requests per second, each additional node should increase the total number of requests by around 1,000 requests per second. This allows the application to do more work concurrently without needing to increase the capacity of any node in particular.
