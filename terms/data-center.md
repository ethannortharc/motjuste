---
id: mj-c08xjr59
slug: data-center
name:
  zh: 数据中心
  en: Datacenter
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 专门放置大量服务器的建筑或设施，配有供电、制冷和网络
  en: A dedicated building or facility that houses large numbers of computers, mainly servers, with power, cooling and networking.
checklist:
  - id: p1
    zh: 专用的建筑或设施，主要容纳服务器等计算机
    en: A dedicated building or facility housing computers, mostly servers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 接入高速互联网线路
    en: Connected to high-speed internet lines
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 配有发电机等停电备用电源
    en: Has backup power such as generators for outages
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 配有强力空调为发热的机器降温
    en: Has powerful cooling to keep the heat-producing machines cool
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: host
    boundary:
      zh: 主机指网络中的单台主机，而不是容纳众多机器的设施
      en: Host is a single machine on a network, not a facility housing many machines
    src: ai-draft-claude-sonnet-5-5
  - term: virtualization
    boundary:
      zh: 虚拟化是在硬件上划分出虚拟资源的技术，不是物理设施
      en: Virtualization is a technique for creating virtual resources on hardware, not a physical facility
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 机房
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务器机房
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: IDC
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 放服务器的大楼
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: server room
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: server farm
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: building full of servers
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Treat a datacenter as a physical facility housing many servers, with high-speed network links, backup power and cooling. Do not confuse it with a single host or a virtual machine.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把数据中心（Datacenter）视为容纳大量服务器的物理设施，具备高速网络、备用电源和制冷系统。不要把它与单台主机或虚拟机混为一谈。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:data-center
---

A datacenter is a specialized building or facility designed to house computers, most often servers. These datacenters tend to be connected to high-speed internet lines, especially when focused on cloud computing. The buildings housing datacenters are equipped to maintain service even during adverse events, including generators that provide power during outages and powerful air conditioning that keep the heat-producing computers cool.

### Problem it addresses

Before datacenters became prevalent in the late 1990ies, there were mainly individual computers with specific tasks or those used by individuals to do their work.

But computers have limited resources (disk, RAM, and CPU). That means that applications running on them have the same hard constraints, limiting the kinds of applications it can run. Before datacenters, the scale of the application was constrained by the capacity of the computer it was running on. But if you think about apps at scale like Gmail or Netflix (the app, not the user interface you have on your phone or computer), those need more computing capacity than any one computer can provide. And that's where datacenters come in.

### How it helps

By connecting various servers, users can create a distributed system that functions like a "supercomputer." Because we are bundling the power of several machines, we can now run much bigger apps or process much more powerful computational tasks. Datacenters power most applications we use on a daily basis. Public cloud providers rent out capacity in their datacenters.

Over the past years, we have seen a move from enterprise-owned datacenters to the cloud.
