---
id: mj-7btwrg3c
slug: host
name:
  zh: 主机
  en: Host
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 网络上能收发数据、承载服务的计算机
  en: A computer connected to a network that can send and receive data and often runs services for other machines.
checklist:
  - id: p1
    zh: 可通过网络访问、运行服务或应用的计算机
    en: A network-accessible computer that runs a service, application or infrastructure component
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 能与同一网络中的其他计算机收发数据
    en: Can send and/or receive data with other computers on the same network
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可以是物理机、虚拟机或容器
    en: May be a physical machine, a virtual machine or a container
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通常有主机名和IP地址以便被找到
    en: Typically has a hostname and an IP address for discovery
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: distributed-systems
    boundary:
      zh: 分布式系统是由多台联网计算机协作组成的整体，而主机只是其中一台机器
      en: A distributed system is a collection of networked computers working together; a host is a single machine in it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 服务器机器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跑服务的那台机器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 宿主机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网络节点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: server machine
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: network node
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: computer running a service
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Treat a host as a network-accessible computer (physical, VM or container) that runs a service and has a hostname and IP address.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把主机（Host）当作可通过网络访问、运行服务的计算机，可以是物理机、虚拟机或容器，并具有主机名和IP地址。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:host
---

"Host" is a widely used term in network computing. For the purposes of this glossary, the term very closely aligns with "node". A host is a network-accessible computer that "hosts" a service, application, or other infrastructure component, with the ability to send and/or receive data from other computers attached to the same network. Just like a node, in cloud computing, a host can be a physical computer, a virtual computer, referred to as a VM, or even a container. Hosts typically have a "hostname" value as well as an IP address so they can be found on the network.

How or even if hosts substantially differ from nodes is nuanced and different people may have different opinions. For this high-level definition, we'll treat them as the same. Please refer to the nodes definition.
