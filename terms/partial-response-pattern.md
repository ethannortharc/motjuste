---
id: mj-yephs1pj
slug: partial-response-pattern
name:
  zh: 部分响应（Partial Response）
  en: Partial Response
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 数据边就绪边分批返回给客户端，不等全部完成
  en: Sends data to the client in portions as they become ready, so processing can start before everything is complete.
checklist:
  - id: p1
    zh: 数据一部分一部分地按就绪顺序发给客户端
    en: Data is sent to the client in portions as it becomes available
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端不必等完整响应就能开始处理
    en: The client can start processing before the complete response arrives
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端可以指定自己需要的数据子集
    en: Clients can specify which subset of data they need
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 适用于大数据集或对加载速度敏感的接口
    en: Suited to large data sets or APIs where load time matters
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: caching-pattern
    boundary:
      zh: 缓存模式是保存已有结果以便重复使用，而不是把一次响应拆开分批发送
      en: Caching stores earlier results for reuse rather than splitting one response into parts sent as they are ready
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Partial Response pattern
    lang: en
    src: java-design-patterns
  - text: Incremental Response
    lang: en
    src: java-design-patterns
  - text: Partial Result
    lang: en
    src: java-design-patterns
  - text: 分批返回数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 边生成边返回
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只返回部分字段
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 增量返回结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: return data in chunks
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: send results as they are ready
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: partial API results
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Partial Response pattern: send data to the client in portions as it becomes available so the client can start processing before the full response arrives. Let clients specify which subset of data they need.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用部分响应（Partial Response）模式：数据一就绪就分批发送给客户端，让客户端无需等待完整响应即可开始处理，并允许客户端指定所需的数据子集。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - caching-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:partial-response
---

To enable an application to return a partial response to a client, improving perceived performance and enabling the client to start processing parts of the data before the entire response is available.

### In plain words

The Partial Response design pattern allows a system to send portions of data to the client as they become available, enabling the client to start processing the data before the complete response is received.

### When to use

- Utilize the Partial Response pattern when dealing with large data sets or APIs that require improved load time and performance.
- When it’s beneficial for the client to begin processing the data as it arrives rather than waiting for the complete response.
- In APIs where different clients might need different subsets of data, allowing them to specify what they need.

### Trade-offs

- Improved Performance: Reduces wait time for the client by allowing it to start processing data as soon as it begins to arrive.
- Resource Optimization: Decreases server load and bandwidth usage by sending only the required data.
- Scalability: Enhances system scalability by handling large datasets more efficiently and reducing the likelihood of timeouts.
- Complexity: Increases the complexity of both client and server implementations to handle partial responses properly.
- Error Handling: May complicate error handling and recovery if only parts of the data are received correctly.
- State Management: Requires careful management of state, especially if the partial responses are to be processed incrementally.

Keywords: API design, Asynchronous, Client-server, Decoupling, Performance, Scalability, Web development
