---
id: mj-m0wayy3x
slug: converter-pattern
name:
  zh: 转换器模式（Converter）
  en: Converter pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 在两种对应数据类型间双向转换的模式
  en: Provides a systematic way to convert objects between two corresponding data types in both directions.
checklist:
  - id: p1
    zh: 两个类型在逻辑上对应，且需要双向转换
    en: Two types logically correspond and need conversion in both directions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 转换逻辑封装在专门的转换器中，而不在类型内部
    en: Conversion logic is encapsulated in a dedicated converter, not inside the types
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 两个类型互不知晓对方，彼此解耦
    en: The two types are unaware of each other (decoupled)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 支持双向的集合批量映射
    en: Supports mapping whole collections in both directions
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adapter-pattern
    boundary:
      zh: 适配器模式是让不兼容的接口可以协作，而非转换数据类型实例
      en: Adapter pattern makes an incompatible interface usable by clients, rather than converting data instances between types.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Mapper
    lang: en
    src: java-design-patterns
  - text: Translator
    lang: en
    src: java-design-patterns
  - text: 对象互转类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 实体和DTO互转
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 类型转换工具类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DTO to entity mapper
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: class to class mapping
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: bidirectional data converter
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Converter
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Converter pattern: put bidirectional conversion between two corresponding types in a dedicated converter class, so the types stay unaware of each other. Include collection mapping in both directions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用转换器模式（Converter）：把两个对应类型之间的双向转换放进专门的转换器类，使两个类型互不依赖，并提供双向的集合映射。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - facade-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:converter
---

The purpose of the Converter Pattern is to provide a generic, systematic way of bidirectional conversion between corresponding data types. This allows for a clean, decoupled implementation where types are unaware of each other. Additionally, the Converter pattern supports bidirectional collection mapping, minimizing boilerplate code.

### In plain words

The Converter Pattern simplifies mapping instances of one class to instances of another class, ensuring consistent and clean data transformation.

### When to use

- When there are types that logically correspond with each other, and there is a need to convert between them.
- In applications that interact with external systems or services that require data in a specific format.
- For legacy systems integration where data models differ significantly from newer systems.
- When aiming to encapsulate conversion logic to promote single responsibility and cleaner code.

### Trade-offs

- Separation of Concerns: Encapsulates conversion logic in a single component, keeping the rest of the application unaware of the conversion details.
- Reusability: Converter components can be reused across the application or even in different applications.
- Flexibility: Makes it easy to add new conversions without impacting existing code, adhering to the Open/Closed Principle.
- Interoperability: Facilitates communication between different systems or application layers by translating data formats.
- Overhead: Introducing converters can add complexity and potential performance overhead, especially in systems with numerous data formats.
- Duplication: There's a risk of duplicating model definitions if not carefully managed, leading to increased maintenance.

Keywords: Compatibility, Data transformation, Decoupling, Interface, Object mapping, Wrapping
