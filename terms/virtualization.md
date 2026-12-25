---
id: mj-ahka1m1q
slug: virtualization
name:
  zh: 虚拟化
  en: Virtualization
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 让一台物理机同时运行多个相互隔离的系统
  en: Technology that lets one physical computer run several isolated operating systems at the same time by sharing its hardware.
checklist:
  - id: p1
    zh: 一台物理机承载多个相互隔离的操作系统
    en: One physical machine hosts multiple isolated operating systems
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个隔离系统是拥有专属CPU、内存和网络的虚拟机
    en: Each isolated system is a virtual machine with its own dedicated CPU, memory and network
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 虚拟机看起来像真实电脑，但由软件定义
    en: A VM looks and acts like a real computer but is software-defined
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 虚拟机共享硬件，但其中的应用相互隔离
    en: Hardware is shared among VMs, yet apps in them are isolated from each other
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 虚拟机内的应用不知道自己在共享硬件
    en: Apps inside a VM are unaware they share hardware
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: virtual-machine
    boundary:
      zh: 虚拟机是虚拟化产生的那台软件定义的计算机，而虚拟化是实现它的技术过程
      en: A virtual machine is the software-defined computer that virtualization produces, not the process itself
    src: ai-draft-claude-sonnet-5-5
  - term: bare-metal-machine
    boundary:
      zh: 裸金属机是未经虚拟化、独占硬件的物理服务器
      en: A bare metal machine is a physical server used directly, without virtualization sharing its hardware
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 一台机器跑多个系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 虚拟机技术
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把服务器切成多台
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云主机背后的技术
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: run multiple OS on one server
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: virtual machines technology
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use virtualization: run multiple isolated operating systems as virtual machines on one physical server, each with dedicated CPU, memory and network, sharing hardware without awareness of each other.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用虚拟化（Virtualization）：在一台物理服务器上运行多个相互隔离的虚拟机，各自拥有专属的CPU、内存和网络，共享硬件但彼此无感知。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:virtualization
---

Virtualization, in the context of cloud native computing, refers to the process of taking a physical computer, sometimes called a server, and allowing it to run multiple isolated operating systems. Those isolated operating systems and their dedicated compute resources (CPU, memory, and network) are referred to as virtual machines or VMs. When we talk about a virtual machine, we’re talking about a software-defined computer: it looks and acts like a real one but shares its hardware with other virtual machines. Cloud computing is primarily powered by virtualization technology.

As an example, you can lease a "computer" from AWS – that computer is actually a VM.

### Problem it addresses

Virtualization addresses a number of problems, including the improvement of physical hardware usage by allowing more apps to run on the same physical machine whilst still being isolated from each other for security.

### How it helps

Apps running on virtual machines have no awareness that they are sharing a physical computer. Virtualization also allows the users of the datacenter to spin up a new "computer" (aka a VM) in minutes without worrying about the physical constraints of adding a new computer to a datacenter.
