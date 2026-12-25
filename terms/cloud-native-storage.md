---
id: mj-dyf68zp4
slug: cloud-native-storage
name:
  zh: 云原生存储
  en: Cloud Native Storage
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 为容器化应用设计的可弹性扩展的数据存储
  en: Data storage built for containerized, dynamically scaling applications, provisioned and managed through software interfaces.
checklist:
  - id: p1
    zh: 存储针对云原生环境定制
    en: Storage is tailored to cloud native environments
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 针对容器化应用优化
    en: Optimized for containerized applications
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 为有状态应用提供持久化存储
    en: Provides persistent data storage for stateful applications
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可灵活自动扩展
    en: Scales flexibly and automatically
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 比传统存储更易管理
    en: Easier to manage than traditional storage
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cloud-native-tech
    boundary:
      zh: 云原生技术是整个技术栈，存储只是其中一部分
      en: Cloud Native Technology is the whole stack; storage is only one part of it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 容器存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容器持久化存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云上存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: K8s存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: storage for containers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: persistent storage for Kubernetes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use cloud native storage: storage built for containerized workloads that provides persistent data for stateful apps, scales automatically and flexibly, and is easy to manage.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用云原生存储（Cloud Native Storage）：为容器化工作负载设计，给有状态应用提供持久化数据，能自动灵活扩展且易于管理。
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
upstream_key: cncf-glossary:cloud-native-storage
---

Cloud native storage is a specialized storage technology tailored to meet the demands of cloud native environments. It offers data storage solutions optimized for containerized applications running on platforms like Kubernetes or other cloud native infrastructures. A cloud native storage platform primarily caters to stateful applications, which rely on persistent data storage.

### Problem it addresses

Traditional storage systems often struggle to grow with increasing demand. They can be complicated to manage, slow to handle large amounts of data, and inefficient with resources. Older systems may also have trouble connecting with modern applications, leading to slow processes and scattered data. Manual scaling and maintenance further increase downtime and operational costs. These limitations make it difficult for businesses to adapt to evolving technology needs quickly.

### How it helps

Cloud native storage solves these problems by offering flexible scaling, easier management, and faster data access. It automatically increases or decreases storage based on demand, reducing manual work and improving performance. With built-in caching and distributed systems, it ensures quick data retrieval. Pay-as-you-go pricing helps control costs while easily integrating with modern applications for smooth and efficient data management. Enhanced security features also protect sensitive data, and built-in automation reduces the risk of human error in storage operations.
