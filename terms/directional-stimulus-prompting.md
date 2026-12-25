---
id: mj-wp7q5a8y
slug: directional-stimulus-prompting
name:
  zh: 方向性刺激提示
  en: Directional Stimulus Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 用小模型生成提示线索，引导冻结的大模型输出
  en: Trains a small model to write a hint for each input, and puts that hint in the prompt to steer a large model that stays unchanged.
checklist:
  - id: p1
    zh: 由可调的策略语言模型生成刺激或提示
    en: A tuneable policy LM generates a stimulus or hint
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提示被交给黑盒冻结的大模型来引导输出
    en: The hint is given to a black-box frozen LLM to guide its output
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 策略模型可以较小
    en: The policy LM can be small
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 策略模型经过优化，常用强化学习
    en: The policy LM is optimized, often with reinforcement learning
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: meta-prompting
    boundary:
      zh: 元提示关注提示的结构和语法，而不是训练小模型生成提示线索
      en: Meta Prompting focuses on the structure and syntax of prompts, not on training a small model to generate hints.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 小模型给大模型写提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提示线索引导
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 策略模型生成提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DSP提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hint-generating policy model
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: small model guides frozen LLM
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Directional Stimulus Prompting: a small tuneable policy LM, optimized (e.g. with RL), generates a hint that is added to the prompt to guide a frozen black-box LLM.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用方向性刺激提示（Directional Stimulus Prompting）：由经过优化（如强化学习）的小型策略模型生成提示线索，附加到提示中引导冻结的黑盒大模型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/news-summaries
    prompt: 'Write a Python pipeline that summarizes news articles with a large hosted LLM that you cannot fine-tune, so that the summaries reliably include the facts editors care about. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 用一个不能微调的托管大模型写新闻摘要流水线（Python），让摘要稳定包含编辑关心的事实，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/dsp
---

A tuneable policy LM is trained to generate the stimulus/hint. Seeing more use of RL to optimize LLMs.

The policy LM can be small and optimized to generate the hints that guide a black-box frozen LLM.
