---
id: mj-bv8xxew5
slug: naked-objects-pattern
name:
  zh: 裸对象模式（Naked Objects）
  en: Naked Objects pattern
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 直接由领域对象自动生成用户界面的架构模式
  en: Represents all business objects directly in code and generates the user interface from them.
checklist:
  - id: p1
    zh: 所有业务逻辑都放在领域对象中
    en: All business logic lives in domain objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用户界面由领域对象定义自动生成
    en: User interface is generated automatically from domain object definitions
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不为每个对象手写专门的界面层
    en: No hand-built UI layer for each object
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 界面直接反映底层领域模型
    en: UI directly reflects the underlying domain model
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 用户可直接查看和操作领域对象
    en: Users can view and manipulate domain objects directly
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Transparent Objects
    lang: en
    src: java-design-patterns
  - text: 自动生成界面的领域对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象即界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 根据模型自动出UI
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不写界面的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: auto-generate UI from domain objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: UI generated from domain model
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Naked Objects
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Naked Objects pattern: put all business logic in domain objects and generate the user interface automatically from those definitions, with no hand-built UI per object, so the UI directly mirrors the domain model.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用裸对象模式（Naked Objects）：把所有业务逻辑放在领域对象中，并根据这些定义自动生成用户界面，不为每个对象手写界面，让界面直接反映领域模型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/library-app
    prompt: 'Write a small Java application for a library to manage its books, members and loans. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个管理图书、读者和借阅的小型 Java 图书馆应用，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:naked-objects
---

To enable the rapid development of maintainable systems by representing all business objects directly and automatically creating the user interface from these definitions. Naked Objects design pattern is essential for developers aiming to align user interfaces with domain models seamlessly.

### In plain words

The Naked Objects design pattern automatically generates a user interface from domain objects, allowing for rapid development and easy maintenance by ensuring the UI directly reflects the underlying business model.

### When to use

- When aiming to create a system where the domain objects can be easily understood and manipulated without an explicit user interface design.
- For applications requiring a dynamic, adaptable UI that reflects the underlying domain model with minimal developer intervention.

### Trade-offs

- Rapid development
- Improved maintainability
- Easy domain understanding
- Alignment between the UI and business model
- Reduced UI flexibility
- Potential over-exposure of the domain model
- Reliance on framework capabilities

Keywords: Architecture, Business, Decoupling, Domain, Enterprise patterns, Instantiation, Object composition, Persistence
