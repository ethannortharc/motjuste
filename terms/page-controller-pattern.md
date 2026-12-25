---
id: mj-25b6sj5m
slug: page-controller-pattern
name:
  zh: 页面控制器模式（Page Controller）
  en: Page Controller
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 每个页面或操作各有一个控制器来处理请求
  en: Dedicates one controller to each page or action of a web application, which handles its requests and picks the response.
checklist:
  - id: p1
    zh: 每个页面或操作都有各自专属的控制器
    en: Each page or action has its own dedicated controller
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 控制器接收并处理该页面的请求输入
    en: The controller receives and processes the request input for that page
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 控制器执行或委托该页面所需的业务逻辑
    en: The controller executes the business logic or delegates it for that page
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 控制器决定用哪个视图渲染响应
    en: The controller chooses the view used to render the response
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 请求处理与视图渲染相分离
    en: Request handling is kept separate from view rendering
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: front-controller-pattern
    boundary:
      zh: 前端控制器用单一集中入口处理所有请求，而非每页一个控制器
      en: Front Controller uses one centralized entry point for all requests instead of one controller per page.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 是把应用分成模型、视图、控制器三部分的整体架构，页面控制器模式只是其中控制器的一种组织方式
      en: MVC is the overall three-part architecture; Page Controller is one way to organize its controllers.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Page Controller pattern
    lang: en
    src: java-design-patterns
  - text: 一页一个控制器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每个页面一个处理类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页面级控制器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按页面处理请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one controller per page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: per-page request handler
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Page Controller pattern: give each page or action its own controller that handles the request, processes input, runs the logic, and selects the view. Keep request handling separate from view rendering.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用页面控制器模式（Page Controller）：每个页面或操作都有专属控制器，负责处理请求、处理输入、执行逻辑并选择视图。请求处理与视图渲染要分开。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - front-controller-pattern
    - model-view-controller-mvc-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:page-controller
---

The Page Controller pattern is intended to handle requests for a specific page or action within a web application, processing input, and determining the appropriate view for rendering the response.

### In plain words

The Page Controller pattern handles requests for specific pages or actions within a web application, processing input, executing business logic, and determining the appropriate view for rendering the response, enhancing response handling and system architecture.

### When to use

- When developing a web application where each page or action needs specific processing.
- When aiming to separate the request handling logic from the view rendering logic.
- In scenarios where a clear separation of concerns between different layers (controller, view) is required.

### Trade-offs

- Separation of Concerns: Clearly separates the controller logic from the view, making the application easier to manage and maintain.
- Reusability: Common logic can be reused across multiple controllers, reducing code duplication.
- Testability: Controllers can be tested independently of the view, improving unit test coverage.
- Complexity: Can add complexity to the application structure, requiring careful organization and documentation.
- Overhead: May introduce performance overhead due to additional layers of abstraction and processing.
