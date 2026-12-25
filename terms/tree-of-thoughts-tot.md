---
id: mj-1abh4pmd
slug: tree-of-thoughts-tot
name:
  zh: 思维树 (ToT)
  en: Tree of Thoughts (ToT)
type: methodology
domains:
  - ai/prompting
definition:
  zh: 让模型分支探索多条思路并评估筛选的提示框架
  en: Has the model explore several lines of thought as branches of a tree, judge them, and turn back when one leads nowhere.
checklist:
  - id: p1
    zh: 维护一棵思维树，每个节点是连贯的中间步骤
    en: Maintains a tree of thoughts, each a coherent language sequence serving as an intermediate step
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每一步生成多个候选思路
    en: The model generates multiple candidate thoughts at each step
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 模型自我评估中间思路的进展
    en: The model self-evaluates progress of intermediate thoughts
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 结合广度或深度优先等搜索算法
    en: Combined with search such as breadth-first or depth-first search
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 支持前瞻和回溯
    en: Supports lookahead and backtracking
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-thought
    boundary:
      zh: CoT 只沿一条线性推理链走下去，没有分支、评估和回溯
      en: CoT follows a single linear reasoning chain, with no branching, evaluation or backtracking
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: ToT
    lang: en
    src: prompt-engineering-guide
  - text: 让模型走多条思路
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 树状推理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分支思考提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多路径推理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: branching reasoning prompt
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: LLM tree search prompting
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Tree of Thoughts (ToT): generate several candidate thoughts per step, self-evaluate each, and explore them with a search such as BFS or DFS, using lookahead and backtracking.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用思维树（ToT）：每一步生成多个候选思路并自我评估，用广度或深度优先等搜索来探索，并支持前瞻和回溯。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/tot
---

For complex tasks that require exploration or strategic lookahead, traditional or simple prompting techniques fall short. Yao et al. (2023) and Long (2023) recently proposed Tree of Thoughts (ToT), a framework that generalizes over chain-of-thought prompting and encourages exploration over thoughts that serve as intermediate steps for general problem solving with language models.

ToT maintains a tree of thoughts, where thoughts represent coherent language sequences that serve as intermediate steps toward solving a problem. This approach enables an LM to self-evaluate the progress through intermediate thoughts made towards solving a problem through a deliberate reasoning process. The LM's ability to generate and evaluate thoughts is then combined with search algorithms (e.g., breadth-first search and depth-first search) to enable systematic exploration of thoughts with lookahead and backtracking.

When using ToT, different tasks require defining the number of candidates and the number of thoughts/steps. For instance, as demonstrated in the paper, Game of 24 is used as a mathematical reasoning task which requires decomposing the thoughts into 3 steps, each involving an intermediate equation. At each step, the best b=5 candidates are kept.

To perform BFS in ToT for the Game of 24 task, Yao et al. have the LM judge each thought candidate as sure, maybe or impossible with regard to reaching 24. Partial solutions that prove right after a few steps of looking ahead are carried on, those that common sense shows to be too big or too small are dropped, and the rest stay as "maybe". Values are sampled 3 times for each thought.
