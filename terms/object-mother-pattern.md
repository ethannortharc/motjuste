---
id: mj-b3c1p4pp
slug: object-mother-pattern
name:
  zh: 对象母体（Object Mother）
  en: Object Mother
type: code-pattern
domains:
  - engineering/patterns/testing
definition:
  zh: 集中创建测试对象的工厂类或方法
  en: A helper that centralizes creation of ready-made test objects in consistent states, so test cases stay short and clear.
checklist:
  - id: p1
    zh: 有专门的类或方法创建测试对象
    en: A dedicated class or method creates test objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 生成带预设配置的对象
    en: It produces objects with predefined settings
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 实例化逻辑集中并在多个测试间复用
    en: Instantiation logic is centralized and reused across tests
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 测试数据一致且可预测
    en: Test data is consistent and predictable
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: builder-pattern
    boundary:
      zh: 建造者模式逐步构造对象，对象母体直接返回预设好的对象
      en: Builder pattern constructs objects step by step; Object Mother returns ready-made preconfigured objects.
    src: ai-draft-claude-sonnet-5-5
  - term: test-data-builder
    boundary:
      zh: 测试数据构建器用链式方法按需调整字段，对象母体提供固定预设
      en: Test Data Builder lets tests tweak fields through chained methods; Object Mother offers fixed presets.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Object Mother pattern
    lang: en
    src: java-design-patterns
  - text: Object Builder
    lang: en
    src: java-design-patterns
  - text: 测试数据工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 造测试对象的类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试夹具工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 预设测试数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: test object factory
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: centralized test data creation
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use an Object Mother: a dedicated class or method that creates test objects with predefined, consistent settings. Reuse it across tests instead of constructing objects manually.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Object Mother（对象母体）：用专门的类或方法创建带预设、一致配置的测试对象，在多个测试中复用，不要在每个测试里手工构造。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - builder-pattern
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:object-mother
---

The Object Mother pattern simplifies the creation of objects for testing purposes, ensuring that test cases are clear and maintainable by centralizing the logic needed to instantiate objects in a consistent state.

### In plain words

The Object Mother Pattern is a design pattern used to simplify the creation of objects with specific configurations, especially for testing. Instead of manually constructing objects with varying properties for each test case, you create a dedicated "Object Mother" class or method that produces these objects with predefined settings. This ensures that you have consistent and predictable test data, making your tests more reliable and easier to manage.

### When to use

- Creating complex objects with numerous fields for unit tests.
- You need to reuse a standard set of objects across multiple tests.
- Test setup is becoming cumbersome and repetitive.

### Trade-offs

- Code Simplification: Reduces boilerplate code in tests, making tests more readable and easier to maintain.
- Isolation: Ensures test data setup is isolated from test logic, enhancing clarity.
- Consistency: Provides a consistent way to create objects, reducing the likelihood of errors in test setup.
- Maintenance: Requires maintaining the Object Mother class itself, which can grow complex over time.
- Overhead: May introduce additional layers of abstraction that could complicate understanding for new developers.

Keywords: Code simplification, Instantiation, Isolation, Testing
