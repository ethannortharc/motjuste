---
id: mj-4e5v7ej1
slug: reflexion
name:
  zh: 自我反思（Reflexion）
  en: Reflexion
type: methodology
domains:
  - ai/prompting
definition:
  zh: 让智能体把失败反馈写成文字反思，供下一轮参考的框架
  en: Improves a language-model agent over repeated attempts by storing written self-critiques of its failures for use in later tries.
checklist:
  - id: p1
    zh: 先定义一个任务
    en: A task is defined for the agent
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 智能体生成一条行动轨迹
    en: The agent generates a trajectory (actions and observations)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对轨迹做评估，反馈可以是文字或分数
    en: The trajectory is evaluated, with environment feedback (free-form or scalar)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 把反馈转成文字形式的自我反思
    en: The feedback is turned into a linguistic self-reflection
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 反思存入记忆，作为下一轮的上下文
    en: The reflection is kept in memory and given as context for the next trajectory
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 让AI自己复盘
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 失败后写反思再重试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 语言强化学习
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AI自我纠错循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: agent self-reflection loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: verbal reinforcement learning
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: LLM learns from past mistakes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Reflexion: after each attempt, evaluate the result, write a short linguistic self-reflection on what went wrong, store it in memory, and include it as context for the next attempt.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用自我反思（Reflexion）：每次尝试后评估结果，用文字写下失败原因的自我反思，存入记忆，并作为下一次尝试的上下文。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/reflexion
---

Reflexion is a framework to reinforce language-based agents through linguistic feedback. According to Shinn et al. (2023), "Reflexion is a new paradigm for ‘verbal‘ reinforcement that parameterizes a policy as an agent’s memory encoding paired with a choice of LLM parameters."

At a high level, Reflexion converts feedback (either free-form language or scalar) from the environment into linguistic feedback, also referred to as self-reflection, which is provided as context for an LLM agent in the next episode. This helps the agent rapidly and effectively learn from prior mistakes leading to performance improvements on many advanced tasks.

Reflexion consists of three distinct models: an actor that generates text and actions, an evaluator that judges the outcome, with a score or in free text, and a self-reflection model that turns this judgement and the trajectory into feedback in words.

In summary, the key steps of the Reflexion process are a) define a task, b) generate a trajectory, c) evaluate, d) perform reflection, and e) generate the next trajectory. Reflexion extends the ReAct framework by introducing self-evaluation, self-reflection and memory components.
