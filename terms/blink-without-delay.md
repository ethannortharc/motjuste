---
id: mj-sweywqas
slug: blink-without-delay
name:
  zh: BlinkWithoutDelay（无阻塞定时）
  en: BlinkWithoutDelay
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 用millis()时间戳判断间隔，代替delay()的定时写法
  en: A timing pattern that compares millis() timestamps against an interval on each loop pass instead of blocking the program with delay().
checklist:
  - id: p1
    zh: 不阻塞循环：delay()会让整个程序停住，包括按键读取、串口输入和其他任务
    en: 'Never Block the Loop: delay() stops the whole program, including button reads, serial input and every other task.'
  - id: p2
    zh: 时间戳加间隔：记录上次发生的时间，每轮循环检查间隔是否已到：if (currentMillis - previousMillis >= interval)
    en: 'Timestamp Plus Interval: Store when something last happened, and on each pass check whether the interval has elapsed: if (currentMillis - previousMillis >= interval).'
  - id: p3
    zh: 溢出安全的减法：millis()返回unsigned long，约49.7天后归零，用减法求时间差仍然正确
    en: 'Overflow-Safe Subtraction: millis() returns an unsigned long that wraps to zero after about 49.7 days.'
  - id: p4
    zh: 每个任务一个计时器：闪灯、按键消抖、读传感器等独立任务各有自己的时间戳和间隔
    en: 'One Timer per Task: Each independent job -- blink, debounce a button, poll a sensor -- gets its own timestamp and interval.'
  - id: p5
    zh: 通向状态机：任务状态多于开和关时，时间戳检查就驱动有限状态机：每个状态等待间隔或事件后再转移
    en: 'The Step to a State Machine: As soon as a task has more than "on" and "off", the timestamp check drives a finite state machine: each state waits for its interval or event and then moves on.'
  - id: p6
    zh: 平台惯用法，通用思想：名字属于Arduino，但这种技巧并不局限于它
    en: 'Platform Idiom, General Idea: The name belongs to Arduino, the technique does not.'
confusables:
  - term: finite-state-machine
    boundary:
      zh: 有限状态机是按状态和事件转移的模型，不专指用时间戳做非阻塞定时
      en: A finite state machine models states and transitions; it is not itself a millis() timestamp timing technique.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Blink without Delay
    lang: en
    src: semantic-anchors
  - text: the millis() pattern
    lang: en
    src: semantic-anchors
  - text: non-blocking timing in a superloop
    lang: en
    src: semantic-anchors
  - text: 不用delay闪灯
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: millis定时写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 非阻塞延时
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Arduino不卡顿定时
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: blink LED without delay()
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: non-blocking timer with millis()
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the BlinkWithoutDelay pattern: never call delay() in loop(). Store a previousMillis timestamp, check (currentMillis - previousMillis >= interval) each pass using unsigned subtraction so millis() overflow is safe, and keep one timer per task.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用无阻塞定时（BlinkWithoutDelay）模式：loop()中不要调用delay()。保存previousMillis时间戳，每轮用无符号减法检查(currentMillis - previousMillis >= interval)以防millis()溢出，并为每个任务设置独立计时器。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - finite-state-machine
    - misra-c
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:blink-without-delay
---

### Core concepts

- **Never Block the Loop:** delay() stops the whole program, including button reads, serial input and every other task. The sketch keeps loop() running freely and decides on every pass whether anything is due.
- **Timestamp Plus Interval:** Store when something last happened, and on each pass check whether the interval has elapsed: if (currentMillis - previousMillis >= interval). When it has, act and update the timestamp. The state that has to survive between passes -- the timestamp, the LED level -- lives in globals or static variables.
- **Overflow-Safe Subtraction:** millis() returns an unsigned long that wraps to zero after about 49.7 days. Subtracting the old timestamp from the new one gives the right elapsed time even across the wrap, because unsigned arithmetic is modular. Comparing millis() >= previousMillis + interval breaks at the wrap.
- **One Timer per Task:** Each independent job -- blink, debounce a button, poll a sensor -- gets its own timestamp and interval. Several of them run side by side in one loop(), which is cooperative multitasking without an operating system.
- **The Step to a State Machine:** As soon as a task has more than "on" and "off", the timestamp check drives a finite state machine: each state waits for its interval or event and then moves on. BlinkWithoutDelay is the smallest case of that structure.
- **Platform Idiom, General Idea:** The name belongs to Arduino, the technique does not. The same pattern appears on any bare-metal superloop with a tick counter, which is why the name is understood far beyond the LED it blinks.

### Where it comes from

BlinkWithoutDelay is one of the example sketches that come with the Arduino software (File > Examples > 02.Digital). It blinks an LED by comparing `millis()` timestamps instead of calling `delay()`. Its header names David A. Mellis as the author, in 2005, and Paul Stoffregen, Scott Fitzgerald and Arturo Guadalupi for later changes.

### When to use

- Arduino and other microcontroller code that has to react to input while something else is timed
- Rewriting a sketch that uses delay() before adding a second task to it
- Teaching the step from a single blocking loop to cooperative multitasking and state machines
- Driving a model: "add the button, BlinkWithoutDelay style" removes every delay() and keeps the input responsive, where "add the button" tends to keep the delay() calls

### Common misreadings

- ✗ "BlinkWithoutDelay is about blinking LEDs" -- the LED is the demonstration; the subject is not blocking the loop
- ✗ "millis() >= previousMillis + interval is equivalent" -- it fails when millis() wraps; subtract, then compare
- ✗ "This is an interrupt-based timer" -- it is polling in the main loop; interrupts and hardware timers are a different technique
- ✗ "It replaces an RTOS" -- it covers cooperative tasks that finish quickly; long-running or preemptive work needs more
- ✓ "Every task checks its own elapsed time on every pass, and nothing ever waits"

Keywords: BlinkWithoutDelay, Arduino, millis, non-blocking, delay, superloop, cooperative multitasking, timing, embedded, unsigned overflow, rollover, microcontroller
