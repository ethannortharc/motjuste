---
id: mj-z16d7zkw
slug: role-object-pattern
name:
  zh: 角色对象模式
  en: Role Object
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用可增删的角色对象让对象运行时换行为
  en: Efficiently assign dynamic roles to objects, enabling them to adapt behaviors and responsibilities on-the-fly, optimizing runtime flexibility.
checklist:
  - id: p1
    zh: 角色特有的行为放在独立的角色对象里，而不是核心对象中
    en: Role-specific behavior lives in separate role objects, not in the core object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 角色可以在运行时添加、移除或更换
    en: Roles can be added, removed or changed at runtime
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 核心对象管理其角色，客户端可按上下文获得对应视图
    en: The core object exposes or manages its roles so clients can use a context-specific view
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 新增角色无需修改现有代码
    en: Adding a new role does not require modifying existing code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: state-pattern
    boundary:
      zh: 状态模式让对象随内部状态变化而改变行为，状态通常是单一当前值，而非可叠加的多个角色
      en: State pattern changes behavior with internal state, typically one current state rather than several attachable roles.
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器模式通过包装对象动态添加职责，对外仍是同一接口，而不是提供按上下文区分的角色视图
      en: Decorator pattern wraps an object to add responsibilities behind the same interface, rather than offering context-specific role views.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Role Object pattern
    lang: en
    src: java-design-patterns
  - text: 动态角色对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 运行时切换角色
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 角色分离模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dynamic roles for objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: role objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: objects switching roles at runtime
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Role Object pattern: keep role-specific behavior in separate role objects that can be added, removed or changed at runtime, so the core object stays free of role logic.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用角色对象模式（Role Object pattern）：把角色特有的行为放进独立的角色对象，可在运行时添加、移除或更换，使核心对象不包含角色逻辑。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - strategy-pattern
    - decorator-pattern
    - state-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:role-object
---

Efficiently assign dynamic roles to objects, enabling them to adapt behaviors and responsibilities on-the-fly, optimizing runtime flexibility.

### In plain words

The Role Object pattern models context-specific views through separate, dynamically managed role objects, enhancing modular design and runtime adaptability.

### When to use

- When an object needs to change its behavior dynamically based on its role.
- When multiple objects share common behaviors but should exhibit those behaviors differently based on their roles.
- In scenarios where roles can be added, removed, or changed at runtime.

### Trade-offs

- Enhances software flexibility by letting objects switch roles at runtime.
- Enhances code maintainability by decoupling role-specific behaviors from core object logic.
- Facilitates the addition of new roles without modifying existing code.
- Increases complexity due to the need for managing multiple role objects.
- Potential performance overhead due to the dynamic nature of role assignment and behavior switching.

Keywords: Abstraction, Decoupling, Extensibility, Interface, Object composition, Polymorphism, Runtime
