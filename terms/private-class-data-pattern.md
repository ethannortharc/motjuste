---
id: mj-nb39kdrb
slug: private-class-data-pattern
name:
  zh: 私有类数据模式
  en: Private Class Data
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把对象的内部数据移到单独的类里，减少暴露，避免被随意修改
  en: Restricts access to an object's internal attributes by moving them into a separate object, reducing exposure and accidental modification.
checklist:
  - id: p1
    zh: 内部状态放在单独的数据类中，而不是直接放在主类里
    en: Internal state is held in a separate data class, not directly in the main class
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 数据属性是私有的，外部不能直接访问
    en: Data attributes are private and not directly accessible from outside
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 数据只在构造时设置一次，之后不再修改
    en: Data is set only once, at construction time, and is not modified afterwards
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 主类只通过受控的方法读取数据
    en: The main class reads the data only through controlled methods
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: proxy-pattern
    boundary:
      zh: 代理模式是用代理对象控制对整个对象的访问，而不是隔离属性数据
      en: Proxy pattern uses a surrogate object to control access to the whole object, rather than isolating attribute data.
    src: ai-draft-claude-sonnet-5-5
  - term: singleton-pattern
    boundary:
      zh: 单例模式限制类只有一个实例，不涉及属性可见性
      en: Singleton pattern restricts a class to one instance and is not about attribute visibility.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Private Class Data pattern
    lang: en
    src: java-design-patterns
  - text: Data Hiding
    lang: en
    src: java-design-patterns
  - text: Encapsulation
    lang: en
    src: java-design-patterns
  - text: 把数据藏起来的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据和方法分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 属性私有只读
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据封装类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hide internal data in a separate class
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: immutable data holder class
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Private Class Data pattern: move the object''s attributes into a separate data class, keep them private, set them only in the constructor, and expose them to the main class only through controlled methods.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用私有类数据模式（Private Class Data）：把对象的属性移到单独的数据类中，保持私有，只在构造时赋值，主类只通过受控方法访问。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - proxy-pattern
    - singleton-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:private-class-data
---

The Private Class Data design pattern focuses on restricting access to the internal state of an object, enhancing security and reducing risks of data corruption through controlled method access.

### In plain words

Private class data pattern prevents manipulation of data that is meant to be immutable by separating the data from the methods that use it into a class that maintains the data state.

### When to use

- When you want to protect the integrity of an object’s state.
- When you need to limit the visibility of the internal data of an object to prevent unintended modification.
- In scenarios where multiple classes need to share access to some common data without exposing it directly.

### Trade-offs

- Enhanced Security: Reduces the risk of unintended data corruption by encapsulating the data.
- Ease of Maintenance: Changes to the internal representation of data do not affect external code.
- Improved Abstraction: Users interact with a simplified interface without worrying about the complexities of data management.
- Performance Overhead: Additional method calls (getters/setters) can introduce slight performance overhead.
- Complexity: May increase the complexity of the class design due to the additional layer of methods for data access.

Keywords: Abstraction, Encapsulation, Security
