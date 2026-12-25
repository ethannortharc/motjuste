---
id: mj-f1j1h5rq
slug: server-session-pattern
name:
  zh: 服务端会话（Server Session）
  en: Server Session
type: code-pattern
domains:
  - engineering/patterns/resource-management
definition:
  zh: 把用户会话数据存在服务器上，跨请求保持状态
  en: Holds each user's session information on the server side, so it persists across several requests.
checklist:
  - id: p1
    zh: 会话数据存放在服务器端而非客户端
    en: Session data is stored on the server, not the client
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端只持有会话标识
    en: The client holds only a session identifier
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每次请求通过该标识找到对应会话
    en: Each request is matched to its session through that identifier
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 同一用户的多次请求间状态保持
    en: State persists across multiple requests from the same user
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: client-session-pattern
    boundary:
      zh: 客户端会话模式把会话状态存在客户端，而不是服务器
      en: Client Session pattern keeps the session state on the client instead of the server
    src: ai-draft-claude-sonnet-5-5
  - term: state-pattern
    boundary:
      zh: 状态模式让对象随内部状态改变行为，与跨请求保存用户数据无关
      en: State pattern lets an object change behavior with its internal state; it is unrelated to storing user data across requests
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Server Session pattern
    lang: en
    src: java-design-patterns
  - text: Server-Side Session Management
    lang: en
    src: java-design-patterns
  - text: 服务器存会话
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Session 存服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务端保存登录状态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 后端会话管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: store session state on the server
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Server Session pattern: store user session data on the server, give the client only a session identifier, and look up the session by that identifier on each request.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务端会话（Server Session）：用户会话数据存放在服务器，客户端只持有会话标识，每次请求凭该标识查找对应会话。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - state-pattern
    - proxy-pattern
    - singleton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:server-session
---

Effectively manage user session data on the server-side with the Server Session pattern to maintain consistent state across multiple client interactions, enhancing both security and user experience.

### In plain words

The Server Session design pattern manages and stores user session data on the server to maintain state across multiple client requests in web applications.

### When to use

- Use when building web applications that require maintaining user state information across multiple requests.
- Suitable for applications needing to track user interactions, preferences, or authentication state.
- Ideal for scenarios where client-side storage is insecure or insufficient.

### Trade-offs

- Simplifies client-side logic by offloading state management to the server.
- Enhances security by storing sensitive information server-side.
- Supports complex state management scenarios like multistep forms or shopping carts.
- Increases server memory usage due to storage of session data.
- Requires session management logic to handle session timeouts and data persistence.
- Potential scalability issues with high user concurrency.

Keywords: Client-server, Cookies, Session management, State tracking, Web development
