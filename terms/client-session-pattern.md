---
id: mj-qynj3q49
slug: client-session-pattern
name:
  zh: 客户端会话模式（Client Session）
  en: Client Session pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把用户会话数据存在客户端，每次请求带回服务器
  en: Keeps per-user state on the client instead of the server, passing it along whenever a request is made.
checklist:
  - id: p1
    zh: 用户专属状态在多次请求间保持
    en: User-specific state is maintained across multiple requests
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 会话数据存放在客户端
    en: Session data is stored on the client side
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端每次请求都带回会话数据
    en: The client sends the session data back with each request
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 服务器无需保存每个用户的会话状态
    en: The server does not need to hold per-user session state
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: server-session-pattern
    boundary:
      zh: 服务端会话把会话数据存在服务器端，客户端只带一个标识
      en: Server Session keeps session data on the server, with the client holding only an identifier.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: User Session
    lang: en
    src: java-design-patterns
  - text: 客户端存会话
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用户会话
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把登录状态存在浏览器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Cookie保存状态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: store session on client
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: user session in browser
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: client-side state across requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Client Session
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Client Session pattern: store the user''s session state on the client and send it back with every request, so the server keeps no per-user session state.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用客户端会话模式（Client Session）：把用户会话状态存放在客户端，并在每次请求时带回服务器，服务器不保存每个用户的会话状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - state-pattern
tasks:
  - id: code-pattern/cart-flask
    prompt: 'Write a small Python Flask app that keeps a visitor''s shopping cart across requests. Under 80 lines. Session handling: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个在多次请求之间保留访客购物车的小型 Flask 应用（80 行以内），会话处理：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:client-session
---

The Client Session design pattern is essential for web development involving client-server interactions. It aims to maintain a user's state and data across multiple requests within a web application, ensuring a continuous and personalized user experience. This pattern helps in creating a seamless user experience by managing user state and data effectively across different sessions, crucial for modern web applications.

### In plain words

The Client Session pattern manages user-specific data across multiple requests within a web application to maintain continuity and personalization.

### When to use

- Web applications requiring user authentication and authorization.
- Applications needing to track user activities and preferences over multiple requests or visits.
- Systems where server resources need to be optimized by offloading state management to the client side.

### Trade-offs

- Improved server performance by reducing the need to store user state on the server.
- Enhanced user experience through personalized content and seamless navigation across different parts of the application.
- Flexibility in managing sessions through various client-side storage mechanisms (e.g., cookies, Web Storage API).
- Potential security risks if sensitive information is stored in client sessions without proper encryption and validation.
- Dependence on client-side capabilities and settings, such as cookie policies, which can vary across browsers and user configurations.
- Increased complexity in session management logic, especially in handling session expiration, renewal, and synchronization across multiple devices or tabs.
