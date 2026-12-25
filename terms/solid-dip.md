---
id: mj-xm6fw9ah
slug: solid-dip
name:
  zh: 依赖倒置原则（DIP）
  en: SOLID-Dependency Inversion Principle
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 高层逻辑与底层实现都依赖抽象接口的设计原则
  en: A SOLID principle stating that high-level modules and low-level details should both depend on abstractions rather than on each other.
checklist:
  - id: p1
    zh: 高层业务逻辑不直接实例化基础设施类
    en: High-level business logic does not instantiate infrastructure classes directly
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 高层与低层代码都依赖同一个抽象
    en: Both high-level and low-level code depend on an abstraction
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 更换数据库或框架无需修改业务逻辑
    en: Swapping a database or framework needs no business logic change
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 单元测试无需真实的外部服务
    en: Unit tests can run without real external services
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dependency-injection-pattern
    boundary:
      zh: 依赖注入是从外部传入依赖的具体手段，DIP 是依赖抽象的原则
      en: Dependency Injection is a technique for supplying dependencies from outside; DIP is the principle of depending on abstractions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SOLID Dependency Inversion Principle (DIP)
    lang: en
    src: semantic-anchors
  - text: 依赖倒置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 面向接口而非实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SOLID里的D
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高层不依赖底层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dependency inversion
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: depend on abstractions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: DIP
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Dependency Inversion Principle (DIP): business logic must depend on abstractions, not concrete infrastructure classes, so databases or frameworks can be swapped and tests can use fakes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用依赖倒置原则（DIP）：业务逻辑依赖抽象而非具体的基础设施类，使数据库或框架可替换，测试时可使用替身。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - solid-srp
    - solid-ocp
    - solid-lsp
    - solid-isp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:solid-dip
---

### When to use

- High-level business logic directly instantiates infrastructure classes
- Changing a database or framework requires modifying business logic
- Unit testing requires running actual external services

Keywords: SOLID, design principle, DIP, dependency inversion
