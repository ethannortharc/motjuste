---
id: mj-2bzz0esr
slug: template-view-pattern
name:
  zh: 模板视图模式
  en: Template View
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把页面写成带占位标记的模板，请求到来时填入动态内容
  en: Writes a page as a template with markers in it, and fills the markers with dynamic content when the page is requested.
checklist:
  - id: p1
    zh: 共享模板承载页头页脚等静态布局
    en: A shared template holds the static layout such as header and footer
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 动态内容与静态结构分离
    en: Dynamic content is separated from the static structure
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 页面里的占位标记在请求到来时换成实际内容
    en: Markers in the page are replaced with real content when it is requested
    src: ai-draft-claude-opus-5-6
  - id: p4
    zh: 布局逻辑集中，不在各视图中重复
    en: Layout logic is centralized, not duplicated across views
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: template-method-pattern
    boundary:
      zh: 模板方法模式定义的是算法步骤骨架，不是页面布局与动态内容的分离
      en: Template Method defines an algorithm's step skeleton, not a split between page layout and dynamic content
    src: ai-draft-claude-sonnet-5-5
  - term: composite-view-pattern
    boundary:
      zh: 组合视图把多个子视图组合成树形视图，而不是固定布局加可变内容
      en: Composite View assembles a view from multiple sub-views in a tree, rather than a fixed layout with variable content
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Template View pattern
    lang: en
    src: java-design-patterns
  - text: 页面模板模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 布局加动态内容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页头页脚复用写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视图模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: shared page layout with dynamic content
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: static layout and dynamic view separation
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Template View pattern: keep the static layout (header, footer) in a shared template and let each view supply only its dynamic main content, so structure stays consistent and rendering logic is not duplicated.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用模板视图模式（Template View）：把页头页脚等静态布局放在共享模板中，每个视图只提供自己的动态主体内容，保持结构一致且不重复渲染逻辑。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - template-method-pattern
    - strategy-pattern
    - decorator-pattern
tasks:
  - id: code-pattern/shop-pages
    prompt: 'Write the Go code that renders the HTML pages of a small online shop: a product list, a product detail page and the cart. Under 120 lines. View approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个小网店渲染 HTML 页面的 Go 代码：商品列表页、商品详情页和购物车页，120 行以内，视图做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:templateview
---

Separate the structure and static parts of a webpage (or view) from its dynamic content. Template View ensures a consistent layout while allowing flexibility for different types of views.

### When to use

- When you want to enforce a consistent structure for rendering views while allowing flexibility in dynamic content.
- When you need to separate the static layout (header, footer) from the dynamic parts of a view (main content).
- To enhance code reusability and reduce duplication in rendering logic.

### Trade-offs

- Code Reusability: Keeps the shared layout in one template.
- Maintainability: Reduces duplication, making updates easier.
- Flexibility: Dynamic content can change without touching the static layout.
- Logic in Pages: Program logic easily creeps into the template, which makes it hard to read and test.
- Design Overhead: Might be overkill for simple applications with few views.

Keywords: Code simplification, Decoupling, Enterprise patterns, Presentation, Web development
