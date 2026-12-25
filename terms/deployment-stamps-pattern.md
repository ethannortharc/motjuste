---
id: mj-qhtxt48x
slug: deployment-stamps-pattern
name:
  zh: 部署印章模式（Deployment Stamps）
  en: Deployment Stamps
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把整套应用连同数据存储复制成多份独立部署单元
  en: Deploy multiple independent copies of application components, including data stores, as a single group of resources.
checklist:
  - id: p1
    zh: 资源被分组为一个扩展单元，称为“stamp”
    en: Resources are grouped into a scale unit, called a stamp.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 会部署该 stamp 的多个副本
    en: Multiple copies of the stamp are provisioned.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个 stamp 服务一部分租户或客户
    en: Each stamp serves a subset of tenants or customers.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 各 stamp 独立运行，可独立部署和更新
    en: Stamps run independently and can be deployed and updated independently.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: geode-pattern
    boundary:
      zh: 地理节点模式把后端服务部署到多个地理节点，每个节点都能处理任意请求
      en: Geode pattern deploys backend services to geographic nodes, each able to serve any request, rather than serving a fixed subset of tenants.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Deployment Stamps pattern
    lang: en
    src: azure-architecture-center
  - text: 多副本独立部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按租户分组部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 扩展单元
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 整套环境复制多份
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: scale units
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: copies of the whole app per group of tenants
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Deployment Stamps pattern: group the application and its data stores into independent scale units (stamps). Each stamp serves a subset of tenants and is deployed and updated independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用部署印章模式（Deployment Stamps）：把应用及其数据存储组成独立的扩展单元（stamp），每个 stamp 服务一部分租户，并可独立部署和更新。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/dental-saas
    prompt: 'A software service for dental clinics is growing from 200 clinics to 20,000 in several countries. Write its deployment architecture. Approach: {{term}}.'
    output: outline
    zh: 一个牙科诊所软件服务要从 200 家诊所扩到多国 2 万家，写出部署架构，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:deployment-stamp
---

### Context and problem

When you host an application in the cloud, consider the performance and reliability of your application. If you host a single instance of your solution, the following limitations might apply:

- Scale: the services you use limit how many connections, host names and other resources one instance can have.
- Cost: beyond a threshold, performance can drop, or cost can rise faster than use.
- Separation: some customers need their data, or a whole instance, to themselves.
- Updates: some customers accept frequent updates, others want few, and you may want to roll them out group by group.
- Location: response times or data sovereignty can tie customers to a region.

### Solution

To avoid these problems, consider grouping resources into *scale units* and provisioning multiple copies of your *stamps*. Each scale unit hosts and serves a subset of your tenants. Stamps run independently of each other, and you can deploy and update them independently. A single geographic region might contain one stamp or multiple stamps that scale out horizontally within the region. Each stamp serves a subset of your customers.

### When to use

- Your solution has natural limits on scalability. For example, if some components can't or shouldn't scale beyond a certain number of customers or requests, use stamps to scale out.
- You need to separate certain tenants from others. If security concerns prevent you from deploying some customers into a multitenant stamp, deploy them onto their own isolated stamp.
- You need to host some tenants on different versions of your solution at the same time.
- You build multiregion applications that need to direct each tenant's data and traffic to a specific region.
- You want to achieve resiliency during outages. Stamps run independently, so if an outage affects a single stamp, tenants on other stamps remain unaffected. This isolation contains the *blast radius* of an incident or outage.

### When not to use

- Your solution is simple and doesn't need to scale to a high degree.
- You can scale your system out or up within a single instance, such as by increasing the size of the application layer or by increasing the reserved capacity for databases and the storage tier.
- You need to replicate data across all deployed instances. Consider the Geode pattern for this scenario.
- You only need to scale some components and not others. For example, consider whether you can scale your solution by sharding the data store instead of deploying a new copy of all the solution components.
- Your solution consists solely of static content, such as a front-end JavaScript application. Deliver this content by a Content Delivery Network.

### Issues and considerations

- Deployment process: When you deploy multiple stamps, automate and fully repeat your deployment processes. Use Bicep or Terraform modules to declaratively define your stamps and keep the definitions consistent.
- Cross-stamp operations: When you deploy your solution independently across multiple stamps, it can be hard to determine how many customers you have across all your stamps. You might need to query each stamp and aggregate the results. Alternatively, you can have all stamps publish data into a centralized data warehouse for consolidated reporting.
- Scale-out policies: Stamps have a finite capacity, which you can define by using a proxy metric, such as the number of tenants that you can deploy to the stamp. Monitor the available and used capacity for each stamp, and proactively deploy more stamps to direct new tenants to them.
- Minimum number of stamps: When you use the Deployment Stamps pattern, deploy at least two stamps of your solution. If you deploy only a single stamp, you can easily hard-code assumptions into your code or configuration that don't apply when you scale out.
- Cost: The Deployment Stamps pattern deploys multiple copies of your infrastructure components, which substantially increases the cost of operating your solution.
- Moving between stamps: Each stamp runs independently, so moving tenants between stamps can be difficult. Your application needs custom logic to transmit a customer's information to a different stamp and then remove the tenant's information from the original stamp. This process might require a backplane to communicate between stamps, which further increases the complexity of your solution.
