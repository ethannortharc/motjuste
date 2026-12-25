---
id: mj-z5p3htg1
slug: valet-key-pattern
name:
  zh: 代客钥匙模式（Valet Key）
  en: Valet Key pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 发给客户端限权令牌，让其直接访问存储资源
  en: Use a token that provides clients with restricted direct access to a specific resource, in order to offload data transfer from the application.
checklist:
  - id: p1
    zh: 客户端拿到数据存储可验证的令牌或密钥
    en: Client receives a token or key that the data store can validate
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 令牌只授予对特定资源的受限访问
    en: Token grants restricted access to a specific resource
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端绕过应用，直接与存储传输数据
    en: Client transfers data directly with the store, bypassing the application
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 数据存储的公开连接另受限制
    en: The store's public connection is otherwise restricted
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: claim-check-pattern
    boundary:
      zh: 认领凭证模式是把大消息存到外部并只传引用，而非发放访问令牌
      en: Claim Check pattern stores a large message externally and sends only a reference, rather than issuing an access token.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 临时访问令牌直传
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 预签名链接
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 限权直连存储
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SAS令牌
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pre-signed URL access
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: scoped token for direct storage access
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Valet Key
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Apply the Valet Key pattern: issue clients a restricted, time-limited token for a specific resource so they upload or download directly from the data store, not through the application.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用代客钥匙模式（Valet Key）：给客户端签发针对特定资源的受限令牌，让其直接与数据存储上传或下载，而不经过应用服务器。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:valet-key
---

### Context and problem

Client programs and web browsers often need to read and write files or data streams to and from an application's storage. Typically, the application will handle the movement of the data &mdash; either by fetching it from storage and streaming it to the client, or by reading the uploaded stream from the client and storing it in the data store. However, this approach absorbs valuable resources such as compute, memory, and bandwidth.

### Solution

You need to resolve the problem of controlling access to a data store where the store can't manage authentication and authorization of clients. One typical solution is to restrict access to the data store's public connection and provide the client with a key or token that the data store can validate.

### When to use

- To minimize resource loading and maximize performance and scalability. Using a valet key doesn't require the resource to be locked, no remote server call is required, there's no limit on the number of valet keys that can be issued, and it avoids a single point of failure resulting from performing the data transfer through the application code. Creating a valet key is typically a simple cryptographic operation of signing a string with a key.
- To minimize operational cost. Enabling direct access to stores and queues is resource and cost efficient, can result in fewer network round trips, and might allow for a reduction in the number of compute resources required.
- When clients regularly upload or download data, particularly where there's a large volume or when each operation involves large files.
- When the application has limited compute resources available, either due to hosting limitations or cost considerations. In this scenario, the pattern is even more helpful if there are many concurrent data uploads or downloads because it relieves the application from handling the data transfer.
- When the data is stored in a remote data store or a different region. If the application was required to act as a gatekeeper, there might be a charge for the additional bandwidth of transferring the data between regions, or across public or private networks between the client and the application, and then between the application and the data store.

### When not to use

- If clients can already authenticate to your backend service on their own.
- If the application must perform some task on the data before it's stored or before it's sent to the client. For example, if the application needs to perform validation, log access success, or execute a transformation on the data. However, some data stores and clients are able to negotiate and carry out simple transformations such as compression and decompression (for example, a web browser can usually handle gzip formats).
- If the design of an existing application makes it difficult to incorporate the pattern. Using this pattern typically requires a different architectural approach for delivering and receiving data.
- If it's necessary to maintain audit trails or control the number of times a data transfer operation is executed, and the valet key mechanism in use doesn't support notifications that the server can use to manage these operations.
- If it's necessary to limit the size of the data, especially during upload operations. The only solution to this is for the application to check the data size after the operation is complete, or check the size of uploads after a specified period or on a scheduled basis.

### Issues and considerations

- If the client doesn't, or can't, notify the server of completion of the operation, and the only limit is the expiration period of the key, the application won't be able to perform auditing operations such as counting the number of uploads or downloads, or preventing multiple uploads or downloads.
- The flexibility of key policies that can be generated might be limited. For example, some mechanisms only allow the use of a timed expiration period. Others aren't able to specify a sufficient granularity of read/write permissions.
- If the start time for the key or token validity period is specified, ensure that it's a little earlier than the current server time to allow for client clocks that might be slightly out of synchronization. The default, if not specified, is usually the current server time.
- The URL containing the key might be recorded in server log files. While the key will typically have expired before the log files are used for analysis, ensure that you limit access to them. If log data is transmitted to a monitoring system or stored in another location, consider implementing a delay to prevent leakage of keys until after their validity period has expired.
- If the client code runs in a web browser, the browser might need to support cross-origin resource sharing (CORS) to enable code that executes within the web browser to access data in a different domain from the one that served the page. Some older browsers and some data stores don't support CORS, and code that runs in these browsers might not be able to use a valet key to provide access to data in a different domain, such as a cloud storage account.
- While the client doesn't need to have pre-configured authentication for to the end resource, the client does need to preestablish means of authentication to the valet key service.
