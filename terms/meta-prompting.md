---
id: mj-0rdm00zk
slug: meta-prompting
name:
  zh: 元提示（Meta Prompting）
  en: Meta Prompting
type: methodology
domains:
  - ai/prompting
definition:
  zh: 关注任务结构与格式而非具体内容的提示方法
  en: A prompting technique that describes the structure and form of a task's solution rather than the specific details of its content.
checklist:
  - id: p1
    zh: 优先考虑问题与解答的格式和模式，而非具体内容
    en: Prioritizes the format and pattern of problems and solutions over specific content
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用语法结构作为期望回答的引导模板
    en: Uses syntax as a guiding template for the expected response
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以抽象方式描述任务，而不是依赖具体示例
    en: Describes the task abstractly rather than with concrete examples
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 为大语言模型提供处理某一类问题的结构化方式
    en: Gives the LLM a structured way to approach a category of problems
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: few-shot-prompting
    boundary:
      zh: Few-Shot 靠给出具体示例引导模型，而不是抽象的结构模板
      en: Few-Shot guides the model with concrete examples rather than an abstract structural template
    src: ai-draft-claude-sonnet-5-5
  - term: prompt-chaining
    boundary:
      zh: 链式提示把任务拆成多个前后相连的提示，而不是定义结构与语法
      en: Prompt Chaining splits a task into linked prompts rather than defining structure and syntax
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 结构化提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提示模板法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只给结构不给内容
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 抽象提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: structure-focused prompting
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: prompt templates over examples
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Meta Prompting: describe the task by its structure and syntax rather than specific content. Give an abstract template for the expected response format and steps, and let the model fill in the content.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用元提示（Meta Prompting）：按结构和语法而非具体内容来描述任务。给出期望回答格式和步骤的抽象模板，由模型填充内容。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/meta-prompting
---

Meta Prompting is an advanced prompting technique that focuses on the structural and syntactical aspects of tasks and problems rather than their specific content details. This goal with meta prompting is to construct a more abstract, structured way of interacting with large language models (LLMs), emphasizing the form and pattern of information over traditional content-centric methods.

According to Zhang et al. (2024), the key characteristics of meta prompting include:

1. Structure-oriented: Prioritizes the format and pattern of problems and solutions over specific content.

2. Syntax-focused: Uses syntax as a guiding template for the expected response or solution.
