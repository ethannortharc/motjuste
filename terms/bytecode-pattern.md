---
id: mj-mtgfzja6
slug: bytecode-pattern
name:
  zh: 字节码模式（Bytecode）
  en: Bytecode pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把行为写成一串紧凑的指令，由一个小虚拟机来执行
  en: Encodes behaviour as compact instructions for a small interpreter, so it can be defined as data instead of code.
checklist:
  - id: p1
    zh: 行为被编码为数据，即一串指令
    en: 'Behavior is encoded as data: a sequence of instructions'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由虚拟机负责执行这些指令
    en: A virtual machine executes the instructions
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 指令集小而明确
    en: The instruction set is small and well defined
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 修改行为无需重新编译宿主代码
    en: Behavior can be changed without recompiling the host code
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 虚拟机把这些行为与其余代码沙箱隔离
    en: The VM sandboxes the behavior from the rest of the codebase
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: interpreter-pattern
    boundary:
      zh: 解释器模式解释的是语法树，字节码模式执行的是紧凑的线性指令序列
      en: Interpreter pattern evaluates a grammar's syntax tree, whereas Bytecode pattern runs a compact linear sequence of instructions.
    src: ai-draft-claude-sonnet-5-5
  - term: command-pattern
    boundary:
      zh: 命令模式把单个请求封装成对象，不涉及虚拟机和指令集
      en: Command pattern wraps a single request as an object, with no virtual machine or instruction set.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 指令集驱动行为
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 虚拟机指令模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据驱动行为
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 脚本指令解释执行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: behavior as VM instructions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: data-driven behavior via virtual machine
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Bytecode
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Bytecode pattern: define a small instruction set, encode behavior as sequences of those instructions, and execute them in a virtual machine. Behavior should be changeable as data and sandboxed from the host code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用字节码模式（Bytecode）：定义一个小型指令集，把行为编码成指令序列，由虚拟机执行。行为应能作为数据修改，并与宿主代码沙箱隔离。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - interpreter-pattern
    - command-pattern
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:bytecode
---

The Bytecode design pattern allows encoding behavior as instructions for a virtual machine, making it a tool in game development and other applications.

### In plain words

Bytecode pattern enables behavior driven by data instead of code.

### When to use

When there is a lot of behavior to define, and the language the game is written in is not a good fit for it:

- It’s too low-level, making it tedious or error-prone to program in.
- Iterating on it takes too long due to slow compile times or other tooling issues.
- It has too much trust. If you want to ensure the behavior being defined can’t break the game, you need to sandbox it from the rest of the codebase.

### Trade-offs

- Portability: Programs can run on any platform that has a compatible VM.
- Security: The VM can enforce security checks on the bytecode.
- Performance: JIT compilers can optimize bytecode at runtime, potentially improving performance over interpreted code.
- Overhead: Running bytecode typically involves more overhead than running native code, potentially affecting performance.
- Complexity: Implementing and maintaining a VM adds complexity to the system.

Keywords: Abstraction, Code simplification, Encapsulation, Game programming, Performance, Runtime
