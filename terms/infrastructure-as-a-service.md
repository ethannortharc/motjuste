---
id: mj-w0yadkwt
slug: infrastructure-as-a-service
name:
  zh: 基础设施即服务 (IaaS)
  en: Infrastructure as a Service (IaaS)
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 按需租用云端计算、存储和网络资源的服务模式
  en: A cloud service model that rents out virtualized computing, storage and networking resources on demand, paid by usage.
checklist:
  - id: p1
    zh: 由云服务商提供计算、存储和网络资源
    en: Compute, storage and network resources are offered by a cloud provider
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 资源是物理或虚拟化的，可按需获取
    en: Resources are physical or virtualized and available on demand
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 按使用量付费
    en: Billing is pay-as-you-go
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 硬件和底层软件由服务商拥有和运维
    en: The provider owns and operates the hardware and software
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可用于公有云、私有云或混合云
    en: Available in public, private or hybrid cloud deployments
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: infrastructure-as-code
    boundary:
      zh: IaC 是用代码文件定义和管理基础设施的做法，不是一种云服务模式
      en: IaC is the practice of defining infrastructure in code files, not a cloud service model
    src: ai-draft-claude-sonnet-5-5
  - term: function-as-a-service
    boundary:
      zh: FaaS 只托管并运行函数代码，用户不管理服务器资源
      en: FaaS runs just your function code, with no server resources for you to manage
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 租服务器的云服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云主机租用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按量付费的云资源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 租虚拟机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: rent cloud servers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pay-as-you-go virtual machines
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: cloud infrastructure rental
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Infrastructure as a Service (IaaS): the cloud provider supplies on-demand, pay-as-you-go virtual or physical compute, storage and network resources, and we manage everything above that layer.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用基础设施即服务（IaaS）：由云服务商按需、按量付费提供虚拟或物理的计算、存储和网络资源，其上层由我们自己管理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:infrastructure-as-a-service
---

Infrastructure as a service, or IaaS, is a cloud computing service model that offers physical or virtualized compute, storage, and network resources on-demand on a pay-as-you-go model. Cloud providers own and operate the hardware and software, available to consumers in public, private, or hybrid cloud deployments.

### Problem it addresses

In traditional on-premise setups, organizations often struggle with effective computing resource usage. Data centers have to be built for potential peak demand, even if it's only needed 1% of the time. During lower demand, these compute resources are idle. And, if the workload spikes beyond the expected demand, there is a shortage of computing resources to process the workload. This lack of scalability leads to increased costs and ineffective resource usage.

### How it helps

With IaaS organizations can avoid purchasing and maintaining compute and data center space for their applications. An on-demand infrastructure allows them to rent compute resources as needed and defer large capital expenditures, or CAPEX, while giving them the flexibility to scale up or down.

IaaS reduces the upfront costs of experimenting or trying a new application and provides facilities to rapidly deploy infrastructure. A cloud provider is an excellent option for development or test environments, which helps developers experiment and innovate.
