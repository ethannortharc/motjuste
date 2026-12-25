---
id: mj-fyvdw0nf
slug: mikado-method
name:
  zh: Mikado 方法
  en: Mikado Method
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 靠试错找依赖、画图并从叶子逐步重构的方法
  en: A refactoring method that finds blocking prerequisites by trying a change and reverting, recording them in a dependency graph, and resolving leaves first.
checklist:
  - id: p1
    zh: Mikado 目标：重构后代码期望达到的明确状态，是依赖图的根和成功标准
    en: 'Mikado Goal: The clear desired future state of the code after refactoring; the root of the dependency graph and success criterion of the change'
  - id: p2
    zh: 发现前置条件：通过尝试改动并记录出错之处来揭示阻碍性依赖
    en: 'Prerequisite discovery: Reveal blocking dependencies by attempting the change and noting what breaks'
  - id: p3
    zh: 使用实验：优先快速或限时的实际尝试，而非长时间的前期分析
    en: 'Use experiments: Prefer quick or time-boxed empirical attempts over long upfront analysis'
  - id: p4
    zh: 始终回滚：发现前置条件后，务必先回到上一个可正常运行的状态再处理
    en: 'Always revert: *IMPORTANT*: After discovering a prerequisite, *always* revert to the last known working state before addressing it'
  - id: p5
    zh: Mikado 图：目标和前置条件为节点、箭头表示依赖的有向无环图
    en: 'Mikado Graph: A directed acyclic graph where goals and prerequisites are nodes and arrows show dependencies'
  - id: p6
    zh: 先解决叶子：先处理没有更多前置条件的叶子节点，再回溯到根目标
    en: 'Leaf-first resolution: Resolve the leaf nodes (no further prerequisites) first, working back to the root goal'
  - id: p7
    zh: 小步可回退：失败的实验立即回滚，只保留或提交连贯且健康的改动
    en: 'Small reversible steps: Revert failed experiments immediately; keep or commit only coherent healthy changes'
  - id: p8
    zh: 有意义的提交：仅在代码可编译、测试可运行、产品状态良好且改动自成一体时提交
    en: 'Meaningful commits: Commit only when the code compiles, tests run, the product is in a good state, and the change makes sense on its own'
aliases:
  - text: Mikado Graph Method
    lang: en
    src: semantic-anchors
  - text: 米卡多方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 画依赖图做重构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 试错回滚式重构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大型重构依赖图法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Mikado refactoring
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dependency graph refactoring with revert
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Mikado Method: set a clear goal, attempt the change, note what breaks as prerequisites in a Mikado Graph, revert to a working state, and resolve leaf nodes first. Commit only healthy, coherent changes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Mikado 方法（Mikado Method）：先定明确目标，尝试改动，把出错处记为 Mikado 图中的前置条件并回滚到可运行状态，先解决叶子节点，只提交健康且连贯的改动。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-chicago-school
    - tdd-london-school
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:mikado-method
---

### Core concepts

- **Mikado Goal:** The clear desired future state of the code after refactoring; the root of the dependency graph and success criterion of the change
- **Prerequisite discovery:** Reveal blocking dependencies by attempting the change and noting what breaks
- **Use experiments:** Prefer quick or time-boxed empirical attempts over long upfront analysis
- **Always revert:** *IMPORTANT*: After discovering a prerequisite, *always* revert to the last known working state before addressing it
- **Mikado Graph:** A directed acyclic graph where goals and prerequisites are nodes and arrows show dependencies
- **Leaf-first resolution:** Resolve the leaf nodes (no further prerequisites) first, working back to the root goal
- **Small reversible steps:** Revert failed experiments immediately; keep or commit only coherent healthy changes
- **Meaningful commits:** Commit only when the code compiles, tests run, the product is in a good state, and the change makes sense on its own

### When to use

- Tackling large refactorings in legacy or complex codebases
- When a direct change breaks too many things to fix at once
- Coordinating multi-developer refactoring efforts safely
- Making incremental improvements without blocking the team
- Brownfield development with hidden dependencies

### Key proponents

Ola Ellnestam, Daniel Brolund ("The Mikado Method", 2012)

Keywords: refactoring, legacy code, incremental change, dependency graph, reversible steps
