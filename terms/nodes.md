---
id: mj-cfe2c86t
slug: nodes
name:
  zh: 节点
  en: Nodes
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 和其他计算机一起完成共同任务的一台计算机
  en: A computer that cooperates with other machines in a network to carry out a shared task.
checklist:
  - id: p1
    zh: 是单台计算机：物理机、虚拟机或容器
    en: 'It is a single computer: physical machine, VM, or container'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 与其他节点协作完成共同任务
    en: It works together with other nodes toward a common task
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 作为集群的一员运行应用或进程
    en: It runs apps or processes as part of a group (cluster)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 提供独立的计算资源单元（内存、CPU、网络）
    en: It provides a distinct unit of compute (memory, CPU, network)
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: host
    boundary:
      zh: 主机泛指网络中的主机，不强调与其他机器协同组成集群
      en: Host is a general networked machine, without the emphasis on cooperating with others in a cluster.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 集群里的一台机器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分布式里的一台服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 协同工作的计算机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 计算节点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: a machine in a cluster
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: single computer in a distributed system
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Model each machine as a node: a physical computer, VM, or container that works with other nodes in a cluster toward a common task. Each node provides its own distinct compute resources (CPU, memory, network).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把每台机器建模为节点（Nodes）：可以是物理机、虚拟机或容器，在集群中与其他节点协作完成共同任务，并各自提供独立的 CPU、内存和网络资源。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/ops-explainer-machines
    prompt: 'Write a short explainer (about 200 words) for a new operations hire about the machines in the company''s Kubernetes cluster. Topic: {{term}}. Reply with the explainer only.'
    output: text
    zh: 给新来的运维写一段约 200 词的说明，讲公司 Kubernetes 集群里的机器，主题：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:nodes
---

A node is a computer that works in concert with other computers, or nodes, to accomplish a common task. Take your laptop, modem, and printer, for example. They are all connected over your wifi network communicating and collaborating, each representing one node. In cloud computing, a node can be a physical computer, a virtual computer, referred to as a VM, or even a container.

### Problem it addresses

While an application could (and many do) run on one single machine, there are some risks involved with that. Namely that the failure of the underlying system will disrupt the application. To address this, developers started creating distributed applications where each process runs on its own node. Thus, nodes run apps or processes as part of a group forming a cluster, or group, of nodes that works together to achieve a common goal.

### How it helps

A node gives you a distinct unit of compute (memory, CPU, network) that you can assign to a cluster. In a cloud native platform or app a node represents a single unit that can perform work. Ideally, individual nodes are undifferentiated in that any one node of a particular type is indistinguishable from any other node of the same type.
