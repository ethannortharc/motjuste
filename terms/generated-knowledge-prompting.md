---
id: mj-498tyv8m
slug: generated-knowledge-prompting
name:
  zh: 生成知识提示
  en: Generated Knowledge Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 先让模型生成相关知识，再带着它回答问题
  en: Has the model write down relevant facts first, then answer the question with those facts in the prompt.
checklist:
  - id: p1
    zh: 先提示模型生成与问题相关的知识陈述
    en: The model is first prompted to generate knowledge statements about the question
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 生成的知识作为上下文加入提示
    en: The generated knowledge is added to the prompt as context
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 第二步利用这些知识给出最终答案
    en: The final answer is produced in a second step using that knowledge
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不需要外部知识源，知识由模型自己提供
    en: No external knowledge source is needed; the model supplies its own
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: few-shot-prompting
    boundary:
      zh: 少样本提示是在提示里给几个示例，而不是让模型先生成知识
      en: Few-Shot Prompting supplies a few examples in the prompt instead of having the model generate knowledge first.
    src: ai-draft-claude-sonnet-5-5
  - term: react-prompting
    boundary:
      zh: ReAct 交替进行推理与调用外部工具，而不是只靠模型自己生成知识
      en: ReAct interleaves reasoning with external tool actions rather than relying only on self-generated knowledge.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 先让模型回忆知识再回答
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自己生成背景知识
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先生成知识再作答
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 知识生成提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: generate facts before answering
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: model generates its own context first
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Generated Knowledge Prompting: first ask the model to generate several relevant facts about the question, then include those facts in a second prompt and answer using them.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用生成知识提示（Generated Knowledge Prompting）：先让模型针对问题生成若干相关事实，再把这些事实放进第二个提示中，并据此作答。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/knowledge
---

LLMs continue to be improved and one popular technique includes the ability to incorporate knowledge or information to help the model make more accurate predictions.

Using a similar idea, can the model also be used to generate knowledge before making a prediction? That's what is attempted in the paper by Liu et al. 2022 -- generate knowledge to be used as part of the prompt. In particular, how helpful is this for tasks such as commonsense reasoning?

This type of mistake reveals the limitations of LLMs to perform tasks that require more knowledge about the world. How do we improve this with knowledge generation?

We are using the prompt provided in the paper by Liu et al. 2022.
