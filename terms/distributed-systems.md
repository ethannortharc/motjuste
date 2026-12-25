---
id: mj-mp12rc09
slug: distributed-systems
name:
  zh: 分布式系统
  en: Distributed System
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 由网络连接的多台独立计算机组成、用起来像一个整体的系统
  en: A set of independent computers linked by a network that together appear to users as one coherent system.
checklist:
  - id: p1
    zh: 由通过网络连接的自主计算单元（节点）组成
    en: Made of autonomous computing elements (nodes) connected over a network
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 节点可以是硬件设备或软件进程
    en: Nodes can be hardware devices or software processes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 节点通过互发消息协作完成共同目标
    en: Nodes collaborate toward a common goal by exchanging messages
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 对用户而言表现为单一连贯的系统
    en: Appears to users as a single coherent system
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 通过增加机器而非升级单机来扩展
    en: Scales by adding machines rather than upgrading one
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: distributed-apps
    boundary:
      zh: 分布式应用指功能被拆成多个独立部分的应用，侧重应用本身的拆分，而非底层节点网络
      en: A distributed app is an application whose functionality is split into independent parts; it focuses on the app's decomposition, not the underlying node network.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 多台机器一起干活的系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集群协同系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 联网的多节点系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分布式计算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: many computers working as one system
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: networked nodes acting as one
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Model this as a distributed system: autonomous nodes (machines or processes) connected over a network, collaborating by exchanging messages toward a common goal. Present it to users as a single coherent system and scale horizontally by adding nodes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按分布式系统（Distributed System）来建模：由通过网络连接的自主节点（机器或进程）组成，靠互发消息协作完成共同目标。对用户表现为单一连贯系统，并通过增加节点横向扩展。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:distributed-systems
---

A distributed system is a collection of autonomous computing elements connected over a network that appears to users as a single coherent system. Generally referred to as nodes, these components can be hardware devices (e.g. computers, mobile phones) or software processes. Nodes are programmed to achieve a common goal and, to collaborate, they exchange messages over the network.

### Problem it addresses

Numerous modern applications today are so big they'd need supercomputers to operate. Think Gmail or Netflix. No single computer is powerful enough to host the entire application. By connecting multiple computers, compute power becomes nearly limitless. Without distributed computing, many applications we rely on today wouldn't be possible.

Traditionally, systems would scale vertically. That's when you add more CPU or memory to an individual machine. Vertical scaling is time-consuming, requires downtime, and reaches its limit quickly.

### How it helps

Distributed systems allow for horizontal scaling (e.g. adding more nodes to the system whenever needed). This can be automated allowing a system to handle a sudden increase in workload or resource consumption.

A non-distributed system exposes itself to risks of failure because if one machine fails, the entire system fails. A distributed system can be designed in such a way that, even if some machines go down, the overall system can still keep working to produce the same result.
