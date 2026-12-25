---
id: mj-x5scf5e3
slug: update-method-pattern
name:
  zh: 更新方法模式（Update Method）
  en: Update Method
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 每一帧让每个对象各自更新一次，模拟出许多互相独立的对象
  en: Simulates many independent objects, such as in a game, by having each one advance its behaviour by a single frame per tick.
checklist:
  - id: p1
    zh: 每个对象都有自己的更新方法，每次只处理一帧行为
    en: Each object exposes its own update method that handles one frame of behavior
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 主循环每帧对每个对象调用一次更新方法
    en: A central loop calls update on every object once per frame
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各对象的行为基本相互独立
    en: Objects behave mostly independently of each other
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 对象自己保存状态，以便下一帧继续
    en: Objects store their own state so they can resume on the next frame
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 增删对象无需改动主循环
    en: Entities can be added or removed without changing the main loop
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: game-loop-pattern
    boundary:
      zh: 游戏循环是驱动每一帧的主循环，本模式是循环里对各对象调用的更新方法
      en: Game Loop is the main loop that drives each frame; Update Method is the per-object call that loop makes.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Update Method pattern
    lang: en
    src: java-design-patterns
  - text: Update Mechanism
    lang: en
    src: java-design-patterns
  - text: 每帧调用update
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐帧更新对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 游戏对象update函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每帧更新一次的方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: per-frame update call
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: update every object each frame
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Update Method pattern: give each entity its own update() method that advances its behavior by one frame, and have the main loop call it on every entity each frame. Entities must keep their own state between frames.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用更新方法模式（Update Method）：为每个实体提供自己的 update() 方法，每次只推进一帧行为，由主循环每帧对所有实体调用一次。实体需自行保存帧间状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - game-loop-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:update-method
---

The Update Method pattern simulates a collection of independent objects by telling each to process one frame of behavior at a time.

### In plain words

The Update Method design pattern processes system object behavior one frame at a time

### When to use

- Many objects have to move forward together, one frame at a time.
- The application has a number of objects or systems that need to run simultaneously.
- Each object’s behavior is mostly independent of the others.
- The objects need to be simulated over time.

### Trade-offs

- Each entity encapsulates its own behavior
- Makes it easy to add and remove entities
- Keeps the main loop uncluttered
- Increases complexity due to yielding control every frame
- The state needs to be stored to enable resuming updates after each frame
- Entities are simulated each frame, but they are not truly concurrent

Keywords: Abstraction, Data processing, Decoupling, Event-driven, Game programming, Polymorphism
