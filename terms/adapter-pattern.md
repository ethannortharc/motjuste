---
id: mj-tpbzh5r2
slug: adapter-pattern
name:
  zh: 适配器模式
  en: Adapter pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 把一个类的接口包装成调用方需要的样子，让原本对不上的类能一起工作
  en: Wraps a class so its interface matches what the client expects, letting otherwise incompatible classes work together.
checklist:
  - id: p1
    zh: 适配器包装一个现有的不兼容类（被适配者）
    en: An adapter wraps an existing incompatible class (the adaptee)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 适配器对外提供客户端期望的目标接口
    en: The adapter exposes the target interface clients expect
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 调用被转换为被适配者的接口
    en: Calls are translated to the adaptee's interface
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端和被适配者都无需修改
    en: Neither the client nor the adaptee needs to be modified
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: converter-pattern
    boundary:
      zh: 转换器模式在数据类型之间做双向转换，而不是转换对象的接口
      en: Converter pattern maps data between types bidirectionally rather than adapting an object's interface.
    src: ai-draft-claude-sonnet-5-5
  - term: hexagonal-architecture
    boundary:
      zh: 六边形架构是整体架构风格，适配器只是其中连接端口的一部分
      en: Hexagonal Architecture is a whole-system style in which adapters are just one part connecting ports.
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观为一组子系统提供更简单的统一入口，而不是转换某个接口
      en: Facade pattern offers a simpler unified entry point to a subsystem rather than converting one interface to another
    src: ai-draft-claude-sonnet-5-5
  - term: proxy-pattern
    boundary:
      zh: 代理与被代理对象接口相同，用于控制访问，而不是转换接口
      en: Proxy pattern keeps the same interface as the real object and controls access rather than converting the interface
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Wrapper
    lang: en
    src: java-design-patterns
  - text: 转接头模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 包装器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口转换器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 兼容旧接口的封装
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: interface wrapper
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: make incompatible classes work together
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Adapter Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 包装器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口不匹配时套一层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrapper to convert an interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: make incompatible interfaces work together
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: interface converter
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Adapter
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Adapter pattern: wrap the incompatible class in an adapter that exposes the interface clients expect and translates calls to the wrapped class, without modifying either side.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用适配器模式（Adapter）：用适配器包装不兼容的类，对外提供客户端期望的接口并转换调用，双方都不修改。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Adapter pattern: create an adapter class that implements the interface the client expects, wraps the existing incompatible class, and translates calls without modifying the original.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 适配器模式（Adapter）：创建实现客户端所需接口的适配器类，包装不兼容的已有类并转换调用，不修改原类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - gof-design-patterns
    - facade-pattern
    - bridge-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:adapter
merged_from:
  - mj-6gcjpv36
---

The Adapter Design Pattern converts the interface of a class into another interface that clients expect, enabling compatibility.

### In plain words

Adapter pattern lets you wrap an otherwise incompatible object in an adapter to make it compatible with another class.

### When to use

- You want to use an existing class, and its interface does not match the one you need
- You want to create a reusable class that cooperates with unrelated or unforeseen classes, that is, classes that don't necessarily have compatible interfaces
- You need to use several existing subclasses, but it's impractical to adapt their interface by subclassing every one. An object adapter can adapt the interface of its parent class.
- Most of the applications using third-party libraries use adapters as a middle layer between the application and the 3rd party library to decouple the application from the library. If another library has to be used only an adapter for the new library is required without having to change the application code.

Keywords: Compatibility, Decoupling, Gang of Four, Interface, Object composition, Wrapping

### More key points

- A target interface defines what the client expects
- An existing class (adaptee) has an incompatible interface
- An adapter implements the target interface and wraps or extends the adaptee
- The adapter translates client calls into adaptee calls
- The adaptee's source code is left unchanged
