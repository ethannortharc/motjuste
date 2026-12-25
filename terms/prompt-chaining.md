---
id: mj-zdwfmvhv
slug: prompt-chaining
name:
  zh: 链式提示
  en: Prompt Chaining
type: methodology
domains:
  - ai/prompting
definition:
  zh: 把大任务拆成小步骤，上一步输出作为下一步输入
  en: Splits a task into a series of prompts, where the output of one becomes the input of the next.
checklist:
  - id: p1
    zh: 任务被拆分成若干独立的子任务
    en: The task is broken into distinct subtasks
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个子任务都有各自单独的提示词
    en: Each subtask has its own separate prompt
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 上一个提示的回答被用作下一个提示的输入
    en: The response to one prompt is used as input to the next prompt
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 步骤之间可以对中间回答做转换或处理
    en: Intermediate responses may be transformed or processed between steps
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 链条最终得到想要的结果
    en: The chain ends at a final desired output
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-thought
    boundary:
      zh: 思维链是在单次提示中让模型写出推理步骤，而不是用多个提示接力
      en: Chain of Thought makes the model write out reasoning steps within a single prompt, rather than passing outputs across multiple prompts.
    src: ai-draft-claude-sonnet-5-5
  - term: function-composition-pattern
    boundary:
      zh: 函数组合是把普通函数依次串起来的代码模式，不涉及向 LLM 发提示
      en: Function Composition chains ordinary functions in code and does not involve prompting an LLM.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 提示词串联
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分步提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多步提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拆任务逐步问
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split task into multiple prompts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: feed output into next prompt
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: sequential prompts
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use prompt chaining: break the task into subtasks, give each its own prompt, and feed each response (optionally transformed) into the next prompt until you reach the final output.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用链式提示（Prompt Chaining）：把任务拆成子任务，每个子任务用单独的提示，并把上一步的回答（可先加工）作为下一个提示的输入，直到得到最终结果。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/prompt_chaining
---


To improve the reliability and performance of LLMs, one of the important prompt engineering techniques is to break tasks into its subtasks. Once those subtasks have been identified, the LLM is prompted with a subtask and then its response is used as input to another prompt. This is what's referred to as prompt chaining, where a task is split into subtasks with the idea to create a chain of prompt operations.

Prompt chaining is useful to accomplish complex tasks which an LLM might struggle to address if prompted with a very detailed prompt. In prompt chaining, chain prompts perform transformations or additional processes on the generated responses before reaching a final desired state.

Besides achieving better performance, prompt chaining helps to boost the transparency of your LLM application, increases controllability, and reliability. This means that you can debug problems with model responses much more easily and analyze and improve performance in the different stages that need improvement.
