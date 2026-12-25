---
id: mj-eja0s7zy
slug: react-prompting
name:
  zh: ReAct 框架
  en: ReAct Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 让模型交替推理和调用外部工具来完成任务的提示方法
  en: Alternates reasoning with actions, such as a search, so that each result feeds the model's next thought.
checklist:
  - id: p1
    zh: 模型输出明确的推理过程（思考）
    en: The model produces explicit reasoning traces (thoughts)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 模型执行动作，如调用外部工具或知识库
    en: The model takes actions, such as calling external tools or knowledge bases
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 推理与动作交替循环进行
    en: Reasoning and actions alternate in a loop
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 动作得到的观察结果反馈到后续推理中
    en: Observations from actions feed back into later reasoning
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 用推理来更新计划并处理异常
    en: Reasoning is used to update plans and handle exceptions
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: prompt-chaining
    boundary:
      zh: 提示链把任务拆成固定的多个提示依次执行，不含推理与工具动作的交替循环
      en: Prompt Chaining splits a task into fixed sequential prompts, without an interleaved reason-and-act loop.
    src: ai-draft-claude-sonnet-5-5
  - term: few-shot-prompting
    boundary:
      zh: 少样本提示只在提示中给示例，不要求调用外部工具
      en: Few-Shot Prompting only supplies examples in the prompt and does not require acting on external tools.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 推理加行动
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 边想边做提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 思考行动观察循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 让模型调用工具的提示法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: reasoning and acting prompting
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: thought-action-observation loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use ReAct prompting: have the model alternate between written reasoning (Thought) and actions such as tool calls (Action), then read the result (Observation), repeating until it can answer.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 ReAct 框架（ReAct Prompting）：让模型交替输出推理（Thought）和动作如工具调用（Action），再读取结果（Observation），循环直到能给出答案。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/react
---

Generating reasoning traces allow the model to induce, track, and update action plans, and even handle exceptions. The action step allows to interface with and gather information from external sources such as knowledge bases or environments.

The ReAct framework can allow LLMs to interact with external tools to retrieve additional information that leads to more reliable and factual responses.

Results show that ReAct can outperform several state-of-the-art baselines on language and decision-making tasks. ReAct also leads to improved human interpretability and trustworthiness of LLMs. Overall, the authors found that best approach uses ReAct combined with chain-of-thought (CoT) that allows use of both internal knowledge and external information obtained during reasoning.

ReAct is inspired by the synergies between "acting" and "reasoning" which allow humans to learn new tasks and make decisions or reasoning.
