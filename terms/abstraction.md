---
id: mj-gzv8d74r
slug: abstraction
name:
  zh: 抽象
  en: Abstraction
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 隐藏具体细节，只向使用者暴露简单通用的表示
  en: A simplified view of something that hides its internal details and shows users only what they need to work with it.
checklist:
  - id: p1
    zh: 实现细节被隐藏在更简单的接口之后
    en: Implementation details are hidden behind a simpler interface
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 使用者无需了解底层细节就能使用接口
    en: Consumers use the interface without knowing the underlying specifics
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 该表示比其下的具体实现更通用
    en: The representation is more generic than the concrete things beneath it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 针对某一层开发的组件，不论其下层如何都能工作
    en: Components built against a layer work regardless of what lies beneath it
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bridge-pattern
    boundary:
      zh: 桥接是一种具体设计模式，把抽象与实现拆成两个可独立变化的层次
      en: Bridge pattern is a specific design pattern that splits an abstraction from its implementation so each can vary independently.
    src: ai-draft-claude-sonnet-5-5
  - term: single-level-of-abstraction-principle
    boundary:
      zh: SLAP 是一条规则，要求一个函数内的代码处于同一抽象层级
      en: SLAP is a rule requiring all code within one function to sit at the same level of abstraction.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 隐藏细节
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分层封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 屏蔽底层细节
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 抽象层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hiding implementation details
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: abstraction layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply abstraction: hide implementation details behind a simple, generic interface so consumers need not know what lies underneath. Build each layer to work against the layer''s interface only.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用抽象（Abstraction）：把实现细节隐藏在简单通用的接口之后，使用者无需了解底层。每一层只针对相邻层的接口开发。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:abstraction
---

In the context of computing, an abstraction is a representation that hides specifics from a consumer of services (a consumer being a computer program or human), making a system more generic and thus easily understood. A good example is your laptop's operating system (OS). It abstracts away all the details of how your computer works. You don't need to know anything about CPU, memory, and how programs are handled, you just operate the OS and the OS deals with the details. All these details are hidden behind the OS "curtain" or abstraction.

Systems typically have multiple abstraction layers. This significantly simplifies development. When programming, developers build components compatible with a particular abstraction layer and don't have to worry about all underlying specifics that can be very heterogeneous. If it works with the abstraction layer, it works with the system- no matter what's under the hood.
