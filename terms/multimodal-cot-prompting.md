---
id: mj-k6vkdrbw
slug: multimodal-cot-prompting
name:
  zh: 多模态思维链提示方法
  en: Multimodal CoT Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 把文字和图像一起纳入推理步骤的思维链提示
  en: 'Chain of thought over text and images together: the model writes a rationale from both, then draws the answer from it.'
checklist:
  - id: p1
    zh: 同时接收文本和图像输入，而非仅文本
    en: Takes both text and image inputs, not text alone
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在给出最终答案前先生成中间推理步骤（推理依据）
    en: Generates intermediate reasoning steps (a rationale) before the final answer
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 把视觉信息作为推理的一部分，而不只是图片说明
    en: Uses visual information as part of the reasoning, not only as a caption
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 最终答案由生成的推理依据得出
    en: Final answer is derived from the generated rationale
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-thought
    boundary:
      zh: 普通思维链只处理文本推理，不引入图像等其他模态
      en: Standard Chain of Thought reasons over text only and does not bring in images or other modalities.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 图文一起推理的提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 看图一步步思考
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多模态CoT
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 图像思维链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chain of thought with images
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: multimodal reasoning prompt
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: vision CoT
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Multimodal CoT prompting: give the model both the text and the image, and have it write out step-by-step reasoning that draws on the visual content before stating the final answer.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用多模态思维链提示（Multimodal CoT Prompting）：同时提供文字和图像，让模型先写出结合图像内容的逐步推理，再给出最终答案。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/multimodalcot
---

The multimodal CoT model (1B) outperforms GPT-3.5 on the ScienceQA benchmark.

