---
id: mj-bc9m06h1
slug: memento-pattern
name:
  zh: 备忘录模式
  en: Memento pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 不破坏封装，保存并恢复对象的内部状态
  en: Captures an object's internal state so it can be restored later, without breaking encapsulation.
checklist:
  - id: p1
    zh: 原发器对象创建备忘录来记录自己的内部状态
    en: The originator object creates a memento that captures its internal state
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 备忘录的内容不向其他对象暴露，保持封装
    en: The memento's contents are not exposed to other objects, preserving encapsulation
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 原发器可以用备忘录恢复到之前的状态
    en: The originator can restore its earlier state from a memento
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 备忘录由原发器之外的对象保存和管理
    en: Mementos are stored and managed outside the originator
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: command-pattern
    boundary:
      zh: 命令模式把操作封装成对象以便执行和撤销，备忘录则保存的是状态本身
      en: Command pattern wraps an operation as an object so it can be run or undone; Memento pattern stores the state itself.
    src: ai-draft-claude-sonnet-5-5
  - term: prototype-pattern
    boundary:
      zh: 原型模式通过克隆对象创建新对象，备忘录是为了日后恢复原对象的状态
      en: Prototype pattern clones objects to create new ones; Memento pattern saves state to restore the original object later.
    src: ai-draft-claude-sonnet-5-5
  - term: state-pattern
    boundary:
      zh: 状态模式让对象随内部状态改变行为，而不是保存和恢复状态
      en: State pattern changes an object's behavior based on its internal state; it does not save and restore state.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Snapshot
    lang: en
    src: java-design-patterns
  - text: Token
    lang: en
    src: java-design-patterns
  - text: 快照模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 撤销存档模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 保存恢复状态的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 存档读档模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: save and restore object state
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: undo snapshot pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: state snapshot
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Memento Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 撤销快照
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态存档模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: snapshot and restore pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: undo state snapshot
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Memento
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Memento pattern: let the originator capture its internal state in an opaque memento object, kept by a caretaker, so the state can be restored later without breaking encapsulation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用备忘录模式（Memento）：让原发器把内部状态保存为对外不透明的备忘录对象，由管理者保管，以便日后恢复，同时不破坏封装。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Memento pattern: let the originator create an opaque snapshot object of its state, have a caretaker store snapshots without inspecting them, and restore the originator from a snapshot for undo.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 GoF 备忘录模式（Memento Pattern）：由原发器创建不透明的状态快照对象，管理者只保存不查看，需要撤销时用快照恢复原发器。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - prototype-pattern
    - gof-design-patterns
    - state-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:memento
merged_from:
  - mj-w80xpqz8
---

The Memento design pattern allows developers to capture and restore an object's internal state without violating encapsulation.

### In plain words

Memento pattern captures object internal state making it easy to store and restore objects in any point of time.

### When to use

- You need to capture an object's state and restore it later without exposing its internal structure. This is crucial for maintaining encapsulation and simplifying the management of object states.
- A direct interface to obtaining the state would expose implementation details and break the object's encapsulation.

### Trade-offs

- Preserves encapsulation boundaries.
- Simplifies the originator by removing the need to manage version history or undo functionality directly.
- Can be expensive in terms of memory if a large number of states are saved.
- Care must be taken to manage the lifecycle of mementos to avoid memory leaks.

Keywords: Encapsulation, Gang of Four, Memory management, Object composition, State tracking, Undo

---

*From [Semantic Anchors](https://github.com/LLM-Coding/Semantic-Anchors) (Apache-2.0)*

Keywords: GoF, design pattern, behavioral, memento, snapshot, undo, state preservation

### More key points

- An originator creates a memento holding a snapshot of its state
- The memento's contents are opaque to other objects, preserving encapsulation
- A caretaker stores mementos but does not inspect or modify them
- The originator can restore its state from a memento
