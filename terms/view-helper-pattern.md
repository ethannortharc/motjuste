---
id: mj-ycbmm405
slug: view-helper-pattern
name:
  zh: 视图助手模式（View Helper）
  en: View Helper
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 把视图里的格式化等逻辑交给可复用助手类
  en: Moves formatting and display logic out of a page template into reusable helper classes, keeping the template simple.
checklist:
  - id: p1
    zh: 格式化、条件显示等展示逻辑移出视图
    en: Presentation logic such as formatting or conditional display is moved out of the view
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 逻辑放在可复用的助手组件中
    en: Logic lives in reusable helper components
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 视图只调用助手，保持简洁
    en: The view only calls helpers and stays clean
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 助手不包含业务逻辑
    en: Helpers contain no business logic
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: template-view-pattern
    boundary:
      zh: 模板视图模式用模板把页面固定结构与动态内容分开，而非抽出可复用助手
      en: Template View separates a page's static structure from dynamic content via a template, rather than extracting reusable helpers
    src: ai-draft-claude-sonnet-5-5
  - term: delegation-pattern
    boundary:
      zh: 委托模式是通用的把任务交给另一个对象，不限于视图展示逻辑
      en: Delegation pattern is a general hand-off of a task to another object, not limited to view presentation logic
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: View Helper pattern
    lang: en
    src: java-design-patterns
  - text: 视图辅助类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模板助手函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视图帮助器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页面格式化工具类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: template helper functions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: view formatting helper
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the View Helper pattern: move formatting and conditional-display logic out of the view into reusable helper components, keeping views clean and free of business logic.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用视图助手模式（View Helper）：把格式化和条件显示等展示逻辑从视图移到可复用的助手组件，保持视图简洁，且不含业务逻辑。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - model-view-controller-mvc-pattern
    - template-method-pattern
    - data-transfer-object-dto-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:view-helper
---

The View Helper Design Pattern separates presentation logic from the view by delegating complex UI tasks — like formatting or conditional display — to reusable helper components. This keeps views clean, promotes reuse, and aligns with the MVC principle of separating concerns between the view and the business logic.

### When to use

- The view layer begins to format data, choose styles by condition or reshape domain objects for display.
- In an MVC application, views should only render, and presentation logic should be reusable and testable.

### Trade-offs

- Separation of concerns: Logic moves out of the view templates.
- Reusability: Formatting and display logic is written once and used by several views.
- Testability: Helpers can be unit tested without the UI.
- Added complexity: Extra classes can be too much for very simple views.
- Overuse: Too many helpers spread the logic over many files and make it hard to follow.
- Coupling: A helper can end up tied to one view or one data format.

Keywords: Architecture, Presentation, Decoupling, Code reuse
