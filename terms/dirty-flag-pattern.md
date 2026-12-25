---
id: mj-te0qa6rd
slug: dirty-flag-pattern
name:
  zh: 脏标记模式（Dirty Flag）
  en: Dirty Flag
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 用一个标记记下数据是否改过，只有改过才重新计算或保存
  en: Marks data as changed with a simple boolean so that costly recalculation or saving happens only when needed.
checklist:
  - id: p1
    zh: 用布尔标记记录状态是脏（已变）还是干净（未变）
    en: A boolean flag tracks whether state is dirty (changed) or clean (unchanged)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 状态改变时设置该标记
    en: The flag is set when the object's state changes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 只有标记被设置时才执行昂贵操作
    en: The costly operation runs only when the flag is set
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 操作完成后将标记重置为干净
    en: The flag is reset to clean after the operation completes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式在状态变化时立即通知订阅者，而脏标记只记录变化，等需要时再处理
      en: Observer pattern notifies subscribers immediately on change; a dirty flag only records the change and defers work until needed.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dirty Flag pattern
    lang: en
    src: java-design-patterns
  - text: Change Tracking
    lang: en
    src: java-design-patterns
  - text: Is-Modified Flag
    lang: en
    src: java-design-patterns
  - text: 脏标志
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 脏位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 变更标记
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 是否修改标记
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dirty bit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: changed flag
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: modified flag
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Dirty Flag pattern: keep a boolean flag set when state changes, run the expensive recalculation or refresh only when the flag is set, then reset it to clean.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用脏标记模式（Dirty Flag）：状态改变时设置布尔标记，仅在标记被设置时才执行昂贵的重算或刷新，完成后将标记重置为干净。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - memento-pattern
    - command-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:dirty-flag
---

The Dirty Flag design pattern is employed to avoid unnecessary computations or resource-heavy operations by maintaining a boolean flag that tracks whether the state of an object has changed ('dirty') or remains unchanged ('clean'). This flag, when set, indicates that a particular operation, such as recalculating or refreshing data, needs to be performed again to reflect the updated state.

### In plain words

The Dirty Flag design pattern minimizes unnecessary operations by using a flag to track when an object's state has changed and an update is needed.

### When to use

- When an operation is resource-intensive and only necessary after certain changes have occurred.
- In scenarios where checking for changes is significantly cheaper than performing the operation itself, enhancing cost-effectiveness.
- Within systems where objects maintain state that is expensive to update and the updates are infrequent, promoting performance efficiency.

### Trade-offs

- Reduces computational and resource overhead by avoiding unnecessary operations, leading to performance gains.
- Can significantly improve performance in systems where operations are costly and changes are infrequent, fostering system optimization.
- Simplifies the decision-making process about when to perform certain operations, aiding in effective resource allocation.
- Introduces complexity by adding state management responsibility to the system.
- Requires diligent management of the flag to ensure it accurately reflects the state changes, avoiding stale or incorrect data.
- Potentially increases the risk of bugs related to improper flag resetting, impacting system reliability.

Keywords: Game programming, Performance, Resource management, State tracking
