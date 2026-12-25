---
id: mj-n5qwh2jg
slug: cluster
name:
  zh: 集群
  en: Cluster
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 一组连在一起、为同一个目标协同工作的计算机或应用
  en: A group of linked computers or applications that work together as one system toward a shared goal.
checklist:
  - id: p1
    zh: 由多个节点（计算机或应用）组成
    en: Consists of multiple nodes (computers or applications)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 节点协同工作，服务同一个目标
    en: Nodes work together toward a common goal
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 跨多台机器运行，避免单点故障
    en: Runs across multiple machines, avoiding a single point of failure
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 节点之间耦合比一般分布式系统更紧密
    en: Nodes are more tightly coupled than in a generic distributed system
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: nodes
    boundary:
      zh: 节点是集群中的单台计算机，集群是节点的整体
      en: A node is a single computer within a cluster; the cluster is the whole group.
    src: ai-draft-claude-sonnet-5-5
  - term: kubernetes
    boundary:
      zh: Kubernetes 是管理容器集群的编排工具，不是集群本身
      en: Kubernetes is the orchestrator that manages a container cluster, not the cluster itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 一堆机器一起干活
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务器集群
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 机器组
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多台服务器组成的系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: group of servers working together
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: server farm
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run this as a cluster: multiple nodes working together toward a common goal, spread across machines so no single node is a point of failure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 以集群（Cluster）方式运行：由多个节点协同工作、服务同一目标，分布在多台机器上，避免出现单点故障。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:cluster
---

A cluster is a group of computers or applications called nodes that work together towards a common goal. In cloud native computing, the term is often applied when talking about a Kubernetes cluster. It can be seen as a specific kind of distributed system where the nodes are a bit more tightly coupled.

### Problem it addresses

Software that runs on a single computer presents a single point of failure — if that computer crashes, or someone accidentally unplugs the power cable, then some business-critical system may be taken offline. That's why modern software is generally built as distributed applications, grouped together as clusters.

### How it helps

Clustered, distributed applications run across multiple machines, eliminating a single point of failure. But building distributed systems is really hard. In fact, it's a computer science discipline in its own right. The need for global systems and years of trial and error led to the development of a new kind of tech stack: cloud native technologies. These new technologies are the building blocks that make the operation and creation of distributed systems easier.
