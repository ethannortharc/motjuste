---
id: mj-j4qgvbsz
slug: external-configuration-store-pattern
name:
  zh: 外部配置存储
  en: External Configuration Store
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把配置从部署包移到集中存储，改配置无需重新部署
  en: Move configuration information out of the application deployment package to a centralized location.
checklist:
  - id: p1
    zh: 配置存放在部署包之外
    en: Configuration is stored outside the deployment package
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 存储是集中的，可被多个应用或实例共享
    en: The store is centralized and can be shared by multiple applications or instances
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 提供接口让应用高效读取和更新配置
    en: An interface lets the application read and update settings efficiently
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 修改配置无需重新部署应用
    en: Settings can be changed without redeploying the application
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cache-aside-pattern
    boundary:
      zh: 旁路缓存是按需把数据从数据库加载进缓存，不是集中存放应用配置
      en: Cache-Aside loads data on demand from a data store into a cache; it is not a central home for application settings.
    src: ai-draft-claude-sonnet-5-5
  - term: context-object-pattern
    boundary:
      zh: 上下文对象封装当前请求或用户的状态，而非跨应用共享的外部配置
      en: Context Object encapsulates state of the current request or user, not externally shared configuration.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: External Configuration Store pattern
    lang: en
    src: azure-architecture-center
  - text: 配置中心
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集中管理配置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 配置不放代码包里
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 远程配置服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: centralized config service
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: config outside the deployment package
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the External Configuration Store pattern: keep configuration out of the deployment package in a centralized external store, with an interface to read and update settings so changes need no redeployment.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用外部配置存储模式（External Configuration Store）：把配置放在部署包之外的集中存储中，并提供读取和更新接口，修改配置无需重新部署。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:external-configuration-store
---

### Context and problem

Most application runtime environments include configuration information in files that you deploy with the application. In some cases, you can edit these files to change the application's behavior after you deploy the application. However, configuration changes require you to redeploy the application. Redeployment often results in unacceptable downtime and other administrative overhead.

### Solution

Store the configuration information in external storage, and provide an interface that you can use to quickly and efficiently read and update configuration settings. The type of external store depends on the application's hosting and runtime environment. In a cloud-hosted scenario, external storage is typically a cloud-based storage service or dedicated configuration service. It might also be a hosted database or other custom system.

### When to use

- You need to share configuration settings across multiple applications or instances or enforce a standard configuration across them.
- Your standard configuration system doesn't support all required setting types, such as images or complex data structures.
- You need a complementary store for some settings, while allowing applications to override some or all centrally stored values.
- You need to simplify administration across multiple applications and optionally monitor configuration usage by recording access to the configuration store.

### When not to use

- Your configuration is simple, local to one application, and changes only during normal release cycles. In this case, an external configuration store can add unnecessary operational complexity.

### Issues and considerations

- Choose a backing store that provides acceptable performance, high availability, and robustness. Ensure that you can back it up in your application maintenance and administration process. In a cloud-hosted application, use a cloud storage mechanism or a dedicated configuration platform service to meet these requirements.
- Design the schema of the backing store to allow flexibility in the types of information that it can hold. Ensure that it provides capabilities for all configuration requirements, such as typed data, collections of settings, multiple versions of settings, and any other features that the applications require. The schema should be easy to extend to support more settings when requirements change.
- Consider the physical capabilities of the backing store, how they relate to the way it stores configuration information, and the effects on performance. For example, storing an XML document that contains configuration information requires either the configuration interface or the application to parse the document to read individual settings. Parsing complicates how you update settings, but caching the settings can help offset slower read performance.
- Consider how the configuration interface permits control of the scope and inheritance of configuration settings. For example, you might need to scope configuration settings at the organization, application, and machine levels. The configuration interface might need to delegate control over access to different scopes and prevent or allow individual applications to override settings.
- Ensure that the configuration interface can expose the configuration data in the required formats, such as typed values, collections, key-value pairs, and property bags.
- Consider how the configuration store interface behaves when settings contain errors or don't exist in the backing store. You might need to restore default settings and log errors. Also consider the case sensitivity of configuration setting keys or names, how to store and handle binary data, and how to handle null or empty values.
