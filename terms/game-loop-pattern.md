---
id: mj-t0s2rywr
slug: game-loop-pattern
name:
  zh: 游戏循环
  en: Game Loop
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 持续循环处理输入、更新状态、渲染画面
  en: A loop that runs continuously during play, handling input, advancing the simulation and drawing each frame.
checklist:
  - id: p1
    zh: 游戏运行期间主循环持续运行
    en: A continuous main loop runs while the game is active
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每轮循环处理输入
    en: Each cycle processes input
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每轮循环更新游戏状态
    en: Each cycle updates the game state
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每轮循环把状态渲染到屏幕
    en: Each cycle renders the state to the screen
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不同硬件上游戏时间推进速度一致
    en: Game time advances at equal speed on different hardware
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: update-method-pattern
    boundary:
      zh: 更新方法模式是让每个对象在每帧各自更新自己，是循环内部的做法，不是循环本身
      en: Update Method has each object update itself every frame; it works inside the loop and is not the loop itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Game Loop pattern
    lang: en
    src: java-design-patterns
  - text: Game Cycle
    lang: en
    src: java-design-patterns
  - text: Main Game Loop
    lang: en
    src: java-design-patterns
  - text: 游戏主循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 帧循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 游戏更新循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: update and render loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement a Game Loop: each cycle processes input, updates game state, then renders to the screen, with timing handled so game time advances at the same speed on any hardware.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现游戏循环（Game Loop）：每轮依次处理输入、更新游戏状态、渲染画面，并处理好时间步长，使游戏在不同硬件上以相同速度推进。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - state-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:game-loop
---

The Game Loop design pattern is essential for creating smooth and interactive gaming experiences by facilitating continuous game execution. Each loop cycle processes input, updates the game state, and renders the game state to the screen, so that game time can pass at the same speed on fast and slow hardware.

### In plain words

Game Loop pattern ensures that game time progresses in equal speed in all different hardware setups.

### Trade-offs

- Ensures the game progresses smoothly and deterministically.
- Facilitates synchronization between the game state, user input, and screen rendering.
- Provides a clear structure for the game developers to manage game dynamics and timing.
- Can lead to performance issues if the loop is not well-managed, especially in resource-intensive updates or rendering.
- Difficulty in managing varying frame rates across different hardware.

Keywords: Concurrency, Event-driven, Game programming, Performance
