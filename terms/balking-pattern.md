---
id: mj-evbjdbgv
slug: balking-pattern
name:
  zh: 止步模式（Balking）
  en: Balking pattern
type: code-pattern
domains:
  - engineering/patterns/concurrency
definition:
  zh: 对象不在合适的状态时，直接不执行操作，而不是等待
  en: Makes an object refuse to run an operation when it is not in a suitable state, instead of waiting.
checklist:
  - id: p1
    zh: 仅当对象处于所需状态时才执行操作
    en: Action runs only if the object is in a required state
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 执行操作前先检查状态
    en: State is checked before the action is attempted
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 状态不对时立即返回或退出，不等待
    en: If the state is wrong, the call returns or exits immediately without waiting
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 状态检查与更新做了同步以保证线程安全
    en: State check and update are synchronized for thread safety
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: guarded-suspension-pattern
    boundary:
      zh: 保护性暂停模式条件不满足时会阻塞等待，而不是直接放弃
      en: Guarded Suspension blocks and waits until the condition holds instead of giving up.
    src: ai-draft-claude-sonnet-5-5
  - term: state-pattern
    boundary:
      zh: 状态模式让对象按状态切换行为，而不是在状态不对时拒绝执行
      en: State pattern changes an object's behavior per state rather than refusing to act in a wrong state.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 状态不对就直接返回
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不满足条件就放弃
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 条件不符直接跳过
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: skip action if state is wrong
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: return immediately if not ready
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Balking
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Balking pattern: before running the action, check the object''s state under synchronization, and if it is not in the required state, return immediately instead of waiting or blocking.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用止步模式（Balking）：执行操作前在同步保护下检查对象状态，若状态不满足要求就立即返回，不等待也不阻塞。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - double-checked-locking-pattern
    - guarded-suspension-pattern
    - state-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:balking
---

The Balking Pattern is a concurrency design pattern that prevents an object from executing certain code if it is in an incomplete or inappropriate state. This pattern is crucial for managing state and concurrency in multithreaded applications.

### In plain words

Using the balking pattern, a certain code executes only if the object is in particular state.

### When to use

- You want to invoke an action on an object only when it is in a particular state
- Objects are generally only in a state that is prone to balking temporarily but for an unknown amount of time
- In multithreaded applications where certain actions should only proceed when specific conditions are met, and those conditions are expected to change over time due to external factors or concurrent operations.

### Trade-offs

- Reduces unnecessary lock acquisitions in situations where actions cannot proceed, enhancing performance in concurrent applications.
- Encourages clear separation of state management and behavior, leading to cleaner code.
- Simplifies the handling of operations that should only be performed under certain conditions without cluttering the caller code with state checks.
- Can introduce complexity by obscuring the conditions under which actions are taken or ignored, potentially making the system harder to debug and understand.
- May lead to missed opportunities or actions if the state changes are not properly monitored or if the balking condition is too restrictive.

Keywords: Concurrency, Decoupling, Fault tolerance, Synchronization
