---
id: mj-mtce59jh
slug: trampoline-pattern
name:
  zh: 蹦床模式（Trampoline）
  en: Trampoline pattern
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把递归改成循环反复执行，避免栈溢出的写法
  en: Runs a recursive computation in a loop by returning each next step to a driver, which avoids stack overflow.
checklist:
  - id: p1
    zh: 每一步递归不直接调用自己，而是返回下一步的延迟计算
    en: Each recursive step returns a deferred next step instead of calling itself directly
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由一个循环（蹦床）反复执行返回的步骤，直到得到最终结果
    en: A loop (the trampoline) repeatedly runs the returned step until a final result appears
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 无论递归多深，调用栈深度保持不变
    en: Call stack depth stays constant regardless of recursion depth
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用于语言本身不支持尾调用优化的场景
    en: Used where the language lacks native tail-call optimization
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: iterator-pattern
    boundary:
      zh: 迭代器模式是顺序遍历集合元素，不涉及把递归改成循环
      en: Iterator traverses collection elements sequentially and is not about converting recursion into a loop.
    src: ai-draft-claude-sonnet-5-5
  - term: callback-pattern
    boundary:
      zh: 回调模式是把代码作为参数传入并由别处调用，不是用循环驱动返回的步骤
      en: Callback pattern passes code as an argument to be invoked elsewhere, rather than a loop driving returned steps.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Bounce
    lang: en
    src: java-design-patterns
  - text: Tail-Call Optimization
    lang: en
    src: java-design-patterns
  - text: 递归转循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防止栈溢出的递归写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 递归弹跳
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 手动尾递归优化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: recursion to loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: stack-safe recursion
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Trampoline
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Trampoline pattern: have each recursive step return the next step as a deferred thunk, and run them in a loop until a final value appears. This keeps stack depth constant and prevents stack overflow.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用蹦床模式（Trampoline）：让每一步递归返回下一步的延迟函数，再用循环反复执行直到得出最终值。这样调用栈深度恒定，避免栈溢出。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - iterator-pattern
    - state-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:trampoline
---

The Trampoline Pattern optimizes recursive function calls by converting them into iterative loops, avoiding stack overflow errors.

### In plain words

The Trampoline pattern allows deep recursion without running out of stack memory: each step returns the next step, and a loop runs them one by one.

### When to use

- When dealing with algorithms that use recursion heavily and risk running into stack overflow errors.
- When the language does not optimize tail calls itself.

### Trade-offs

- Prevents stack overflow by converting deep recursion into iteration.
- Usually slower than plain recursion, because every step creates an object or closure for the next one.
- Simplifies the code by making recursive calls look like a sequence of steps.
- May introduce additional complexity in terms of understanding and implementing the trampoline mechanism.
- Requires converting naturally recursive algorithms into a continuation-passing style.

Keywords: Code simplification, Functional decomposition, Performance, Recursion
