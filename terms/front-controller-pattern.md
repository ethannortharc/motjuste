---
id: mj-pc8pr3c7
slug: front-controller-pattern
name:
  zh: 前端控制器（Front Controller）
  en: Front Controller
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 所有网页请求先经过同一个入口统一处理
  en: A single entry point through which all web requests pass, handled centrally before being passed on to specific handlers.
checklist:
  - id: p1
    zh: 由单一入口接收所有传入的网页请求
    en: A single entry point receives all incoming web requests
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 认证、日志、路由等通用任务都在这一处完成
    en: Common tasks such as authentication, logging, and routing happen in that one place
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 随后把请求委派给合适的处理器
    en: Requests are then delegated to the appropriate handlers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 整个应用的请求处理行为保持一致
    en: Request handling behaves consistently across the application
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: page-controller-pattern
    boundary:
      zh: 页面控制器为每个页面或动作各设一个控制器，而不是统一入口
      en: Page Controller uses one controller per page or action instead of a single shared entry point
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 把应用拆成模型、视图、控制器三部分，前端控制器只是处理请求入口的一种做法
      en: MVC splits an app into model, view, and controller; Front Controller is just one way to handle request entry
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Front Controller pattern
    lang: en
    src: java-design-patterns
  - text: Centralized Request Handling
    lang: en
    src: java-design-patterns
  - text: 统一请求入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 所有请求先过一个入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 请求总入口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集中处理请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: single entry point for requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: centralized request handler
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one servlet handles all requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Front Controller pattern: route all incoming web requests through one central entry point. Handle shared concerns like authentication, logging, and routing there, then delegate to specific handlers.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用前端控制器（Front Controller）模式：所有传入的网页请求都经过同一个中央入口。在此处理认证、日志、路由等共通事项，再委派给具体处理器。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - page-controller-pattern
    - model-view-controller-mvc-pattern
    - command-pattern
tasks:
  - id: code-pattern/blog-server
    prompt: 'Write a small Go web server for a blog with a home page, a post page and an admin area that needs login, and log every request. Under 120 lines. Request handling: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个小型 Go 博客服务器：首页、文章页、需要登录的后台，并记录每个请求（120 行以内），请求处理：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:front-controller
---

The Front Controller design pattern aims to provide a centralized entry point for handling all incoming web requests. This pattern ensures consistent and efficient request routing and management across a web application.

### In plain words

The Front Controller design pattern centralizes incoming web requests into a single handling point, allowing consistent processing and delegation across an application.

### When to use

- The Front Controller design pattern is particularly useful for web applications that require a centralized mechanism for request handling.
- Systems that need a common processing point for all requests to perform tasks such as authentication, logging, and routing.

### Trade-offs

- The main benefit of the Front Controller design pattern is the centralization of request handling, which simplifies maintenance and ensures consistent behavior across the application.
- Eases the integration of services like security and user session management.
- Facilitates common behavior like routing, logging, and authentication across requests.
- Can become a bottleneck if not properly managed.
- Increases complexity in the dispatcher controller, requiring careful design to avoid tight coupling.

Keywords: Architecture, Decoupling, Enterprise patterns, Layered architecture, Web development
