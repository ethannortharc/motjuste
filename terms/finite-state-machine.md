---
id: mj-e340frxt
slug: finite-state-machine
name:
  zh: 有限状态机（FSM）
  en: Finite State Machine
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 由有限个命名状态和事件触发的转换构成的模型
  en: A model of behavior with a finite set of named states, where events trigger transitions between states.
checklist:
  - id: p1
    zh: 有限且命名的状态集合：扁平状态机同一时刻只处于一个状态（正交区域则每区一个），每个状态都有名字
    en: 'A Finite, Named Set of States: A flat machine is in exactly one state at a time -- with orthogonal regions, one per region -- and every state has a name.'
  - id: p2
    zh: 事件、转换与转换表：确定性状态机中，某状态下的事件最多通向一个下一状态；守卫条件拆分转换时，条件不得重叠
    en: 'Events, Transitions and the Transition Table: In a deterministic machine, an event in a given state leads to at most one next state; where guards split a transition, their conditions must not overlap.'
  - id: p3
    zh: 每个格子都是决定：对每个状态和事件，表中要么写明跳转目标，要么写明不允许及替代处理：忽略、拒绝、记录、进入故障状态等
    en: 'Every cell is a decision: for each state and event the table says where to go, or that the event is not allowed there and what happens instead'
  - id: p4
    zh: 守卫与动作：守卫是转换触发必须满足的条件
    en: 'Guards and Actions: A guard is a condition that must hold for a transition to fire.'
  - id: p5
    zh: Mealy 与 Moore：Moore 机输出只取决于当前状态；Mealy 机取决于状态和输入
    en: 'Mealy Versus Moore: In a Moore machine, the output depends only on the current state; in a Mealy machine, on the state and the input.'
  - id: p6
    zh: 状态爆炸与状态图：独立关注点组合时，扁平状态机的规模会成倍增长
    en: 'State Explosion and Statecharts: Flat machines grow multiplicatively when independent concerns are combined.'
  - id: p7
    zh: 是模型而非实现：FSM 可用枚举加 switch、数据驱动的转换表、每状态一个类的 GoF 状态模式或库来实现
    en: 'The Model, Not an Implementation: An FSM can be coded as a switch over an enum, as a data-driven transition table, as the gof-state-pattern with one class per state, or with a library.'
confusables:
  - term: state-pattern
    boundary:
      zh: GoF 状态模式是用每状态一个类来实现状态机的一种代码做法，而非模型本身
      en: The GoF State pattern is one way to code a state machine, with a class per state, not the model itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: FSM
    lang: en
    src: semantic-anchors
  - text: finite automaton
    lang: en
    src: semantic-anchors
  - text: state machine
    lang: en
    src: semantic-anchors
  - text: finite-state automaton
    lang: en
    src: semantic-anchors
  - text: 状态机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 有限自动机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态流转图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态跳转模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态切换逻辑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: state transition table
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: states and transitions model
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Model this as a finite state machine (FSM): list every named state, define events and transitions in a table that decides every state-event cell, and note guards, actions and the Mealy or Moore output model.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用有限状态机（Finite State Machine）建模：列出所有命名状态，用转换表定义事件与转换并明确每个状态-事件格子的处理，标明守卫、动作以及 Mealy 或 Moore 输出模型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - state-pattern
    - blink-without-delay
    - ears-requirements
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:finite-state-machine
---

### Core concepts

- **A Finite, Named Set of States:** A flat machine is in exactly one state at a time -- with orthogonal regions, one per region -- and every state has a name. A status field whose values nobody has listed is not a state machine; the list is the point.
- **Events, Transitions and the Transition Table:** In a deterministic machine, an event in a given state leads to at most one next state; where guards split a transition, their conditions must not overlap. Writing this down as a table -- states as rows, events as columns -- shows every combination, including the ones nobody thought about.
- **Every Cell Is a Decision:** For each state and event, the table says either "go there" or "this event is not allowed here, and this is what happens instead": ignore, reject, log, fault state. An empty cell is a missing requirement, not a default.
- **Guards and Actions:** A guard is a condition that must hold for a transition to fire. Actions run on a transition or on entering and leaving a state. Keeping them attached to transitions keeps the behaviour readable from the table.
- **Mealy Versus Moore:** In a Moore machine, the output depends only on the current state; in a Mealy machine, on the state and the input. The distinction decides where an action belongs: in the state or on the transition.
- **State Explosion and Statecharts:** Flat machines grow multiplicatively when independent concerns are combined. Harel's statecharts answer with nested states, orthogonal regions and history, which is what UML state machines and libraries such as XState implement.
- **The Model, Not an Implementation:** An FSM can be coded as a switch over an enum, as a data-driven transition table, as the gof-state-pattern with one class per state, or with a library. The State pattern is one of these codings; the FSM is what all of them encode.

### Where it comes from

The two classic kinds differ in what the output depends on. George H. Mealy described his in _A Method for Synthesizing Sequential Circuits_ (Bell System Technical Journal, 1955), Edward F. Moore his in _Gedanken-experiments on Sequential Machines_ (Automata Studies, 1956). David Harel's statecharts (Science of Computer Programming, 1987) added hierarchy and concurrency, and UML state machines are built on them.

### When to use

- Logic that depends on a history of events: protocols, device controllers, UI flows, order and document lifecycles
- Replacing a tangle of boolean flags whose combinations include impossible ones
- Writing requirements and tests: every row of the table is a test case, and every empty cell is a question for the product owner
- Embedded control loops where a task must advance step by step without blocking, as in BlinkWithoutDelay
- Driving a model: "model this as a finite state machine with an explicit transition table, and say what happens for each invalid event" asks for the table, not just for an enum

### Common misreadings

- ✗ "A status field makes it a state machine" -- without a finite list of states and defined transitions, it is just a variable
- ✗ "FSM means the GoF State pattern" -- the pattern is one object-oriented way to code the model
- ✗ "Unhandled events can be ignored silently" -- ignoring is a valid choice only if the table says so
- ✗ "Booleans are simpler" -- three booleans give eight combinations, and the code has to rule out the impossible ones by hand
- ✗ "An FSM can count" -- a finite machine has no unbounded memory; counters and stacks are extended state
- ✓ "Name the states, list the events, fill every cell of the table"

Keywords: finite state machine, FSM, state machine, finite automaton, state, event, transition, transition table, guard, Mealy machine, Moore machine, statecharts, UML state machine, state explosion
