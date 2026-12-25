---
id: mj-f0mf84e6
slug: multitenancy
name:
  zh: 多租户模式
  en: Multitenancy
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 一套软件同时服务多个租户，各租户之间互相隔离
  en: A single software installation that serves several separate customers, each isolated from the others, sharing the same infrastructure.
checklist:
  - id: p1
    zh: 单次软件安装同时服务多个租户
    en: A single software installation serves multiple tenants
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个租户操作自己独立的数据集
    en: Each tenant operates on its own data set
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 除非所有者明确授权，租户之间不共享数据
    en: Tenants do not share data unless the owner explicitly allows it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 租户之间可以互不知晓对方存在
    en: Tenants may be unaware of one another
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 租户可以是单个用户，也可以是有大量账号的整个组织
    en: A tenant can be one user or a whole organization with many logins
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: multiton-pattern
    boundary:
      zh: 多例模式是按键管理唯一命名实例的代码模式，不涉及租户数据隔离
      en: Multiton is a code pattern keeping one named instance per key, not about isolating tenants' data.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 多租户
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一套系统多家用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SaaS多客户共用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多客户共享一个实例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: multi-tenant architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one app serving many customers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: shared SaaS instance
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design this as a multitenant (multitenancy) system: a single software installation serves multiple tenants, each operating on its own data set. Tenants must not share data unless the owner explicitly allows it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按多租户模式（Multitenancy）设计：单次软件安装服务多个租户，每个租户只操作自己的数据集。除非所有者明确授权，租户之间不得共享数据。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:multitenancy
---

Multitenancy (or multi-tenancy) refers to a single software installation that serves multiple tenants. A tenant is a user, application, or a group of users/applications that utilize the software to operate on their own data set. These tenants don't share data (unless explicitly instructed by the owner) and may not even be aware of one another.

A tenant can be as small as one independent user with a single login ID — think personal productivity software — or as large as an entire corporation with thousands of login IDs, each with its own privileges yet interrelated in multiple ways. Multitenant software examples include Google Mail, Google Docs, Microsoft Office 365, Salesforce CRM, and Dropbox, among many more that categorize as either entirely or partially multitenant software.

Multitenancy is not synonymous with SaaS, although it is very common for SaaS to be multitenant and even to feature multitenancy as one of its core benefits.

### Problem it addresses

Without multitenancy, each tenant would need a dedicated software installation. This increases resource utilization and maintenance efforts, ultimately software costs.

### How it helps

Multitenant software provides each tenant a segregated environment (work data, settings, list of credentials, etc.), simultaneously serving multiple tenants. From a tenant's perspective, each has its dedicated software installation, although, in reality, they are all sharing one. This is achieved by running the software on a server and allowing tenants to connect to it over the network via an interface and/or an API (also refer to Client-Server Architecture). With multitenant software, tenants share the resources of one installation without affecting each other or only in predefined and controlled ways. The resulting resource savings on the software provider's side can be passed on to the tenants, significantly reducing the software cost for users (again, think web-based e-mail or document editors).
