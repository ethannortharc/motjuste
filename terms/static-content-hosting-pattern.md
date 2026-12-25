---
id: mj-zh3dqnfp
slug: static-content-hosting-pattern
name:
  zh: 静态内容托管模式
  en: Static Content Hosting
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把静态文件放进云存储，由存储直接发给客户端
  en: Deploy static content to a cloud-based storage service that can deliver it directly to the client.
checklist:
  - id: p1
    zh: 识别静态资源（HTML页面、图片、样式表、客户端JavaScript、PDF文档），并与动态内容分开
    en: Static resources (HTML pages, images, style sheets, client-side JavaScript, PDF documents) are identified and separated from dynamic content
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 这些资源放在云存储服务中，而不是计算实例上
    en: Those resources are placed in a cloud storage service rather than on compute instances
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 存储服务直接响应客户端对这些资源的请求
    en: The storage service serves requests for these resources directly to the client
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 计算资源只处理剩下的动态请求，负载因此降低
    en: Compute resources only handle the remaining dynamic web requests, so their load is reduced
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Static Content Hosting pattern
    lang: en
    src: azure-architecture-center
  - text: 静态文件放云存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 静态资源托管
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把图片放对象存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 静态网站托管
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: serve static files from cloud storage
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: host static assets in blob storage
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Static Content Hosting pattern: put static resources such as HTML, images, CSS, JavaScript and PDFs in a cloud storage service that serves them directly to clients, leaving compute instances to handle only dynamic requests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用静态内容托管模式（Static Content Hosting）：把HTML、图片、CSS、JavaScript、PDF等静态资源放进云存储服务，由其直接提供给客户端，计算实例只处理动态请求。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:static-content-hosting
---

### Context and problem

Web applications typically include some elements of static content. This static content might include HTML pages and other resources such as images and documents that are available to the client, either as part of an HTML page (such as inline images, style sheets, and client-side JavaScript files) or as separate downloads (such as PDF documents).

### Solution

In most cloud hosting environments, you can put some of an application's resources and static pages in a storage service. The storage service can serve requests for these resources, reducing load on the compute resources that handle other web requests. The cost for cloud-hosted storage is typically much less than for compute instances.

### When to use

- Minimizing the hosting cost for websites and applications that contain some static resources.
- Minimizing the hosting cost for websites that consist of only static content and resources. Depending on the capabilities of the hosting provider's storage system, it might be possible to entirely host a fully static website in a storage account.
- Exposing static resources and content for applications running in other hosting environments or on-premises servers.
- Locating content in more than one geographical area using a content delivery network that caches the contents of the storage account in multiple datacenters around the world.
- Monitoring costs and bandwidth usage. Using a separate storage account for some or all of the static content allows the costs to be more easily separated from hosting and runtime costs.

### When not to use

- The application needs to perform some processing on the static content before delivering it to the client. For example, it might be necessary to add a timestamp to a document.
- The volume of static content is very small. The overhead of retrieving this content from separate storage can outweigh the cost benefit of separating it out from the compute resource.

### Issues and considerations

- The hosted storage service must expose an HTTP endpoint that users can access to download the static resources. Some storage services also support HTTPS, so it's possible to host resources in storage services that require SSL.
- For maximum performance and availability, consider using a content delivery network (CDN) to cache the contents of the storage container in multiple datacenters around the world. However, you'll likely have to pay for using the CDN.
- Storage accounts are often geo-replicated by default to provide resiliency against events that might affect a datacenter. This means that the IP address might change, but the URL will remain the same.
- When some content is located in a storage account and other content is in a hosted compute instance, it becomes more challenging to deploy and update the application. You might need to deploy the application and its content separately, and version them to manage updates more effectively, especially when the static content includes script files or UI components. But if only static resources need to be updated, you can upload them to the storage account without redeploying the application package.
- Handle URLs when moving files between storage locations. Use routing or URL rewriting to keep existing links working when only the storage layout changes. If a public URL must change, configure a redirect at the CDN, reverse proxy, or another HTTP-serving component that supports the required mappings. For related guidance, see Preserve links when content moves.
- Storage services might not support the use of custom domain names. In this case it's necessary to specify the full URL of the resources in links because they'll be in a different domain from the dynamically generated content containing the links.
