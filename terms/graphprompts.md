---
id: mj-ksy4eqe5
slug: graphprompts
name:
  zh: 图提示（GraphPrompts）
  en: GraphPrompts
type: methodology
domains:
  - ai/prompting
definition:
  zh: 用图结构来组织和引导大模型的提示方法
  en: Organizes the information given to a language model as a graph of connected nodes and relations, to guide its reasoning.
checklist:
  - id: p1
    zh: 提示内容按节点和关系组织成图
    en: Prompt content is organized as a graph of nodes and relations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 图结构被交给模型或用来引导模型
    en: Graph structure is passed to or guided by the model
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用于专业领域
    en: Applied to specialized domains
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: meta-prompting
    boundary:
      zh: 元提示关注提示的结构与语法，而不是用图来组织内容
      en: Meta Prompting focuses on the structure and syntax of prompts rather than organizing content as a graph.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 图提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 图结构提示词
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 知识图谱提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: graph prompting
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: prompting with graphs
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use graph prompting (GraphPrompts): represent the key entities and their relations as a graph in the prompt, and ask the model to reason over that structure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用图提示（GraphPrompts）：在提示中把关键实体及其关系表示为图，并要求模型基于该结构进行推理。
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
upstream_key: prompt-engineering-guide:techniques/graph
---


