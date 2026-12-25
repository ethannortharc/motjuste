---
id: mj-qj44fdzc
slug: bare-metal-machine
name:
  zh: 裸机
  en: Bare Metal Machine
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 只装一个操作系统、不经虚拟化直接使用的物理服务器
  en: A physical server used directly, with a single operating system and no virtualization in between.
checklist:
  - id: p1
    zh: 是实体物理服务器而非虚拟实例
    en: A physical server, not a virtual instance
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 只安装一个操作系统
    en: Exactly one operating system installed on it
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 操作系统与硬件之间没有虚拟化层
    en: No virtualization layer between OS and hardware
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 全部硬件资源专供该操作系统使用
    en: All hardware resources are dedicated to that OS
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: virtual-machine
    boundary:
      zh: 虚拟机运行在虚拟化层之上，不绑定特定物理硬件
      en: A virtual machine runs on a virtualization layer and is not bound to particular physical hardware.
    src: ai-draft-claude-sonnet-5-5
  - term: containerization
    boundary:
      zh: 容器把应用打包并共享宿主操作系统，而裸机是不经虚拟化的物理机本身
      en: Containerization packages apps to share a host OS, whereas bare metal is the unvirtualized physical machine itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 物理服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不用虚拟化的服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 独占物理机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实体机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: physical server without virtualization
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dedicated physical server
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Target a bare metal machine: a physical server running exactly one operating system directly on the hardware, with no virtualization layer and all resources dedicated to it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 以裸机（Bare Metal Machine）为部署目标：物理服务器上直接运行唯一一个操作系统，没有虚拟化层，所有硬件资源专供其使用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:bare-metal-machine
---

Bare metal refers to a physical computer, specifically a server, that has one and only one operating system. The distinction is important in modern computing because many, if not most, servers are virtual machines. A physical server is typically a fairly large computer with powerful hardware built-in. Installing an operating system and running applications directly on that physical hardware, without virtualization, is referred to as running on “bare metal.”

### Problem it addresses

Pairing one operating system with one physical computer is the original pattern of computing. All the resources of the physical computer are available directly to the operating system and with no virtualization layer present, there is no artificial delay in translating operating system instructions to hardware.

### How it helps

By dedicating all compute resources of a computer to a single operating system, you potentially provide the best possible performance to the operating system. If you need to run a workload that must have extremely fast access to hardware resources, bare metal may be the right solution.

In the context of cloud native apps, we generally think of performance in terms of scaling to a large number of concurrent events, which can be handled by horizontal scaling (adding more machines to your resource pool). But some workloads may require vertical scaling (adding more power to an existing physical machine) and/or an extremely fast physical hardware response, in which case bare metal is better suited. Bare metal also allows you to tune the physical hardware and possibly even hardware drivers to help accomplish your task.
