---
id: mj-g8bvk9dg
slug: active-prompt
name:
  zh: 主动提示（Active-Prompt）
  en: Active-Prompt
type: methodology
domains:
  - ai/prompting
definition:
  zh: 挑出模型最没把握的题，让人工写思维链示例
  en: Finds the questions the model is least sure about, has people write worked examples for those, and puts them in the prompt.
checklist:
  - id: p1
    zh: 用训练题询问模型（可带或不带少量思维链示例），每题生成k个答案
    en: Query the LLM on training questions, with or without a few CoT examples, generating k answers per question
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 根据k个答案计算不确定性指标（如答案分歧度）
    en: Compute an uncertainty metric from the k answers (e.g. disagreement)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 挑出最不确定的问题，由人工标注思维链推理
    en: Select the most uncertain questions for human annotation with CoT reasoning
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用新标注的示例作为提示来推理每个问题
    en: Use the newly annotated exemplars as the prompt to infer each question
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-thought
    boundary:
      zh: 思维链使用固定的人工示例，不根据不确定性挑选要标注的问题
      en: Chain of Thought uses a fixed set of exemplars and does not select questions to annotate by uncertainty.
    src: ai-draft-claude-sonnet-5-5
  - term: automatic-prompt-engineer-ape
    boundary:
      zh: APE 让模型自动生成并筛选指令，而不是挑选问题让人工标注示例
      en: APE has a model automatically generate and select instructions rather than picking questions for human annotation.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 挑难题人工标注的提示法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按不确定性选示例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主动选样本的思维链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 让模型挑示例的提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: uncertainty-based CoT exemplar selection
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: active selection of few-shot examples
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Active-Prompt: generate k answers per training question, measure uncertainty by answer disagreement, have humans write chain-of-thought annotations for the most uncertain questions, then use those exemplars as the prompt.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用主动提示（Active-Prompt）：对每个训练问题生成k个答案，用答案分歧度衡量不确定性，让人工为最不确定的问题标注思维链，再把这些示例作为提示。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/activeprompt
---

Chain-of-thought (CoT) methods rely on a fixed set of human-annotated exemplars. The problem with this is that the exemplars might not be the most effective examples for the different tasks. To address this, Diao et al., (2023) recently proposed a new prompting approach called Active-Prompt to adapt LLMs to different task-specific example prompts (annotated with human-designed CoT reasoning).

The first step is to query the LLM with or without a few CoT examples. *k* possible answers are generated for a set of training questions. An uncertainty metric is calculated based on the *k* answers (disagreement used). The most uncertain questions are selected for annotation by humans. The new annotated exemplars are then used to infer each question.
