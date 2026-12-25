---
id: mj-h18d6php
slug: extension-objects-pattern
name:
  zh: 扩展对象（Extension Objects）
  en: Extension Objects
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 给对象挂接额外的扩展对象来增加功能，不改原类
  en: Adds new behaviour to an object by attaching separate helper objects to it later, without altering its original class.
checklist:
  - id: p1
    zh: 基础对象本身不被修改
    en: The base object stays unmodified
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 新行为放在独立的扩展对象中
    en: New behaviour lives in separate extension objects
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 扩展可在运行时挂到基础对象上
    en: Extensions are attached to the base object and can be added at runtime
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端按类型或名称向对象请求扩展
    en: Clients ask the object for an extension by type or name
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 基础对象与扩展之间松耦合
    en: Base object and extensions are loosely coupled
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: decorator-pattern
    boundary:
      zh: 装饰器包住原对象并保持同一接口，扩展对象则是另外挂接、由客户端按需获取
      en: Decorator pattern wraps the original and keeps the same interface; extension objects are attached separately and fetched by clients.
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式是替换可互换的算法，而不是给对象增加新的能力
      en: Strategy pattern swaps interchangeable algorithms rather than adding new capabilities to an object.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Extension Objects pattern
    lang: en
    src: java-design-patterns
  - text: Interface Extensions
    lang: en
    src: java-design-patterns
  - text: 给对象挂插件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不改类加功能
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按需获取扩展接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 附加扩展对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: attach extra behavior objects to an object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: add functionality without changing the class
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Extension Objects pattern: keep the core class unchanged and add new behaviour through separate extension objects attached to it, which clients can request by type at runtime.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用扩展对象模式（Extension Objects）：核心类保持不变，通过挂接的独立扩展对象添加新行为，客户端可在运行时按类型获取这些扩展。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - composite-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:extension-objects
---

The Extension Objects pattern allows for the flexible extension of an object's behavior without modifying its structure, by attaching additional objects that can dynamically add new functionality.

### In plain words

The Extension Objects pattern is used to dynamically add functionality to objects without modifying their core classes. It is a behavioural design pattern used for adding new functionality to existing classes and objects within a program. This pattern provides programmers with the ability to extend/modify class functionality without having to refactor existing source code.

### Trade-offs

- Enhances flexibility by allowing dynamic extension of an object's capabilities.
- Promotes loose coupling between the base object and its extensions.
- Supports the Open/Closed Principle by keeping the object open for extension but closed for modification.
- Can increase complexity due to the management of extension objects.
- May introduce performance overhead if the interaction between objects and extensions is not efficiently designed.

Keywords: Encapsulation, Extensibility, Object composition, Polymorphism
