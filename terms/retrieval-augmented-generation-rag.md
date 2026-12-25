---
id: mj-w23ny4z9
slug: retrieval-augmented-generation-rag
name:
  zh: 检索增强生成 (RAG)
  en: Retrieval Augmented Generation (RAG)
type: methodology
domains:
  - ai/prompting
definition:
  zh: 先检索外部资料，再交给语言模型生成回答
  en: Relevant documents are looked up in an outside source first, then given to the language model to write its answer from.
checklist:
  - id: p1
    zh: 输入的查询会触发从外部知识源检索
    en: An input query triggers retrieval from an external knowledge source
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 检索到的相关文档被加入模型上下文
    en: Retrieved relevant documents are added to the model's context
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 生成模型根据查询和检索内容产出回答
    en: The generator produces the answer from the query plus retrieved content
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 更新知识源即可更新知识，无需重新训练整个模型
    en: Knowledge can be updated by changing the source without retraining the whole model
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: llm-evaluations
    boundary:
      zh: LLM 评测是衡量模型质量的方法，而不是增强回答的技术
      en: LLM-Evaluations measures model quality; it is not a technique for augmenting answers
    src: ai-draft-claude-sonnet-5-5
  - term: rag
    boundary:
      zh: 参差边缘是排版里段落不齐的那一侧，英文恰好也叫 rag，和检索无关
      en: In typography the rag is the uneven edge of a paragraph; only the word is the same.
    src: motjuste-editorial
aliases:
  - text: RAG
    lang: en
    src: prompt-engineering-guide
  - text: 外挂知识库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 让模型先查资料再回答
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 知识库问答
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 检索后再生成
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: LLM with external knowledge base
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: retrieve then generate
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Retrieval Augmented Generation (RAG): retrieve relevant passages from an external knowledge source for the query, add them to the prompt, and generate the answer grounded in that content.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用检索增强生成（RAG）：根据查询从外部知识源检索相关段落，加入提示词，并基于这些内容生成回答。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: motjuste-editorial
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/rag
---

General-purpose language models can be fine-tuned to achieve several common tasks such as sentiment analysis and named entity recognition. These tasks generally don't require additional background knowledge.

For more complex and knowledge-intensive tasks, it's possible to build a language model-based system that accesses external knowledge sources to complete tasks. This enables more factual consistency, improves reliability of the generated responses, and helps to mitigate the problem of "hallucination".

Meta AI researchers introduced a method called Retrieval Augmented Generation (RAG) to address such knowledge-intensive tasks. RAG combines an information retrieval component with a text generator model. RAG can be fine-tuned and its internal knowledge can be modified in an efficient manner and without needing retraining of the entire model.

RAG takes an input and retrieves a set of relevant/supporting documents given a source (e.g., Wikipedia). The documents are concatenated as context with the original input prompt and fed to the text generator which produces the final output. This makes RAG adaptive for situations where facts could evolve over time. This is very useful as LLMs's parametric knowledge is static. RAG allows language models to bypass retraining, enabling access to the latest information for generating reliable outputs via retrieval-based generation.
