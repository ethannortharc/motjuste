---
id: mj-chgesfsa
slug: page-object-pattern
name:
  zh: 页面对象模式（Page Object）
  en: Page Object
type: code-pattern
domains:
  - engineering/patterns/testing
definition:
  zh: 把网页元素和操作封装成类供测试调用
  en: Wraps a web page's elements and interactions in a class, so automated UI tests use it instead of raw selectors.
checklist:
  - id: p1
    zh: 每个页面或页面区域用一个类或对象表示
    en: Each page (or page region) is represented by one class or object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 元素定位器封装在页面对象内，而不在测试脚本里
    en: Element locators are encapsulated inside the page object, not in test scripts
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 页面对象以方法形式提供用户层面的操作
    en: The page object exposes user-level actions as methods
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 测试脚本调用这些方法并包含断言
    en: Test scripts call these methods and contain the assertions
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 界面变动时只需修改页面对象
    en: A UI change requires edits only in the page object
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: facade-pattern
    boundary:
      zh: 外观模式为任意子系统提供统一的简化接口，不专指封装网页 UI 供测试使用
      en: Facade pattern gives a simplified unified interface to any subsystem, not specifically wrapping a web page UI for tests.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Page Object pattern
    lang: en
    src: java-design-patterns
  - text: Page Object Model (POM)
    lang: en
    src: java-design-patterns
  - text: 页面对象模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: POM 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试里封装页面元素
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: UI 测试封装类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrap page elements in a class for tests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: UI test abstraction layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Page Object pattern: model each page as a class that encapsulates its element locators and exposes user-level actions as methods. Keep assertions in the tests, so UI changes only affect the page objects.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用页面对象模式（Page Object）：将每个页面建模为一个类，封装元素定位器，并以方法形式提供用户操作。断言留在测试中，这样界面变动只影响页面对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - facade-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:page-object
---

The Page Object pattern aims to create a model of the UI elements of a web page to improve the maintainability and readability of test automation code.

### In plain words

The Page Object design pattern creates an abstraction layer for web pages, encapsulating their elements and interactions to simplify and maintain automated UI testing scripts.

### When to use

- Automating UI tests for web applications.
- You want to separate the UI actions from the test logic.
- Enhancing test code readability and reducing duplication.
- Simplifying maintenance when the web UI changes.

### Trade-offs

- Encapsulation: Isolates the page elements and actions from test scripts.
- Code simplification: Reduces code duplication and improves readability.
- Maintainability: Easy to update when the UI changes, as changes are confined to page objects.
- Abstraction: Test scripts focus on what the user does rather than how the actions are performed on the UI.
- Initial Setup: Requires extra effort to design and implement page objects.
- Complexity: Overuse may lead to a complex structure with many page objects and methods.

Keywords: Abstraction, Code simplification, Decoupling, Encapsulation, Testing, Web development
