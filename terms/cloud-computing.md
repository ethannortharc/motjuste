---
id: mj-03csqxv5
slug: cloud-computing
name:
  zh: 云计算
  en: Cloud Computing
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 通过互联网按需提供计算、存储和网络资源，用多少租多少
  en: Delivery of computing resources such as processing, storage and networking on demand over the internet, usually billed by use.
checklist:
  - id: p1
    zh: 计算资源（CPU、存储、网络）通过互联网提供
    en: Computing resources (CPU, storage, network) are provided over the internet
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 资源按需租用而非自购
    en: Resources are rented on demand rather than owned
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用户无需管理物理基础设施
    en: Users do not manage the physical infrastructure
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 容量可灵活伸缩
    en: Capacity can scale up or down flexibly
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可以是私有云或公有云
    en: Can be private or public cloud
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: edge-computing
    boundary:
      zh: 边缘计算把计算放在靠近数据来源的地方，而不是集中在远端数据中心
      en: Edge Computing moves compute close to where data is produced instead of centralizing it in remote data centers.
    src: ai-draft-claude-sonnet-5-5
  - term: infrastructure-as-a-service
    boundary:
      zh: IaaS 只是云计算的一种服务模式，提供底层虚拟化的基础设施
      en: IaaS is one cloud service model that offers raw infrastructure, not the whole of cloud computing.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 云服务器租用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按需租算力
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上云
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 租服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: rent servers online
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: on-demand computing resources
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: renting computing power
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design for cloud computing: use on-demand CPU, storage, and network resources from a provider over the internet, scale capacity up or down as needed, and avoid managing physical hardware.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按云计算（Cloud Computing）设计：通过互联网按需使用服务商提供的 CPU、存储和网络资源，按需伸缩容量，不自行管理物理硬件。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:cloud-computing
---

Cloud computing offers CPU power, storage, and network capabilities, enabling scalable and flexible access to resources across global data centers. It spans private clouds, dedicated to single organizations for security and control, and public clouds, open for widespread use, optimizing cost and scalability.

### Problem it addresses

Traditionally, organizations needing more computing capacity had to choose between costly investments in new server facilities or upgrades to existing infrastructure, a slow and resource-heavy process.

### How it helps

Organizations can use cloud computing to rent computing resources on demand without the burden of managing physical infrastructure. This strategy has two main advantages:

- Renting capacity can cut up-front spending and the wait for new machines, so an organization can concentrate on its core business.
- Capacity can be adjusted as demand changes.

Thus, cloud computing provides an efficient way for organizations to access necessary infrastructure flexibly and economically without excess commitment.
