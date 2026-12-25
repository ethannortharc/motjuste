---
id: mj-v5cd5tm0
slug: few-shot-prompting
name:
  zh: 少样本提示
  en: Few-Shot Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 在提示词里给几个示例，让模型照着做
  en: Puts a few worked examples in the prompt, so that the model follows their pattern in its own answer.
checklist:
  - id: p1
    zh: 提示词中包含少量输入输出示例
    en: The prompt contains a small number of input-output demonstrations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 示例出现在需要模型回答的最终问题之前
    en: Examples appear before the final query the model must answer
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 示例的格式和任务保持一致
    en: Examples share a consistent format and task
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不更新模型权重，仅靠上下文学习
    en: No model weights are updated; learning happens in context
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: zero-shot-prompting
    boundary:
      zh: Zero-Shot 不给任何示例，只靠指令直接提问
      en: Zero-Shot gives no examples and relies on the instruction alone
    src: ai-draft-claude-sonnet-5-5
  - term: chain-of-thought
    boundary:
      zh: CoT 要求模型写出推理步骤，不一定提供示例
      en: CoT asks the model to show reasoning steps and does not necessarily supply examples
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 给几个例子
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小样本提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 示例提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 举例让模型学
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 少量示例提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: prompt with a few examples
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: in-context examples
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: few shot
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use few-shot prompting: include 3-5 consistently formatted input-output examples before the final query so the model learns the task pattern in context.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用少样本提示（Few-Shot Prompting）：在最终问题前给出3到5个格式一致的输入输出示例，让模型在上下文中学会任务模式。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/fewshot
---

While large-language models demonstrate remarkable zero-shot capabilities, they still fall short on more complex tasks when using the zero-shot setting. Few-shot prompting can be used as a technique to enable in-context learning where we provide demonstrations in the prompt to steer the model to better performance. The demonstrations serve as conditioning for subsequent examples where we would like the model to generate a response.

According to Touvron et al. 2023 few shot properties first appeared when models were scaled to a sufficient size (Kaplan et al., 2020).
