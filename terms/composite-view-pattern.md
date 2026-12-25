---
id: mj-d75kgazv
slug: composite-view-pattern
name:
  zh: 组合视图（Composite View）
  en: Composite View
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 由多个子视图按模板拼成一个主视图
  en: Builds a page from several smaller sub-views assembled through a template, so each part can be reused independently.
checklist:
  - id: p1
    zh: 主视图由若干较小的子视图组成
    en: A main view is composed of smaller subviews
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 组合视图的布局基于模板
    en: The layout of the composite view is based on a template
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 由视图管理器决定模板中包含哪些子视图
    en: A view manager decides which subviews to include in the template
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 改布局只改模板，不动各子视图的内容
    en: The layout can change in the template without touching the content of the subviews
    src: ai-draft-claude-opus-5-6
confusables:
  - term: composite-pattern
    boundary:
      zh: 组合模式是通用的对象树结构，不限于视图，也没有模板和视图管理器
      en: Composite pattern is a general object-tree structure, not limited to views and without a template or view manager.
    src: ai-draft-claude-sonnet-5-5
  - term: template-view-pattern
    boundary:
      zh: 模板视图模式把页面静态结构与动态内容分离，不强调由多个子视图组合
      en: Template View separates a page's static structure from dynamic content without composing multiple subviews.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Composite View pattern
    lang: en
    src: java-design-patterns
  - text: 子视图拼成主页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页面模板拼装子视图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视图组合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页面由小块视图组成
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: page built from subviews
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: template-based view composition
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Composite View: build a main view from smaller subviews laid out by a template, with a view manager choosing which subviews to include.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用组合视图（Composite View）：主视图由多个子视图构成，布局基于模板，并由视图管理器决定包含哪些子视图。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - decorator-pattern
    - flyweight-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  text: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:composite-view
---

The Composite View pattern builds a page out of smaller views, which can hold views of their own. A part such as a header is written once and used on many pages.

### In plain words

A main view is composed of smaller subviews. The layout of this composite view is based on a template. A View-manager then decides which subviews to include in this template.

### When to use

- Many pages share the same parts, such as a header, a navigation bar or a footer.
- You expect to add, remove or swap parts of a page later.
- You want to change the layout of many pages in one place, without editing the content of each page.

### Trade-offs

- Reuse: The same subview can appear on many pages, so a shared part is written once.
- Easier maintenance: The layout is kept in the template, so it can change without touching the subviews.
- Complexity: Splitting a page into many small subviews makes it harder to see how the whole page is put together.
- Performance overhead: Assembling a page from many subviews on every request takes time.

Keywords: Abstraction, Enterprise patterns, Object composition, Presentation
