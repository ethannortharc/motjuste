---
id: mj-f9pnmcbr
slug: solid-isp
name:
  zh: 接口隔离原则（ISP）
  en: SOLID-Interface Segregation Principle
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 接口应按客户端需要拆小，不强迫依赖用不到的方法
  en: A SOLID principle stating that clients should not be forced to depend on interface methods they do not use.
checklist:
  - id: p1
    zh: 接口小而专，对应单一客户端角色
    en: Interfaces are small and focused on one client role
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 实现类没有空实现或抛异常的方法
    en: No implementing class has empty or throwing methods
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 修改某方法不影响不使用它的客户端
    en: Changing a method does not affect clients that don't use it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 臃肿接口已按客户群拆分
    en: Fat interfaces are split by client group
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: solid-srp
    boundary:
      zh: 单一职责关注类为何而变，接口隔离关注客户端依赖的接口大小
      en: SRP concerns a class having one reason to change; ISP concerns the size of interfaces clients depend on.
    src: ai-draft-claude-sonnet-5-5
  - term: separated-interface-pattern
    boundary:
      zh: 分离接口模式是把接口放在独立包中，而非按客户端拆小接口
      en: Separated Interface places an interface in a separate package, rather than splitting it by client need.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SOLID Interface Segregation Principle (ISP)
    lang: en
    src: semantic-anchors
  - text: 接口隔离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拆分臃肿接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SOLID里的I
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别让类实现用不到的方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: interface segregation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: split fat interfaces
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ISP
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Interface Segregation Principle (ISP): split fat interfaces into small, client-specific ones so no class implements empty or throwing methods and clients depend only on what they use.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用接口隔离原则（ISP）：把臃肿接口拆成面向具体客户端的小接口，使任何类都不必实现空方法或抛异常的方法，客户端只依赖其用到的部分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - solid-dip
    - solid-srp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:solid-isp
---

### When to use

- Classes implement interface methods they don't need (empty or throwing)
- Changes to an interface affect clients that don't use the changed methods
- Fat interfaces with many methods serving different client groups

Keywords: SOLID, design principle, ISP, interface segregation
