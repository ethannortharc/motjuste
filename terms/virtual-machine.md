---
id: mj-cns2zet8
slug: virtual-machine
name:
  zh: 虚拟机
  en: Virtual Machine
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 用软件模拟出来的计算机，有自己的操作系统，和同一硬件上的其他虚拟机互相隔离
  en: A software-emulated computer that runs its own operating system on top of shared physical hardware, isolated from others.
checklist:
  - id: p1
    zh: 运行独立的操作系统
    en: Runs its own operating system
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不绑定特定物理机
    en: Not bound to one specific physical machine
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通过虚拟化把一台物理机划分成多台
    en: Created by virtualization splitting one physical computer into several
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 创建或销毁不影响底层硬件
    en: Can be created and destroyed without affecting underlying hardware
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bare-metal-machine
    boundary:
      zh: 裸机是只运行一个操作系统的物理服务器，没有虚拟化层
      en: Bare Metal Machine is a physical server bound to a single operating system, with no virtualization layer
    src: ai-draft-claude-sonnet-5-5
  - term: virtualization
    boundary:
      zh: 虚拟化是把物理机划分成虚拟机的技术过程，虚拟机是其产物
      en: Virtualization is the process of carving up hardware; a VM is the resulting virtual computer
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 虚拟电脑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云主机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 电脑里的电脑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: VM
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: virtual computer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: software-emulated computer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run this workload on a virtual machine (VM): a virtual computer with its own operating system, created through virtualization and not tied to specific physical hardware.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在虚拟机（Virtual Machine）上运行此工作负载：虚拟机通过虚拟化创建，拥有独立操作系统，且不绑定特定物理硬件。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:virtual-machine
---

A virtual machine (VM) is a computer and its operating system that is not bound to a particular piece of hardware. VMs rely on virtualization to carve a single physical computer into multiple virtual computers. That separation allows organizations and infrastructure providers to easily create and destroy VMs without impacting the underlying hardware.

### Problem it addresses

When a bare metal machine is bound to a single operating system, how well the machine's resources can be used is somewhat limited. Also, when an operating system is bound to a single physical machine, its availability is directly tied to that hardware. If the physical machine is offline due to maintenance or hardware failures, so is the operating system.

### How it helps

By removing the direct relationship between an operating system and a single physical machine, you solve several problems of bare metal machines: provisioning time, hardware utilization, and resiliency.

With no new hardware to be bought, installed, or configured to support it, provisioning time for a new computer is dramatically improved. VMs allow you to use your existing physical hardware resources better by placing multiple virtual machines on a single physical machine. Not bound to a particular physical machine, VMs are also more resilient than physical machines. When a physical machine needs to go offline, the VMs running on it can be moved to another machine with little to no downtime.
