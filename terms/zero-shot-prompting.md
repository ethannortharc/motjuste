---
id: mj-8b0hcghm
slug: zero-shot-prompting
name:
  zh: 零样本提示
  en: Zero-Shot Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 提示词里只给指令，不附任何示例，直接让模型做任务
  en: Gives the model only an instruction, with no examples, and lets it do the task straight away.
checklist:
  - id: p1
    zh: 提示词以直接指令的形式说明任务
    en: The prompt states the task as a direct instruction.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提示词中不含任何输入输出示例或演示
    en: The prompt contains no examples or demonstrations of inputs and outputs.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 模型只依靠预训练和指令微调获得的能力作答
    en: The model relies only on its pretrained and instruction-tuned knowledge.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一次请求即得到结果，没有额外的引导步骤
    en: The output is produced in a single request without added guidance steps.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: few-shot-prompting
    boundary:
      zh: 少样本提示会在提示词里附上几个示例来引导模型，零样本则一个都不给
      en: Few-shot prompting includes a few worked examples in the prompt to steer the model, whereas zero-shot includes none.
    src: ai-draft-claude-sonnet-5-5
  - term: chain-of-thought
    boundary:
      zh: 思维链要求模型写出逐步推理过程，与是否带示例无关，零样本只强调不带示例
      en: Chain of Thought asks the model to reason step by step, regardless of examples; zero-shot only means no examples are given.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 不给例子的提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 直接下指令让AI做
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 零示例提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不举例直接问
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: prompt without examples
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: direct instruction prompting
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: no-example prompting
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use zero-shot prompting: state the task as a direct instruction and include no examples or demonstrations, relying on the model''s existing knowledge.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用零样本提示（Zero-Shot Prompting）：直接用指令说明任务，不提供任何示例或演示，让模型依靠自身已有能力作答。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/classify-support-email
    prompt: 'Write the prompt you would send to an LLM to sort customer support emails into billing, technical and account issues. Approach: {{term}}. Reply with the prompt only.'
    output: text
    zh: 写一段发给 LLM 的提示词，把客服邮件分成账单、技术、账户三类，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/zeroshot
---

Large language models (LLMs) today, such as GPT-3.5 Turbo, GPT-4, and Claude 3, are tuned to follow instructions and are trained on large amounts of data. Large-scale training makes these models capable of performing some tasks in a "zero-shot" manner. Zero-shot prompting means that the prompt used to interact with the model won't contain examples or demonstrations. The zero-shot prompt directly instructs the model to perform a task without any additional examples to steer it.
