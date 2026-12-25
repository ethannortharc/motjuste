---
id: mj-rp2nmahy
slug: decorator-pattern
name:
  zh: 装饰器模式
  en: Decorator pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 在运行时把对象包一层，给它加上新的职责，不改它的类
  en: Adds responsibilities to an individual object at runtime by wrapping it, without changing its class or other objects.
checklist:
  - id: p1
    zh: 装饰器与被包装对象实现相同接口
    en: Decorator implements the same interface as the object it wraps
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 装饰器持有被包装对象的引用
    en: Decorator holds a reference to the wrapped object
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 运行时添加行为，不修改原类
    en: Adds behavior at run time without modifying the original class
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 装饰器可层层叠加，也可撤去
    en: Decorators can be stacked and withdrawn
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 只影响单个对象，而非该类的所有实例
    en: Affects individual objects, not all instances of the class
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adapter-pattern
    boundary:
      zh: 适配器模式转换接口以便兼容，装饰器模式保持接口不变而增加职责
      en: Adapter pattern converts one interface into another; Decorator pattern keeps the interface and adds responsibilities.
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式替换对象内部的算法，装饰器模式是在外层包装来增强行为
      en: Strategy pattern swaps an object's inner algorithm; Decorator pattern wraps from outside to enhance behavior.
    src: ai-draft-claude-sonnet-5-5
  - term: proxy-pattern
    boundary:
      zh: 代理模式同接口但用于控制对对象的访问，而不是叠加新职责
      en: Proxy pattern shares the interface but controls access to the object rather than adding responsibilities.
    src: ai-draft-claude-sonnet-5-5
  - term: composite-pattern
    boundary:
      zh: 组合模式包含多个子节点以表示树形层级，而装饰器只包装一个对象
      en: Composite pattern holds many children to form a tree; a decorator wraps just one object.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Smart Proxy
    lang: en
    src: java-design-patterns
  - text: Wrapper
    lang: en
    src: java-design-patterns
  - text: 包装器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 套娃式加功能
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给对象加壳
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 动态加功能的包装类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 层层包裹对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrapper that adds behavior
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: wrap an object to extend it
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Decorator Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 层层包装对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrapper pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: add behavior by wrapping an object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dynamic extension without subclassing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Decorator
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Decorator pattern: wrap the object in decorator classes that implement the same interface, delegate to the wrapped object, and add behavior at run time without modifying the original class. Decorators should be stackable.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用装饰器模式（Decorator）：用实现相同接口的装饰器类包装对象，委托给被包装对象并在运行时添加行为，不修改原类，装饰器可叠加。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Decorator pattern: wrap the component in decorator classes that implement the same interface, forward calls to the wrapped object, add behavior before or after, and allow stacking at runtime instead of subclassing.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 装饰器模式（Decorator Pattern）：用实现相同接口的装饰器类包装组件，转发调用并在前后添加行为，可在运行时叠加，而不是使用子类继承。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - composite-pattern
    - strategy-pattern
    - gof-design-patterns
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:decorator
merged_from:
  - mj-vd2mndd4
---

The Decorator pattern allows for the dynamic addition of responsibilities to objects without modifying their existing code. It achieves this by providing a way to "wrap" objects within objects of a similar interface.

### In plain words

Decorator pattern lets you dynamically change the behavior of an object at run time by wrapping them in an object of a decorator class.

### When to use

- Add responsibilities to individual objects dynamically and transparently, that is, without affecting other objects.
- For responsibilities that can be withdrawn.
- When extending a class is impractical due to the proliferation of subclasses that could result.
- For when a class definition might be hidden or otherwise unavailable for subclassing.

### Trade-offs

- Greater flexibility than static inheritance.
- Avoids feature-laden classes high up in the hierarchy.
- Responsibilities can be added or removed at runtime.
- A decorator and its component aren't identical, so tests for object type will fail.
- Decorators can lead to a system with lots of small objects that look alike to the programmer, making the desired configuration hard to achieve.
- Overuse can complicate the code structure due to the introduction of numerous small classes.

Keywords: Enhancement, Extensibility, Gang of Four, Object composition, Wrapping

### More key points

- Decorator implements the same interface as the object it wraps
- Decorator holds a reference to the wrapped component and forwards calls to it
- Decorator adds behavior before or after forwarding
- Decorators can be stacked at runtime in any combination
- Clients use the decorated object transparently, without knowing it is wrapped
