---
id: mj-g259sfpc
slug: service-to-worker-pattern
name:
  zh: 服务到工作者模式（Service to Worker）
  en: Service to Worker
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 先由控制器处理请求，再分派视图的Web分层模式
  en: A web layering approach in which a controller processes each request and chooses the view only afterwards, keeping the stages separate.
checklist:
  - id: p1
    zh: 由前端控制器、分派器和视图助手组成
    en: Made of a front controller, a dispatcher and view helpers
    src: ai-draft-claude-opus-5-6
  - id: p2
    zh: 请求处理和控制流程与视图管理分离
    en: Request processing and control flow are separated from view management
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 先完成业务处理，再选择并展示视图
    en: Business processing happens before a view is chosen and displayed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 控制器与视图组件相互解耦
    en: Controller and view components are decoupled
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: front-controller-pattern
    boundary:
      zh: 前端控制器只是统一的请求入口，不规定处理后如何分派视图
      en: Front Controller is just the centralized request entry point, not the processing-then-view-dispatch structure
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 是更宽泛的三组件划分，服务到工作者模式是其在Web中的具体实现方式
      en: MVC is the broader three-component split; Service to Worker is a more specific web-tier arrangement
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Service to Worker pattern
    lang: en
    src: java-design-patterns
  - text: 先处理再选视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 控制器分派视图模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 请求处理与视图分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Web 请求分派模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: controller processes request then dispatches view
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: separate request handling from view
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Service to Worker pattern: a front controller handles the request and finishes the business work first. A dispatcher then picks the view, and view helpers prepare the data that the view shows.'
    lang: en
    model: '*'
    src: ai-draft-claude-opus-5-6
  - text: 采用 Service to Worker（服务到工作者模式）：前端控制器先处理请求、做完业务，再由分派器选择视图，视图助手准备视图要显示的数据。
    lang: zh
    model: '*'
    src: ai-draft-claude-opus-5-6
relations:
  related:
    - model-view-controller-mvc-pattern
    - front-controller-pattern
tasks:
  - id: code-pattern/order-invoice-web
    prompt: 'Write a small Java web application for viewing an order and its invoice. Under 150 lines. Request handling: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个查看订单和发票的小型 Java Web 应用（150 行以内），请求处理：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:service-to-worker
---

The Service to Worker design pattern combines the Front Controller and View Helper patterns with a dispatcher to facilitate the separation of processing, control flow, and view management in web applications.

### In plain words

First do the work, then choose the page: the controller finishes the request before any view is picked.

### When to use

- Use when you need to separate the controller logic from the view to improve code maintainability and enable team members to work on different parts of the application independently.
- Suitable for web applications that use the MVC architecture.
- Appropriate for scenarios requiring complex request processing before displaying a view.

### Trade-offs

- Enhances code maintainability by separating concerns.
- Facilitates team collaboration by decoupling the controller and view components.
- Simplifies the addition of new views and modifications to existing ones.
- Increases the complexity of the application structure.
- May introduce additional overhead due to the layered architecture.

Keywords: Business, Decoupling, Layered architecture, Presentation, Web development
