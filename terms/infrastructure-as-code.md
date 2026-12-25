---
id: mj-kneg2d5h
slug: infrastructure-as-code
name:
  zh: 基础设施即代码 (IaC)
  en: Infrastructure as Code (IaC)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 用纳入版本管理的文件来定义和管理服务器、网络等基础设施，不靠手工配置
  en: Defining and managing servers, networks and other infrastructure through versioned, machine-readable files instead of manual setup.
checklist:
  - id: p1
    zh: 基础设施定义在一个或多个文件中
    en: Infrastructure is defined in one or more files
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 资源创建自动完成，而非手工操作
    en: Provisioning is automated rather than manual
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 定义可重复执行，能得到一致的环境
    en: Definitions are reproducible, giving repeatable environments
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 这些文件是配置的唯一可信来源
    en: The files act as a single source of truth for configuration
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 服务器、负载均衡、子网等资源以代码表示
    en: Resources like servers, load balancers and subnets are expressed as code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: infrastructure-as-a-service
    boundary:
      zh: IaaS 是租用云资源的服务模式，不是用代码定义资源的做法
      en: IaaS is a service model for renting cloud resources, not the practice of defining them in code
    src: ai-draft-claude-sonnet-5-5
  - term: immutable-infrastructure
    boundary:
      zh: 不可变基础设施指部署后不再修改、只能替换，不强调用代码定义
      en: Immutable infrastructure means replacing rather than modifying deployed resources, not defining them in code
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 用代码管服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 写脚本建云资源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 配置文件部署环境
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Terraform那类做法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: infrastructure defined in files
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: automate server provisioning with code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Terraform-style config
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Infrastructure as Code (IaC): define all servers, load balancers and subnets in version-controlled files that are applied automatically and reproducibly, with no manual provisioning.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用基础设施即代码（IaC）：把服务器、负载均衡、子网等全部定义在受版本控制的文件里，自动且可重复地应用，不做手工配置。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:infrastructure-as-code
---

Infrastructure as code is the practice of storing the definition of infrastructure as one or more files. This replaces the traditional model where infrastructure as a service is provisioned manually, usually through shell scripts or other configuration tools.

### Problem it addresses

Building applications in a cloud native way requires infrastructure to be disposable and reproducible. It also needs to scale on-demand in an automated and repeatable way, potentially without human intervention. Manual provisioning cannot meet the responsiveness and scale requirements of cloud native applications. Manual infrastructure changes are not reproducible, quickly run into scale limits, and introduces misconfiguration errors.

### How it helps

By representing the data center resources such as servers, load balancers, and subnets as code, it allows infrastructure teams to have a single source of truth for all configurations and also allows them to manage their data center in a CI/CD pipeline, implementing version control and deployment strategies.
