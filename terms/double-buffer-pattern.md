---
id: mj-tn1wz8kq
slug: double-buffer-pattern
name:
  zh: 双缓冲
  en: Double Buffer
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 用两块缓冲区，一块显示，一块后台写入再切换
  en: Uses two memory areas, drawing into one while the other is shown, then swaps them so output never appears half-finished.
checklist:
  - id: p1
    zh: 存在两块缓冲区：一块用于读取或显示，一块用于写入
    en: 'Two buffers exist: one being read or displayed, one being written'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 所有更新都写到后台缓冲区，不写正在显示的那块
    en: All updates are written to the back buffer, never the one on display
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 更新完成后交换（或复制）两块缓冲区
    en: The buffers are swapped (or copied) once the update is complete
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 读取方看到的总是完整一致的状态，不会看到更新到一半的内容
    en: Readers always see a complete, consistent state, never a half-updated one
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: producer-consumer-pattern
    boundary:
      zh: 生产者-消费者通过队列传递多个数据项，而不是交替切换同一状态的两份副本
      en: Producer-Consumer passes many items through a queue instead of swapping two copies of the same state
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Double Buffer pattern
    lang: en
    src: java-design-patterns
  - text: Buffer Switching
    lang: en
    src: java-design-patterns
  - text: Ping-Pong Buffer
    lang: en
    src: java-design-patterns
  - text: 双缓存
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 后台缓冲再切换
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 乒乓缓冲
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防画面撕裂的缓冲
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: draw offscreen then swap
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: front and back buffer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Double Buffer: write all updates to a back buffer while the front buffer is being read or displayed. Swap the two when the update is complete so readers never see a partial state.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用双缓冲（Double Buffer）：所有更新先写入后台缓冲区，前台缓冲区负责读取或显示，更新完成后再交换两者，确保读取方看不到半成品状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - producer-consumer-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:double-buffer
---

The Double Buffer pattern uses two buffers so that a reader never sees a half-finished state: one is shown or read while the next state is written into the other. This pattern is crucial for smooth graphics rendering and is commonly used in game development and other real-time applications.

### In plain words

It makes sure a state is shown correctly even while it is being modified step by step. It is widely used in computer graphics.

### When to use

- Real-time Applications: Ideal for video games, simulations, and GUI applications where frequent and smooth display updates are essential.
- High Computational Tasks: Suitable for applications that require intensive data preparation, enabling parallel processing and display.
- Avoiding Flicker and Tearing: Suitable when a display must never show a frame that is only partly drawn.

### Trade-offs

- Smooth User Experience: Pre-renders frames to deliver smooth animations and transitions.
- Performance Optimization: Allows background rendering, optimizing overall application performance.
- Minimized Flickering: Reduces flickering and visual artifacts in graphical applications.
- Memory Overhead: Requires additional memory for the secondary buffer, potentially increasing memory usage.
- Implementation Complexity: Adds complexity to the architecture, necessitating careful buffer management.
- Latency: May introduce slight delays as data must be fully rendered in the back buffer before display.

Keywords: Buffering, Game programming, Optimization, Performance
